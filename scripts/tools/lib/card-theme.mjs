// 孢子圖配色。版面只用 var(--c-*)，換配色不必動版面。
export const THEMES = {
  dark: {
    ground: 'linear-gradient(170deg,#1a3c34,#0f2a24)',
    accent: '#00d4aa',
    text: '#f4f0ea',
    dim: 'rgba(244,240,234,.8)',
    faint: 'rgba(244,240,234,.62)',
  },
  paper: {
    ground: '#ffffff',
    accent: '#007864',
    text: '#13222a',
    dim: '#435258',
    faint: '#5d6c71',
  },
};
export const cssVars = (theme) =>
  Object.entries(THEMES[theme])
    .map(([k, v]) => `--c-${k}:${v}`)
    .join(';');
