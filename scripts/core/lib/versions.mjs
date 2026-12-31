// 圖卡版本登記表共用的小工具：解析「v2」「2,4」「all」、列出版本。
// 方圖（scripts/tools/lib/spore-versions.mjs）與文章預覽圖（./og-versions.mjs）共用。

/** 沒給就是預設版；認不得的編號丟錯並附上清單。 */
export function parseVersionArg(versions, fallback, arg) {
  if (!arg) return [fallback];
  if (arg === 'all') return Object.keys(versions);
  const ids = arg.split(',').map((x) => `v${x.trim().replace(/^v/i, '')}`);
  const bad = ids.filter((id) => !Object.hasOwn(versions, id));
  if (bad.length)
    throw new Error(
      `沒有這個版本：${bad.join('、')}\n${versionList(versions, fallback)}`,
    );
  return [...new Set(ids)];
}

export const versionList = (versions, fallback) =>
  Object.entries(versions)
    .map(([id, v]) => `  ${id}  ${v.label}${id === fallback ? '（預設）' : ''}`)
    .join('\n');
