const api = globalThis.browser ?? chrome;
const summary = document.querySelector('#summary');
const off = document.querySelector('#off');
const buttons = document.querySelectorAll('button');
async function init() {
  const [tab] = await api.tabs.query({ active: true, currentWindow: true });
  async function update(mode) {
    const state = await api.tabs.sendMessage(tab.id, {
      type: 'twmd-reader',
      mode,
    });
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
  off.disabled = true;
  buttons.forEach((b) => (b.disabled = true));
}
init().catch(unavailable);
