// Also loaded as a classic content script in the isolated extension world.
function createMatcher(rules) {
  const byWord = new Map(rules.map((rule) => [rule.from, rule]));
  const words = [...byWord.keys()].sort((a, b) => b.length - a.length);
  if (!words.length) return Object.assign(() => [], { test: () => false });
  const pattern = new RegExp(
    words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
    'gu',
  );
  // Dictionary segmentation rejects accidental words such as 收[視頻]率.
  const segmenter = new Intl.Segmenter('zh-Hant', { granularity: 'word' });
  function splitsWord(context, start, end) {
    const parts = segmenter.segment(context);
    const first = parts.containing(start);
    const last = parts.containing(end - 1);
    return (
      (first.index < start && first.index + first.segment.length < end) ||
      (last.index > start && last.index + last.segment.length > end)
    );
  }
  const quick = new RegExp(pattern.source, 'u');
  const find = (text, before = '', after = '') => {
    const hits = [];
    for (const { index: start, 0: word } of text.matchAll(pattern)) {
      const rule = byWord.get(word);
      const end = start + word.length;
      const left =
        before.slice(-32) + text.slice(Math.max(0, start - 32), start);
      const right = text.slice(end, end + 32) + after.slice(0, 32);
      const context = left + word + right;
      // Exceptions apply only at this occurrence, including partial overlaps.
      if (
        rule.exceptions.some((s) => {
          const at = context.indexOf(
            s,
            Math.max(0, left.length - s.length + 1),
          );
          return at >= 0 && at < left.length + word.length;
        })
      )
        continue;
      if (
        !rule.solid &&
        splitsWord(context, left.length, left.length + word.length)
      )
        continue;
      // Preserve explicit regional glosses, e.g. 「香港譯軟件」.
      const gloss =
        /(?:譯|稱|叫|用語|簡稱)(?:作|為)?[「『：\s]*$/u.test(left) ||
        (word === '視頻' && left.endsWith('抖音短'));
      hits.push({ start, end, rule, replace: rule.replace && !gloss });
    }
    return hits;
  };
  // Cheap check first: most text nodes on a page contain none of the words.
  return Object.assign(find, { test: (text) => quick.test(text) });
}
if (typeof module !== 'undefined') module.exports = createMatcher;
