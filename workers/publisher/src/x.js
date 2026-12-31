// X API v2。文件（2026-12-23 讀）：docs.x.com/x-api/{posts/create-post,media/upload-media,
// media/create-media-metadata,users/get-posts,users/get-my-user}、
// docs.x.com/fundamentals/authentication/oauth-2-0/{authorization-code,user-access-token}

import { EXPECTED_ACCOUNT, form } from './lib.js';
import { normalizeText } from './content.js';
import { done, go, posted, stop, wait } from './steps.js';

const API = 'https://api.x.com/2';

const auth = (c) => ({ authorization: `Bearer ${c.access}` });
const get = (c, path) => c.call(`${API}${path}`, { headers: auth(c) });
const postJson = (c, path, body, opts) =>
  c.call(
    `${API}${path}`,
    {
      method: 'POST',
      headers: { ...auth(c), 'content-type': 'application/json' },
      body: JSON.stringify(body),
    },
    opts,
  );

/** 換新權杖的請求。refresh token 只能用一次，回應裡的新的要先存好。 */
export function refreshRequest(env, refresh) {
  const init = form({
    grant_type: 'refresh_token',
    refresh_token: refresh,
    client_id: env.X_CLIENT_SECRET ? undefined : env.X_CLIENT_ID,
  });
  if (env.X_CLIENT_SECRET)
    init.headers.authorization = `Basic ${btoa(`${env.X_CLIENT_ID}:${env.X_CLIENT_SECRET}`)}`;
  return [`${API}/oauth2/token`, init];
}

export async function whoami(c) {
  const r = await get(c, '/users/me');
  if (r.kind !== 'ok') return r;
  return {
    kind: 'ok',
    username: String(r.data.data?.username || ''),
    id: String(r.data.data?.id || ''),
  };
}

const postUrl = (id) => `https://x.com/${EXPECTED_ACCOUNT}/status/${id}`;
// 長文的全文在 note_post，text 只有前 280 字。
const fullText = (p) => p?.note_post?.text || p?.text || '';

export const steps = {
  upload: {
    async run(job, c) {
      const ids = (job.data.media_ids ||= []);
      const im = job.content.images[ids.length];
      if (!im) return go('publish');
      const obj = await c.media(im.key);
      if (!obj) return stop(`圖庫裡找不到第 ${ids.length + 1} 張圖`);
      // multipart 送原始位元組，不做 base64，省 CPU。
      const body = new FormData();
      body.append('media_category', 'tweet_image');
      body.append(
        'media',
        new Blob([await obj.arrayBuffer()], { type: `image/${im.format}` }),
        im.key,
      );
      const r = await c.call(
        `${API}/media/upload`,
        { method: 'POST', headers: auth(c), body },
        { timeout: 60000 },
      );
      if (r.kind === 'ok' && r.data.data?.id) {
        ids.push(String(r.data.data.id));
        return go(im.alt ? 'alt' : 'upload');
      }
      if (r.kind === 'rejected' && !r.retry && !r.auth)
        return stop(`第 ${ids.length + 1} 張圖上傳被拒絕：${r.message}`);
      return wait(
        `第 ${ids.length + 1} 張圖沒傳成：${r.message || '回應沒有編號'}`,
      );
    },
  },

  alt: {
    async run(job, c) {
      const i = job.data.media_ids.length - 1;
      const r = await postJson(c, '/media/metadata', {
        id: job.data.media_ids[i],
        metadata: { alt_text: { text: job.content.images[i].alt } },
      });
      if (r.kind === 'ok') return go('upload');
      if (r.kind === 'rejected' && !r.retry && !r.auth)
        return stop(`第 ${i + 1} 張圖的替代文字被拒絕：${r.message}`);
      return wait(`第 ${i + 1} 張圖的替代文字沒設成：${r.message}`);
    },
  },

  /**
   * 結果不明就去讀自己最近的貼文，不重送。
   * X 有 Idempotency-Key 標頭，但文件說只是盡力而為、App 沒啟用就忽略，不能拿來當重送的依據。
   */
  publish: {
    async run(job, c) {
      const d = job.data;
      if (d.sent) return go('locate');
      d.sent = c.now();
      d.first_sent ||= d.sent;
      await c.save();
      const { text, ai_label } = job.content;
      const r = await postJson(
        c,
        '/tweets',
        {
          text,
          ...(d.media_ids?.length ? { media: { media_ids: d.media_ids } } : {}),
          ...(ai_label ? { made_with_ai: true } : {}),
        },
        { timeout: 45000 },
      );
      if (r.kind === 'ok' && r.data.data?.id)
        return posted(String(r.data.data.id), {
          url: postUrl(r.data.data.id),
        });
      if (r.kind === 'rejected') {
        d.sent = 0; // 明確被拒，確定沒發
        return r.retry || r.auth
          ? wait(`發佈暫時被拒：${r.message}`, r.auth ? 0 : 120)
          : stop(`發佈被拒絕：${r.message}`);
      }
      return go('locate', 20);
    },
  },

  locate: {
    max: 4,
    async run(job, c) {
      const since = new Date(job.data.first_sent - 120_000);
      const q = new URLSearchParams({
        max_results: '10',
        start_time: since.toISOString().replace(/\.\d+Z$/, 'Z'),
        exclude: 'replies,retweets',
        'post.fields': 'created_at,note_post',
      });
      const r = await get(c, `/users/${c.accountId}/tweets?${q}`);
      if (r.kind !== 'ok') return wait(`讀最近貼文失敗：${r.message}`, 60);
      const want = normalizeText('x', job.content.text);
      const list = Array.isArray(r.data.data) ? r.data.data : [];
      const hit =
        want.length >= 8 &&
        list.find((p) => normalizeText('x', fullText(p)) === want);
      if (hit) return posted(String(hit.id), { url: postUrl(hit.id) });
      return wait('最近貼文裡沒看到一樣的', 60);
    },
    exhausted: (job, message) =>
      stop(`發佈結果不明，讀了幾次最近貼文都無法確認（${message}）。沒有重送`),
  },

  readback: {
    max: 4,
    async run(job, c) {
      const r = await get(c, `/tweets/${job.post_id}?post.fields=note_post`);
      if (r.kind !== 'ok' || !r.data.data)
        return wait(`讀回失敗：${r.message || '沒有資料'}`, 15);
      if (
        normalizeText('x', fullText(r.data.data)) !==
        normalizeText('x', job.content.text)
      )
        c.warn(job, '讀回的內文跟送出的不一樣，請親眼看一次（長文可能被截）');
      return done();
    },
    exhausted: (job, message, c) => {
      c.warn(job, `貼文已發佈，但讀回核對沒成功（${message}）`);
      return done();
    },
  },
};
