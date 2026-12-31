// Threads 與 Instagram（Instagram Login 路線）。兩家都是「建容器 → 等處理好 → 發佈」。
//
// 文件（2026-12-23 讀）：
//   developers.facebook.com/documentation/threads/{posts,reference/publishing,troubleshooting}
//   developers.facebook.com/documentation/instagram-platform/content-publishing
//   …/instagram-graph-api/reference/{ig-user/media,ig-user/media_publish,ig-container}

import { form, safePostUrl } from './lib.js';
import { normalizeText } from './content.js';
import { done, go, posted, stop, wait } from './steps.js';

const THREADS = 'https://graph.threads.com';
const INSTAGRAM = 'https://graph.instagram.com';

const CFG = {
  threads: {
    base: `${THREADS}/v1.0`,
    refresh: `${THREADS}/refresh_access_token`,
    grant: 'th_refresh_token',
    meFields: 'id,username',
    create: () => '/me/threads',
    publish: () => '/me/threads_publish',
    list: () => '/me/threads',
    textField: 'text',
    statusField: 'status',
    aiField: 'is_made_with_ai',
    // 官方建議建好後等約 30 秒再發。
    settle: 30,
  },
  instagram: {
    base: `${INSTAGRAM}/v27.0`,
    refresh: `${INSTAGRAM}/refresh_access_token`,
    grant: 'ig_refresh_token',
    meFields: 'user_id,username',
    create: (id) => `/${id}/media`,
    publish: (id) => `/${id}/media_publish`,
    list: (id) => `/${id}/media`,
    textField: 'caption',
    statusField: 'status_code',
    aiField: 'is_ai_generated',
    settle: 0,
  },
};

const query = (o) => new URLSearchParams(o).toString();

function api(platform, c) {
  const cfg = CFG[platform];
  return {
    get: (path, fields, extra = {}) =>
      c.call(
        `${cfg.base}${path}?${query({ fields, ...extra, access_token: c.access })}`,
      ),
    post: (path, fields, opts) =>
      c.call(
        `${cfg.base}${path}`,
        form({ ...fields, access_token: c.access }),
        opts,
      ),
  };
}

/** 換新長期權杖。 */
export const refreshRequest = (platform, access) =>
  `${CFG[platform].refresh}?${query({ grant_type: CFG[platform].grant, access_token: access })}`;

/** 這支權杖是哪個帳號的。 */
export async function whoami(platform, c) {
  const r = await api(platform, c).get('/me', CFG[platform].meFields);
  if (r.kind !== 'ok') return r;
  // Instagram 文件的範例把結果包在 data 陣列裡，兩種形狀都收。
  const me = Array.isArray(r.data.data) ? r.data.data[0] : r.data;
  return {
    kind: 'ok',
    username: String(me?.username || ''),
    id: String(me?.user_id || me?.id || ''),
  };
}

/** 在帳號最近的貼文裡找同一段文字。since 有給就只看那之後的。 */
async function findRecent(platform, job, c, since) {
  const cfg = CFG[platform];
  const r = await api(platform, c).get(
    cfg.list(c.accountId),
    `id,permalink,timestamp,${cfg.textField}`,
    { limit: 25 },
  );
  if (r.kind !== 'ok') return r;
  const want = normalizeText(platform, job.content.text);
  const hit = (Array.isArray(r.data.data) ? r.data.data : []).find((p) => {
    const at = Date.parse(p.timestamp);
    if (since && !(at >= since - 120_000)) return false;
    return normalizeText(platform, p[cfg.textField]) === want;
  });
  return {
    kind: 'ok',
    hit: hit
      ? { id: String(hit.id), url: safePostUrl(platform, hit.permalink) }
      : null,
  };
}

const REBUILDS = 2;

/** 建一個容器，把編號記進 unit。建了沒存到也無妨：沒發佈的容器外人看不到，24 小時後失效。 */
async function createContainer(platform, unit, fields, next, c) {
  const r = await api(platform, c).post(
    CFG[platform].create(c.accountId),
    fields,
  );
  if (r.kind === 'ok' && r.data.id) {
    unit.creation_id = String(r.data.id);
    unit.created_at = c.now();
    return go(next, CFG[platform].settle || 5);
  }
  if (r.kind === 'rejected' && !r.retry)
    return stop(`建容器被拒絕：${r.message}`);
  return wait(`建容器沒成功：${r.message || '回應沒有編號'}`);
}

/** 等容器處理好。rebuild 是容器壞掉時要退回哪一步。 */
async function awaitContainer(platform, unit, { ready, rebuild }, c) {
  const field = CFG[platform].statusField;
  const extra = platform === 'threads' ? ',error_message' : ',status';
  const r = await api(platform, c).get(`/${unit.creation_id}`, field + extra);
  if (r.kind !== 'ok') return wait(`查容器狀態失敗：${r.message}`);
  const s = r.data[field];
  if (s === 'FINISHED' || s === 'PUBLISHED') return ready();
  if (s === 'ERROR' || s === 'EXPIRED') {
    unit.rebuilds = (unit.rebuilds || 0) + 1;
    const why =
      r.data.error_message ||
      (platform === 'instagram' && r.data.status) ||
      '沒有說明';
    if (unit.rebuilds > REBUILDS) return stop(`容器 ${s}：${c.scrub(why)}`);
    delete unit.creation_id;
    unit.sent = 0;
    unit.uncertain = false;
    return rebuild(`容器 ${s}，重建`);
  }
  return wait(`容器還在處理（${s || '沒有狀態'}）`, 30);
}

function mainSteps(platform) {
  const cfg = CFG[platform];
  const ai = (job) => (job.content.ai_label ? 'true' : undefined);

  return {
    /** 發之前看帳號最近 25 則有沒有同內容，擋掉人工發過或別的工具發過的。 */
    dupcheck: {
      async run(job, c) {
        const r = await findRecent(platform, job, c);
        if (r.kind !== 'ok') return wait(`讀最近貼文失敗：${r.message}`);
        if (r.hit)
          return stop(`帳號最近已經有同內容的貼文：${r.hit.url || r.hit.id}`);
        return go(job.content.images.length > 1 ? 'child' : 'container');
      },
    },

    child: {
      async run(job, c) {
        const kids = (job.data.children ||= []);
        const im = job.content.images[kids.length];
        if (!im) return go('children_ready', 5);
        const r = await api(platform, c).post(cfg.create(c.accountId), {
          media_type: platform === 'threads' ? 'IMAGE' : undefined,
          image_url: im.url,
          is_carousel_item: 'true',
          alt_text: im.alt || undefined,
        });
        if (r.kind === 'ok' && r.data.id) {
          kids.push(String(r.data.id));
          return go('child');
        }
        if (r.kind === 'rejected' && !r.retry)
          return stop(`第 ${kids.length + 1} 張圖被拒絕：${r.message}`);
        return wait(
          `第 ${kids.length + 1} 張圖沒建成：${r.message || '回應沒有編號'}`,
        );
      },
    },

    children_ready: {
      max: 12,
      async run(job, c) {
        const i = job.data.ready || 0;
        const id = job.data.children[i];
        if (!id) return go('container');
        return awaitContainer(
          platform,
          Object.assign((job.data.child_unit ||= {}), { creation_id: id }),
          {
            ready: () => {
              job.data.ready = i + 1;
              return go('children_ready');
            },
            // 有一張壞掉就整組重建，順序最單純。
            rebuild: () => {
              job.data.children = [];
              job.data.ready = 0;
              return go('child', 10);
            },
          },
          c,
        );
      },
    },

    container: {
      run(job, c) {
        const { text, images, topic } = job.content;
        const common = {
          [cfg.textField]: text,
          topic_tag: topic || undefined,
          [cfg.aiField]: ai(job),
        };
        let fields;
        if (images.length > 1)
          fields = {
            media_type: 'CAROUSEL',
            children: job.data.children.join(','),
            ...common,
          };
        else if (images.length === 1)
          fields = {
            media_type: platform === 'threads' ? 'IMAGE' : undefined,
            image_url: images[0].url,
            alt_text: images[0].alt || undefined,
            ...common,
          };
        else fields = { media_type: 'TEXT', ...common };
        return createContainer(
          platform,
          job.data,
          fields,
          'container_ready',
          c,
        );
      },
    },

    container_ready: {
      max: 12,
      run: (job, c) =>
        awaitContainer(
          platform,
          job.data,
          {
            ready: () => go('publish'),
            rebuild: () => {
              job.data.children = [];
              job.data.ready = 0;
              return go(
                job.content.images.length > 1 ? 'child' : 'container',
                10,
              );
            },
          },
          c,
        ),
    },

    /** 主貼可能發了，但編號沒拿到：去最近貼文裡找。只讀不寫。 */
    locate: {
      max: 4,
      async run(job, c) {
        const r = await findRecent(platform, job, c, job.data.first_sent);
        if (r.kind !== 'ok') return wait(`讀最近貼文失敗：${r.message}`);
        if (r.hit) return posted(r.hit.id, { url: r.hit.url });
        return wait('最近貼文裡還沒看到', 30);
      },
      exhausted: (job, message) =>
        job.data.known_published
          ? posted(null, {
              warning: '平台說已發佈，但讀不到網址，請到帳號上看',
            })
          : stop(`發佈結果不明，最近貼文裡也沒找到（${message}）`),
    },

    readback: {
      max: 5,
      async run(job, c) {
        const next = () =>
          job.content.reply ? go('reply_container', 5) : done();
        if (!job.post_id) return next();
        const r = await api(platform, c).get(
          `/${job.post_id}`,
          `id,permalink,${cfg.textField}`,
        );
        if (r.kind !== 'ok') return wait(`讀回失敗：${r.message}`, 15);
        job.permalink =
          safePostUrl(platform, r.data.permalink) || job.permalink;
        if (
          normalizeText(platform, r.data[cfg.textField]) !==
          normalizeText(platform, job.content.text)
        )
          c.warn(job, '讀回的內文跟送出的不一樣，請親眼看一次');
        return next();
      },
      exhausted: (job, message, c) => {
        c.warn(job, `貼文已發佈，但讀回核對沒成功（${message}）`);
        return job.content.reply ? go('reply_container') : done();
      },
    },
  };
}

/**
 * Threads 發佈。官方保證：容器已發佈時，用同一個 creation_id 重送只會拿回原本那則的編號，
 * 不會多發。所以逾時或中斷後，直接用同一個 creation_id 再送。
 */
async function threadsPublish(unit, c) {
  if (unit.sent) unit.uncertain = true;
  else {
    unit.sent = c.now();
    unit.first_sent ||= unit.sent;
  }
  await c.save(); // 「正在發佈＋creation_id」先落地，才送出
  const r = await api('threads', c).post(
    '/me/threads_publish',
    { creation_id: unit.creation_id },
    { timeout: 45000 },
  );
  if (r.kind === 'ok' && r.data.id) return { id: String(r.data.id) };
  if (r.kind === 'rejected') {
    if (unit.uncertain) return { lost: r.message };
    unit.sent = 0; // 明確被拒，確定沒發
    return r.retry ? { later: r.message } : { refused: r.message };
  }
  return { later: r.message || '回應沒有編號' };
}

export const threadsSteps = {
  ...mainSteps('threads'),

  publish: {
    max: 6,
    async run(job, c) {
      const r = await threadsPublish(job.data, c);
      if (r.id) return posted(r.id);
      if (r.later) return wait(`發佈還沒確認：${r.later}`, 30);
      if (r.lost) return go('locate');
      return stop(`發佈被拒絕：${r.refused}`);
    },
    exhausted: (job, message) => (job.data.sent ? go('locate') : stop(message)),
  },

  // ── 自回覆：主貼已經記錄在案，這幾步怎麼失敗都不會回頭碰主貼 ──
  reply_container: {
    run(job, c) {
      const unit = (job.data.reply ||= {});
      if (unit.creation_id) return go('reply_ready');
      if (!job.post_id) return stop('沒有主貼編號，補不了自回覆');
      return createContainer(
        'threads',
        unit,
        {
          media_type: 'TEXT',
          text: job.content.reply,
          reply_to_id: job.post_id,
        },
        'reply_ready',
        c,
      );
    },
  },
  reply_ready: {
    max: 12,
    run: (job, c) =>
      awaitContainer(
        'threads',
        job.data.reply,
        {
          ready: () => go('reply_publish'),
          rebuild: () => go('reply_container', 10),
        },
        c,
      ),
  },
  reply_publish: {
    max: 6,
    async run(job, c) {
      const unit = job.data.reply;
      const r = await threadsPublish(unit, c);
      if (r.id) {
        unit.post_id = r.id;
        return go('reply_readback');
      }
      if (r.later) return wait(`自回覆還沒確認：${r.later}`, 30);
      return stop(`自回覆沒發成：${r.lost || r.refused}`);
    },
  },
  reply_readback: {
    max: 5,
    async run(job, c) {
      const unit = job.data.reply;
      const r = await api('threads', c).get(
        `/${unit.post_id}`,
        'id,permalink,text',
      );
      if (r.kind !== 'ok') return wait(`讀回自回覆失敗：${r.message}`, 15);
      unit.permalink = safePostUrl('threads', r.data.permalink);
      if (
        normalizeText('threads', r.data.text) !==
        normalizeText('threads', job.content.reply)
      )
        c.warn(job, '讀回的自回覆跟送出的不一樣，請親眼看一次');
      return done();
    },
    exhausted: (job, message, c) => {
      c.warn(job, `自回覆已發佈，但讀回核對沒成功（${message}）`);
      return done();
    },
  },
};

const IG_RESENDS = 2;

export const instagramSteps = {
  ...mainSteps('instagram'),

  /** Instagram 沒有「重送不會多發」的保證，所以送過就先查狀態，不直接重送。 */
  publish: {
    max: 6,
    async run(job, c) {
      const d = job.data;
      if (d.sent) {
        d.uncertain = true;
        return go('publish_check');
      }
      d.sent = c.now();
      d.first_sent ||= d.sent;
      await c.save();
      const r = await api('instagram', c).post(
        CFG.instagram.publish(c.accountId),
        { creation_id: d.creation_id },
        { timeout: 45000 },
      );
      if (r.kind === 'ok' && r.data.id)
        return posted(String(r.data.id), {
          warning: r.data.config_issue
            ? `已發佈，但有東西沒附上：${c.scrub(r.data.config_issue)}`
            : null,
        });
      if (r.kind === 'rejected' && !d.uncertain) {
        d.sent = 0;
        return r.retry
          ? wait(`發佈暫時被拒：${r.message}`, 30)
          : stop(`發佈被拒絕：${r.message}`);
      }
      d.uncertain = true;
      return go('publish_check', 30);
    },
  },

  publish_check: {
    max: 10,
    async run(job, c) {
      const d = job.data;
      const r = await api('instagram', c).get(
        `/${d.creation_id}`,
        'status_code',
      );
      if (r.kind !== 'ok') return wait(`查發佈狀態失敗：${r.message}`, 60);
      const s = r.data.status_code;
      if (s === 'PUBLISHED') {
        d.known_published = true;
        return go('locate');
      }
      if (s === 'FINISHED') {
        // 平台可能還沒處理完，連續三次都說「還沒發」才當真。
        d.idle = (d.idle || 0) + 1;
        if (d.idle < 3) return wait('平台說還沒發佈，再確認一次', 60);
        // 重送是這條路唯一可能多發的動作，先親眼看一次帳號上有沒有。
        const seen = await findRecent('instagram', job, c, d.first_sent);
        if (seen.kind !== 'ok')
          return wait(`讀最近貼文失敗：${seen.message}`, 60);
        if (seen.hit) return posted(seen.hit.id, { url: seen.hit.url });
        d.idle = 0;
        d.resends = (d.resends || 0) + 1;
        if (d.resends > IG_RESENDS)
          return stop('重送兩次仍沒有發佈，停下來等人看');
        d.sent = 0;
        return go('publish');
      }
      d.idle = 0;
      if (s === 'ERROR' || s === 'EXPIRED')
        return stop(`送出後容器變成 ${s}，請到帳號上確認有沒有貼文`);
      return wait(`發佈還在處理（${s || '沒有狀態'}）`, 60);
    },
  },
};
