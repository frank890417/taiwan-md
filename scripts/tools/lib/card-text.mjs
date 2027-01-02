// 孢子圖（方圖與 IG 輪播）共用的文字處理：斷詞、斷行、分出「主題」與「鉤子」。
// 斷行演算法用文章分享圖那一支（generate-article-og.mjs 的 breakLines），這裡只換斷詞。
import { breakLines, splitTitle } from '../../core/generate-article-og.mjs';

const seg = new Intl.Segmenter('zh-TW', { granularity: 'word' });
const HAN1 = /^\p{Script=Han}$/u;
// 單獨成詞的虛字與常用單字動詞：它們旁邊可以斷
const FREE = new Set(
  '的了是在有和與及也都就才還又再把被讓給對從到於以為而但或卻很更最不沒會能要可想我你他她它這那個並則之所其向往跟等用靠做說叫去來過著'.split(
    '',
  ),
);

const cache = new Map();
/** ICU 詞界，再把拆碎的人名、數字與量詞黏回去。接起來一定等於原字串。 */
export function phrases(s) {
  if (cache.has(s)) return cache.get(s);
  const out = [];
  for (const { segment: w } of seg.segment(s)) {
    const prev = out[out.length - 1];
    const single = HAN1.test(w) && !FREE.has(w);
    const glue =
      prev !== undefined &&
      // 林／軒／竹
      ((single && prev.single && [...prev.text].length < 3 && prev.han) ||
        // 618／天、2025 ／年
        (/[\d０-９]\s?$/.test(prev.text) &&
          /^[\p{Script=Han}%]/u.test(w) &&
          [...w].length <= 2) ||
        // 二十／七萬
        (/[一二三四五六七八九十百千萬億兩]$/.test(prev.text) &&
          /^[一二三四五六七八九十百千萬億]/.test(w)) ||
        // 四百／年
        (/[一二三四五六七八九十百千萬億兩]$/.test(prev.text) &&
          /^[年月日天億萬元歲次家]/.test(w) &&
          [...w].length <= 2) ||
        // 的、了、嗎跟著前面的詞，不站在行首
        (/^[的了著嗎呢吧們]$/.test(w) &&
          /[\p{L}\p{N}」』》〉]$/u.test(prev.text)) ||
        // 第／618
        (/^第$/.test(prev.text) && /^\s?\d/.test(w)) ||
        // 2080／-／2099
        (/^[-–~～]$/.test(w) && /\d$/.test(prev.text)) ||
        (/^\d/.test(w) && /\d[-–~～]$/.test(prev.text)) ||
        // 約／二十七萬
        (prev.text === '約' && /^[\s\d一二三四五六七八九十百千萬兩]/.test(w)));
    // 「618 」後面的空白也跟著數字走，下一個字才黏得到
    if (glue || (prev && /^\s+$/.test(w) && /\d$/.test(prev.text))) {
      prev.text += w;
      prev.han = prev.han && single;
    } else out.push({ text: w, single, han: single });
  }
  if (cache.size > 200) cache.clear(); // 同一篇會用不同字級問很多次
  cache.set(
    s,
    out.map((x) => x.text),
  );
  return cache.get(s);
}

/** 斷成最少行、行寬平均、只斷在詞界。width 回傳 em，max 也是 em。 */
export const wrap = (s, width, max, limit) =>
  breakLines(s, 'zh-TW', width, max, limit, phrases);

/**
 * 標題斷行的第二種候選：每個逗號、頓號後面一定換行，太長的子句再照詞界斷。
 * 念起來跟說話的停頓一樣；行數剛好等於 n 才回傳。
 */
export function wrapClauses(s, width, max, n) {
  const clauses = s.match(/[^，；：。！？、]+[，；：。！？、」』》〉）]*/gu);
  if (!clauses || clauses.length < 2 || clauses.join('') !== s) return null;
  const lines = [];
  for (const c of clauses) {
    const l = wrap(c.trim(), width, max, n);
    if (!l) return null;
    lines.push(...l);
  }
  // 「讓張懸，」這種兩三個字就獨立一行的不算
  if (lines.length !== n || lines.some((l) => width(l) < 3.5)) return null;
  return lines;
}

const NO_START = /^[\s，。、；：！？」』》〉）…—,.;:!?)\]”·]/;
const NO_END = /[「『《〈（(“]$/;

/** 內文斷行：每行盡量排滿，只斷在詞界；最後一行太短就整段收窄一點，不留孤字。 */
export function fill(s, width, max, limit) {
  const t = [];
  for (const w of phrases(s))
    if (t.length && (NO_START.test(w) || NO_END.test(t[t.length - 1])))
      t[t.length - 1] += w;
    else t.push(w);
  const run = (m) => {
    const lines = [''];
    for (const w of t) {
      const cur = lines[lines.length - 1];
      if (cur && width((cur + w).trimEnd()) > m) lines.push(w.trimStart());
      else lines[lines.length - 1] = cur + w;
    }
    return lines.map((x) => x.trim());
  };
  const base = run(max);
  if (base.length > limit) return null;
  if (base.some((l) => width(l) > max)) return null; // 有詞比一行還長
  // 行數不變的前提下試幾種寬度，挑右邊最整齊的；最後一行不到五個字的不要
  let best = base;
  let least = Infinity;
  if (base.length > 1)
    for (let m = max; m > max * 0.88; m -= 0.25) {
      const l = run(m);
      if (l.length > base.length) break;
      if (width(l[l.length - 1]) < 5) continue;
      const w = l.slice(0, -1).map(width);
      const gap = Math.max(...w) - Math.min(...w);
      if (gap < least - 0.01) [best, least] = [l, gap];
    }
  return best;
}

/**
 * 標題拆成主題與鉤子，分隔符號留在前半的尾巴，接起來一個字都不少。
 * 第一段是主題、當大字，第二段是鉤子、當副標（哲宇 2026-12-28：
 * 主題縮小反而看不清楚）。hook 指的是當大字的那一段，永遠是 0。
 *   台灣的跨年：｜…… → 「台灣的跨年」大字
 *   國安基金：｜停止護盤那天，股票往往還抱在手上 → 「國安基金」大字
 */
export function titleParts(title) {
  const t = String(title).trim();
  const [a, b] = splitTitle(t);
  if (!b) return { parts: [t], hook: 0 };
  const cut = t.length - b.length;
  return {
    parts: [t.slice(0, cut).trimEnd(), b],
    hook: 0, // 主題是大標、鉤子是副標（哲宇 2026-12-28：主題縮小反而看不清楚）
  };
}

/** 排版後的字接起來要逐字等於原文；只忽略斷行吃掉的空白。 */
export const sameText = (a, b) =>
  a.replace(/\s+/g, '') === b.replace(/\s+/g, '');

const TAG = /(<[^>]+>)/;
/** 給瀏覽器自己換行用：在詞界插 <wbr>，配 word-break:keep-all。標籤原樣保留。 */
export const soft = (html) =>
  String(html ?? '')
    .split(TAG)
    .map((part) => {
      if (TAG.test(part)) return part;
      const t = [];
      for (const w of phrases(part))
        if (t.length && (NO_START.test(w) || NO_END.test(t[t.length - 1])))
          t[t.length - 1] += w;
        else t.push(w);
      // 「57 公里」中間的空白、「2080-2099」的連字號，瀏覽器本來會在那裡換行
      return t
        .map((w) =>
          w
            .replace(/(?<=\S) (?=\S)/g, '\u00a0')
            .replace(/(\d-)(?=\d)/g, '$1\u2060')
            .replace(/(?<=\S)([—→]+)/g, '\u2060$1'),
        )
        .join('<wbr>');
    })
    .join('');
