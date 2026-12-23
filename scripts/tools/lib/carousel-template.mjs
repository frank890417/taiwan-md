// IG 輪播的母片：樣式、每種 slide 的 HTML、字級撐滿。資料由 generate-carousel-slides.mjs 餵。

// ── brand tokens (Taiwan.md 識別) ────────────────────────────────────────────
const BRAND = {
  ground: '#1a3c34', // 主底色 (識別)
  groundDeep: '#0f2a24',
  dark: '#03080a', // source 頁深色
  darkGrad: '#0a1612',
  accent: '#00d4aa', // 識別 accent
  accentSoft: '#4fd1b0',
  text: '#f4f0ea', // 主文字
  textDim: 'rgba(244,240,234,0.74)',
};

export const HERO_H = 1040;

// ── inline HTML template ─────────────────────────────────────────────────────
/** 整份輪播共用一頁：__renderSlide 換內容，__fit 算字級。 */
export function buildTemplateHtml({ brand, heroUri, wallUri }) {
  return `<!doctype html>
<html lang="zh-TW">
<head>
<meta charset="utf-8">
<title>Taiwan.md carousel</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&family=Noto+Serif+TC:wght@400;600;700;900&display=swap" rel="stylesheet">
<style>
:root{
  --ground:${BRAND.ground}; --ground-deep:${BRAND.groundDeep};
  --dark:${BRAND.dark}; --dark-grad:${BRAND.darkGrad};
  --accent:${BRAND.accent}; --accent-soft:${BRAND.accentSoft};
  --text:${BRAND.text}; --text-dim:${BRAND.textDim};
}
*{margin:0;padding:0;box-sizing:border-box;}
html{font-size:16px;}
html,body{width:1080px;height:1350px;overflow:hidden;word-break:keep-all;overflow-wrap:anywhere;text-wrap:pretty;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;}
body{
  background:linear-gradient(160deg,var(--ground) 0%,var(--ground-deep) 100%);
  color:var(--text);
  font-family:'Noto Sans TC',system-ui,sans-serif;
}
.frame{position:relative;width:1080px;height:1350px;}
/* 內容區固定從同一條線開始：左右滑的時候標題不會上下跳 */
#content{position:absolute;left:88px;right:88px;top:212px;height:1050px;}
/* 標題：JSON 裡的每一行各自不換行，字級由 __fit 依寬度撐到上限 */
.fit{font-family:'Noto Serif TC',serif;font-weight:900;line-height:1.24;color:var(--text);margin-bottom:44px;}
.fit>span{display:block;white-space:nowrap;}
.fit>span.long{white-space:normal;text-wrap:balance;}
.fit em{color:var(--accent);font-style:normal;}

/* top progress bar */
.progress{position:absolute;top:0;left:0;height:8px;background:var(--accent);}

/* brand row (absolute top — out of content flow so frame justify-content controls content) */
.brandrow{position:absolute;z-index:2;top:72px;left:88px;right:88px;display:flex;justify-content:space-between;align-items:center;}
.wordmark{display:inline-flex;align-items:center;gap:20px;}
.wordmark .t{width:64px;height:64px;border-radius:4px;}
.wordmark .w{height:56px;}
.pageno{font-size:30px;color:var(--text-dim);font-variant-numeric:tabular-nums;font-weight:500;}

/* kicker */
.kicker{display:inline-block;align-self:flex-start;background:var(--accent);color:var(--ground-deep);font-weight:700;
  font-size:34px;padding:.35em 1em;border-radius:999px;margin-bottom:2rem;letter-spacing:.04em;}

/* cover：照片佔上面四分之三、往下淡進底色，主體不會被標題蓋住 */
.frame[data-type="cover"] #content{top:auto;bottom:84px;height:auto;}
.heroimg{position:absolute;left:0;top:0;width:1080px;height:${HERO_H}px;object-fit:cover;}
.heroimg.dim{height:1350px;opacity:.1;filter:grayscale(1);}
.heroshade{position:absolute;inset:0;background:
  linear-gradient(180deg,rgba(15,42,36,.9) 0,rgba(15,42,36,.82) 130px,rgba(15,42,36,0) 330px),
  linear-gradient(180deg,rgba(15,42,36,0) 30%,rgba(15,42,36,.62) 50%,rgba(15,42,36,.94) 64%,#0f2a24 ${HERO_H}px);}
.frame[data-type="cover"] .fit{line-height:1.18;margin-bottom:26px;text-shadow:0 2px 20px rgba(8,22,18,.5);}
.subtitle{font-weight:500;font-size:42px;color:rgba(244,240,234,.9);line-height:1.5;}
.subtitle em{color:var(--accent);font-style:normal;font-weight:700;}
.coverdate{font-family:'Noto Sans TC';font-weight:700;font-size:1.92rem;color:var(--accent);letter-spacing:.08em;margin-top:1.4rem;}
.frame[data-type="cover"] .coverdate{text-shadow:0 2px 10px rgba(0,0,0,.5);}
.swipe{margin-top:40px;display:inline-flex;align-items:center;gap:14px;color:var(--accent);font-weight:700;font-size:36px;}

/* section — v0.3: 字級 1.2x、寬度用滿 */
.body{font-size:2.14rem;line-height:1.78;color:rgba(244,240,234,.92);white-space:pre-line;}
/* code excerpt chip — v0.7: section 可選節錄一小段（系統名 / 指標 / 短輸出），code-block 風 */
.codeblock{font-family:'SFMono-Regular','Menlo','Consolas',monospace;font-size:1.72rem;line-height:1.7;color:rgba(244,240,234,.8);background:rgba(3,8,10,.5);border-left:5px solid var(--accent);border-radius:8px;padding:1.2rem 1.5rem;margin-top:1.9rem;white-space:pre-wrap;}
/* v0.8: code-block 語法高亮（受控 terminal 配色，哲宇 callout）*/
.codeblock .t-id{color:#5fd3bb;}                 /* 指令 / 識別字 — soft teal */
.codeblock .t-num{color:#e3b984;}                /* 數字 / 版本 — soft amber */
.codeblock .t-op{color:#5f827a;}                 /* operator / tree — dim */
.codeblock .t-cjk{color:rgba(244,240,234,.82);}  /* CJK 標籤 — base */
/* section 可選支援圖（截圖 / 紀實照）— v0.7：text 主角、圖輔助，跟 figure（圖主角）區隔 */
.secimg{width:100%;aspect-ratio:16/9;background-size:cover;background-position:top center;border-radius:10px;box-shadow:0 8px 26px rgba(0,0,0,.42);margin:1.3rem 0 .8rem;}
.seccap{font-size:1.68rem;line-height:1.5;color:rgba(244,240,234,.7);margin-bottom:1rem;}

/* figure — v0.9: 照片滿版到左右邊，圖說貼著照片，標題放大、內文跟 section 同一種字 */
.frame[data-type="figure"] #content{top:176px;height:1096px;}
.figimg{width:1080px;object-position:50% 20%;margin:0 -88px;object-fit:cover;display:block;}
.figcap{font-size:28px;line-height:1.5;color:var(--text-dim);margin:16px 0 30px;}
.figside{display:flex;align-items:flex-end;gap:40px;margin:0 0 34px -88px;}
.figside .figimg{width:auto;margin:0;flex:none;}
.figside .figcap{margin:0;font-size:30px;}
.figside .side{flex:1;}
.frame[data-type="figure"] .fit{margin-bottom:20px;}
.frame[data-type="figure"] .body{line-height:1.62;}

/* bullets — v0.3: 字級 1.2x */
.blist{list-style:none;display:flex;flex-direction:column;gap:1.2rem;}
.blist li{font-family:'Noto Serif TC',serif;font-size:2.88rem;line-height:1.5;color:var(--text);display:flex;gap:1rem;align-items:baseline;}
.blist[data-style="dot"] li::before{content:"●";color:var(--accent);font-size:1.68rem;}
.blist[data-style="num"] li{counter-increment:bnum;}
.blist[data-style="num"]{counter-reset:bnum;}
.blist[data-style="num"] li::before{content:counter(bnum,decimal-leading-zero);font-family:'Noto Serif TC',serif;font-weight:900;color:var(--accent);min-width:2ch;}
.blist[data-style="arrow"] li::before{content:"→";color:var(--accent);font-weight:700;}
.bcaveat{margin-top:2.2rem;padding-top:1.5rem;border-top:2px solid rgba(0,212,170,.28);font-size:2.04rem;line-height:1.5;color:var(--accent-soft);font-weight:500;}  /* v0.8: caveat 常是 punchline，從 dim italic 升為 accent + 分隔線 */

/* stat：數字自己撐滿一行，單位換到下一行 */
.fit.statval{color:var(--accent);line-height:1.1;margin-bottom:10px;}
.statunit{font-weight:700;font-size:2.64rem;color:var(--text);margin-bottom:2.2rem;}
.statpair{display:grid;grid-template-columns:1fr 1fr;gap:56px;}
.statpair>div+div{padding-left:56px;border-left:3px solid rgba(0,212,170,.4);}
.statlabel{font-size:2.14rem;line-height:1.72;color:rgba(244,240,234,.92);white-space:pre-line;}

/* chart-bars — v0.5: graph.md tw-bars port（水平比例條：排序大→小、長條從0、單一accent、直接標籤＞圖例） */
.cb-row{margin-bottom:1.7rem;}
.cb-row:last-of-type{margin-bottom:0;}
.cb-head{display:flex;justify-content:space-between;align-items:baseline;gap:1.2rem;margin-bottom:.45rem;}
.cb-label{font-family:'Noto Sans TC';font-weight:500;font-size:2.04rem;line-height:1.35;color:rgba(244,240,234,.92);}
.cb-val{font-family:'Noto Serif TC',serif;font-weight:900;font-size:2.7rem;line-height:1.15;color:var(--accent);white-space:nowrap;}
.cb-track{width:100%;height:1.9rem;background:rgba(244,240,234,.08);border-radius:7px;overflow:hidden;}
.cb-fill{height:100%;background:linear-gradient(90deg,var(--accent) 0%,var(--accent-soft) 100%);border-radius:7px;}
.cb-row.off .cb-fill{background:rgba(79,209,176,.42);}
.cb-row.off .cb-val{color:rgba(244,240,234,.78);}
.cb-note{font-size:1.72rem;color:var(--text-dim);margin-top:.7rem;}
.cb-source{margin-top:1.8rem;font-size:1.68rem;color:var(--text-dim);}

/* chart-stat — v0.5: graph.md tw-stat port（2-4 並排關鍵數字 + 標籤 + 註記） */
.cs-grid{display:flex;justify-content:space-between;gap:1.4rem;}
.cs-item{flex:1;display:flex;flex-direction:column;}
.cs-item + .cs-item{padding-left:1.4rem;border-left:2px solid rgba(0,212,170,.28);}
.cs-val{font-family:'Noto Serif TC',serif;font-weight:900;font-size:4.8rem;line-height:1;white-space:nowrap;color:var(--accent);letter-spacing:.01em;}
.cs-label{font-family:'Noto Sans TC';font-weight:700;font-size:2.04rem;line-height:1.4;color:var(--text);margin-top:1.3rem;}
.cs-note{font-size:1.68rem;line-height:1.5;color:var(--text-dim);margin-top:.7rem;}
.cs-source{margin-top:3rem;font-size:1.68rem;color:var(--text-dim);}

/* versus — v0.6: graph.md tw-versus port（兩制度/兩路線並排對比） */
.vs-head{display:flex;gap:0;margin-bottom:1.6rem;}
.vs-head>div{flex:1;font-family:'Noto Serif TC',serif;font-weight:900;font-size:2.7rem;color:var(--accent);padding-bottom:1rem;border-bottom:3px solid var(--accent);}
.vs-head>div:first-child{margin-right:1.6rem;}
.vs-head>div:last-child{margin-left:1.6rem;}
.vs-row{display:flex;gap:0;margin-bottom:1.6rem;align-items:stretch;}
.vs-row>div{flex:1;font-family:'Noto Sans TC';font-size:2.0rem;line-height:1.5;color:rgba(244,240,234,.92);}
.vs-row>div:first-child{padding-right:1.6rem;border-right:2px solid rgba(0,212,170,.3);}
.vs-row>div:last-child{padding-left:1.6rem;}

/* chart-timeline — v0.6: graph.md tw-timeline port（節點時間軸） */
.tl-list{position:relative;padding-left:3.4rem;}
.tl-list::before{content:"";position:absolute;left:.95rem;top:.7rem;bottom:.7rem;width:3px;background:rgba(0,212,170,.4);}
.tl-node{position:relative;margin-bottom:2.4rem;}
.tl-node:last-child{margin-bottom:0;}
.tl-node::before{content:"";position:absolute;left:-2.8rem;top:.4rem;width:1.3rem;height:1.3rem;border-radius:50%;background:var(--accent);box-shadow:0 0 0 6px var(--ground);}
.tl-year{font-family:'Noto Serif TC',serif;font-weight:900;font-size:2.34rem;color:var(--accent);}
.tl-label{font-family:'Noto Serif TC',serif;font-weight:700;font-size:2.4rem;color:var(--text);margin:.15rem 0 .35rem;}
.tl-desc{font-size:1.86rem;line-height:1.5;color:var(--text-dim);}

/* chart-waffle — v0.6: graph.md tw-waffle port（100 格部分對全體；accent 明度階，色盲友善） */
.wf-grid{display:grid;grid-template-columns:repeat(10,1fr);gap:7px;width:560px;margin-bottom:2rem;}
.wf-cell{aspect-ratio:1;border-radius:5px;background:rgba(244,240,234,.08);}
.wf-legend{display:flex;flex-direction:column;gap:1rem;align-self:flex-start;width:100%;}
.wf-leg{display:flex;align-items:center;gap:1.1rem;font-size:2.04rem;color:var(--text);}
.wf-sw{width:1.7rem;height:1.7rem;border-radius:5px;flex-shrink:0;}
.wf-pct{margin-left:auto;color:var(--text-dim);font-variant-numeric:tabular-nums;}
.wf-source{margin-top:1.8rem;font-size:1.66rem;color:var(--text-dim);align-self:flex-start;}

/* chart-heatmap — v0.6: graph.md tw-heatmap port（矩陣，每欄各自正規化色深） */
.hm-table{width:100%;border-collapse:separate;border-spacing:7px;}
.hm-table th{font-family:'Noto Sans TC';font-weight:700;font-size:1.92rem;color:var(--text-dim);padding:.5rem;text-align:center;line-height:1.3;}
.hm-table th.hm-corner{text-align:left;}
.hm-rowhead{font-family:'Noto Sans TC';font-weight:700;color:var(--text);font-size:2.04rem;white-space:nowrap;text-align:left;padding-right:.8rem;}
.hm-cell{font-family:'Noto Serif TC',serif;font-weight:900;font-size:2.4rem;color:var(--text);text-align:center;padding:1.3rem .5rem;border-radius:9px;}
.hm-source{margin-top:1.8rem;font-size:1.66rem;color:var(--text-dim);}

/* chart-line — v0.6: graph.md tw-line port（趨勢折線，inline SVG + 終點直接標籤） */
.ln-svg{width:100%;display:block;}
.ln-svg text{font-family:'Noto Sans TC';fill:var(--text-dim);}
.ln-svg .ln-end{font-family:'Noto Sans TC';font-weight:700;}
.ln-source{margin-top:1.6rem;font-size:1.66rem;color:var(--text-dim);}

/* quote — v0.3: 字級 1.2x */
.qmark{font-family:'Noto Serif TC',serif;font-weight:900;font-size:8.4rem;line-height:.6;color:var(--accent);opacity:.85;margin:0 0 .6rem -.46em;}
.frame[data-type="quote"] #content{display:flex;flex-direction:column;justify-content:center;}
.qby{font-size:2.28rem;color:var(--text-dim);margin-top:2rem;}

/* source — v0.9: 花磚牆 → 要讀者做的事 → 網址 → 來源（小字） */
.frame[data-type="source"]{background:linear-gradient(170deg,var(--dark) 0%,var(--dark-grad) 100%);}
.srcwall{width:1080px;height:360px;margin:0 -88px 46px;object-fit:cover;display:block;}
.frame[data-type="source"] #content{top:176px;height:1096px;}
.cta{font-family:'Noto Serif TC',serif;font-size:46px;line-height:1.52;color:var(--text);font-weight:700;white-space:pre-line;}
.srcurl{margin-top:30px;font-size:42px;line-height:1.35;color:var(--accent);font-weight:700;overflow-wrap:anywhere;}
.about{margin-top:16px;font-size:30px;color:var(--text-dim);}
.srctitle{margin-top:34px;padding-top:26px;border-top:2px solid rgba(244,240,234,.16);font-weight:700;font-size:28px;color:rgba(244,240,234,.8);}
.srclist{margin-top:10px;font-size:28px;line-height:1.6;color:var(--text-dim);}
.srclist span{display:inline-block;margin-right:1.5em;}
</style>
</head>
<body>
<div class="frame" id="frame">
  <div class="progress" id="progress"></div>
  <div id="bg"></div>
  <div class="brandrow">
    <span class="wordmark"><img class="t" src="${brand.tile}" alt=""><img class="w" src="${brand.wordmark}" alt="Taiwan.md"></span>
    <span class="pageno" id="pageno"></span>
  </div>
  <div id="content"></div>
</div>
<script>
const HERO='${heroUri}';
const WALL='${wallUri}';

// v0.8: 輕量語法高亮 — identifier / number / operator / CJK 分色（code-block 母片用）
window.__hl = (code) => {
  const re = /([A-Za-z_][\\w.\\-@\\/]*)|(\\d[\\d.]*%?)|(=|·|→|\\||├─|└─?)|(\\s+)|([\\s\\S])/g;
  return String(code).replace(re, (m, id, num, op, ws) => {
    if (id) return '<span class="t-id">'+id+'</span>';
    if (num) return '<span class="t-num">'+num+'</span>';
    if (op) return '<span class="t-op">'+op+'</span>';
    if (ws) return ws;
    return '<span class="t-cjk">'+m+'</span>';
  });
};

window.__renderSlide = (s) => {
  const frame=document.getElementById('frame');
  const content=document.getElementById('content');
  frame.setAttribute('data-type', s.type);
  const bg = document.getElementById('bg');
  bg.innerHTML = !HERO ? ''
    : s.type==='cover' && s.hero ? '<img class="heroimg" src="'+HERO+'"><div class="heroshade"></div>'
    : s.type==='quote' ? '<img class="heroimg dim" src="'+HERO+'">' : '';
  // progress bar width
  document.getElementById('progress').style.width = Math.round((s.index/s.total)*100)+'%';
  // page no (hide on cover)
  document.getElementById('pageno').textContent = s.type==='cover' ? '' : (s.index+' / '+s.total);
  // 標題：Node 端已經拆好行（titleHtml），這裡只給字級上限
  const T = (cap, cls) => s.titleHtml ? '<div class="fit '+(cls||'')+'" data-cap="'+cap+'">'+s.titleHtml+'</div>' : '';

  let html='';
  if (s.type==='cover'){
    html += s.kicker ? '<span class="kicker">'+s.kicker+'</span>' : '';
    html += T(118);
    html += s.subtitle ? '<p class="subtitle">'+s.subtitle+'</p>' : '';
    html += s.date ? '<div class="coverdate">'+s.date+'</div>' : '';
    html += '<span class="swipe">滑看完整故事 →</span>';
  } else if (s.type==='section' || s.type==='point'){
    // 'point' kept as alias for backward-compat; canonical is 'section'
    if (s.type==='point') document.getElementById('frame').setAttribute('data-type','section');
    html += T(104);
    if (s.imageUri) html += '<div class="secimg" style="background-image:url('+s.imageUri+')"></div>';
    html += s.caption ? '<div class="seccap">'+s.caption+'</div>' : '';
    html += s.body ? '<div class="body">'+s.body+'</div>' : '';
    html += s.code ? '<div class="codeblock">'+window.__hl(s.code)+'</div>' : '';
  } else if (s.type==='figure'){
    const pic = s.imageUri ? '<img class="figimg" src="'+s.imageUri+'" style="height:'+s.imageH+'px">' : '';
    const cap = s.caption ? '<div class="figcap">'+s.caption+'</div>' : '';
    html += s.imageSide ? '<div class="figside">'+pic+'<div class="side">'+T(80)+cap+'</div></div>' : pic+cap+T(80);
    html += s.body ? '<div class="body">'+s.body+'</div>' : '';
  } else if (s.type==='bullets'){
    html += T(92);
    const items = s.items||[];
    const style = s.item_style||'dot';
    html += '<ul class="blist" data-style="'+style+'">'+items.map(t=>'<li><span>'+t+'</span></li>').join('')+'</ul>';
    html += s.caveat ? '<div class="bcaveat">'+s.caveat+'</div>' : '';
  } else if (s.type==='stat'){
    // 「45｜55」配「同意｜反對」：兩邊各自對齊，不用讀者自己配對
    const bar = /\\s*[｜|]\\s*/;
    const vs = String(s.value||'').split(bar), us = String(s.unit||'').split(bar);
    if (vs.length === 2 && us.length === 2)
      html += '<div class="statpair">'+vs.map((v,i)=>'<div><div class="fit statval" data-cap="250"><span>'+v+'</span></div><div class="statunit">'+us[i]+'</div></div>').join('')+'</div>';
    else {
      html += T(250,'statval');
      html += s.unit ? '<div class="statunit">'+s.unit+'</div>' : '';
    }
    html += s.label ? '<div class="statlabel">'+s.label+'</div>' : '';
  } else if (s.type==='chart-bars'){
    // graph.md tw-bars: 排序大→小（除非 sort:false 固定類別）/ 長條從 0 / 寬度比例縮放
    html += T(84);
    let bars = s.bars || [];
    if (s.sort !== false) bars = bars.slice().sort((a,b)=>(Math.abs(b.value)||0)-(Math.abs(a.value)||0));
    const max = Math.max(1, ...bars.map(b=>Math.abs(b.value)||0));
    html += bars.map(b=>{
      const w = Math.max(2, Math.round((Math.abs(b.value)||0)/max*100));
      const val = b.display != null ? b.display : (b.value != null ? b.value : '');
      return '<div class="cb-row'+(b.off?' off':'')+'">'
        + '<div class="cb-head"><span class="cb-label">'+(b.label||'')+'</span><span class="cb-val">'+val+'</span></div>'
        + '<div class="cb-track"><div class="cb-fill" style="width:'+w+'%"></div></div>'
        + (b.note ? '<div class="cb-note">'+b.note+'</div>' : '')
        + '</div>';
    }).join('');
    html += s.source_note ? '<div class="cb-source">'+s.source_note+'</div>' : '';
  } else if (s.type==='chart-stat'){
    // graph.md tw-stat: 2-4 並排數字
    html += T(84);
    const items = s.stats || [];
    html += '<div class="cs-grid">'+items.map(it=>
      '<div class="cs-item">'
      + '<span class="cs-val">'+(it.value||'')+'</span>'
      + (it.label ? '<span class="cs-label">'+it.label+'</span>' : '')
      + (it.note ? '<span class="cs-note">'+it.note+'</span>' : '')
      + '</div>').join('')+'</div>';
    html += s.source_note ? '<div class="cs-source">'+s.source_note+'</div>' : '';
  } else if (s.type==='versus'){
    // graph.md tw-versus: 兩制度逐點對照
    html += T(84);
    html += '<div class="vs-head"><div>'+(s.left||'')+'</div><div>'+(s.right||'')+'</div></div>';
    html += (s.rows||[]).map(r=>{
      const l = r.l != null ? r.l : (Array.isArray(r) ? r[0] : '');
      const rr = r.r != null ? r.r : (Array.isArray(r) ? r[1] : '');
      return '<div class="vs-row"><div>'+l+'</div><div>'+rr+'</div></div>';
    }).join('');
  } else if (s.type==='chart-timeline'){
    // graph.md tw-timeline: 節點時間軸
    html += T(84);
    html += '<div class="tl-list">'+(s.nodes||[]).map(n=>
      '<div class="tl-node">'
      + (n.year ? '<div class="tl-year">'+n.year+'</div>' : '')
      + (n.label ? '<div class="tl-label">'+n.label+'</div>' : '')
      + (n.desc ? '<div class="tl-desc">'+n.desc+'</div>' : '')
      + '</div>').join('')+'</div>';
  } else if (s.type==='chart-waffle'){
    // graph.md tw-waffle: 100 格部分對全體；accent 明度階（色盲友善）
    // v0.8: 三 tint 明度+彩度雙軸分離，且全部明顯亮於主底 #1a3c34（critic：原 dark 類沉進背景數不出來）
    const PAL = ['#5fd9c0','#3f9e8c','#9fc4b9','#7aa99d','#c6d8d1','#8a9aa2'];
    const cells = s.cells||[];
    html += T(84);
    const seq=[];
    cells.forEach((c,i)=>{ const cnt=Math.round(Math.abs(c.pct)||0); for(let k=0;k<cnt;k++) seq.push(i); });
    const grid = Array.from({length:100},(_,i)=>{
      const ci = seq[i];
      return ci>=0 && ci!=null ? '<div class="wf-cell" style="background:'+PAL[ci%PAL.length]+'"></div>' : '<div class="wf-cell"></div>';
    }).join('');
    html += '<div class="wf-grid">'+grid+'</div>';
    html += '<div class="wf-legend">'+cells.map((c,i)=>
      '<div class="wf-leg"><span class="wf-sw" style="background:'+PAL[i%PAL.length]+'"></span>'
      +'<span>'+(c.label||'')+'</span><span class="wf-pct">'+(c.pct!=null?c.pct+'%':'')+'</span></div>').join('')+'</div>';
    html += s.source_note ? '<div class="wf-source">'+s.source_note+'</div>' : '';
  } else if (s.type==='chart-heatmap'){
    // graph.md tw-heatmap: 矩陣，每欄各自正規化成 accent 不透明度
    const cols = s.cols||[];
    const rows = s.rows||[];
    html += T(84);
    const colMax = cols.map((_,ci)=>Math.max(1,...rows.map(r=>Math.abs((r.values||[])[ci])||0)));
    const thead='<tr><th class="hm-corner">'+(s.corner||'')+'</th>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr>';
    const tbody=rows.map(r=>'<tr><td class="hm-rowhead">'+(r.label||'')+'</td>'
      +(r.values||[]).map((v,ci)=>{
        // v0.8: 二次曲線拉大值差對比（critic：相近值看起來同色），低端 .12 不刺眼、高端 .62 仍克制
        const _r = (Math.abs(v) || 0) / colMax[ci];
        const op = 0.12 + _r * _r * 0.5;
        return '<td class="hm-cell" style="background:rgba(0,212,170,'+op.toFixed(2)+')">'+(v!=null?v:'')+'</td>';
      }).join('')+'</tr>').join('');
    html += '<table class="hm-table"><thead>'+thead+'</thead><tbody>'+tbody+'</tbody></table>';
    html += s.source_note ? '<div class="hm-source">'+s.source_note+'</div>' : '';
  } else if (s.type==='chart-line'){
    // graph.md tw-line: 趨勢折線，自動 y 範圍 + 終點直接標籤（不用圖例）
    html += T(84);
    const xs = s.x||[];
    const series = s.series||[];
    const W=900,H=520,PL=78,PR=210,PT=34,PB=72;
    const allY = series.flatMap(se=>(se.points||[])).filter(v=>v!=null).map(Number);
    let ymin=Math.min(...allY), ymax=Math.max(...allY);
    if(!isFinite(ymin)){ymin=0;ymax=1;}
    if(ymin===ymax){ymin-=1;ymax+=1;}
    const pad=(ymax-ymin)*0.12; ymin-=pad; ymax+=pad;
    const n=xs.length;
    const xAt=i=> PL + (n<=1?0:(i/(n-1))*(W-PL-PR));
    const yAt=v=> PT + (1-((v-ymin)/(ymax-ymin)))*(H-PT-PB);
    const COL=['#00d4aa','#4fd1b0','#7de8d0','#1a9e85'];
    const by=H-PB; // x 軸基線 y
    let svg='<svg class="ln-svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid meet">';
    // v0.7: 軸線結構 + 每點數值標籤（哲宇 callout「缺圖說跟線條、看不太懂」）
    xs.forEach((xl,i)=>{ const x=xAt(i); svg+='<line x1="'+x+'" y1="'+PT+'" x2="'+x+'" y2="'+by+'" stroke="rgba(244,240,234,.06)"/>'; });
    svg+='<line x1="'+PL+'" y1="'+by+'" x2="'+(W-PR+50)+'" y2="'+by+'" stroke="rgba(244,240,234,.24)" stroke-width="2"/>'; // x 軸
    svg+='<line x1="'+PL+'" y1="'+PT+'" x2="'+PL+'" y2="'+by+'" stroke="rgba(244,240,234,.16)" stroke-width="2"/>'; // y 軸
    xs.forEach((xl,i)=>{ svg+='<text x="'+xAt(i)+'" y="'+(by+44)+'" text-anchor="middle" font-size="26">'+xl+'</text>'; });
    // v0.8: series 可標 ref:true → 虛線基準（dim、無點、無值標籤、單一右標）vs 實測序列（critic：平直基準畫成兩點實線像被測量）
    series.forEach((se,si)=>{
      const isRef = !!se.ref;
      const col = isRef ? 'rgba(244,240,234,.5)' : COL[si%COL.length];
      const ps=se.points||[];
      svg+='<polyline points="'+ps.map((v,i)=>xAt(i)+','+yAt(v)).join(' ')+'" fill="none" stroke="'+col+'" stroke-width="'+(isRef?3:5)+'"'+(isRef?' stroke-dasharray="11 9"':'')+' stroke-linejoin="round" stroke-linecap="round"/>';
      if(!isRef) ps.forEach((v,i)=>{
        svg+='<circle cx="'+xAt(i)+'" cy="'+yAt(v)+'" r="7" fill="'+col+'"/>';
        svg+='<text x="'+xAt(i)+'" y="'+(yAt(v)-22)+'" text-anchor="middle" font-size="29" font-weight="700" fill="'+col+'">'+v+'</text>';
      });
      const lastI=ps.length-1;
      if(lastI>=0) svg+='<text class="ln-end" x="'+(xAt(lastI)+18)+'" y="'+(yAt(ps[lastI])+8)+'" font-size="'+(isRef?23:25)+'" fill="'+col+'">'+(se.name||'')+'</text>';
    });
    svg+='</svg>';
    html += svg;
    html += s.source_note ? '<div class="ln-source">'+s.source_note+'</div>' : '';
  } else if (s.type==='quote'){
    html += '<div class="qmark">“</div>';
    html += T(112);
    html += s.by ? '<div class="qby">'+s.by+'</div>' : '';
  } else if (s.type==='source'){
    html += '<img class="srcwall" src="'+WALL+'">';
    html += s.cta ? '<div class="cta">'+s.cta+'</div>' : '';
    html += s.url ? '<div class="srcurl">'+s.url+'</div>' : '';
    html += s.about ? '<div class="about">'+s.about+'</div>' : '';
    html += '<div class="srctitle">資料來源</div><div class="srclist">'+(s.sources||[]).map((x)=>'<span>'+x+'</span>').join('')+'</div>';
  }
  content.innerHTML = html;
};

/** 標題依寬度撐到上限；內文（rem）依剩下的高度撐大。回傳還有沒有溢出。 */
const GROW = { section: 1.6, point: 1.6, cover: 1, source: 1, figure: 1.3, 'chart-waffle': 1.1 };
window.__fit = async (type) => {
  const root = document.documentElement;
  const content = document.getElementById('content');
  await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  for (const t of content.querySelectorAll('.fit')) {
    const box = t.parentElement.clientWidth;
    t.style.fontSize = '100px';
    const w = Math.max(0, ...[...t.querySelectorAll('span:not(.long)')].map((e) => {
      const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width;
    }));
    const long = t.querySelector('.long');
    t.style.fontSize = Math.floor(Math.min(+t.dataset.cap, long ? 72 : 999, w ? (box / w) * 100 : 999)) + 'px';
  }
  const cover = type === 'cover';
  const over = () => {
    const last = content.lastElementChild;
    if (!last) return false;
    const bottom = last.getBoundingClientRect().bottom - content.getBoundingClientRect().top;
    const wide = [...content.querySelectorAll('*')].some((e) => !e.matches('.figimg,.srcwall') && e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 0 && getComputedStyle(e).display !== 'inline');
    return (cover ? bottom > 900 : bottom > content.clientHeight) || wide;
  };
  const grow = (min) => {
    for (let k = GROW[type] ?? 1.45; k >= min; k -= 0.02) {
      root.style.fontSize = 16 * k + 'px';
      if (!over()) return { k: +k.toFixed(2), over: false };
    }
    return null;
  };
  // 字會小到難讀時，先讓照片矮一點
  const img = content.querySelector('.figimg');
  for (let h = img ? img.offsetHeight : 0; h > 480; h -= 40) {
    img.style.height = h + 'px';
    const fit = grow(1.1);
    if (fit) return fit;
  }
  return grow(0.8) ?? { k: 0.8, over: true };
};

window.__waitFontReady = async () => {
  await document.fonts.ready;
  const loaded = await Promise.all([
    document.fonts.load('900 80px "Noto Serif TC"'),
    document.fonts.load('700 40px "Noto Serif TC"'),
    document.fonts.load('700 30px "Noto Sans TC"'),
    document.fonts.load('400 30px "Noto Sans TC"'),
  ]);
  // 字型樣式表沒載到時 load() 回空陣列（check() 反而回 true），所以看有沒有真的載到字型檔
  return loaded.every((faces) => faces.length > 0);
};
window.__doubleRaf = () => new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
</script>
</body>
</html>`;
}
