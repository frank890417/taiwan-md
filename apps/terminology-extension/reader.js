(() => {
  const api = globalThis.browser ?? chrome;
  const site = location.hostname;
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
  const skip =
    'head,script,style,textarea,input,select,button,code,pre,kbd,samp,blockquote,q,svg,math,noscript,[contenteditable]:not([contenteditable="false" i]),[role="textbox"],[hidden],[aria-hidden="true"],[translate="no"]';
  const inline = 'a,b,i,em,strong,small,span,mark,u,s';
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
    for (const node of document.elementFromPoint(x, y)?.childNodes ?? []) {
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
      if (card && event.target.contains(current.range.startContainer)) hide();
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
      !node.parentElement ||
      node.parentElement.closest(skip)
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
  function walk(root) {
    if (root.nodeType === Node.TEXT_NODE) return scan(root);
    if (root.nodeType !== Node.ELEMENT_NODE || root === card) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) scan(walker.currentNode);
  }
  function flush() {
    clearTimeout(flushTimer);
    flushTimer = null;
    const roots = new Set(dirty);
    dirty.clear();
    for (const [node, record] of records)
      if (!node.isConnected) release(node, record);
    for (const root of roots) {
      // An ancestor in the same batch already covers this subtree.
      let up = root.parentNode;
      while (up && !roots.has(up)) up = up.parentNode;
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
    clearTimeout(flushTimer);
    flushTimer = null;
    dirty.clear();
    hide();
    mode = off ? 'original' : next;
    if (mode === 'original')
      for (const [node, record] of records) release(node, record);
    else {
      walk(document.documentElement);
      // Watching the root survives sites that swap the whole body.
      observer.observe(document.documentElement, {
        subtree: true,
        childList: true,
        characterData: true,
        attributeFilter: ['contenteditable'],
      });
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
  api.runtime.onMessage.addListener((msg, sender, reply) => {
    if (msg.type !== 'twmd-reader') return;
    if (['original', 'mark', 'replace'].includes(msg.mode)) setMode(msg.mode);
    else if (flushTimer) flush();
    const hits = [...records.values()].flatMap((record) => record.hits);
    reply({
      site,
      off,
      mode,
      count: hits.length,
      eligible: hits.filter((h) => h.replace).length,
      terms: terms(),
    });
  });
  api.storage.local.get('pausedSites').then((values) => {
    off = values.pausedSites?.includes(site) ?? false;
    setMode('mark');
  });
})();
