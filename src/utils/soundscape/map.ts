/**
 * map.ts — 聲景地圖的底圖（建置時產生的 SVG 路徑與投影）。
 *
 * 形狀全部來自站內的 public/assets/geo/taiwan-country.topo.json（22 縣市，MIT，授權說明在
 * /taiwan-shape），建置時解開、用 d3-geo 投影，不手繪任何台灣形狀，也不接外部圖磚。
 * 解 TopoJSON 的做法跟 src/components/elections/CountyMap.astro 相同；版面不同：這裡主圖
 * 只取本島、澎湖、綠島、蘭嶼一帶，本島才夠大；連江、金門（含烏坵）、釣魚臺列嶼各有一格插圖。
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { geoArea, geoCentroid, geoMercator, geoPath } from 'd3';

type Pt = [number, number];
type Geometry = { type: 'MultiPolygon'; coordinates: Pt[][][] };
type Topo = {
  transform: { scale: Pt; translate: Pt };
  arcs: Pt[][];
  objects: {
    map: {
      geometries: {
        type: 'Polygon' | 'MultiPolygon';
        arcs: any[];
        properties: { name: string };
      }[];
    };
  };
};

export const MAP_W = 420;
export const MAP_H = 552;

type FrameId = 'main' | 'lienchiang' | 'kinmen' | 'diaoyutai';
type Box = readonly [x: number, y: number, w: number, h: number];
/** 插圖格的位置：台灣海峽北段與東部外海的空白處。 */
const INSETS: { id: Exclude<FrameId, 'main'>; box: Box }[] = [
  { id: 'lienchiang', box: [6, 6, 132, 104] },
  { id: 'kinmen', box: [6, 118, 132, 76] },
  { id: 'diaoyutai', box: [336, 250, 78, 70] },
];
/** 主圖的經緯度範圍（本島、澎湖、綠島、蘭嶼）。 */
const MAIN: [Pt, Pt] = [
  [119.22, 21.84],
  [122.08, 25.36],
];
const EAST_OF = 122.5; // 宜蘭縣在這條經線以東的部分是釣魚臺列嶼

const points = (coordinates: Pt[]) =>
  ({ type: 'MultiPoint', coordinates }) as never;
const mp = (coordinates: Pt[][][]) =>
  ({ type: 'MultiPolygon', coordinates }) as never;

function readCounties(): Map<string, Geometry> {
  const topo: Topo = JSON.parse(
    readFileSync(
      join(process.cwd(), 'public/assets/geo/taiwan-country.topo.json'),
      'utf8',
    ),
  );
  const {
    scale: [sx, sy],
    translate: [tx, ty],
  } = topo.transform;
  const arcs = topo.arcs.map((arc) => {
    let x = 0;
    let y = 0;
    return arc.map(([dx, dy]): Pt => {
      x += dx;
      y += dy;
      return [x * sx + tx, y * sy + ty];
    });
  });
  const ring = (ids: number[]): Pt[] =>
    ids.flatMap((i, k) => {
      const pts = i >= 0 ? arcs[i] : [...arcs[~i]].reverse();
      return k === 0 ? pts : pts.slice(1);
    });
  const out = new Map<string, Geometry>();
  for (const g of topo.objects.map.geometries) {
    const polys: number[][][] = g.type === 'Polygon' ? [g.arcs] : g.arcs;
    const coordinates = polys.map((p) => {
      const rings = p.map(ring);
      // d3-geo 把順時針當外環；繞向相反時面積會變成整顆地球減掉這塊
      return geoArea(mp([rings])) > 2 * Math.PI
        ? rings.map((r) => r.reverse())
        : rings;
    });
    out.set(g.properties.name, { type: 'MultiPolygon', coordinates });
  }
  return out;
}

function build() {
  const counties = readCounties();
  const isEast = (poly: Pt[][]) => poly[0][0][0] > EAST_OF;
  const split = (name: string, east: boolean) =>
    counties.get(name)!.coordinates.filter((p) => isEast(p) === east);

  const insetGeo: Record<string, Pt[][][]> = {
    lienchiang: counties.get('連江縣')!.coordinates,
    kinmen: counties.get('金門縣')!.coordinates,
    diaoyutai: split('宜蘭縣', true),
  };
  const proj = {
    main: geoMercator().fitExtent(
      [
        [4, 4],
        [MAP_W - 4, MAP_H - 4],
      ],
      points(MAIN),
    ),
  } as Record<FrameId, ReturnType<typeof geoMercator>>;
  for (const {
    id,
    box: [x, y, w, h],
  } of INSETS) {
    const single = id === 'diaoyutai';
    proj[id] = geoMercator().fitExtent(
      [
        [x + (single ? 26 : 12), y + (single ? 34 : 26)],
        [x + w - (single ? 26 : 12), y + h - (single ? 14 : 12)],
      ],
      mp(insetGeo[id]),
    );
  }

  const shapes: { county: string; frame: FrameId; d: string }[] = [];
  const centers = new Map<string, { x: number; y: number }>();
  for (const [county] of counties) {
    const frame: FrameId =
      county === '連江縣'
        ? 'lienchiang'
        : county === '金門縣'
          ? 'kinmen'
          : 'main';
    const near = split(county, false);
    shapes.push({
      county,
      frame,
      d: geoPath(proj[frame]).digits(1)(mp(near)) ?? '',
    });
    const biggest = [...near].sort(
      (a, b) => geoArea(mp([b])) - geoArea(mp([a])),
    )[0];
    const [x, y] = proj[frame](geoCentroid(mp([biggest])))!;
    centers.set(county, { x, y });
  }
  shapes.push({
    county: '宜蘭縣',
    frame: 'diaoyutai',
    d: geoPath(proj.diaoyutai).digits(1)(mp(insetGeo.diaoyutai)) ?? '',
  });
  return { shapes, centers, proj };
}

const base = build();
export const mapShapes = base.shapes;
export const mapInsets = INSETS;

const pct = ({ x, y }: { x: number; y: number }) => ({
  x: Number(((x / MAP_W) * 100).toFixed(2)),
  y: Number(((y / MAP_H) * 100).toFixed(2)),
});

/**
 * 一個聲音在地圖上的位置（畫布百分比）。
 *   point  有座標（exact 或 approx）
 *   county 只知道縣市：放在縣市中間，另一種記號
 *   null   沒有地點，或座標落在圖外（清單照樣列出）
 */
export function locate(s: {
  lat: number | null;
  lng: number | null;
  county: string | null;
  locationPrecision: string;
}): { kind: 'point' | 'county'; x: number; y: number } | null {
  if (
    typeof s.lat === 'number' &&
    typeof s.lng === 'number' &&
    (s.locationPrecision === 'exact' || s.locationPrecision === 'approx')
  ) {
    const frame: FrameId =
      s.lng > EAST_OF
        ? 'diaoyutai'
        : s.county === '連江縣' || (s.lat > 25.9 && s.lng < 121)
          ? 'lienchiang'
          : s.county === '金門縣' || s.lng < 119
            ? 'kinmen'
            : 'main';
    const p = base.proj[frame]([s.lng, s.lat]);
    const [x0, y0, w, h] =
      frame === 'main'
        ? ([0, 0, MAP_W, MAP_H] as Box)
        : INSETS.find((i) => i.id === frame)!.box;
    if (p && p[0] >= x0 && p[0] <= x0 + w && p[1] >= y0 && p[1] <= y0 + h)
      return { kind: 'point', ...pct({ x: p[0], y: p[1] }) };
  }
  const c = s.county ? base.centers.get(s.county) : undefined;
  return c ? { kind: 'county', ...pct(c) } : null;
}
