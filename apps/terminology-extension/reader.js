(() => {
  const api = globalThis.browser ?? chrome;
  const site = location.hostname;
  const match = createMatcher(terminologyRules);
  const marks = new Map();
  const skip =
    'script,style,textarea,input,select,button,code,pre,kbd,samp,blockquote,q,svg,math,noscript,[contenteditable],[role="textbox"],[hidden],[aria-hidden="true"],[translate="no"]';
  let mode = 'original',
    off = false,
    card,
    timer,
    current;
  function hide() {
    clearTimeout(timer);
    card?.remove();
    card = current = null;
  }
  function later() {
    clearTimeout(timer);
    timer = setTimeout(hide, 320);
  }
  function show(mark, hit) {
    hide();
    current = mark;
    card = document.createElement('div');
    card.style.cssText =
      'all:initial;position:fixed;z-index:2147483647;inset:auto;display:block';
    const root = card.attachShadow({ mode: 'closed' });
    const { from, to, note, id } = hit.rule;
    const add = (tag, content) => {
      const node = document.createElement(tag);
      node.textContent = content;
      root.append(node);
      return node;
    };
    add(
      'style',
      `
     :host{background:#fffdf6!important;color:#173d33!important;border:1px solid #b6ccbd!important;border-top:5px solid #1a5846!important;border-radius:14px!important;padding:17px!important;box-shadow:0 12px 36px #10241f33!important;width:min(308px,calc(100vw - 60px))!important;font:15px/1.55 system-ui,sans-serif!important;max-height:65vh!important;overflow:auto!important}
     small{color:#376551;font-weight:700;letter-spacing:1px}strong{display:block;font:bold 23px/1.4 serif;margin:8px 0}
     p{margin:0 0 12px}a{color:#08624e;font-weight:bold;text-underline-offset:4px}
   `,
    );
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
    card.onmouseenter = card.onfocusin = () => clearTimeout(timer);
    card.onmouseleave = card.onfocusout = later;
    card.onkeydown = (e) => {
      if (e.key === 'Escape') {
        mark.focus();
        hide();
      }
    };
    mark.onkeydown = (e) => {
      if (e.key === 'Escape') hide();
      if (e.key === 'Enter' && current === mark) {
        e.preventDefault();
        link.focus();
      }
    };
    document.body.append(card);
    const r = mark.getBoundingClientRect();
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
  function paint(el, hit) {
    const changed = mode === 'replace' && hit.replace;
    el.textContent = changed ? hit.rule.to : hit.rule.from;
    el.style.cssText =
      'color:inherit;background:' +
      (changed ? '#66d7b455' : '#ffd66755') +
      ';border-bottom:2px ' +
      (hit.replace ? 'solid' : 'dotted') +
      ' ' +
      (changed ? '#16876b' : '#c18a22') +
      ';cursor:help';
  }
  // Read just the neighbouring inline text, never join separate paragraphs.
  function adjacent(node, back) {
    const step = back ? 'previousSibling' : 'nextSibling';
    const edge = back ? 'lastChild' : 'firstChild';
    const inline = 'a,b,i,em,strong,small,span,mark,u,s';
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
      if (node.nodeType === Node.TEXT_NODE)
        result = back
          ? node.data.slice(-32) + result
          : result + node.data.slice(0, 32);
    }
    return result;
  }
  function scan(node) {
    if (
      !node.isConnected ||
      !node.parentElement ||
      marks.has(node.parentElement) ||
      node.parentElement.closest(skip)
    )
      return;
    const text = node.data;
    if (!/[\u3400-\u9fff]/.test(text)) return;
    if (!match(text).length) return;
    const hits = match(text, adjacent(node, true), adjacent(node, false));
    if (!hits.length) return;
    const frag = document.createDocumentFragment();
    let pos = 0;
    for (const hit of hits) {
      frag.append(text.slice(pos, hit.start));
      const el = document.createElement('span');
      el.dataset.twmdTerm = hit.rule.id;
      el.tabIndex = 0;
      paint(el, hit);
      el.onmouseenter = el.onfocus = () => show(el, hit);
      el.onmouseleave = el.onblur = later;
      marks.set(el, hit);
      frag.append(el);
      pos = hit.end;
    }
    frag.append(text.slice(pos));
    node.replaceWith(frag);
  }
  function walk(root) {
    if (root.nodeType === Node.TEXT_NODE) return scan(root);
    if (
      root.nodeType !== Node.ELEMENT_NODE ||
      root === card ||
      marks.has(root) ||
      root.closest(skip)
    )
      return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(scan);
  }
  const observer = new MutationObserver((records) => {
    observer.disconnect();
    for (const [el, hit] of marks) {
      if (
        !el.isConnected ||
        el.textContent !==
          (mode === 'replace' && hit.replace ? hit.rule.to : hit.rule.from)
      ) {
        marks.delete(el);
        if (el.isConnected) {
          el.replaceWith(...el.childNodes);
        }
        if (el === current) hide();
      }
    }
    for (const record of records) {
      if (record.type === 'characterData') scan(record.target);
      else record.addedNodes.forEach(walk);
    }
    observe();
  });
  function observe() {
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
    });
  }
  function setMode(next) {
    observer.disconnect();
    hide();
    const previous = mode;
    mode = off ? 'original' : next;
    for (const [el, hit] of marks) {
      if (!el.isConnected) marks.delete(el);
      else if (mode === 'original') el.replaceWith(hit.rule.from);
      else paint(el, hit);
    }
    if (mode === 'original') marks.clear();
    else {
      if (previous === 'original') walk(document.body);
      observe();
    }
  }
  api.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.pausedSites) {
      off = changes.pausedSites.newValue?.includes(site) ?? false;
      if (off === (changes.pausedSites.oldValue?.includes(site) ?? false))
        return;
      setMode('mark');
    }
  });
  api.runtime.onMessage.addListener((msg, sender, reply) => {
    if (msg.type !== 'twmd-reader') return;
    if (['original', 'mark', 'replace'].includes(msg.mode)) setMode(msg.mode);
    reply({
      site,
      off,
      mode,
      count: marks.size,
      eligible: [...marks.values()].filter((h) => h.replace).length,
    });
  });
  api.storage.local.get('pausedSites').then((values) => {
    off = values.pausedSites?.includes(site) ?? false;
    setMode('mark');
  });
})();
