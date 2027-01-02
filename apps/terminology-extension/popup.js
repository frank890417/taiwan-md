const api = globalThis.browser ?? chrome;
const summary = document.querySelector('#summary');
const off = document.querySelector('#off');
const terms = document.querySelector('#terms');
const buttons = document.querySelectorAll('button');
// 內嵌框架各跑一份，有標到字的會另外回報，跟最外層加總。
const frames = new Map();
let seq = 0;
function merge(top) {
  const found = new Map();
  let count = top.count,
    eligible = top.eligible;
  for (const term of top.terms) found.set(term.id, { ...term });
  for (const frame of frames.values()) {
    count += frame.count;
    eligible += frame.eligible;
    for (const term of frame.terms) {
      const seen = found.get(term.id);
      if (seen) seen.count += term.count;
      else found.set(term.id, { ...term });
    }
  }
  const terms = [...found.values()].sort((a, b) => b.count - a.count);
  return { ...top, count, eligible, terms };
}
async function init() {
  const [tab] = await api.tabs.query({ active: true, currentWindow: true });
  let top;
  api.runtime.onMessage.addListener((msg, sender) => {
    if (msg.type !== 'twmd-frame' || sender.tab?.id !== tab.id) return;
    if (msg.seq !== seq) return;
    frames.set(sender.frameId, msg);
    if (top) render(merge(top));
  });
  async function update(mode) {
    frames.clear();
    top = null;
    top = await api.tabs.sendMessage(tab.id, {
      type: 'twmd-reader',
      mode,
      seq: ++seq,
    });
    render(merge(top));
  }
  function render(state) {
    off.checked = state.off;
    off.onchange = async () => {
      try {
        const { pausedSites = [] } = await api.storage.local.get('pausedSites');
        const next = pausedSites.filter((host) => host !== state.site);
        if (off.checked) next.push(state.site);
        await api.storage.local.set({ pausedSites: next });
        await update('mark');
      } catch {
        unavailable();
      }
    };
    for (const button of buttons) {
      button.disabled = state.off;
      button.setAttribute('aria-pressed', button.id === state.mode);
      button.onclick = () => update(button.id).catch(unavailable);
    }
    terms.replaceChildren(
      ...state.terms.map(({ id, from, to, count }) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href =
          'https://taiwan.md/terminology/' + encodeURIComponent(id) + '/';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = from + ' → ' + to;
        item.append(link, ' ' + count + ' 處');
        return item;
      }),
    );
    terms.hidden = !state.terms.length;
    summary.textContent = state.off
      ? '本站已停用'
      : state.mode === 'original'
        ? '本頁顯示原文'
        : state.mode === 'replace'
          ? `已替換 ${state.eligible} 處，保留提示 ${state.count - state.eligible} 處`
          : `標示 ${state.count} 處，可替換 ${state.eligible} 處`;
  }
  await update();
}
function unavailable() {
  summary.textContent = '無法讀取本頁。請在一般網頁重新整理後再試。';
  terms.hidden = true;
  off.disabled = true;
  buttons.forEach((b) => (b.disabled = true));
}
init().catch(unavailable);
