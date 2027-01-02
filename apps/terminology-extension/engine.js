// Also loaded as a classic content script in the isolated extension world.
function createMatcher(rules) {
  const byWord = new Map(rules.map((rule) => [rule.from, rule]));
  // A table of first characters, then only the few words sharing that first
  // character: one regex of two thousand words would try every one of them at
  // every position of the page.
  const heads = new Uint8Array(65536);
  const byHead = new Map();
  for (const word of [...byWord.keys()].sort((a, b) => b.length - a.length)) {
    const head = word.charCodeAt(0);
    heads[head] = 1;
    if (!byHead.has(head)) byHead.set(head, []);
    byHead.get(head).push(word);
  }
  const wordAt = (text, i) => {
    if (heads[text.charCodeAt(i)])
      for (const word of byHead.get(text.charCodeAt(i)))
        if (text.startsWith(word, i)) return word;
  };
  // Leftmost, longest, non-overlapping: the same hits the old single regex gave.
  function* matches(text) {
    for (let i = 0; i < text.length; ) {
      const word = wordAt(text, i);
      if (word) yield [i, word];
      i += word ? word.length : 1;
    }
  }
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
  const find = (text, before = '', after = '') => {
    const hits = [];
    for (const [start, word] of matches(text)) {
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
  return Object.assign(find, {
    test(text) {
      for (let i = 0; i < text.length; i++) if (wordAt(text, i)) return true;
      return false;
    },
  });
}
if (typeof module !== 'undefined') module.exports = createMatcher;
