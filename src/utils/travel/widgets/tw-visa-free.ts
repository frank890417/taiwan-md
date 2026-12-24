/**
 * tw-visa-free — 免簽護照查詢（入境章）。資料：src/data/travel/visa-free.json。
 *
 * 伺服器先渲染完整名單（依天數分組，天數相同的組合併成一張卡、卡內各一列；每組的國家 chip 收在原生
 * <details>「看 N 國」，註記清單收在 <details>「註記（n）」，內容都在 HTML 裡），沒有 JS 時頁面照樣完整。JS 起來後多出「你的護照」選擇器（選項只放名單上的國家）：
 * 選了以後，上方答案卡由「已渲染的 DOM」組出：國名＋該組標題＋該組共同條件＋該國註記，並把該國 chip 標亮。
 * 名單外的國籍不在選項裡，答案區維持通用說明。中國、香港、澳門不是選項，也不出現在任何提示文字裡
 * （各國註記裡的出生地條件是資料原文，照原樣顯示）。
 *
 * 版面包裝（2026-12 T5b）：選擇器與答案卡包在 .tv-visa-top、兩個註記收合包在 .tv-visa-more，
 * 容器夠寬時（visa.css）各自左右並排；文字與資料不變。
 */
import { pickLoc, tx, txTree } from '../../../i18n/overlay.ts';
import { esc, type TravelWidget } from '../render-core';

const S = {
  zh: {
    label: '你的護照',
    placeholder: '選擇國家',
    hint: '選你的護照，看免簽幾天、條件是什麼。',
    notListed:
      '名單上沒有你的護照？看下一節「不在名單上，怎麼辦？」，或查外交部領事事務局的簽證頁。',
    condAll: '共同條件',
    condGroup: '這一組的條件',
    noteFor: '這本護照的註記',
    notes: '注意事項',
    asterisk: '有 * 的國家另有條件，註記在下方。',
    answerAria: '查詢結果',
    unit: '天免簽',
    seeN: (n: number) => `看 ${n} 國`,
    notesN: (n: number) => `註記（${n}）`,
  },
  en: {
    label: 'Your passport',
    placeholder: 'Choose a country',
    hint: 'Pick your passport to see how many days you get and on what conditions.',
    notListed:
      'Not on the list? See the next section, or the Bureau of Consular Affairs visa pages.',
    condAll: 'Conditions for all',
    condGroup: 'Conditions for this group',
    noteFor: 'Note for this passport',
    notes: 'Notes',
    asterisk: 'Countries marked * have extra conditions, listed below.',
    answerAria: 'Result',
    unit: 'days visa-free',
    seeN: (n: number) => (n === 1 ? `See 1 country` : `See ${n} countries`),
    notesN: (n: number) => `Notes (${n})`,
  },
};

function visaCopy(lang: string): typeof S.en {
  if (lang === 'en') return S.en;
  return {
    ...txTree(S.en, lang, S.zh),
    seeN: (n) =>
      tx('See countries ({n})', lang, '看 {n} 國').replace('{n}', String(n)),
    notesN: (n) =>
      tx('Notes ({n})', lang, '註記（{n}）').replace('{n}', String(n)),
  };
}

const CLIENT = `(function(){
  var roots=document.querySelectorAll('.tv-visa');
  for(var r=0;r<roots.length;r++)(function(root){
    var sel=root.querySelector('.tv-visa-select');
    var box=root.querySelector('[data-visa-answer]');
    var tool=root.querySelector('.tv-visa-tool');
    if(!sel||!box||!tool)return;
    tool.hidden=false;
    var hint=box.querySelector('.tv-vans-hint');if(hint)hint.hidden=false;
    var def=box.innerHTML;
    var chips=root.querySelectorAll('.tv-chip');
    var shared=root.querySelector('[data-visa-shared-cond]');
    function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
    function line(cls,label,text){var p=el('p',cls);p.appendChild(el('b',null,label+' '));p.appendChild(document.createTextNode(text));return p;}
    function show(code){
      for(var i=0;i<chips.length;i++)chips[i].classList.toggle('is-hit',chips[i].getAttribute('data-code')===code);
      if(!code){box.innerHTML=def;box.className='tv-visa-answer';var h=box.querySelector('.tv-vans-hint');if(h)h.hidden=false;return;}
      var chip=root.querySelector('.tv-chip[data-code="'+code+'"]');if(!chip)return;
      var g=chip.closest('.tv-vgroup');
      var rw=chip.closest('.tv-vrow')||g;
      var det=chip.closest('details');if(det)det.open=true;
      var own=rw.querySelector('.tv-vg-cond');
      var cond=own?own.textContent:(shared?shared.textContent:'');
      var condLabel=own?root.getAttribute('data-l-group'):root.getAttribute('data-l-all');
      var out=el('div','tv-vans');
      out.appendChild(el('p','tv-vans-name',chip.getAttribute('data-name')));
      var big=el('p','tv-vans-big');
      rw.querySelector('.tv-vg-title').textContent.split(/(\\d+)/).forEach(function(t,i){if(i%2)big.appendChild(el('span','tv-num',t));else if(t)big.appendChild(document.createTextNode(t));});
      out.appendChild(big);
      if(cond)out.appendChild(line('tv-vans-cond',condLabel,cond));
      var k=chip.getAttribute('data-note');
      if(k){var n=root.querySelector('.tv-visa-foot li[data-k="'+k+'"] .tv-note-text');if(n)out.appendChild(line('tv-vans-note',root.getAttribute('data-l-note'),n.textContent));}
      box.innerHTML='';box.appendChild(out);
      box.className='tv-visa-answer is-hit '+g.getAttribute('data-tone');
    }
    sel.addEventListener('change',function(){show(sel.value);});
  })(roots[r]);
})();`;

const TONES = ['tv-vg-a', 'tv-vg-b', 'tv-vg-c', 'tv-vg-d'];

const widget: TravelWidget = {
  kind: 'tw-visa-free',
  clientScript: CLIENT,
  render(_body, ctx) {
    const v = ctx.visa;
    if (!v || !v.verifiedAt || !Array.isArray(v.groups) || !v.groups.length)
      return '';
    const s = ctx.zh ? S.zh : visaCopy(ctx.lang);
    const name = (c: { zh: string; en: string }) => pickLoc(c, ctx.lang);
    ctx.useSource({
      url: v.sourceUrl,
      name: v.sourceName,
      verifiedAt: v.verifiedAt,
      cadence: v.cadence,
    });

    // 註記依文字去重：同一句註記掛在好幾國時只寫一次，後面列出是哪幾國
    const noteKey = new Map<string, number>();
    const notes: Array<{ text: string; names: string[] }> = [];
    const all: Array<{ code: string; name: string }> = [];
    const baseCond = ctx.pick(v.groups[0].conditions);

    // 天數與條件都相同的組合併成一張卡（卡內一列一組）；條件不同的（試辦）自成一條橫列，
    // 不然條件長文會把那一欄撐高，旁邊兩張卡空一大塊
    const ownCond = (g: (typeof v.groups)[number]) =>
      ctx.pick(g.conditions) !== baseCond;
    const cards: Array<typeof v.groups> = [];
    for (const g of v.groups) {
      const last = cards[cards.length - 1];
      if (last && last[0].days === g.days && !ownCond(g) && !ownCond(last[0]))
        last.push(g);
      else cards.push([g]);
    }
    const groups = cards
      .map((gs, gi) => {
        const rowsHtml = gs
          .map((g) => {
            const own = ctx.pick(g.conditions);
            const chips = g.countries
              .map((c) => {
                all.push({ code: c.code, name: name(c) });
                let k = '';
                if (c.note) {
                  const text = ctx.pick(c.note);
                  if (!noteKey.has(text)) {
                    noteKey.set(text, notes.length + 1);
                    notes.push({ text, names: [] });
                  }
                  const idx = noteKey.get(text)!;
                  notes[idx - 1].names.push(name(c));
                  k = String(idx);
                }
                return (
                  `<li class="tv-chip${k ? ' has-note' : ''}" data-code="${esc(c.code)}" data-name="${esc(name(c))}"${k ? ` data-note="${k}"` : ''}>` +
                  `${esc(name(c))}${k ? '<span class="tv-chip-star" aria-hidden="true">*</span>' : ''}</li>`
                );
              })
              .join('');
            return (
              `<div class="tv-vrow"><h3 class="tv-vg-title">${esc(ctx.pick(g.label))}</h3>` +
              (own !== baseCond
                ? `<p class="tv-vg-cond">${esc(own)}</p>`
                : '') +
              `<details class="tv-vdet"><summary>${esc(s.seeN(g.countries.length))}</summary><ul class="tv-chips">${chips}</ul></details></div>`
            );
          })
          .join('');
        const tone = TONES[gi % TONES.length];
        return (
          `<section class="tv-vgroup ${tone}${ownCond(gs[0]) ? ' is-wide' : ''}" data-tone="${tone}" data-days="${gs[0].days}">` +
          `<div class="tv-vg-days" aria-hidden="true"><span class="tv-vg-n">${esc(String(gs[0].days))}</span><span class="tv-vg-u">${esc(s.unit)}</span></div>` +
          `<div class="tv-vg-main">${rowsHtml}</div></section>`
        );
      })
      .join('');

    const collator = new Intl.Collator(ctx.zh ? 'zh-TW' : 'en');
    const options = all
      .sort((a, b) => collator.compare(a.name, b.name))
      .map((c) => `<option value="${esc(c.code)}">${esc(c.name)}</option>`)
      .join('');

    const foot = notes
      .map(
        (n, i) =>
          `<li data-k="${i + 1}"><span class="tv-note-names">${esc(n.names.join(ctx.zh ? '、' : ', '))}*</span>` +
          `${ctx.zh ? '：' : ': '}<span class="tv-note-text">${esc(n.text)}</span></li>`,
      )
      .join('');
    const general = (v.notes ?? [])
      .filter((n) => !n.internal)
      .map((n) => `<li>${esc(pickLoc(n, ctx.lang))}</li>`)
      .join('');

    return (
      `<div class="tv-visa" data-verified="${esc(v.verifiedAt)}" data-cadence="${esc(v.cadence)}" data-expires="" ` +
      `data-l-all="${esc(s.condAll)}" data-l-group="${esc(s.condGroup)}" data-l-note="${esc(s.noteFor)}">` +
      `<div class="tv-visa-top"><div class="tv-visa-tool" hidden><label class="tv-visa-label" for="tv-visa-select">${esc(s.label)}</label>` +
      `<select id="tv-visa-select" class="tv-visa-select"><option value="">${esc(s.placeholder)}</option>${options}</select></div>` +
      `<div class="tv-visa-answer" data-visa-answer aria-live="polite" aria-label="${esc(s.answerAria)}">` +
      `<p class="tv-vans-hint" hidden>${esc(s.hint)}</p><p class="tv-visa-not-listed">${esc(s.notListed)}</p></div></div>` +
      `<p class="tv-visa-cond"><b>${esc(s.condAll)}</b> <span data-visa-shared-cond>${esc(baseCond)}</span></p>` +
      `<div class="tv-vgroups">${groups}</div>` +
      (foot || general ? '<div class="tv-visa-more">' : '') +
      (foot
        ? `<details class="tv-visa-footbox"><summary>${esc(s.notesN(notes.length))}</summary><ul class="tv-visa-foot">${foot}</ul></details>`
        : '') +
      (general
        ? `<details class="tv-visa-notesbox"><summary>${esc(s.notes)}</summary><ul class="tv-visa-notes">${general}</ul></details>`
        : '') +
      (foot || general ? '</div>' : '') +
      `<span class="tv-fact-stale" hidden>${ctx.zh ? '可能已變動' : tx('May have changed', ctx.lang, '可能已變動')}</span></div>`
    );
  },
};
export default widget;
