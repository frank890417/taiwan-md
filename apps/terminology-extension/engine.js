// Also loaded as a classic content script in the isolated extension world.
function createMatcher(rules) {
  const byWord = new Map(rules.map((rule) => [rule.from, rule]));
  const words = [...byWord.keys()].sort((a, b) => b.length - a.length);
  if (!words.length) return () => [];
  const pattern = new RegExp(
    words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
    'gu',
  );
  return (text, before = '', after = '') => {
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
      // Preserve explicit regional glosses, e.g. 「香港譯軟件」.
      const gloss =
        /(?:譯|稱|叫|用語|簡稱)(?:作|為)?[「『：\s]*$/u.test(left) ||
        (word === '視頻' && left.endsWith('抖音短'));
      hits.push({ start, end, rule, replace: rule.replace && !gloss });
    }
    return hits;
  };
}
if (typeof module !== 'undefined') module.exports = createMatcher;
