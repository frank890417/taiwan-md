/**
 * facts.ts — 讀 src/data/travel/facts/*.json（旅遊手冊事實條目）。
 * 渲染的純函式在 render-core.ts，這裡把它們一起轉出，並提供讀檔。
 * facts 資料夾沒有任何檔時回傳空，頁面照樣能 build。
 */
import {
  isRenderable,
  renderFactList,
  renderTravelHtml as renderCore,
  travelStrings,
  type FactMap,
  type RenderResult,
  type TravelFact,
  type VisaFree,
} from './render-core';
import visaFreeData from '../../data/travel/visa-free.json';

const visaFree = visaFreeData as unknown as VisaFree;

export { isRenderable, renderFactList, travelStrings };
export type { FactMap, RenderResult, TravelFact };

const modules = import.meta.glob('../../data/travel/facts/*.json', {
  eager: true,
}) as Record<string, any>;

interface Loaded {
  chapter: string;
  facts: TravelFact[];
}

const files: Loaded[] = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, m]) => {
    const d = (m && (m.default ?? m)) as any;
    const chapter =
      d?.chapter ??
      path
        .split('/')
        .pop()!
        .replace(/\.json$/, '');
    return {
      chapter: String(chapter),
      facts: Array.isArray(d?.facts) ? (d.facts as TravelFact[]) : [],
    };
  });

const byId: FactMap = {};
for (const f of files) for (const x of f.facts) if (x?.id) byId[x.id] = x;

export function getFact(id: string): TravelFact | undefined {
  return byId[id];
}

/** 全部事實（依檔案與檔內順序）；給章名就只回該章。 */
export function getFacts(chapter?: string): TravelFact[] {
  return files
    .filter((f) => !chapter || f.chapter === chapter)
    .flatMap((f) => f.facts);
}

export function renderTravelHtml(html: string, lang: string): RenderResult {
  return renderCore(html, lang, byId, visaFree);
}

/** 單章可渲染事實的卡片清單（依檔案順序）。 */
export function renderChapterFacts(
  chapter: string,
  lang: string,
): RenderResult {
  const ids = getFacts(chapter)
    .filter(isRenderable)
    .map((f) => f.id);
  return renderFactList(ids, lang, byId);
}
