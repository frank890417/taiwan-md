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
  type ChapterCard,
  type FactMap,
  type RenderResult,
  type TravelFact,
  type TravelWidget,
  type VisaFree,
} from './render-core';
import visaFreeData from '../../data/travel/visa-free.json';
import climateData from '../../data/travel/climate.json';
import transitData from '../../data/travel/transit.json';
import { icons, iconSvg } from '../../icons/taiwan-icons.mjs';

const visaFree = visaFreeData as unknown as VisaFree;

export { isRenderable, renderFactList, travelStrings };
export type { FactMap, RenderResult, TravelFact, ChapterCard };

// widgets/*.ts 每個 export default（或具名 widget）一個 { kind, render, clientScript? }，自動收進來。
// glob 放在這裡而不是 render-core，是為了讓 render-core 維持 node 可直接載入。
const widgetModules = import.meta.glob('./widgets/*.ts', {
  eager: true,
}) as Record<string, any>;
const widgets: TravelWidget[] = Object.values(widgetModules)
  .flatMap((m) => [m.default, m.widget].filter(Boolean))
  .filter(
    (w) => w && typeof w.kind === 'string' && typeof w.render === 'function',
  );

function icon(name: string, label?: string): string {
  return name in icons ? iconSvg(name, label ?? '') : '';
}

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

export function renderTravelHtml(
  html: string,
  lang: string,
  chapters: ChapterCard[] = [],
): RenderResult {
  return renderCore(html, lang, byId, {
    visa: visaFree,
    climate: climateData,
    transit: transitData,
    widgets,
    icon,
    chapters,
  });
}
