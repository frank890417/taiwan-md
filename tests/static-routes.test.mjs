// node --experimental-strip-types --test tests/static-routes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (specifier.endsWith('.json'))
      return {
        ...next(specifier, context),
        importAttributes: { type: 'json' },
      };
    try {
      return next(specifier, context);
    } catch (error) {
      if (error.code !== 'ERR_MODULE_NOT_FOUND' || !specifier.startsWith('.'))
        throw error;
      return next(specifier + '.ts', context);
    }
  },
});
const { staticPageExists } = await import('../src/utils/staticRoutes.ts');
hooks.deregister();

// 2026-12-29：/terminology/extension/ 與 /terminology/extension/privacy/ 只有中文。
// 英文有 /en/terminology/[id]，舊版把資料夾名 extension 當成詞條 id，
// 替兩頁宣告了不存在的英文 hreflang，postbuild 的 URL 契約對賬 dead 2。
test('zh 的靜態資料夾不會被別的語言的動態頁當參數吃掉', () => {
  assert.equal(staticPageExists('zh-TW', '/terminology/extension'), true);
  assert.equal(
    staticPageExists('zh-TW', '/terminology/extension/privacy'),
    true,
  );
  assert.equal(staticPageExists('en', '/terminology/extension'), false);
  assert.equal(staticPageExists('en', '/terminology/extension/privacy'), false);
});

test('同一層的真參數照樣放行', () => {
  // 英文詞條頁與轉換器：一個是動態 [id]、一個是兩邊都有的靜態頁
  assert.equal(staticPageExists('en', '/terminology/server'), true);
  assert.equal(staticPageExists('en', '/terminology/converter'), true);
  assert.equal(staticPageExists('en', '/terminology'), true);
  // zh 有、英文沒翻的單頁（舊規則）
  assert.equal(staticPageExists('en', '/terminology/quiz'), false);
});
