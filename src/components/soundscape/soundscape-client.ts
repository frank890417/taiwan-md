/**
 * soundscape-client.ts — 聲景頁的瀏覽器端：切換看法、篩選、地圖記號、時辰、播放器。
 *
 * 資料全部讀 SoundCard 上的 data-*；清單只有一份，切換看法是把同一批卡片重新分組。
 * 全頁共用一個 Audio 物件，按了播放才給它網址，所以沒按之前不會有任何音檔請求。
 */

type T = Record<
  | 'markerPlay'
  | 'markerPlayApprox'
  | 'markerCluster'
  | 'markerCounty'
  | 'hourItem'
  | 'hourUnknown'
  | 'noPlace'
  | 'showing'
  | 'play'
  | 'pause'
  | 'seek'
  | 'seekValue'
  | 'queueAt'
  | 'loadError'
  | 'copyLink'
  | 'copied'
  | 'copyFailed',
  string
> & { bands: string[] };

interface Card {
  id: string;
  el: HTMLElement;
  title: string;
  src?: string;
  embed?: string;
  file: string;
  cat: string;
  county: string;
  hour: number | null;
  time: string;
  duration: number;
  /** 地圖上的位置（畫布百分比）；沒有地點就沒有 pin */
  x: number;
  y: number;
  pin?: string;
}

type View = 'map' | 'hours' | 'sets' | 'cats';

const root = document.querySelector<HTMLElement>('.soundscape-page');
if (root) start(root);

function start(page: HTMLElement) {
  const t: T = JSON.parse(page.dataset.text!);
  const $ = <E extends HTMLElement = HTMLElement>(sel: string) =>
    page.querySelector<E>(sel);
  const $$ = <E extends HTMLElement = HTMLElement>(sel: string) => [
    ...page.querySelectorAll<E>(sel),
  ];
  const fill = (s: string, v: Record<string, string | number>) =>
    s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const cards: Card[] = $$('.ss-sound').map((el) => {
    const d = el.dataset;
    return {
      id: d.id!,
      el,
      title: el.querySelector('.ss-sound-title')!.textContent!.trim(),
      src: d.src,
      embed: d.embed,
      file: d.file ?? '',
      cat: d.cat!,
      county: d.county ?? '',
      hour: d.hour ? Number(d.hour) : null,
      time: d.time ?? '',
      duration: Number(d.duration) || 0,
      x: Number(d.x),
      y: Number(d.y),
      pin: d.pin,
    };
  });
  const byId = new Map(cards.map((c) => [c.id, c]));

  // ── 看法與篩選 ────────────────────────────────────────────────
  const main = $('[data-main]')!;
  const groupsEl = $('[data-groups]')!;
  const status = $('[data-status]')!;
  const reset = $<HTMLButtonElement>('[data-reset]')!;
  const catSel = $<HTMLSelectElement>('[data-filter="cat"]')!;
  const countySel = $<HTMLSelectElement>('[data-filter="county"]')!;
  const optionText = (sel: HTMLSelectElement) =>
    new Map([...sel.options].map((o) => [o.value, o.text]));
  const catName = optionText(catSel);
  const countyName = optionText(countySel);

  let view: View = 'map';
  let hour: number | null = null;
  /** 地圖上點了一團記號：只看那幾個 */
  let area: Set<string> | null = null;

  const BAND_START = [0, 5, 8, 12, 17, 19];
  const bandOf = (h: number) => BAND_START.findLastIndex((b) => h >= b);

  const matches = (c: Card) =>
    (!catSel.value || c.cat === catSel.value) &&
    (!countySel.value || c.county === countySel.value);
  const visible = (c: Card) =>
    matches(c) &&
    (view !== 'map' || !area || area.has(c.id)) &&
    (view !== 'hours' || hour === null || c.hour === hour);

  /** 現在這個看法怎麼分組：[標題, 卡片][] */
  function grouping(): [string, Card[]][] {
    const list = cards.filter(visible);
    const by = (keys: (string | number)[], key: (c: Card) => string | number) =>
      keys.map((k) => list.filter((c) => key(c) === k));
    if (view === 'cats') {
      const keys = [...catName.keys()].filter(Boolean);
      return by(keys, (c) => c.cat).map((l, i) => [catName.get(keys[i])!, l]);
    }
    if (view === 'hours') {
      list.sort((a, b) => a.time.localeCompare(b.time));
      const rows = by([0, 1, 2, 3, 4, 5], (c) =>
        c.hour === null ? -1 : bandOf(c.hour),
      );
      return [
        ...rows.map((l, i): [string, Card[]] => [t.bands[i], l]),
        [t.hourUnknown, list.filter((c) => c.hour === null)],
      ];
    }
    const keys = [...countyName.keys()].filter(Boolean);
    return [
      ...by(keys, (c) => c.county).map((l, i): [string, Card[]] => [
        countyName.get(keys[i])!,
        l,
      ]),
      [t.noPlace, list.filter((c) => !countyName.has(c.county) || !c.county)],
    ];
  }

  /** 清單現在的順序，按播放時就是待播的順序 */
  let order: string[] = [];

  function render() {
    const groups = grouping().filter(([, l]) => l.length > 0);
    order = groups.flatMap(([, l]) => l.map((c) => c.id));
    groupsEl.replaceChildren(
      ...groups.map(([label, list]) => {
        const sec = document.createElement('section');
        sec.className = 'ss-group';
        const h = document.createElement('h2');
        h.textContent = label;
        const ul = document.createElement('ul');
        ul.append(...list.map((c) => c.el));
        sec.append(h, ul);
        return sec;
      }),
    );
    status.textContent = fill(t.showing, { n: order.length });
    $('[data-none]')!.hidden = order.length > 0;
    reset.hidden = !(
      catSel.value ||
      countySel.value ||
      (view === 'map' && area) ||
      (view === 'hours' && hour !== null)
    );
    drawMarkers();
    drawClock();
  }

  function setView(next: View, updateUrl = true) {
    view = next;
    main.dataset.current = next;
    $$('[data-view]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.view === next)),
    );
    $$('[data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== next));
    $('[data-listwrap]')!.hidden = next === 'sets';
    $('[data-filters]')!.hidden = next === 'sets';
    if (updateUrl) {
      const url = new URL(location.href);
      if (next === 'map') url.searchParams.delete('view');
      else url.searchParams.set('view', next);
      url.hash = '';
      history.replaceState(history.state, '', url);
    }
    render();
  }

  function clearFilters() {
    catSel.value = '';
    countySel.value = '';
    hour = null;
    zoomTo(null);
  }

  $$('[data-view]').forEach((b) =>
    b.addEventListener('click', () => setView(b.dataset.view as View)),
  );
  catSel.addEventListener('change', () => {
    area = null;
    render();
  });
  countySel.addEventListener('change', () => {
    zoomToCounty(countySel.value);
    render();
  });
  reset.addEventListener('click', () => {
    clearFilters();
    render();
    // 按鈕自己會消失，焦點留在原來的地方附近
    $<HTMLButtonElement>(`[data-view="${view}"]`)?.focus();
  });

  // ── 地圖 ──────────────────────────────────────────────────────
  const canvas = $('[data-map]')!;
  const zoomLayer = $('[data-map-zoom]')!;
  const markers = $('[data-markers]')!;
  const zoomOut = $<HTMLButtonElement>('[data-zoomout]')!;
  const svg = zoomLayer.querySelector('svg')!;
  /** 目前看的範圍：左上角（百分比）與倍率 */
  let zoom = { x: 0, y: 0, k: 1 };

  type Box = { x: number; y: number; w: number; h: number };
  function zoomTo(box: Box | null) {
    if (!box) {
      area = null;
      zoom = { x: 0, y: 0, k: 1 };
    } else {
      const k = Math.max(1, Math.min(9, 74 / Math.max(box.w, box.h, 0.01)));
      const at = (from: number, size: number) =>
        Math.min(100 - 100 / k, Math.max(0, from + size / 2 - 50 / k));
      zoom = { x: at(box.x, box.w), y: at(box.y, box.h), k };
    }
    zoomLayer.style.transform = `scale(${zoom.k}) translate(${-zoom.x}%, ${-zoom.y}%)`;
    canvas.classList.toggle('is-zoomed', zoom.k > 1);
    zoomOut.hidden = zoom.k === 1;
  }

  function zoomToCounty(county: string) {
    area = null;
    const shape = [
      ...svg.querySelectorAll<SVGPathElement>('[data-county-shape]'),
    ].find((p) => p.dataset.countyShape === county);
    if (!shape || view !== 'map') return zoomTo(null);
    const { width: W, height: H } = svg.viewBox.baseVal;
    const b = shape.getBBox();
    zoomTo({
      x: (b.x / W) * 100,
      y: (b.y / H) * 100,
      w: (b.width / W) * 100,
      h: (b.height / H) * 100,
    });
  }

  interface Pin {
    x: number;
    y: number;
    county: string;
    isCounty: boolean;
    list: Card[];
  }

  function drawMarkers() {
    if (view !== 'map') return;
    const { width: W, height: H } = canvas.getBoundingClientRect();
    if (!W) return;
    const pins: Pin[] = [];
    const pool = cards.filter((c) => c.pin && matches(c));
    for (const c of pool.filter((c) => c.pin !== 'county')) {
      const x = ((c.x - zoom.x) / 100) * zoom.k * W;
      const y = ((c.y - zoom.y) / 100) * zoom.k * H;
      if (x < 0 || y < 0 || x > W || y > H) continue;
      const near = pins.find((p) => Math.hypot(p.x - x, p.y - y) < 34);
      if (near) near.list.push(c);
      else pins.push({ x, y, county: '', isCounty: false, list: [c] });
    }
    // 只知道縣市的：每個縣市一個記號，避開已經在那裡的圓點
    const counties = new Map<string, Card[]>();
    for (const c of pool.filter((c) => c.pin === 'county'))
      counties.set(c.county, [...(counties.get(c.county) ?? []), c]);
    for (const [county, list] of counties) {
      let x = ((list[0].x - zoom.x) / 100) * zoom.k * W;
      let y = ((list[0].y - zoom.y) / 100) * zoom.k * H;
      if (x < 0 || y < 0 || x > W || y > H) continue;
      const free = (px: number, py: number) =>
        px > 14 &&
        py > 14 &&
        px < W - 14 &&
        py < H - 14 &&
        pins.every((p) => Math.hypot(p.x - px, p.y - py) >= 30);
      const ring = [0, 16, 24, 32, 40, 48, 60, 72].flatMap((r) =>
        Array.from({ length: 16 }, (_, i) => [
          x + r * Math.cos((i * Math.PI) / 8),
          y + r * Math.sin((i * Math.PI) / 8),
        ]),
      );
      [x, y] = ring.find(([px, py]) => free(px, py)) ?? [x, y];
      pins.push({ x, y, county, isCounty: true, list });
    }
    pins.sort((a, b) => a.y - b.y || a.x - b.x);
    markers.replaceChildren(
      ...pins.map((p) => {
        const one = p.list.length === 1 ? p.list[0] : null;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ss-marker';
        b.style.left = `${p.x}px`;
        b.style.top = `${p.y}px`;
        b.dataset.ids = p.list.map((c) => c.id).join(' ');
        b.classList.toggle('is-county', p.isCounty);
        b.classList.toggle('is-many', !one);
        b.classList.toggle(
          'is-approx',
          !p.isCounty && p.list.every((c) => c.pin === 'approx'),
        );
        const dot = document.createElement('span');
        dot.textContent = one && !p.isCounty ? '' : String(p.list.length);
        b.append(dot);
        const label = p.isCounty
          ? fill(t.markerCounty, {
              county: countyName.get(p.county) ?? '',
              n: p.list.length,
            })
          : one
            ? fill(one.pin === 'approx' ? t.markerPlayApprox : t.markerPlay, {
                title: one.title,
              })
            : fill(t.markerCluster, { n: p.list.length });
        b.setAttribute('aria-label', label);
        b.title = label;
        b.addEventListener('click', () => {
          if (one && !p.isCounty) {
            toggle(one.id);
            return;
          }
          openPin(p);
        });
        return b;
      }),
    );
    markPlaying();
  }

  function openPin(p: Pin) {
    if (!p.isCounty) {
      const xs = p.list.map((c) => c.x);
      const ys = p.list.map((c) => c.y);
      const x = Math.min(...xs);
      const y = Math.min(...ys);
      const w = Math.max(...xs) - x;
      const h = Math.max(...ys) - y;
      // 都在同一點的話放大也分不開，只篩清單
      if (Math.max(w, h) > 0.5 && zoom.k < 9) zoomTo({ x, y, w, h });
    }
    area = new Set(p.list.map((c) => c.id));
    const ids = [...area].join(' ');
    render();
    const same = [...markers.children].find(
      (m) => (m as HTMLElement).dataset.ids === ids,
    ) as HTMLElement | undefined;
    (same ?? (zoomOut.hidden ? reset : zoomOut)).focus({ preventScroll: true });
  }

  function leaveZoom() {
    countySel.value = '';
    zoomTo(null);
    render();
    markers
      .querySelector<HTMLElement>('button')
      ?.focus({ preventScroll: true });
  }
  zoomOut.addEventListener('click', leaveZoom);
  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (zoom.k > 1 || area)) leaveZoom();
  });
  svg.addEventListener('click', (e) => {
    const county = (e.target as SVGElement).dataset?.countyShape;
    if (!county) return;
    countySel.value = county;
    zoomToCounty(county);
    render();
  });
  new ResizeObserver(() => drawMarkers()).observe(canvas);

  // ── 時辰 ──────────────────────────────────────────────────────
  const hourBtns = $$<HTMLButtonElement>('[data-hour-btn]');
  function drawClock() {
    if (view !== 'hours') return;
    const count = Array(24).fill(0);
    for (const c of cards) if (c.hour !== null && matches(c)) count[c.hour]++;
    const max = Math.max(1, ...count);
    const stop = hour ?? Math.max(0, count.findIndex(Boolean));
    hourBtns.forEach((b, h) => {
      b.setAttribute('aria-pressed', String(h === hour));
      b.setAttribute(
        'aria-label',
        fill(t.hourItem, {
          h: `${String(h).padStart(2, '0')}:00`,
          n: count[h],
        }),
      );
      b.classList.toggle('is-empty', count[h] === 0);
      b.style.setProperty('--h', String(count[h] / max));
      b.querySelector('.ss-hour-n')!.textContent = count[h] || '';
      // 整組只占一個 Tab 停點，組內用方向鍵
      if (!b.matches(':focus')) b.tabIndex = h === stop ? 0 : -1;
    });
    $('[data-hours-empty]')!.hidden = cards.some((c) => c.hour !== null);
  }
  hourBtns.forEach((b, h) => {
    b.addEventListener('click', () => {
      hour = hour === h ? null : h;
      render();
    });
    b.addEventListener('keydown', (e) => {
      const to = {
        ArrowRight: h + 1,
        ArrowDown: h + 1,
        ArrowLeft: h - 1,
        ArrowUp: h - 1,
        Home: 0,
        End: 23,
      }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const next = hourBtns[(to + 24) % 24];
      hourBtns.forEach((x) => (x.tabIndex = x === next ? 0 : -1));
      next.focus();
    });
  });

  // ── 播放器 ────────────────────────────────────────────────────
  const player = $('[data-player]')!;
  const toggleBtn = $<HTMLButtonElement>('[data-toggle]')!;
  const now = $<HTMLAnchorElement>('[data-now]')!;
  const waveBox = $('[data-player-wave]')!;
  const spectrumCanvas = $<HTMLCanvasElement>('[data-spectrum]')!;
  const timeEl = $('.ss-player-time')!;
  const errorEl = $('[data-error]')!;
  const embedSlot = $('[data-embed-slot]')!;
  const contBtn = $<HTMLButtonElement>('[data-continuous]')!;

  const audio = new Audio();
  audio.preload = 'none';
  let current: Card | null = null;
  let queue: string[] = [];
  /** 正在聽哪一份選輯（不是從選輯播的就是 null） */
  let setId: string | null = null;
  /** 讀者自己按的連續播放；播整份選輯時一律接著播 */
  let wantContinuous = false;
  let failures = 0;
  let startAt = 0;

  const continuous = () => wantContinuous || setId !== null;
  const length = () =>
    Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : (current?.duration ?? 0);
  const clock = (sec: number) =>
    `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;

  /** 每段聲音每次開頁只記第一次播放 */
  const counted = new Set<string>();
  function track(c: Card) {
    if (counted.has(c.id)) return;
    counted.add(c.id);
    const gtag = (window as any).gtag;
    if (typeof gtag !== 'function') return;
    gtag('event', 'sound_play', {
      sound_file: c.file || c.id,
      sound_category: c.cat,
      page_lang: document.documentElement.lang || '',
    });
  }

  /** 波形疊一層「已播放」；同一時間只有正在聽的那段有 */
  function buildWave(box: HTMLElement, c: Card) {
    const base = c.el.querySelector('.ss-wave svg');
    box.querySelectorAll('svg').forEach((s) => {
      if (box === waveBox || s.classList.contains('ss-wave-on')) s.remove();
    });
    if (!base) return;
    if (box === waveBox) box.prepend(base.cloneNode(true));
    const on = base.cloneNode(true) as SVGElement;
    on.classList.add('ss-wave-on');
    box.append(on);
  }
  const waves = () =>
    current
      ? [waveBox, current.el.querySelector<HTMLElement>('.ss-wave')].filter(
          (w): w is HTMLElement => !!w,
        )
      : [];

  function cleanWave(c: Card) {
    const w = c.el.querySelector<HTMLElement>('.ss-wave');
    if (!w) return;
    w.querySelector('.ss-wave-on')?.remove();
    w.classList.remove('is-live');
    for (const a of [
      'role',
      'tabindex',
      'aria-label',
      'aria-valuemin',
      'aria-valuemax',
      'aria-valuenow',
      'aria-valuetext',
    ])
      w.removeAttribute(a);
  }

  function progress() {
    if (!current?.src) return;
    const len = length();
    const at = Math.min(audio.src ? audio.currentTime || startAt : 0, len);
    const text = fill(t.seekValue, { a: clock(at), b: clock(len) });
    for (const w of waves()) {
      w.style.setProperty('--p', String(len ? at / len : 0));
      w.setAttribute('aria-valuemax', String(Math.round(len)));
      w.setAttribute('aria-valuenow', String(Math.round(at)));
      w.setAttribute('aria-valuetext', text);
    }
    timeEl.textContent = `${clock(at)} / ${clock(len)}`;
  }

  function markPlaying() {
    const on = !!current?.src && !audio.paused;
    const id = current?.id;
    const press = (b: Element | null, state: boolean) =>
      b?.setAttribute('aria-pressed', String(state));
    for (const c of cards) {
      const mine = c.id === id;
      c.el.classList.toggle('is-current', mine);
      press(
        c.el.querySelector('[data-play]'),
        mine && (on || (!c.src && !player.hidden)),
      );
    }
    $$('[data-track]').forEach((li) => {
      const mine =
        li.dataset.track === id &&
        li.closest<HTMLElement>('[data-set]')?.dataset.set === setId;
      li.classList.toggle('is-current', mine);
      press(li.querySelector('[data-play]'), mine && on);
    });
    markers.querySelectorAll<HTMLElement>('.ss-marker').forEach((m) => {
      const mine = !!id && m.dataset.ids!.split(' ').includes(id);
      m.classList.toggle('is-current', mine);
      m.classList.toggle('is-playing', mine && on);
    });
    toggleBtn.setAttribute('aria-pressed', String(on));
    toggleBtn.setAttribute('aria-label', on ? t.pause : t.play);
    contBtn.setAttribute('aria-pressed', String(continuous()));
  }

  function setError(message: string) {
    errorEl.textContent = message;
  }

  const session = 'mediaSession' in navigator ? navigator.mediaSession : null;

  function load(id: string, opts: { from?: number } = {}) {
    const c = byId.get(id);
    if (!c) return;
    if (current) cleanWave(current);
    audio.pause();
    embedSlot.replaceChildren();
    current = c;
    player.hidden = false;
    document.documentElement.classList.add('ss-has-player');
    now.textContent = c.title;
    now.href = `#sound-${c.id}`;
    const cardTitle = c.el.querySelector<HTMLElement>('.ss-sound-title')!;
    now.lang = cardTitle.lang || document.documentElement.lang;
    $('[data-player] [data-by]')!.textContent = c.el.dataset.by ?? '';
    const i = queue.indexOf(id);
    $('[data-queue]')!.textContent =
      i >= 0 && queue.length > 1
        ? fill(t.queueAt, { i: i + 1, n: queue.length })
        : '';
    const isFile = !!c.src;
    player.classList.toggle('is-embed', !isFile);
    embedSlot.hidden = isFile;
    toggleBtn.disabled = !isFile;
    if (isFile) {
      setError('');
      startAt = opts.from ?? 0;
      buildWave(waveBox, c);
      const w = c.el.querySelector<HTMLElement>('.ss-wave');
      if (w) buildWave(w, c);
      for (const box of waves()) {
        box.classList.add('is-live');
        box.setAttribute('role', 'slider');
        box.tabIndex = 0;
        box.setAttribute('aria-label', t.seek);
        box.setAttribute('aria-valuemin', '0');
      }
      audio.src = c.src!;
      progress();
      play();
      if (session) {
        session.metadata = new MediaMetadata({
          title: c.title,
          artist: c.el.dataset.by ?? '',
          album: 'Taiwan.md',
        });
      }
    } else {
      audio.removeAttribute('src');
      setError('');
      const frame = document.createElement('iframe');
      frame.src = c.embed!;
      frame.title = c.title;
      frame.allow = 'autoplay';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      embedSlot.append(frame);
      track(c);
    }
    markPlaying();
  }

  function play() {
    startSpectrum();
    audio.play().catch((e: DOMException) => {
      // 換到下一段時，前一段的 play() 會以 AbortError 收尾，屬正常；載入失敗由 error 事件處理
      if (e.name === 'NotAllowedError') markPlaying();
    });
  }

  /** 從清單、地圖按的：待播順序就是清單現在的順序 */
  function playFromList(id: string, from?: number) {
    setId = null;
    queue = order.includes(id) ? [...order] : [id];
    failures = 0;
    load(id, { from });
  }
  function playFromSet(set: HTMLElement, id?: string) {
    const ids = [...set.querySelectorAll<HTMLElement>('[data-track]')].map(
      (li) => li.dataset.track!,
    );
    setId = set.dataset.set!;
    queue = ids;
    failures = 0;
    load(id ?? ids[0]);
  }
  function toggle(id: string) {
    if (current?.id === id && current.src) playPause();
    else playFromList(id);
  }
  function playPause() {
    if (!current?.src) return;
    if (audio.paused) {
      if (audio.error) load(current.id);
      else play();
    } else audio.pause();
  }

  /** 往前或往後一個；連續播放時略過外站播放器，因為不知道它什麼時候播完 */
  function step(dir: 1 | -1, auto = false) {
    if (!current) return;
    let i = queue.indexOf(current.id) + dir;
    while (auto && queue[i] && !byId.get(queue[i])?.src) i += dir;
    if (queue[i]) load(queue[i]);
    else if (!auto) load(queue[dir === 1 ? 0 : queue.length - 1]);
  }

  function seek(to: number) {
    if (!current?.src) return;
    const at = Math.min(Math.max(0, to), Math.max(0, length() - 0.05));
    if (audio.readyState >= 1) audio.currentTime = at;
    else startAt = at;
    progress();
  }

  function close() {
    audio.pause();
    audio.removeAttribute('src');
    embedSlot.replaceChildren();
    const last = current;
    if (last) cleanWave(last);
    current = null;
    setId = null;
    player.hidden = true;
    document.documentElement.classList.remove('ss-has-player');
    markPlaying();
    last?.el
      .querySelector<HTMLElement>('[data-play]')
      ?.focus({ preventScroll: true });
  }

  audio.addEventListener('loadedmetadata', () => {
    if (startAt) audio.currentTime = startAt;
    startAt = 0;
    progress();
  });
  audio.addEventListener('timeupdate', progress);
  audio.addEventListener('play', markPlaying);
  audio.addEventListener('pause', markPlaying);
  audio.addEventListener('playing', () => {
    failures = 0;
    setError('');
    if (current) track(current);
  });
  audio.addEventListener('ended', () => {
    markPlaying();
    if (continuous()) step(1, true);
  });
  audio.addEventListener('error', () => {
    if (!current?.src || !audio.hasAttribute('src')) return;
    failures++;
    // 連續播放時跳過壞掉的那一段；連兩段都失敗就停，不無聲跑完整份
    if (continuous() && failures < 2) step(1, true);
    setError(t.loadError);
    markPlaying();
  });

  toggleBtn.addEventListener('click', playPause);
  $('[data-prev]')!.addEventListener('click', () => step(-1));
  $('[data-next]')!.addEventListener('click', () => step(1));
  $('[data-close]')!.addEventListener('click', close);
  contBtn.addEventListener('click', () => {
    if (setId !== null) {
      // 選輯播到一半關掉：之後就當成一般播放
      setId = null;
      wantContinuous = false;
    } else wantContinuous = !wantContinuous;
    markPlaying();
  });
  now.addEventListener('click', (e) => {
    e.preventDefault();
    if (current) reveal(current.id);
  });
  if (session) {
    const on = (a: MediaSessionAction, f: MediaSessionActionHandler) => {
      try {
        session.setActionHandler(a, f);
      } catch {
        // 舊瀏覽器不認得的動作
      }
    };
    on('play', () => audio.paused && playPause());
    on('pause', () => audio.pause());
    on('previoustrack', () => step(-1));
    on('nexttrack', () => step(1));
    on('seekto', (d) => d.seekTime !== undefined && seek(d.seekTime));
  }

  /** 點波形跳播；點的是別段就從那個位置開始播 */
  function waveClick(box: HTMLElement, clientX: number) {
    const r = box.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    const card = box.closest<HTMLElement>('.ss-sound');
    if (!card || card.dataset.id === current?.id) {
      seek(f * length());
      if (audio.paused) play();
    } else {
      const c = byId.get(card.dataset.id!)!;
      playFromList(c.id, f * c.duration);
    }
  }
  page.addEventListener('keydown', (e) => {
    const box = (e.target as HTMLElement).closest<HTMLElement>('.is-live');
    if (!box) return;
    const at = audio.readyState >= 1 ? audio.currentTime : startAt;
    const to = {
      ArrowRight: at + 5,
      ArrowUp: at + 5,
      ArrowLeft: at - 5,
      ArrowDown: at - 5,
      PageUp: at + 15,
      PageDown: at - 15,
      Home: 0,
      End: length(),
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    seek(to);
  });

  // ── 點擊（播放、跳播、複製連結）集中在一處 ─────────────────────
  page.addEventListener('click', (e) => {
    const el = e.target as HTMLElement;
    const wave = el.closest<HTMLElement>('.ss-wave');
    if (wave) return waveClick(wave, e.clientX);
    const set = el.closest<HTMLElement>('[data-set]');
    if (set && el.closest('[data-play-set]')) return playFromSet(set);
    if (el.closest('[data-play]')) {
      const trackEl = el.closest<HTMLElement>('[data-track]');
      if (set && trackEl) {
        const id = trackEl.dataset.track!;
        if (current?.id === id && setId === set.dataset.set) playPause();
        else playFromSet(set, id);
        return;
      }
      const card = el.closest<HTMLElement>('.ss-sound');
      if (card) toggle(card.dataset.id!);
      return;
    }
    const copy = el.closest<HTMLElement>('[data-copy]');
    if (copy) copyLink(copy);
  });

  async function copyLink(btn: HTMLElement) {
    const id = btn.closest<HTMLElement>('.ss-sound')!.dataset.id!;
    const label = btn.querySelector<HTMLElement>('[data-copy-label]')!;
    const hash = `#sound-${encodeURIComponent(id)}`;
    history.replaceState(history.state, '', hash);
    try {
      await navigator.clipboard.writeText(
        `${location.origin}${location.pathname}${hash}`,
      );
      label.textContent = t.copied;
    } catch {
      label.textContent = t.copyFailed;
    }
    setTimeout(() => (label.textContent = t.copyLink), 2500);
  }

  // ── 單段連結 ──────────────────────────────────────────────────
  /**
   * 從連結打開時直接跳到那一段。沒捲到的卡片高度是估的（content-visibility），
   * 邊捲邊撐開，只捲一次會停錯地方，所以對準到位置不再變為止。讀者一動手就放手。
   */
  function jumpTo(el: HTMLElement) {
    const until = performance.now() + 2000;
    const stop = new AbortController();
    for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown'])
      addEventListener(type, () => stop.abort(), {
        signal: stop.signal,
        passive: true,
      });
    const step = () => {
      if (stop.signal.aborted) return;
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
      if (performance.now() < until) requestAnimationFrame(step);
      else stop.abort();
    };
    step();
  }
  function reveal(id: string, focus = true) {
    const c = byId.get(id);
    if (!c) return;
    if (view === 'sets') setView('map');
    if (!order.includes(id)) {
      clearFilters();
      render();
    }
    $$('.is-target').forEach((x) => x.classList.remove('is-target'));
    c.el.classList.add('is-target');
    if (focus)
      c.el.scrollIntoView({
        block: 'center',
        behavior: reduced.matches ? 'auto' : 'smooth',
      });
    else jumpTo(c.el);
    if (focus)
      c.el
        .querySelector<HTMLElement>('[data-play]')
        ?.focus({ preventScroll: true });
  }
  /** 認得 #sound-⟨id⟩，也認得報告裡寫的 #s=⟨id⟩ */
  function fromHash() {
    let hash = '';
    try {
      hash = decodeURIComponent(location.hash);
    } catch {
      return;
    }
    const id = /^#(?:sound-|s=)(.+)$/.exec(hash)?.[1];
    if (id) reveal(id, false);
    const set = /^#collection-(.+)$/.exec(hash)?.[1];
    if (set && $('[data-panel="sets"]')) {
      setView('sets', false);
      document.getElementById(`collection-${set}`)?.scrollIntoView();
    }
  }
  addEventListener('hashchange', fromHash);

  // ── 即時頻譜 ──────────────────────────────────────────────────
  // 只在有滑鼠的裝置開：手機把聲音接進 Web Audio 後，鎖定畫面就會停播。
  let analyser: AnalyserNode | null = null;
  let ctx: AudioContext | null = null;
  let raf = 0;
  const spectrumOk = () =>
    !reduced.matches &&
    matchMedia('(hover: hover) and (pointer: fine)').matches;

  async function startSpectrum() {
    if (!ctx) {
      if (!spectrumOk() || typeof AudioContext === 'undefined') return;
      const made = new AudioContext();
      ctx = made;
      await made.resume().catch(() => {});
      // 沒有真的跑起來就不接，否則聲音會被吃掉
      if (made.state !== 'running') {
        void made.close();
        ctx = null;
        return;
      }
      analyser = made.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.82;
      made.createMediaElementSource(audio).connect(analyser);
      analyser.connect(made.destination);
    } else if (ctx.state !== 'running') void ctx.resume();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  }
  function draw() {
    const g = spectrumCanvas.getContext('2d');
    if (!g || !analyser) return;
    const w = (spectrumCanvas.width = spectrumCanvas.clientWidth);
    const h = (spectrumCanvas.height = spectrumCanvas.clientHeight);
    if (audio.paused || !spectrumOk()) return;
    const data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(data);
    g.fillStyle = getComputedStyle(spectrumCanvas).color;
    const bars = 48;
    for (let i = 0; i < bars; i++) {
      // 低頻佔多數，用次方把格子拉開
      const v = data[Math.floor((i / bars) ** 1.6 * data.length * 0.8)] / 255;
      g.fillRect((i * w) / bars, h - v * h, w / bars - 1, v * h);
    }
    raf = requestAnimationFrame(draw);
  }
  audio.addEventListener('play', () => {
    if (!analyser) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  });

  // ── 播放器高度：讓頁尾與右下角的浮動鈕讓開 ───────────────────
  new ResizeObserver(() =>
    document.documentElement.style.setProperty(
      '--ss-player-h',
      `${player.offsetHeight}px`,
    ),
  ).observe(player);

  // ── 開頁 ──────────────────────────────────────────────────────
  page.classList.add('is-ready');
  const wanted = new URLSearchParams(location.search).get('view');
  setView(
    ($$('[data-view]').find((b) => b.dataset.view === wanted)?.dataset
      .view as View) ?? 'map',
    false,
  );
  if (location.hash) fromHash();
}
