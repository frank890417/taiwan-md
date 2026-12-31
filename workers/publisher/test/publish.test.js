// 發佈流程：假平台、假時鐘、真 SQLite。
import test from 'node:test';
import assert from 'node:assert/strict';
import { ADMIN, jpeg, metaError, png, reply, scenario } from './fakes.js';

const timeout = () => {
  throw new DOMException('The operation timed out', 'TimeoutError');
};
/** 第一次遇到符合的呼叫：平台有執行（或沒有），但我們沒收到回應。 */
const once = (h, re, { executed = true, then = timeout } = {}) => {
  let used = false;
  h.platforms.hook = (c, effect) => {
    if (used || !re.test(c.name)) return null;
    used = true;
    if (executed) effect();
    return then(h, c);
  };
};
const mains = (h, p) =>
  h.platforms.posts[p].filter((x) => !x.container?.reply_to_id);
const replies = (h) =>
  h.platforms.posts.threads.filter((x) => x.container.reply_to_id);

const threads = {
  platform: 'threads',
  text: '第一段\n\n第二段',
  topic: '台灣',
  reply: '全文 https://taiwan.md/a',
};
const ig = async (h, n = 2) => ({
  platform: 'instagram',
  text: '圖說 #台灣',
  images: await Promise.all(
    Array.from({ length: n }, async (_, i) => ({
      url: await h.upload(jpeg(2160, 2700, i), `card-${i}.jpg`),
      alt: `第 ${i + 1} 張`,
    })),
  ),
});
const tweet = {
  platform: 'x',
  text: 'Taiwan.md 今天寫國安基金的長文 https://taiwan.md/x',
};

// ───────── 確認與防重複 ─────────

test(
  'confirm 雜湊不符或沒帶，拒絕而且不碰平台',
  scenario(async (h) => {
    const plan = await h.api('POST', '/plan', threads);
    const changed = { ...threads, text: '第一段\n\n第二段。' };
    for (const [content, confirm] of [
      [changed, plan.body.hash],
      [threads, undefined],
      [threads, 'x'],
    ]) {
      const r = await h.api('POST', '/publish', { content, confirm });
      assert.equal(r.status, 409);
    }
    assert.equal(h.rows('SELECT * FROM jobs').length, 0);
    assert.equal(h.platforms.calls.length, 0);
  }),
);

test(
  '同一份內容送幾次都只發一次，回原本的工作',
  scenario(async (h) => {
    const a = await h.publish(threads);
    const b = await h.publish(threads);
    await h.drain();
    const c = await h.publish(threads);
    assert.equal(a.status, 202);
    assert.deepEqual(
      [b.duplicate, b.job.id, c.duplicate, c.job.id],
      [true, a.job.id, true, a.job.id],
    );
    assert.equal(mains(h, 'threads').length, 1);
  }),
);

test(
  '同一張圖重傳換了網址，仍算同一份內容',
  scenario(async (h) => {
    const make = async () => ({
      platform: 'threads',
      text: '看圖',
      images: [{ url: await h.upload(png(1080, 1080)), alt: '圖' }],
    });
    const a = await h.publish(await make());
    const b = await h.publish(await make());
    assert.equal(b.job.id, a.job.id);
  }),
);

test(
  '文字一樣、只改主題標籤，也擋下來',
  scenario(async (h) => {
    await h.publish(threads);
    const r = await h.publish({ ...threads, topic: '歷史' });
    assert.equal(r.status, 409);
    await h.drain();
    assert.equal(mains(h, 'threads').length, 1);
  }),
);

test(
  '帳號上已經有同內容（人工發過），不再發',
  scenario(async (h) => {
    h.platforms.posts.threads.push({
      id: '5',
      text: '第一段 第二段',
      permalink: 'https://www.threads.com/@taiwandotmd/post/old',
      timestamp: '2026-01-01T00:00:00+0000',
      container: {},
    });
    const r = await h.publish(threads);
    await h.drain();
    const job = await h.job(r.job.id);
    assert.equal(job.status, 'failed');
    assert.match(job.error, /post\/old/);
    assert.equal(h.platforms.named(/POST/).length, 0);
  }),
);

test(
  '一次一件：兩件工作的平台呼叫不交錯',
  scenario(async (h) => {
    await h.publish(threads);
    await h.publish(tweet);
    await h.drain();
    const hosts = h.platforms.calls
      .map((c) => (c.name.includes('api.x.com') ? 'x' : 't'))
      .join('');
    assert.match(hosts, /^t+x+$/);
  }),
);

test(
  '三個平台都是先把「正在發佈」寫進儲存才送出',
  scenario(async (h) => {
    // hook 裡只記下看到什麼；在裡面斷言會被當成連線失敗吃掉。
    const seen = [];
    h.platforms.hook = (c) => {
      if (/POST .*(threads_publish|media_publish|\/2\/tweets)$/.test(c.name)) {
        const [row] = h.rows(
          "SELECT platform, data FROM jobs WHERE status = 'running'",
        );
        const { sent, creation_id } = JSON.parse(row.data);
        seen.push([row.platform, sent > 0, creation_id === c.body.creation_id]);
      }
      return null;
    };
    await h.publish({ platform: 'threads', text: '先寫再送' });
    await h.publish(await ig(h));
    await h.publish(tweet);
    await h.drain();
    assert.deepEqual(seen, [
      ['threads', true, true],
      ['instagram', true, true],
      ['x', true, true], // X 沒有 creation_id，兩邊都是 undefined
    ]);
  }),
);

test(
  '兩則只差網址的貼文算不同內容，都發得出去',
  scenario(async (h) => {
    for (const platform of ['x', 'threads'])
      for (const slug of ['a', 'b']) {
        const r = await h.publish({
          platform,
          text: `今天的新文章 https://taiwan.md/${slug}`,
        });
        assert.equal(r.status, 202);
      }
    await h.drain();
    assert.equal(h.platforms.posts.x.length, 2);
    assert.equal(h.platforms.posts.threads.length, 2);
  }),
);

// ───────── Threads ─────────

test(
  'Threads 送出的欄位、順序與等待時間',
  scenario(async (h) => {
    const images = [];
    for (let i = 0; i < 2; i++)
      images.push({ url: await h.upload(png(1080, 1080, i)), alt: `圖 ${i}` });
    const r = await h.publish({ ...threads, images, ai_label: true });
    await h.drain();
    const posts = h.platforms
      .named(/POST/)
      .map((c) => ({ ...c.body, access_token: undefined }));
    assert.equal(posts[0].is_carousel_item, 'true');
    assert.equal(posts[0].alt_text, '圖 0');
    assert.equal(posts[0].image_url, images[0].url);
    assert.equal(posts[0].is_made_with_ai, undefined); // 子項帶這個會被退
    assert.equal(posts[2].media_type, 'CAROUSEL');
    assert.equal(posts[2].children.split(',').length, 2);
    assert.equal(posts[2].topic_tag, '台灣');
    assert.equal(posts[2].is_made_with_ai, 'true');
    const [create, publish] = [
      h.platforms.named(/POST.*\/threads$/)[2],
      h.platforms.named(/threads_publish/)[0],
    ];
    assert.ok(publish.at - create.at >= 30_000);
    const job = await h.job(r.job.id);
    assert.equal(job.status, 'done');
    assert.equal(
      replies(h)[0].container.reply_to_id,
      mains(h, 'threads')[0].id,
    );
    assert.match(job.reply_url, /threads\.com/);
    assert.equal(job.key, 'test-agent');
  }),
);

test(
  'Threads 發佈逾時，用同一個 creation_id 重送，只有一則',
  scenario(async (h) => {
    once(h, /threads_publish/);
    const r = await h.publish(threads);
    await h.drain();
    const [first, second] = h.platforms.named(/threads_publish/);
    assert.equal(first.body.creation_id, second.body.creation_id);
    assert.equal(mains(h, 'threads').length, 1);
    assert.equal((await h.job(r.job.id)).status, 'done');
  }),
);

test(
  '自回覆一直失敗：主貼不重發；再送同一份內容只補自回覆',
  scenario(async (h) => {
    h.platforms.hook = (c) =>
      c.body?.reply_to_id ? metaError('no permission', 10, 403) : null;
    const r = await h.publish(threads);
    await h.drain();
    let job = await h.job(r.job.id);
    assert.equal(job.status, 'reply_failed');
    assert.match(job.url, /threads\.com/);
    h.platforms.hook = null;
    const again = await h.publish(threads);
    assert.equal(again.resumed, 'reply');
    await h.drain();
    job = await h.job(r.job.id);
    assert.equal(job.status, 'done');
    assert.equal(mains(h, 'threads').length, 1);
    assert.equal(replies(h).length, 1);
    assert.equal(h.platforms.named(/threads_publish/).length, 2);
  }),
);

test(
  '發佈成功後先記錄再讀回：讀回一直失敗也不會重發',
  scenario(async (h) => {
    let recorded;
    h.platforms.hook = (c) => {
      if (
        !/GET .*\/v1\.0\/\d+$/.test(c.name) ||
        c.q.fields.startsWith('status')
      )
        return null;
      recorded ??= h.rows('SELECT status, post_id FROM jobs')[0];
      return reply({}, 500);
    };
    const r = await h.publish({ platform: 'threads', text: '只有主貼' });
    await h.drain();
    assert.equal(recorded.status, 'posted');
    assert.ok(recorded.post_id);
    const job = await h.job(r.job.id);
    assert.equal(job.status, 'done');
    assert.match(job.warnings.join(), /讀回核對沒成功/);
    assert.equal(mains(h, 'threads').length, 1);
  }),
);

test(
  '明確被拒＝failed，修好後同一份內容可以再送',
  scenario(async (h) => {
    h.platforms.hook = (c) =>
      /threads_publish/.test(c.name) ? metaError('nope') : null;
    const r = await h.publish(threads);
    await h.drain();
    assert.equal((await h.job(r.job.id)).status, 'failed');
    h.platforms.hook = null;
    const again = await h.publish(threads);
    assert.deepEqual([again.status, again.job.id], [202, r.job.id]);
    await h.drain();
    assert.equal((await h.job(r.job.id)).status, 'done');
  }),
);

test(
  '容器處理失敗會重建，重建兩次仍失敗就停',
  scenario(async (h) => {
    h.platforms.hook = (c) =>
      c.q.fields?.startsWith('status')
        ? reply({ status: 'ERROR', error_message: 'UNKNOWN' })
        : null;
    const r = await h.publish(threads);
    await h.drain();
    const job = await h.job(r.job.id);
    assert.equal(job.status, 'failed');
    assert.equal(h.platforms.named(/POST.*\/threads$/).length, 3);
  }),
);

// ───────── Instagram ─────────

test(
  'Instagram 10 張輪播：順序、替代文字、每次 alarm 的呼叫數都在免費版額度內',
  scenario(async (h) => {
    const content = await ig(h, 10);
    const r = await h.publish(content);
    let before = 0,
      most = 0;
    while (
      ['queued', 'running', 'posted'].includes((await h.job(r.job.id)).status)
    ) {
      await h.fire();
      most = Math.max(most, h.platforms.calls.length - before);
      before = h.platforms.calls.length;
    }
    assert.ok(most <= 4, `一次 alarm 最多 ${most} 個對外呼叫`);
    const posts = h.platforms.named(/POST.*\/media$/);
    assert.deepEqual(
      posts.slice(0, 10).map((c) => c.body.image_url),
      content.images.map((i) => i.url),
    );
    assert.deepEqual(
      posts.slice(0, 10).map((c) => c.body.alt_text),
      content.images.map((i) => i.alt),
    );
    assert.equal(posts[10].body.media_type, 'CAROUSEL');
    assert.equal(posts[10].body.children.split(',').length, 10);
    assert.equal(posts[10].body.caption, content.text);
    assert.equal((await h.job(r.job.id)).status, 'done');
  }),
);

test(
  'Instagram 逾時但其實已發佈：查到 PUBLISHED 就不重送',
  scenario(async (h) => {
    once(h, /media_publish/);
    const r = await h.publish(await ig(h));
    await h.drain();
    const job = await h.job(r.job.id);
    assert.equal(h.platforms.named(/media_publish/).length, 1);
    assert.equal(job.status, 'done');
    assert.match(job.url, /instagram\.com/);
  }),
);

test(
  'Instagram 狀態更新慢半拍，也不會太早重送',
  scenario(async (h) => {
    let checks = 0;
    h.platforms.hook = (c, effect) => {
      if (/media_publish/.test(c.name)) {
        effect();
        return timeout();
      }
      if (c.q.fields === 'status_code' && ++checks <= 2)
        return reply({ status_code: 'FINISHED' });
      return null;
    };
    await h.publish(await ig(h));
    await h.drain();
    assert.equal(mains(h, 'instagram').length, 1);
  }),
);

test(
  'Instagram 狀態一直說沒發，但帳號上已經看得到：不重送',
  scenario(async (h) => {
    h.platforms.hook = (c, effect) => {
      if (/media_publish/.test(c.name)) {
        effect();
        return timeout();
      }
      return c.q.fields === 'status_code'
        ? reply({ status_code: 'FINISHED' })
        : null;
    };
    const r = await h.publish(await ig(h));
    await h.drain();
    assert.equal(h.platforms.named(/media_publish/).length, 1);
    assert.equal((await h.job(r.job.id)).status, 'done');
  }),
);

test(
  'Instagram 逾時而且真的沒發：確認過才重送',
  scenario(async (h) => {
    once(h, /media_publish/, { executed: false });
    const r = await h.publish(await ig(h));
    await h.drain();
    assert.equal(mains(h, 'instagram').length, 1);
    assert.equal((await h.job(r.job.id)).status, 'done');
  }),
);

test(
  'Instagram 圖說沒附上：算已發，但要警告',
  scenario(async (h) => {
    once(h, /media_publish/, {
      then: (hh) =>
        reply({
          id: hh.platforms.posts.instagram[0].id,
          config_issue: 'CAPTION_NOT_ATTACHED',
        }),
    });
    const r = await h.publish(await ig(h, 1));
    await h.drain();
    const job = await h.job(r.job.id);
    assert.equal(job.status, 'done');
    assert.match(job.warnings.join(), /CAPTION_NOT_ATTACHED/);
  }),
);

// ───────── X ─────────

test(
  'X 上傳圖片、替代文字、長文，讀回比對 note_post',
  scenario(async (h) => {
    const text = `Taiwan.md & 國安基金 https://taiwan.md/x ${'長'.repeat(400)}`;
    const r = await h.publish({
      platform: 'x',
      text,
      images: [{ url: await h.upload(png(1080, 1080)), alt: '走勢圖' }],
    });
    await h.drain();
    const job = await h.job(r.job.id);
    assert.equal(job.status, 'done');
    assert.ok(!job.warnings.join().includes('讀回的內文'));
    const [id, up] = [...h.platforms.uploads][0];
    assert.deepEqual(
      [up.category, up.size, up.alt],
      ['tweet_image', 64, '走勢圖'],
    );
    assert.deepEqual(h.platforms.posts.x[0].media, { media_ids: [id] });
  }),
);

test(
  'X 逾時但已發出：從自己的貼文認出來，不重送',
  scenario(async (h) => {
    once(h, /POST .*\/2\/tweets/);
    const r = await h.publish(tweet);
    await h.drain();
    const job = await h.job(r.job.id);
    assert.equal(job.status, 'done');
    assert.match(job.url, /x\.com\/taiwandotmd\/status\/\d+/);
    assert.equal(h.platforms.named(/POST .*\/2\/tweets/).length, 1);
  }),
);

test(
  'X 結果不明就停在 needs_check，再送也不動；人確認後才放行',
  scenario(async (h) => {
    once(h, /POST .*\/2\/tweets/, { executed: false });
    const r = await h.publish(tweet);
    await h.drain();
    assert.equal((await h.job(r.job.id)).status, 'needs_check');
    const status = await h.api('GET', '/status');
    assert.equal(status.body.needs_attention[0].id, r.job.id);
    const again = await h.publish(tweet);
    await h.drain();
    assert.equal(again.duplicate, true);
    assert.equal(h.platforms.named(/POST .*\/2\/tweets/).length, 1);

    const path = `/admin/jobs/${r.job.id}/resolve`;
    assert.equal(
      (await h.api('POST', path, { outcome: 'not_published' })).status,
      403,
    );
    assert.equal(
      (
        await h.api(
          'POST',
          path,
          { outcome: 'published', url: 'https://evil.test/1' },
          ADMIN,
        )
      ).status,
      400,
    );
    assert.equal(
      (await h.api('POST', path, { outcome: 'not_published' }, ADMIN)).status,
      200,
    );
    await h.publish(tweet);
    await h.drain();
    assert.equal((await h.job(r.job.id)).status, 'done');
    assert.equal(h.platforms.posts.x.length, 1);
  }),
);

test(
  '人確認「有發出去」：記下網址，之後不再發',
  scenario(async (h) => {
    once(h, /POST .*\/2\/tweets/, { executed: false });
    const r = await h.publish(tweet);
    await h.drain();
    await h.api(
      'POST',
      `/admin/jobs/${r.job.id}/resolve`,
      { outcome: 'published', url: 'https://x.com/taiwandotmd/status/9?s=20' },
      ADMIN,
    );
    const job = (await h.publish(tweet)).job;
    assert.deepEqual(
      [job.status, job.url],
      ['done', 'https://x.com/taiwandotmd/status/9'],
    );
  }),
);

// ───────── 帳號與開關 ─────────

for (const [platform, make] of [
  ['threads', () => threads],
  ['instagram', (h) => ig(h, 1)],
  ['x', () => tweet],
])
  test(
    `${platform} 權杖是別的帳號：停止，沒有任何寫入`,
    scenario(async (h) => {
      h.platforms.account[platform] = 'someoneelse';
      const r = await h.publish(await make(h));
      await h.drain();
      const job = await h.job(r.job.id);
      assert.equal(job.status, 'failed');
      assert.match(job.error, /someoneelse/);
      assert.equal(h.platforms.named(/^POST/).length, 0);
      assert.equal(
        (await h.api('GET', '/status')).body.platforms[platform].token
          .account_ok,
        false,
      );
    }),
  );

test(
  '發佈途中權杖被換成別的帳號：下一步就停',
  scenario(async (h) => {
    const r = await h.publish(threads);
    while (!h.platforms.named(/POST.*\/threads$/).length) await h.fire();
    h.platforms.account.threads = 'someoneelse';
    await h.api(
      'PUT',
      '/admin/tokens/threads',
      { access_token: h.platforms.metaTokens.threads, expires_in: 5e6 },
      ADMIN,
    );
    await h.drain();
    assert.equal((await h.job(r.job.id)).status, 'failed');
    assert.equal(h.platforms.named(/threads_publish/).length, 0);
  }),
);

test(
  '平台預設關閉；排隊中的工作在關閉後也不會發',
  scenario({ enabled: ['threads'] }, async (h) => {
    assert.equal((await h.publish(tweet)).status, 403);
    const r = await h.publish(threads);
    h.env.THREADS_ENABLED = 'false';
    await h.drain();
    assert.equal((await h.job(r.job.id)).status, 'failed');
    assert.equal(h.platforms.calls.length, 0);
  }),
);

// ───────── 中斷 ─────────

// 窮舉：對流程中的每一次平台呼叫，各試六種意外。
const FAULTS = {
  呼叫前實例死掉: (h) => h.crash(),
  平台執行後實例死掉: (h, effect) => (effect(), h.crash()),
  '逾時，平台沒執行': timeout,
  '逾時，平台執行了': (h, effect) => (effect(), timeout()),
  '500，平台沒執行': () => reply({}, 500),
  '500，平台執行了': (h, effect) => (effect(), reply({}, 500)),
};
const FLOWS = {
  threads: async (h) => ({
    ...threads,
    images: await Promise.all(
      [0, 1].map(async (i) => ({
        url: await h.upload(png(1080, 1080, i)),
        alt: 'a',
      })),
    ),
  }),
  instagram: (h) => ig(h, 2),
  x: async (h) => ({
    ...tweet,
    images: [{ url: await h.upload(png(1080, 1080)), alt: 'a' }],
  }),
};
for (const [platform, make] of Object.entries(FLOWS))
  for (const [name, fault] of Object.entries(FAULTS))
    test(`${platform} 每一步都遇過「${name}」：最後都收得了尾，而且沒有多發`, async () => {
      for (let n = 0, total = 1; n < total; n++)
        await scenario(async (h) => {
          const content = await make(h);
          let hit = null;
          h.platforms.hook = (c, effect) => {
            if (c.n !== n) return null;
            hit = c.name;
            return fault(h, effect);
          };
          const r = await h.publish(content);
          await h.drain();
          total = Math.max(total, Math.min(h.platforms.calls.length, 40));
          if (!hit) return;
          const job = await h.job(r.job.id);
          const count = mains(h, platform).length;
          const where = `第 ${n} 次呼叫 ${hit}：${job.status} ${job.error || ''}`;
          const lostTweet =
            platform === 'x' &&
            /POST .*\/2\/tweets/.test(hit) &&
            !/執行了|執行後/.test(name);
          assert.equal(job.status, lostTweet ? 'needs_check' : 'done', where);
          assert.equal(count, lostTweet ? 0 : 1, where);
          if (platform === 'threads') assert.equal(replies(h).length, 1, where);
        })();
    });
