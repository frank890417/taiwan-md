(() => {
  const api = globalThis.browser ?? chrome;
  const framed = window !== window.top;
  // 內嵌框架跟著最外層的網站停用，不看框架自己的網域。
  function topSite() {
    const origins = location.ancestorOrigins;
    for (const from of [
      () => origins?.length && new URL(origins[origins.length - 1]).hostname,
      () => window.top.location.hostname,
      () => new URL(document.referrer).hostname,
    ])
      try {
        const host = from();
        if (host) return host;
      } catch {}
    return location.hostname;
  }
  const site = framed ? topSite() : location.hostname;
  const match = createMatcher(terminologyRules);
  // 只畫在文字上，不包標籤：頁面框架握著的文字節點一換掉，更新時就會出錯。
  const paint = Object.fromEntries(
    ['swap', 'context', 'changed'].map((name) => {
      const highlight = new Highlight();
      CSS.highlights.set('twmd-' + name, highlight);
      return [name, highlight];
    }),
  );
  // Text node -> { original, shown, hits: [{ start, end, rule, replace, range, layer }] }
  const records = new Map();
  // aria-hidden 只對報讀軟體隱藏，畫面上照樣看得到；Threads 開登入框時會把整個捲動區設成 aria-hidden。
  const skip =
    'head,script,style,textarea,input,select,button,code,pre,kbd,samp,blockquote,q,svg,math,noscript,[contenteditable]:not([contenteditable="false" i]),[role="textbox"],[hidden],[translate="no"]';
  // 上面這些屬性改了，底下的字要重看：分頁切換、YouTube 換頁都是拿 hidden 開關整塊內容。
  const watched = ['contenteditable', 'role', 'hidden', 'translate'];
  const inline = 'a,b,i,em,strong,small,span,mark,u,s';
  // 封閉的 shadow root 只有擴充功能拿得到：Chrome 用 chrome.dom，Firefox 用 openOrClosedShadowRoot。
  const closedRoot = globalThis.chrome?.dom?.openOrClosedShadowRoot;
  // YouTube 這類網站有上千個沒有 shadow root 的自訂元件，定義好了還沒有就記下來，重掃時不再問。
  const bare = new WeakSet();
  function shadowOf(el) {
    if (el.shadowRoot) return el.shadowRoot;
    if (!el.localName.includes('-') || bare.has(el)) return null;
    let root = null;
    try {
      root = (closedRoot ? closedRoot(el) : el.openOrClosedShadowRoot) ?? null;
    } catch {}
    if (!root && el.matches(':defined')) bare.add(el);
    return root;
  }
  function hostOf(node) {
    const root = node.getRootNode();
    return root.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? root.host : null;
  }
  // closest() 停在 shadow root，往外接著看宿主，元件放在程式碼區或編輯區裡也要跳過。
  function skipped(el) {
    for (; el; el = hostOf(el)) if (el.closest(skip)) return true;
    return false;
  }
  function within(outer, node) {
    for (; node; node = hostOf(node)) if (outer.contains(node)) return true;
    return false;
  }
  let mode = 'original',
    off = false,
    card,
    timer,
    current,
    pointer,
    flushTimer;
  const dirty = new Set();

  const sheet = new CSSStyleSheet();
  sheet.replaceSync(`
    :host{background:#fffdf6!important;color:#173d33!important;border:1px solid #b6ccbd!important;border-top:5px solid #1a5846!important;border-radius:14px!important;padding:17px!important;box-shadow:0 12px 36px #10241f33!important;width:min(308px,calc(100vw - 60px))!important;font:15px/1.55 system-ui,sans-serif!important;max-height:65vh!important;overflow:auto!important}
    small{color:#376551;font-weight:700;letter-spacing:1px}strong{display:block;font:bold 23px/1.4 serif;margin:8px 0}
    p{margin:0 0 12px}a{color:#08624e;font-weight:bold;text-underline-offset:4px}
  `);

  function hide() {
    clearTimeout(timer);
    timer = null;
    card?.remove();
    card = current = null;
  }
  function later() {
    timer ??= setTimeout(hide, 320);
  }
  function stay() {
    clearTimeout(timer);
    timer = null;
  }
  function show(hit, r) {
    hide();
    current = hit;
    card = document.createElement('div');
    card.style.cssText =
      'all:initial;position:fixed;z-index:2147483647;inset:auto;display:block';
    const root = card.attachShadow({ mode: 'closed' });
    root.adoptedStyleSheets = [sheet];
    const { from, to, note, id } = hit.rule;
    const add = (tag, content) => {
      const node = document.createElement(tag);
      node.textContent = content;
      root.append(node);
      return node;
    };
    add(
      'small',
      'Taiwan.md　用語保存計畫 · ' + (hit.replace ? '可替換' : '看語境'),
    );
    add('strong', from + ' → ' + to);
    add('p', note);
    const link = add('a', '閱讀完整詞條 ↗');
    link.href = 'https://taiwan.md/terminology/' + encodeURIComponent(id) + '/';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    card.onmouseenter = card.onfocusin = stay;
    card.onmouseleave = card.onfocusout = later;
    document.documentElement.append(card);
    card.style.left =
      Math.max(8, Math.min(r.left, innerWidth - card.offsetWidth - 10)) + 'px';
    card.style.top =
      Math.max(
        8,
        r.bottom + card.offsetHeight + 16 < innerHeight
          ? r.bottom + 6
          : r.top - card.offsetHeight - 6,
      ) + 'px';
  }
  function hitAt(x, y) {
    // elementFromPoint 只回到元件外殼，要一層層問進 shadow root。
    let el = document.elementFromPoint(x, y),
      inner;
    while (el && (inner = shadowOf(el))) {
      const deeper = inner.elementFromPoint(x, y);
      if (!deeper || deeper === el) break;
      el = deeper;
    }
    for (const node of [
      ...(el?.childNodes ?? []),
      ...(inner?.childNodes ?? []),
    ]) {
      const record = records.get(node);
      if (!record || node.data !== record.shown) continue;
      for (const hit of record.hits) {
        const range = document.createRange();
        range.setStart(node, hit.range.startOffset);
        range.setEnd(node, hit.range.endOffset);
        for (const r of range.getClientRects())
          if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom)
            return [hit, r];
      }
    }
  }
  function hover() {
    const { clientX, clientY, target } = pointer;
    pointer = null;
    if (!records.size || (card && target === card)) return;
    const found = hitAt(clientX, clientY);
    if (!found) return card && later();
    if (found[0] === current) stay();
    else show(...found);
  }
  document.addEventListener(
    'mousemove',
    (event) => {
      if (!records.size) return;
      if (!pointer) requestAnimationFrame(hover);
      pointer = event;
    },
    { passive: true, capture: true },
  );
  document.addEventListener(
    'keydown',
    (event) => {
      if (card && event.key === 'Escape') hide();
    },
    true,
  );
  document.addEventListener(
    'scroll',
    (event) => {
      // Ignore carousels and tickers scrolling elsewhere on the page.
      if (card && within(event.target, current.range.startContainer)) hide();
    },
    { passive: true, capture: true },
  );

  // Read just the neighbouring inline text, never join separate paragraphs.
  function adjacent(node, back) {
    const step = back ? 'previousSibling' : 'nextSibling';
    const edge = back ? 'lastChild' : 'firstChild';
    let result = '';
    for (let n = 0; n < 32 && result.length < 32; n++) {
      if (!node[step]) {
        node = node.parentElement;
        if (!node?.matches(inline)) break;
        continue;
      }
      node = node[step];
      while (node.nodeType === Node.ELEMENT_NODE) {
        if (!node.matches(inline) || node.matches(skip)) return result;
        if (!node[edge]) break;
        node = node[edge];
      }
      if (node.nodeType === Node.TEXT_NODE) {
        const record = records.get(node);
        const text =
          record && node.data === record.shown ? record.original : node.data;
        result = back ? text.slice(-32) + result : result + text.slice(0, 32);
      }
    }
    return result;
  }
  // The page may have changed the text since we last wrote it.
  function originalOf(node, record) {
    if (!record || record.shown === record.original) return node.data;
    if (node.data.startsWith(record.shown))
      return record.original + node.data.slice(record.shown.length);
    return node.data;
  }
  function forget(node, record) {
    for (const hit of record.hits) {
      paint[hit.layer].delete(hit.range);
      if (hit === current) hide();
    }
    records.delete(node);
  }
  function release(node, record) {
    const original = originalOf(node, record);
    forget(node, record);
    if (node.data !== original) node.data = original;
  }
  function scan(node) {
    const record = records.get(node);
    const text = originalOf(node, record);
    if (
      mode === 'original' ||
      !node.isConnected ||
      !match.test(text) ||
      document.designMode === 'on' ||
      skipped(node.parentElement ?? hostOf(node))
    ) {
      if (record) release(node, record);
      return;
    }
    const hits = match(text, adjacent(node, true), adjacent(node, false));
    if (record) forget(node, record);
    if (!hits.length) {
      if (node.data !== text) node.data = text;
      return;
    }
    let shown = '',
      pos = 0;
    for (const hit of hits) {
      const changed = mode === 'replace' && hit.replace;
      shown += text.slice(pos, hit.start);
      hit.at = shown.length;
      shown += changed ? hit.rule.to : hit.rule.from;
      hit.until = shown.length;
      hit.layer = changed ? 'changed' : hit.replace ? 'swap' : 'context';
      pos = hit.end;
    }
    shown += text.slice(pos);
    if (node.data !== shown) node.data = shown;
    for (const hit of hits) {
      hit.range = new StaticRange({
        startContainer: node,
        startOffset: hit.at,
        endContainer: node,
        endOffset: hit.until,
      });
      paint[hit.layer].add(hit.range);
    }
    records.set(node, { original: text, shown, hits });
  }
  const watch = {
    subtree: true,
    childList: true,
    characterData: true,
    attributeFilter: watched,
  };
  // 外面的監看看不到 shadow root 裡的變動，每個元件內部要各自監看。
  let rooted = new WeakSet();
  function enter(root) {
    if (!rooted.has(root)) {
      rooted.add(root);
      observer.observe(root, watch);
    }
    walk(root);
  }
  // 元件定義之前沒有 shadow root，定義後才長出來，外面的網頁沒有任何變動可以監看，只能回頭再看幾次。
  const waiting = new Map();
  let waitTimer;
  function expect(el) {
    if (!waiting.has(el) && waiting.size < 2000) waiting.set(el, 20);
    waitTimer ??= setTimeout(recheck, 500);
  }
  function recheck() {
    waitTimer = null;
    for (const [el, tries] of waiting) {
      const defined = el.isConnected && el.matches(':defined');
      const inner = defined && shadowOf(el);
      if (defined || !el.isConnected || tries <= 1) waiting.delete(el);
      else waiting.set(el, tries - 1);
      if (inner) enter(inner);
    }
    observer.takeRecords();
    if (waiting.size) waitTimer ??= setTimeout(recheck, 500);
  }
  function walk(root) {
    if (root.nodeType === Node.TEXT_NODE) return scan(root);
    if (root === card) return;
    if (
      root.nodeType !== Node.ELEMENT_NODE &&
      root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE
    )
      return;
    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
    );
    for (let node = root; node; node = walker.nextNode()) {
      if (node.nodeType === Node.TEXT_NODE) scan(node);
      else if (node.nodeType === Node.ELEMENT_NODE && node !== card) {
        const inner = shadowOf(node);
        if (inner) enter(inner);
        else if (node.localName.includes('-') && !node.matches(':defined'))
          expect(node);
      }
    }
  }
  const above = (node) =>
    node.parentNode ??
    (node.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? node.host : null);
  function flush() {
    clearTimeout(flushTimer);
    flushTimer = null;
    const roots = new Set(dirty);
    dirty.clear();
    for (const [node, record] of records)
      if (!node.isConnected) release(node, record);
    for (const root of roots) {
      // An ancestor in the same batch already covers this subtree.
      let up = above(root);
      while (up && !roots.has(up)) up = above(up);
      if (!up && root.isConnected) walk(root);
    }
    observer.takeRecords();
  }
  const observer = new MutationObserver((changes) => {
    for (const change of changes) {
      if (change.type === 'childList')
        for (const node of change.addedNodes) dirty.add(node);
      else if (change.type === 'attributes') dirty.add(change.target);
      else if (change.target.data !== records.get(change.target)?.shown)
        dirty.add(change.target);
    }
    if (dirty.size || changes.some((c) => c.removedNodes.length))
      flushTimer ??= setTimeout(flush, 60);
  });
  function setMode(next) {
    observer.disconnect();
    rooted = new WeakSet();
    clearTimeout(flushTimer);
    clearTimeout(waitTimer);
    flushTimer = waitTimer = null;
    dirty.clear();
    waiting.clear();
    hide();
    mode = off ? 'original' : next;
    if (mode === 'original')
      for (const [node, record] of records) release(node, record);
    else {
      walk(document.documentElement);
      // Watching the root survives sites that swap the whole body.
      observer.observe(document.documentElement, watch);
      observer.takeRecords();
    }
  }
  function terms() {
    const found = new Map();
    for (const { hits } of records.values())
      for (const { rule, replace } of hits) {
        const term = found.get(rule.id) ?? {
          id: rule.id,
          from: rule.from,
          to: rule.to,
          replace,
          count: 0,
        };
        term.count++;
        found.set(rule.id, term);
      }
    return [...found.values()].sort((a, b) => b.count - a.count);
  }
  api.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.pausedSites) {
      const was = off;
      off = changes.pausedSites.newValue?.includes(site) ?? false;
      if (off !== was) setMode('mark');
    }
  });
  function state() {
    const hits = [...records.values()].flatMap((record) => record.hits);
    return {
      site,
      off,
      mode,
      count: hits.length,
      eligible: hits.filter((h) => h.replace).length,
      terms: terms(),
    };
  }
  api.runtime.onMessage.addListener((msg, sender, reply) => {
    if (msg.type !== 'twmd-reader') return;
    if (['original', 'mark', 'replace'].includes(msg.mode)) setMode(msg.mode);
    else if (flushTimer) flush();
    // 面板只等最外層回話，內嵌框架有標到字再另外報給面板加總。
    if (!framed) return void reply(state());
    if (records.size)
      api.runtime
        .sendMessage({ ...state(), type: 'twmd-frame', seq: msg.seq })
        .catch(() => {});
  });
  api.storage.local.get('pausedSites').then((values) => {
    off = values.pausedSites?.includes(site) ?? false;
    setMode('mark');
  });
})();
