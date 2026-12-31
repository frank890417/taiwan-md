/**
 * brand-zh-TW.ts — /brand 識別手冊的中文字串表（頁面專用，不併入全站 ui.ts）。
 *
 * 由 src/i18n/brand.ts 載入，模板用 brandT(lang) 取字。
 * - key 以 `.html` 結尾的值用 set:html 輸出（其他語言可在裡面放 <i> 標作品名）；
 *   連結與 <code> 一律留在模板裡，不放進字串（頁面的 scoped CSS 才對得到）。
 * - `{name}` 是代入值。
 * - `brand.data.*` 對應資料檔（tile.json／identity.json）帶來的中文：模板拿資料裡的中文
 *   跟這裡的值比對，對得上才翻譯；上游改了字，頁面就照原樣顯示資料裡的中文。
 * - `brand.icons.label.*` 同理，對應 src/icons/taiwan-icons.mjs 的 iconGroups。
 * - 主題磚的十三個主題名不在這裡，沿用全站 ui.ts 的 categoryConfig.<slug>。
 * - 沒進這張表、刻意留中文的：花磚組合裡的中文標準字外框、字體樣張、應用示意裡的範例文字。
 * 新增語言：照 brand-en.ts 的形狀寫 brand-<lang>.ts，key 一個不少，再到 brand.ts 加兩行。
 */
export const brandZhTW = {
  'zh-TW': {
    // ── 頁面 meta 與共用 ──────────────────────────────────────────
    'brand.meta.title': '識別手冊',
    'brand.meta.description':
      'Taiwan.md 識別手冊：台灣本島嵌在一片花磚中央，四角各是四分之一朵花，拼成牆才開成整朵。標誌、標準字、色彩、字體、圖示、圖形元素、主題磚的規格與下載。',
    'brand.manualName': 'Taiwan.md 識別手冊',
    'brand.list.sep': '、',
    'brand.plate': '圖版 {n}',
    'brand.lockup.aria': 'Taiwan.md 標誌與標準字組合',
    'brand.spec.useIn': '用在',
    'brand.spec.notIn': '不用在',

    // ── 封面與章節 ────────────────────────────────────────────────
    'brand.cover.title':
      '台灣本島嵌在一片花磚中央，四角各是四分之一朵花；磚一片片拼起來，花才開成整朵。',
    'brand.cover.wall.alt': '花磚牆：{cols} × {rows} 共 {tiles} 片',
    'brand.cover.plate.caption':
      '花磚牆 {cols} × {rows}，{tiles} 片，{kinds} 種花樣',
    'brand.cover.nav.aria': '手冊章節',
    'brand.ch.origin': '緣起與概念',
    'brand.ch.mark': '標誌',
    'brand.ch.wordmark': '標準字',
    'brand.ch.color': '色彩',
    'brand.ch.type': '字體',
    'brand.ch.icons': '圖示',
    'brand.ch.graphics': '圖形元素',
    'brand.ch.categories': '主題磚',
    'brand.ch.layout': '版面與語氣',
    'brand.ch.sources': '來源等級與專業引用分',
    'brand.ch.apps': '應用',
    'brand.ch.use': '使用規範',
    'brand.ch.downloads': '下載',

    // ── 01 緣起與概念 ─────────────────────────────────────────────
    'brand.origin.lede.html':
      'Taiwan.md 的識別出自生成藝術作品《萬花磚》，由藝術家吳哲宇與 Taiwan.md 共生創作。',
    'brand.origin.panel.alt':
      '《萬花磚》四乘四的十六片花磚，八種釉色，其中一片的磚心是台灣本島',
    'brand.origin.panel.caption.html':
      '《萬花磚》4 × 4。從《島嶼釉記》{cols} × {rows} 的牆上截出一塊，磚與磚交會處的角花拼成整朵。',
    'brand.origin.quote.source': '吳哲宇，2026 年 12 月 4 日的訪談',
    'brand.origin.quote.note': '',
    'brand.origin.source': '引句出處：吳哲宇，2026 年 12 月 4 日的訪談',

    'brand.origin.work.title': '作品',
    'brand.origin.work.desc': '作品名、藝術家、版本與使用範圍。',
    'brand.origin.work.algorithm.term': '演算法',
    'brand.origin.work.algorithm.name.html':
      '《萬花磚》Myriad Tiles（英文名暫定）',
    'brand.origin.work.algorithm.desc': '一套生成台灣花磚的演算法',
    'brand.origin.work.wall.term': '牆',
    'brand.origin.work.wall.name.html':
      '《島嶼釉記》Glazed Island Chronicles（英文名暫定）',
    'brand.origin.work.wall.desc.html': '以《萬花磚》為 Taiwan.md 燒製的花磚牆',
    'brand.origin.work.artist.term': '藝術家',
    'brand.origin.work.artist.name': '吳哲宇',
    'brand.origin.work.artist.rest': '（Che-Yu Wu），與 Taiwan.md 共生創作',
    'brand.origin.work.version.term': '版本',
    'brand.origin.work.version.desc': 'v1.0，第一個概念版，2026 年 12 月 4 日',
    'brand.origin.work.scope.term': '使用範圍',
    'brand.origin.work.scope.desc':
      'Taiwan.md 專案範圍內自由使用，範圍以外請先聯繫作者。完整聲明：',
    'brand.origin.work.quote':
      '我覺得是共生，就是我與台灣.md一起創造的這個藝術作品。但是因為它跟我的藝術脈絡是完整連接起來的，我希望大家也可以順便認識這整個視覺後面的理念跟故事。',

    'brand.origin.question.title': '從一個提問開始',
    'brand.origin.question.desc': '2026 年 11 月 10 日至 12 月 4 日。',
    'brand.origin.question.p1.html':
      '《萬花磚》始於 2026 年 11 月 10 日的一個提問：Taiwan.md 的主視覺，能否改由花磚拼成？吳哲宇希望這套識別更有特色、能代表台灣，也能延伸到整個網站的各種應用。第一批樣張把標誌做成一片花磚，台灣本島成為磚心的主花。',
    'brand.origin.question.p2':
      '接下來不到一個月，作品在幾個選擇裡成形。主視覺成為一套可變的系統，像花磚的生產一樣由規則生成。取材只限台灣與日治時期的花磚。磚面從平塗改為上釉，帶出材質、凹凸與暈染，色彩的飽和度隨之收斂，並留下正常燒製會有的有機瑕疵。第一版的瑕疵過多，減量之後才定下現在的分寸。',

    'brand.origin.home.title': '老房子裡的花磚',
    'brand.origin.home.desc': '藝術家的記憶與教學。',
    'brand.origin.home.p1':
      '吳哲宇童年時在阿嬤家與外婆家的老房子裡見過花磚，當時並未特別留意。多年後，花磚經過有心人一片片保存、整理與展出，他才重新看見其中的美：「當有人特地的去策展過後，才發現這件事情的美。」',
    'brand.origin.home.oblique.alt':
      '同一塊 4 × 4 花磚從斜前方看，凸線浮起，釉面反光',
    'brand.origin.home.oblique.caption':
      '同一塊 4 × 4 從斜前方看，凸線的厚度與釉面的反光。',
    'brand.origin.home.p2':
      '花磚也一直出現在他的教學裡。教 p5.js 時，他談重複帶來的韻律，談色彩在畫面上排成視覺的詩句。在 Hahow 線上課程〈互動藝術程式創作入門〉講「重複」的單元，他舉的第一個例子就是台灣花磚。',
    'brand.origin.home.source':
      '引句出處：吳哲宇，2026 年 12 月 4 日的訪談。課程：Hahow〈互動藝術程式創作入門〉5-1〈基礎的迴圈〉',

    'brand.origin.algorithm.title': '花磚裡的演算法',
    'brand.origin.algorithm.desc.html': '《萬花磚》如何燒出一片磚。',
    'brand.origin.algorithm.p1':
      '在吳哲宇看來，花磚是人類美學裡早已存在的演算法。規則先行，每片磚的角落都能相接，「這些東西不管怎麼樣拼，它都可以形成一個完整的圖騰」。花磚因此落在人文與程式藝術的交會處，也與他多年的生成藝術創作接成同一條脈絡。',
    'brand.origin.algorithm.p2.html':
      '《萬花磚》把這套工藝寫成程式。每片磚的四角各帶四分之一朵花，磚與磚拼合，花才在交會處開成整朵。台灣本島的輪廓與中央山脈由高程資料計算而成，花葉由規則生成，都沒有手描或描摹實物磚。磚心花樣、角花、釉色，以及燒製時的斑駁與積釉，由規則與種子決定。同一個模子換一種釉，就是另一款磚。',
    'brand.origin.algorithm.junction.alt':
      '四片磚交會處，四個四分之一朵花拼成一朵粉紅色的花',
    'brand.origin.algorithm.junction.caption':
      '四片磚交會的那一角。每片磚角上各帶四分之一朵花，拼合後開成整朵。',

    'brand.origin.steps.title': '花磚怎麼燒出來',
    'brand.origin.steps.desc': '同一塊 2 × 2，從線稿到燒成的六個步驟。',
    'brand.origin.steps.intro.html':
      '《萬花磚》的每一片磚都從同一條產線燒出來。下面六張拍的是牆上同一塊 2 × 2：前三步是平面的貼圖，後三步在 three.js 裡算出凸線、釉面與燒製的痕跡。',
    'brand.origin.steps.1.title': '線稿',
    'brand.origin.steps.1.text':
      '程式照每片磚在牆上的座標挑出花樣，四片交會處補上角花。白線之後會凸起成凸線。',
    'brand.origin.steps.1.alt': '深灰底上的白色線稿，四片磚的花樣與台灣島輪廓',
    'brand.origin.steps.2.title': '原色',
    'brand.origin.steps.2.text': '每塊色面填進釉組的原色，凸線一律是奶白。',
    'brand.origin.steps.2.alt': '四片磚填上飽和的原色：酒紅、奶白、草綠',
    'brand.origin.steps.3.title': '降彩',
    'brand.origin.steps.3.text':
      '每個顏色在 OKLab 色彩空間裡往調暗後的色票移一半（DULL＝0.5），明度、彩度、色相一起內插。',
    'brand.origin.steps.3.alt': '同樣四片磚，顏色調暗了一半',
    'brand.origin.steps.4.title': '凸線',
    'brand.origin.steps.4.text':
      'three.js 依線稿把凸線抬高、算出法線，磚與磚之間留出磚縫。這時每塊顏色仍是均勻的一片。',
    'brand.origin.steps.4.alt': '四片立體的磁磚，凸線隆起，色面平整均勻',
    'brand.origin.steps.5.title': '上釉',
    'brand.origin.steps.5.text':
      '釉在凸線邊上變薄、在低處積厚，帶著流向、細釉粒、淡淡的開片與橘皮般的起伏。',
    'brand.origin.steps.5.alt': '上了釉的四片磚，色面有深淺與光澤',
    'brand.origin.steps.6.title': '燒成',
    'brand.origin.steps.6.text':
      '最後加上正常燒製的瑕疵：凸線粗細不一、色釉稍微偏出線外、零星鐵點，磚面也燒得微微翹曲。',
    'brand.origin.steps.6.alt': '燒成的四片磚，凸線略有歪斜，釉面帶細小瑕疵',

    'brand.origin.society.title': '不一樣的磚拼成一面牆',
    'brand.origin.society.desc': '花磚與台灣社會。',
    'brand.origin.society.p1':
      '花磚是台灣重要的文化記憶。吳哲宇喜歡花磚的組合方式：每片磚的顏色與樣態各不相同，仍能拼成一面完整而好看的牆。',
    'brand.origin.society.field.alt':
      '《島嶼釉記》牆上的四十八片花磚，八種釉色、各種花樣拼在一起，從斜前方看',
    'brand.origin.society.field.caption.html':
      '《島嶼釉記》牆上的 8 × 6 片，從斜前方看過去。',
    'brand.origin.society.p2':
      '他從中看見台灣社會的樣子。人們立場與想法各異，偶爾爭吵，最後拼出來的，仍是世界眼中、也是台灣人自己記憶裡，善良而有人情味的一面。',

    'brand.origin.flaws.title': '釉面上的瑕疵',
    'brand.origin.flaws.desc': '記憶的參差，與在修正中成長。',
    'brand.origin.flaws.p1':
      '每片磚都帶著燒製留下的斑駁與積釉，分量由種子決定。這些瑕疵對應知識庫的處境：不同族群從各自的視角看同一件事，想法與感受未必相同，資訊之間也有隔閡。吳哲宇認為，記憶裡細微的參差本來就是真實世界的狀態，瑕疵與歧義讓事情更立體，「所以我們更要讓立體的視角跟面向留下來」。',
    'brand.origin.flaws.closeup.alt':
      '釉面特寫：奶白釉上的開片細紋、一顆褐色鐵點，與沿凸線積深的藍釉',
    'brand.origin.flaws.closeup.caption':
      '釉面特寫。奶白釉上的開片細紋、一顆褐色鐵點，以及沿著凸線積深的藍釉。',
    'brand.origin.flaws.p2':
      '瑕疵也記錄著 Taiwan.md 的工作方式。這個專案在嘗試、出錯與修正的迴圈裡反覆迭代，正確性逐步提升。完美的狀態永遠到不了，這個專案仍盡力把機制設計完整，讓更多人參與進來。',

    'brand.origin.concept.title': '第一個概念版',
    'brand.origin.concept.desc': '會生長、會變異的作品，與它的版本紀錄。',
    'brand.origin.concept.p1.html':
      '現在上線的是《萬花磚》的第一個概念版。吳哲宇把作品的範圍定在演算法能產生的所有組合：「這可能性的領域之內，都是這個作品的定義」。他也為它設想了基因與進化，讓花磚這項文化工藝重新獲得生命，持續生長、變異。',
    'brand.origin.concept.p2':
      '幾個問題留待下一版回答：文章的類別、關鍵詞、文化與時間的更新，如何對應到一片磚，上釉的工序又對應知識庫的哪一種成長。',
    'brand.origin.concept.log.1.date': '11 月 10 日',
    'brand.origin.concept.log.1.text':
      'R1–R5 樣張。標誌是一片花磚，島是這片磚的主花。',
    'brand.origin.concept.log.2.date': '12 月 3 日',
    'brand.origin.concept.log.2.text':
      'R6。可變主視覺、淺深兩套預設、20 × 8 花磚牆、three.js 釉面渲染。',
    'brand.origin.concept.log.3.date': '12 月 4 日',
    'brand.origin.concept.log.3.text.html':
      'v1.0。只取台灣與日治時期的花磚、釉面與降彩度、正常燒製的瑕疵、預先渲染、識別手冊 v3。作品名定為《萬花磚》與《島嶼釉記》。',

    'brand.origin.memory.title': '一片磚，一段記憶',
    'brand.origin.memory.desc.html': '《島嶼釉記》這面牆如何生長。',
    'brand.origin.memory.p1.html':
      '《島嶼釉記》會隨 Taiwan.md 一起生長。越多人帶來知識與共同的記憶，演算法就有越多材料，燒出更多樣的磚。拼合不同顏色的碎片、組成一幅完整圖像的過程，本身就帶有策展的意味。',
    'brand.origin.memory.quote':
      '它們分別代表了某一種記憶，當大家的記憶拼湊起來，就形成了我們的集體記憶的花磚牆。',

    // ── 02 標誌 ──────────────────────────────────────────────────
    'brand.mark.lede': '一片花磚：台灣本島在中央，四角各四分之一朵花。',
    'brand.mark.hero.light.alt': 'Taiwan.md 花磚標誌，斜看',
    'brand.mark.hero.dark.alt': 'Taiwan.md 花磚標誌，深色預設，斜看',
    'brand.mark.hero.caption': '標誌・淺色預設（深色模式下換深色預設）',
    'brand.mark.structure.title': '構造',
    'brand.mark.structure.desc': '形式取自日治時期台灣民宅牆面上的彩色花磚。',
    'brand.mark.light.alt': 'Taiwan.md 花磚標誌，淺色預設',
    'brand.mark.dark.alt': 'Taiwan.md 花磚標誌，深色預設',
    'brand.mark.structure.shape.term': '形',
    'brand.mark.structure.shape.desc':
      '正方形。四角對稱，凸線圍出色塊；四片拼在一起，角上的花連成一朵。',
    'brand.mark.structure.island.term': '島',
    'brand.mark.structure.island.desc':
      '台灣本島的輪廓，用冰裂紋切成小格，米白、奶油黃、玫瑰三色交錯。',
    'brand.mark.structure.corners.term': '四角',
    'brand.mark.structure.corners.desc':
      '每角四分之一朵玫瑰：兩階花瓣、花心、兩片葉。',
    'brand.mark.structure.lines.term': '凸線',
    'brand.mark.structure.lines.desc':
      '每塊色面之間都是凸起的線，釉填在線圍起來的格子裡。',
    'brand.mark.structure.glaze.term': '釉面',
    'brand.mark.structure.glaze.desc':
      '釉在凸線邊緣積厚，平面有輕微起伏，帶少量正常燒製的瑕疵。起伏與瑕疵由座標決定，同一片每次渲染都一樣。',
    'brand.mark.structure.source.term': '原始碼',
    'brand.mark.sizes.title': '三種尺寸',
    'brand.mark.sizes.desc':
      '小到看不出釉面與四角的花，就換平塗版；16 px 另外凍結一版。',
    'brand.mark.sizes.render.label': '渲染版',
    'brand.mark.sizes.render.text': '64 px 以上，透明底 PNG',
    'brand.mark.sizes.flat.label': '平塗',
    'brand.mark.sizes.flat.text':
      '20–63 px：只留磚底與島，島放大、描一圈玫瑰色邊',
    'brand.mark.sizes.px16.text': '19 px 以下：磚底與島，不描邊',
    'brand.mark.sizes.actual': '實際大小 16 · 32 · 64 · 128',
    'brand.mark.versions.title': '色彩版本',
    'brand.mark.versions.desc': '淺底用瓶綠的磚，深底把底和島對調。',
    'brand.mark.versions.light': '淺色預設・淺底',
    'brand.mark.versions.dark': '深色預設・深底',
    'brand.mark.versions.mono': '單色（向量，印刷與單色場合）',
    'brand.mark.variable.title': '可變主視覺',
    'brand.mark.variable.desc':
      '標誌是一套規則。網站與 App 固定用兩套預設；活動與簡報可以從同一套規則生出自己的磚。',
    'brand.mark.variable.alt': '同一套規則生出的十二片花磚',
    'brand.mark.variable.fixed.term': '固定',
    'brand.mark.variable.fixed.desc':
      '正方形、島在中央、四角各四分之一朵花、凸線',
    'brand.mark.variable.vary.term': '可換',
    'brand.mark.variable.vary.desc':
      '釉 {glazes} 種 × 角花 {corners} 種（{cornerNames}）× 島的切法 {fills} 種（{fillNames}）× 有無葉，共 {combos} 種',
    'brand.mark.variable.mark.term': '標誌',
    'brand.mark.variable.mark.desc': '玫瑰角花、冰裂紋的島、有葉；釉用兩套預設',

    // 淺深兩套預設的名字（tile.json presets.*.name）
    'brand.preset.light': '淺色預設',
    'brand.preset.dark': '深色預設',

    // ── 03 標準字 ────────────────────────────────────────────────
    'brand.wordmark.lede': '九個字母用同一套字，.md 只換顏色。',
    'brand.wordmark.guide.aria': '標準字的基線、x 字高與大寫高',
    'brand.wordmark.guide.cap': '大寫高 {n}',
    'brand.wordmark.guide.xh': 'x 字高 {n}',
    'brand.wordmark.guide.base': '基線 0',
    'brand.wordmark.glyphs.title': '字形',
    'brand.wordmark.glyphs.font.term': '字體',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader，光學尺寸 72，字重 500（OFL）',
    'brand.wordmark.glyphs.spacing.term': '字距',
    'brand.wordmark.glyphs.spacing.desc': '整字收 {n}／1000 em，字偶照字體內建',
    'brand.wordmark.glyphs.delivery.term': '交付',
    'brand.wordmark.glyphs.delivery.desc': '全部轉成向量外框，不需要對方裝字',
    'brand.wordmark.glyphs.note':
      'Newsreader 是 Production Type 為 Google Fonts 做的新聞閱讀襯線字，帶光學尺寸軸；標準字取最大的 72，筆畫對比比內文版本鮮明。用開源字，fork 的站才能合法重製自己的標準字。',
    'brand.wordmark.ratio.title': '組合比例',
    'brand.wordmark.ratio.desc':
      '以大寫高 X（T 的高度）為單位，放大縮小都不走樣。',
    'brand.wordmark.ratio.markHeight.term': '標誌高',
    'brand.wordmark.ratio.markHeight.desc': '{n} X，垂直置中於大寫高',
    'brand.wordmark.ratio.gap.term': '標誌到字',
    'brand.wordmark.ratio.clear.term': '淨空',
    'brand.wordmark.ratio.clear.desc': '四周 {n} X，裡面不放任何東西',
    'brand.wordmark.ratio.zh.term': '中文副標',
    'brand.wordmark.ratio.zh.desc':
      '思源黑體 TC 500，字級 {size} X，字距 0.14 em，基線在 Taiwan 基線下 {base} X，左緣對齊 T 的墨邊',
    'brand.wordmark.ratio.min.term': '最小',
    'brand.wordmark.ratio.min.desc':
      '組合大寫高 {cap} px（整組約 {px} px 高）；更小只用標誌',
    'brand.wordmark.lockups.title': '組合',
    'brand.wordmark.lockups.desc':
      '中文副標用在讀者可能不認識 Taiwan.md 的場合。',

    // ── 04 色彩 ──────────────────────────────────────────────────
    'brand.color.lede': '介面用墨與紙，臺灣青只當重點；花磚另有一組釉色。',
    'brand.color.primary.title': '主色',
    'brand.color.darkValue': '深色',
    'brand.color.token.paper.name': '紙',
    'brand.color.token.paper.use': '版面底色',
    'brand.color.token.ink-1.name': '黑潮墨',
    'brand.color.token.ink-1.use': '標題、內文、標準字',
    'brand.color.token.brand.name': '臺灣青',
    'brand.color.token.brand.use': '.md、連結、焦點框、地形行的北迴歸線',
    'brand.color.token.signal.name': '九重葛',
    'brand.color.token.signal.use': '一頁一處：勘誤、最重要的數字',
    'brand.color.token.paper-2.name': '紙・次',
    'brand.color.token.paper-2.use': '卡片、區塊交替',
    'brand.color.token.ink-2.name': '墨・次',
    'brand.color.token.ink-2.use': '次要文字、說明',
    'brand.color.token.ink-3.name': '墨・提示',
    'brand.color.token.ink-3.use': '圖說、時間戳',
    'brand.color.token.line.name': '線',
    'brand.color.token.line.use': '框線、分隔',
    'brand.color.token.ok.name': '好',
    'brand.color.token.ok.use': '通過、已驗證',
    'brand.color.token.warn.name': '注意',
    'brand.color.token.warn.use': '待確認、過期',
    'brand.color.token.bad.name': '嚴重',
    'brand.color.token.bad.use': '失敗、斷鏈',
    'brand.color.glaze.title': '釉色',
    'brand.color.glaze.desc':
      '只用在花磚上。淺底用淺色預設，深底用深色預設；介面的文字、按鈕、連結不用釉色。',
    'brand.color.glaze.note':
      '釉色取自臺灣青與九重葛的深淺，加上米白與奶油黃；彩度比介面色票低，讓它像燒過的釉。每個顏色的用途寫在',
    'brand.color.glaze.noteEnd': '。',
    'brand.color.glaze.contrast': '磚底對頁面底 {n}:1',
    'brand.color.area.title': '面積',
    'brand.color.area.desc':
      '綠會被讀成政黨色，原因在面積。介面上臺灣青不超過版面的 10%；花磚當一張圖用，釉色不拿來鋪介面的底。',
    'brand.color.area.paper': '紙 {n}%',
    'brand.color.area.paper-2': '紙・次 {n}%',
    'brand.color.area.ink-1': '墨 {n}%',
    'brand.color.area.brand': '青 {n}%',
    'brand.color.area.note':
      '臺灣青是文化部「臺灣三顏色」裡的 Formosan Green（Pantone 3295 C），2007 年由國家文化總會發表，也是 Taiwan.md 一直在用的 .md 顏色。九重葛取同一組三色裡臺灣紅那一系的洋紅，是常見政黨用色裡沒有人用的色相。',
    'brand.color.secondary.title': '輔助色',
    'brand.color.secondary.desc': '狀態色一定配圖示與文字，不單靠顏色。',
    'brand.color.contrast.title': '對比',
    'brand.color.contrast.desc': '門檻是 WCAG 正文 4.5:1。完整驗證跑',
    'brand.color.contrast.descEnd': '，兩個模式全部通過。',
    'brand.color.data.title': '資料用色',
    'brand.color.data.desc':
      '類別色固定順序、不循環。散佈圖與地圖一律加直接標籤，藍鵲藍與苦楝紫在紅綠色盲下分不清。',
    'brand.color.data.sequential': '序列 5 階',

    // ── 05 字體 ──────────────────────────────────────────────────
    'brand.type.lede':
      '基本字體全部開源；taiwan.md 網站上另用 justfont 贊助的字。',
    'brand.type.base.title': '基本字體',
    'brand.type.base.desc':
      'SIL 開源授權，fork 的站零設定就有。中文依教育部標準字形。',
    'brand.type.base.latin': '拉丁標題、標準字',
    'brand.type.base.zhTitle': '中文標題',
    'brand.type.base.zhTitle.font': 'Noto Serif TC／思源宋體 · 600–900',
    'brand.type.base.sans': '介面、內文、中文副標',
    'brand.type.base.sans.font': 'Noto Sans TC／思源黑體 · 400–700',
    'brand.type.base.mono': '數字、腳註、程式碼',
    'brand.type.web.title': '網站用字',
    'brand.type.web.desc':
      'justfont 是 Taiwan.md 的字體贊助商，網頁授權只在 taiwan.md 網域。每一支都有基本字體備援。',
    'brand.type.web.body': '內文 · 金萱那提',
    'brand.type.web.subhead': '小標 · 蘭陽黑體',
    'brand.type.web.quote': '引言 · 蘭陽明體',
    'brand.type.web.headline': '文章大標 · 日星宋體貳號',

    // ── 06 圖示 ──────────────────────────────────────────────────
    'brand.icons.lede':
      '{n} 支行線圖示：線寬 1.75、平頭、尖角，有面積的地方畫行線不填滿。',
    'brand.icons.grammar.title': '文法',
    'brand.icons.grammar.aria': '圖示格線示意',
    'brand.icons.grammar.grid.term': '格線',
    'brand.icons.grammar.grid.desc':
      '24 格，圖形留在中間 20 格；座標用整數與 .5。',
    'brand.icons.grammar.rows.term': '行線',
    'brand.icons.grammar.rows.desc':
      '最多兩條，行距至少 4 格；平行筆畫至少隔 3 格。',
    'brand.icons.grammar.taiwan.term': '台灣',
    'brand.icons.grammar.taiwan.desc':
      'island 由海岸線算出，跟標誌同一套程式。',
    'brand.icons.grammar.color.term': '顏色',
    'brand.icons.grammar.color.desc': '一律 currentColor，跟著文字走。',
    'brand.icons.grammar.a11y.term': '無障礙',
    'brand.icons.grammar.a11y.desc':
      '裝飾用加 aria-hidden；只有圖示的按鈕才加 aria-label。',
    'brand.icons.grammar.names.term': '名字',
    'brand.icons.grammar.names.desc': '英文小寫一個字，上線後不改名。',
    'brand.icons.group.category': '分類',
    'brand.icons.group.interface': '介面',
    'brand.icons.group.content': '內容',
    'brand.icons.group.count': '{n} 支',
    'brand.icons.sizes.title': '尺寸',
    'brand.icons.sizes.desc':
      '站上的 emoji 在建站時換成圖示，共 {n} 個對照；讀者留言與國旗保留原樣。',
    'brand.icons.size.16': '導覽列、表格、標籤',
    'brand.icons.size.20': '內文行內、按鈕',
    'brand.icons.size.24': '卡片、步驟',
    'brand.icons.size.32': '分類格、標題旁',
    'brand.icons.size.48': '大標、空狀態',
    // 圖示的中文名（src/icons/taiwan-icons.mjs 的 iconGroups）
    'brand.icons.label.island': '台灣本島',
    'brand.icons.label.scroll': '歷史',
    'brand.icons.label.contour': '地理',
    'brand.icons.label.temple': '文化',
    'brand.icons.label.bowl': '飲食',
    'brand.icons.label.brush': '藝術',
    'brand.icons.label.music': '音樂',
    'brand.icons.label.chip': '科技',
    'brand.icons.label.leaf': '自然',
    'brand.icons.label.person': '人物',
    'brand.icons.label.community': '社會',
    'brand.icons.label.coins': '經濟',
    'brand.icons.label.scooter': '生活',
    'brand.icons.label.ballot': '政治',
    'brand.icons.label.search': '搜尋',
    'brand.icons.label.arrow': '前往',
    'brand.icons.label.arrow-up': '向上',
    'brand.icons.label.arrow-down': '向下',
    'brand.icons.label.chevron': '下一個',
    'brand.icons.label.chevron-left': '上一個',
    'brand.icons.label.chevron-down': '展開',
    'brand.icons.label.chevron-up': '收合',
    'brand.icons.label.external': '外部連結',
    'brand.icons.label.menu': '選單',
    'brand.icons.label.check': '完成',
    'brand.icons.label.close': '關閉',
    'brand.icons.label.alert': '注意',
    'brand.icons.label.info': '說明',
    'brand.icons.label.question': '問題',
    'brand.icons.label.ban': '禁止',
    'brand.icons.label.clock': '時間',
    'brand.icons.label.calendar': '日期',
    'brand.icons.label.id': '證件',
    'brand.icons.label.link': '連結',
    'brand.icons.label.refresh': '更新',
    'brand.icons.label.copy': '複製',
    'brand.icons.label.share': '分享',
    'brand.icons.label.download': '下載',
    'brand.icons.label.eye': '觀看',
    'brand.icons.label.pin': '地點',
    'brand.icons.label.flag': '標記',
    'brand.icons.label.mail': '信件',
    'brand.icons.label.comment': '留言',
    'brand.icons.label.language': '語言',
    'brand.icons.label.globe': '世界',
    'brand.icons.label.home': '首頁',
    'brand.icons.label.pen': '書寫',
    'brand.icons.label.clip': '附件',
    'brand.icons.label.save': '儲存',
    'brand.icons.label.code': '程式碼',
    'brand.icons.label.branch': '分支',
    'brand.icons.label.commit': '提交',
    'brand.icons.label.play': '播放',
    'brand.icons.label.pause': '暫停',
    'brand.icons.label.stop': '停止',
    'brand.icons.label.volume': '朗讀',
    'brand.icons.label.type': '字級',
    'brand.icons.label.sun': '淺色',
    'brand.icons.label.moon': '深色',
    'brand.icons.label.book': '書',
    'brand.icons.label.archive': '文件',
    'brand.icons.label.news': '報導',
    'brand.icons.label.chart': '數據',
    'brand.icons.label.map': '地圖',
    'brand.icons.label.mountain': '山',
    'brand.icons.label.wave': '海',
    'brand.icons.label.seed': '新芽',
    'brand.icons.label.city': '城市',
    'brand.icons.label.civic': '公共機構',
    'brand.icons.label.train': '交通',
    'brand.icons.label.lantern': '燈籠',
    'brand.icons.label.camera': '影像',
    'brand.icons.label.screen': '螢幕',
    'brand.icons.label.mic': '麥克風',
    'brand.icons.label.headphones': '聲音',
    'brand.icons.label.art': '調色盤',
    'brand.icons.label.cap': '學習',
    'brand.icons.label.briefcase': '工作',
    'brand.icons.label.medical': '醫療',
    'brand.icons.label.balance': '比較',
    'brand.icons.label.heart': '喜愛',
    'brand.icons.label.trophy': '成就',
    'brand.icons.label.spark': '亮點',
    'brand.icons.label.shield': '防護',
    'brand.icons.label.tool': '工具',
    'brand.icons.label.network': '網絡',
    'brand.icons.label.dna': '生命體',
    'brand.icons.label.bug': '錯誤回報',
    'brand.icons.label.door': '入口',
    'brand.icons.label.dice': '隨機',
    'brand.icons.label.plug': '連接',
    'brand.icons.label.antenna': '訊號',
    'brand.icons.label.flame': '熱門',
    'brand.icons.label.brain': '意識',
    'brand.icons.label.bone': '骨骼',
    'brand.icons.label.lungs': '呼吸',
    'brand.icons.label.petri': '培養',

    // ── 07 圖形元素 ──────────────────────────────────────────────
    'brand.graphics.lede':
      '花磚一片片拼成牆；本島的地形行與文章的基因條是另外兩種圖形。',
    'brand.graphics.wall.title': '花磚牆',
    'brand.graphics.wall.desc':
      '四片磚的角在交會處合成一朵花。標誌磚混在牆裡，跟其他磚用同一套規則。',
    'brand.graphics.wall.alt': '花磚牆 {cols} × {rows}',
    'brand.graphics.wall.spec.term': '規格',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}，{tiles} 片，{kinds} 種花樣',
    'brand.graphics.wall.useIn': '首頁與分類的大面、簡報封面、活動背板',
    'brand.graphics.wall.notIn': '文章內文；也不縮到看不出一片一片的磚',
    'brand.graphics.close.alt': '花磚牆近看',
    'brand.graphics.close.caption': '花磚牆近看：四片磚的角在交會處合成一朵花',
    'brand.graphics.mold.title': '同模換釉',
    'brand.graphics.mold.desc': '同一個模子換釉，就是另一片磚。',
    'brand.graphics.mold.alt': '同一個模子換八種釉',
    'brand.graphics.macro.alt': '花磚近看的釉面',
    'brand.graphics.macro.caption':
      '燒成：釉在凸線邊緣積厚，平面有起伏，帶少量正常燒製的瑕疵',
    'brand.graphics.ridge.title': '地形行',
    'brand.graphics.ridge.desc':
      '台灣本島切成 {n} 行，依真實高程抬起；北迴歸線那一行用臺灣青。',
    'brand.graphics.ridge.history':
      'v2 的標誌「行島」就是平放的這一張。v3 起標誌一律用花磚，行島只當圖形用。',
    'brand.graphics.ridge.flat.aria': 'Taiwan.md 標誌：行島',
    'brand.graphics.ridge.raised.aria': '地形行：台灣本島 {n} 行依真實高程抬升',
    'brand.graphics.ridge.flat.label': '平放',
    'brand.graphics.ridge.flat.text': '行島，{n} 行',
    'brand.graphics.ridge.raised.label': '抬起',
    'brand.graphics.ridge.raised.text':
      '地形行，{n} 行，每一點的高度取自真實高程',
    'brand.graphics.ridge.useIn': '資料頁、地圖頁、需要講台灣地形的地方',
    'brand.graphics.ridge.notIn': '文章內文；也不當底紋鋪滿整面',
    'brand.graphics.ridge.lift.term': '抬升',
    'brand.graphics.ridge.lift.desc': '最高點不超過版面高度的 15%',
    'brand.graphics.genes.title': '基因條',
    'brand.graphics.genes.desc':
      '文章卡的封面圖取一列像素拉成色帶，顏色全部來自文章自己。概念來自 CHEYUWU 2023 規範手冊的基因條。',
    'brand.graphics.genes.owl': '黃魚鴞',
    'brand.graphics.genes.taiwania': '大安溪倚天劍',
    'brand.graphics.genes.typhoon': '颱風',
    'brand.graphics.genes.nightMarket': '夜市文化',
    'brand.graphics.genes.soySauce': '台灣醬油',
    'brand.graphics.genes.breakfast': '台灣早餐文化',

    // ── 08 主題磚 ────────────────────────────────────────────────
    'brand.categories.lede':
      '十三大主題各燒一片磚。磚心畫那一類的母題，四角與四邊跟牆上的磚同一套，十三片拼在一起，角花照樣開成整朵。',
    'brand.categories.set.title': '十三片',
    'brand.categories.set.redrawn':
      '{names}已經照實物花磚的畫法重畫；標「第一輪」的 {n} 片會照同一套畫法重畫。',
    'brand.categories.set.all':
      '十三片都照實物花磚的畫法畫：主體畫大、彼此疊在一起，每一塊顏色都被凸線圍起來。',
    'brand.categories.firstRound': '第一輪',
    'brand.categories.tile.alt': '{name}主題磚：{motif}，{glaze}釉',
    'brand.categories.tile.meta': '{motif}・{glaze}',
    'brand.categories.method.title': '畫法',
    'brand.categories.method.desc':
      '照日治時期台灣市場的花磚畫，先看實物再動筆。',
    'brand.categories.method.rule.1':
      '先找實物：真的花磚畫過的題材，照它的構圖與筆法；實物沒有的題材（例如科技、政治），題材沿用第一輪，畫法照同一套。',
    'brand.categories.method.rule.2':
      '主體畫大、彼此疊在一起，不各自浮在底上。',
    'brand.categories.method.rule.3':
      '形體裡有漸層與紋理：桃子從胭脂暈到淡綠，鳳梨每一格一筆亮釉。',
    'brand.categories.method.rule.4': '葉子一半深一半淺，中間一道葉脈分開。',
    'brand.categories.method.rule.5':
      '每一塊顏色都被凸線圍起來。凸線只有兩種粗細：外輪廓跟角花一樣粗，裡面的分界細一階；前面的東西蓋住後面的凸線。',
    'brand.categories.method.rule.6':
      '細節用色塊，不用細線：花瓣上的紋、顏料、珠子、繩結都是一塊一塊的釉。',
    'brand.categories.method.center.term': '磚心',
    'brand.categories.method.center.desc':
      '一片一個主題。母題畫在十字形的範圍裡（四角留給角花，四邊中點留給花苞），重心在磚心上下左右 2% 以內',
    'brand.categories.method.glaze.term': '釉色',
    'brand.categories.method.glaze.desc':
      '暫用六個釉：地理與自然用相思，歷史與政治用紅磚，社會與人物用藍鵲，美食與生活用奶油黃，藝術、音樂、文化用九重葛，經濟與科技用苦楝。分法還沒定',
    'brand.categories.method.useIn': '首頁的十三大主題（版面還在試）',
    'brand.categories.method.details.term': '細則',
    'brand.categories.method.details.desc': '：繪製原則與經驗，含重心檢查工具',

    // ── 09 版面與語氣 ────────────────────────────────────────────
    'brand.layout.lede': '直角、細線、留白；說話像在跟朋友介紹台灣。',
    'brand.layout.measure.title': '版心',
    'brand.layout.measure.desc': '數值在',
    'brand.layout.measure.descEnd': '。',
    'brand.layout.measure.prose': '首頁、關於、日記',
    'brand.layout.measure.article': '文章雙欄',
    'brand.layout.measure.wide': '列表、資料、時間軸',
    'brand.layout.spacing.term': '間距',
    'brand.layout.spacing.desc': '1.5 / 2 / 2.5 / 3 / 4 rem 五階',
    'brand.layout.radius.term': '圓角',
    'brand.layout.radius.desc': '標誌與行直角；卡片 8 px；標籤 16 px；照片不加',
    'brand.layout.shadow.term': '陰影',
    'brand.layout.shadow.desc': '只給浮在內容上的選單與彈出；卡片用 1 px 線',
    'brand.layout.voice.title': '語氣',
    'brand.layout.voice.desc':
      '可以有立場，但要有證據。書寫節制寫在 MANIFESTO §11。',
    'brand.layout.voice.yes': '這樣說',
    'brand.layout.voice.no': '不這樣說',
    'brand.layout.voice.yes.1': '一九八八年，攝影師扛著機器走進雲林的鹽田。',
    'brand.layout.voice.no.1': '歡迎來到美麗的寶島台灣，讓我們一起探索⋯⋯',
    'brand.layout.voice.yes.2': '黃魚鴞一對要六公里的溪流才養得活。',
    'brand.layout.voice.no.2': '為打造更美好的知識生態，持續精進中。',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      '每條引用標一個等級，每篇文章算一個專業引用分。等級同時用顏色、符號、文字標示，少了其中一個也認得出來。',
    'brand.sources.grades.title': '四個等級',
    'brand.sources.grades.desc':
      '同一個綠色系由深到淺，色盲靠明暗也分得出來。文字一律用墨色，對比過 WCAG AA。定義照 SOURCES.md 的分級表。',
    'brand.sources.col.sample': '樣張',
    'brand.sources.col.glyph': '符號',
    'brand.sources.col.color': '色值（淺色／深色）',
    'brand.sources.col.def': '一句定義',
    'brand.sources.glyph.h': '三格實心',
    'brand.sources.glyph.m': '兩格實心',
    'brand.sources.glyph.l': '一格實心',
    'brand.sources.glyph.u': '三格空框，外框虛線',
    'brand.sources.unrated.title': '未分級跟低的差別',
    'brand.sources.unrated.desc':
      '低是判過的：個人部落格、轉貼、看不出誰負責的網站。未分級是分級表還沒收這個網站，分數暫時照低的權重算，畫面上卻不能把它標成低。所以未分級用空框和虛線，跟低的一格實心分開。',
    'brand.sources.score.title': '專業引用分',
    'brand.sources.score.desc':
      '統計框以分數為主視覺，旁邊的比例條看組成，「分級怎麼看」展開後每級一列。計算規則和但書放最後的小字。',
    'brand.sources.score.color':
      '分數一律用墨色，不依級距換色。分數是組成的摘要，染成紅黃綠會被讀成好壞判決；想知道分數怎麼來，看比例條。',
    'brand.sources.use.title': '用法',
    'brand.sources.use.1': '參考資料清單：每條腳註開頭放一顆外框小標。',
    'brand.sources.use.2':
      '統計框：比例條旁用無外框的計數，分級說明用外框小標。',
    'brand.sources.use.3':
      '腳註 hover 卡：小標移到卡片頂端那一行，來源標題保持完整。',
    'brand.sources.use.code.before': '三處都呼叫同一個元件 ',
    'brand.sources.use.code.after': '，不手寫標籤。',
    'brand.sources.dont.title': '不要這樣用',
    'brand.sources.dont.color.title': '只用顏色',
    'brand.sources.dont.color.desc': '拿掉符號和文字，色盲讀者就分不出等級。',
    'brand.sources.dont.traffic.title': '分數染紅黃綠',
    'brand.sources.dont.traffic.desc':
      '分數是組成的摘要，染色會被讀成好壞判決。',
    'brand.sources.dont.bare.title': '裸字黏在標題前',
    'brand.sources.dont.bare.desc': '等級要用元件渲染，hover 卡才搬得走。',
    'brand.sources.dont.alarm.title': '把低或未分級畫成警告',
    'brand.sources.dont.alarm.desc':
      '低是來源類型，未分級是還沒判，兩者都不代表文章有錯。',

    // ── 10 應用 ──────────────────────────────────────────────────
    'brand.apps.lede':
      '磚小於 64 px 用平塗版；大面交給花磚牆；標誌與文字一律放在素色底上。',
    'brand.apps.web.title': '網站',
    'brand.apps.web.desc':
      '頁首的磚只有 22 px，用平塗版。首頁的大面交給花磚牆，標題放在牆下的紙上，不壓在牆上。',
    'brand.apps.web.home.label': '首頁',
    'brand.apps.web.home.text':
      '花磚牆滿版，高度約首屏的三分之一；標題與按鈕在牆下的紙上',
    'brand.apps.web.header.label': '頁首・實際大小',
    'brand.apps.web.header.text':
      '組合大寫高 13 px，磚 22 px 用平塗版；深色模式換深色平塗',
    'brand.apps.web.card.label': '文章卡',
    'brand.apps.web.card.text': '封面圖與基因條，不放花磚：文章自己的顏色優先',
    'brand.apps.share.title': '分享',
    'brand.apps.share.desc':
      '分享圖要讓磚大到看得出花：組合大寫高至少 38 px，磚 64 px 以上，用渲染版。',
    'brand.apps.share.og.label': 'OG 分享圖',
    'brand.apps.share.og.text': '1200 × 630，牆從右側出血',
    'brand.apps.share.spore.label': '孢子方圖',
    'brand.apps.share.spore.text': '1080 × 1080，牆在上、字在下',
    'brand.apps.devices.title': 'App 與分頁',
    'brand.apps.devices.desc':
      'App 圖示整片就是磚，不另加底色；瀏覽器分頁用 16 px 凍結版。',
    'brand.apps.devices.appLight.alt': 'App 圖示・淺',
    'brand.apps.devices.appDark.alt': 'App 圖示・深',
    'brand.apps.devices.homeLight': '主畫面・淺',
    'brand.apps.devices.homeDark': '主畫面・深',
    'brand.apps.devices.tabs.label': '分頁與圖示階梯・實際大小',
    'brand.apps.devices.tabs.text': '192 · 128 · 64 渲染版，32 平塗，16 凍結',
    'brand.apps.print.title': '簡報與印刷',
    'brand.apps.print.desc':
      '簡報封面用牆當底，內容放在紙卡上；貼紙沿磚的外緣切，留一圈白邊。',
    'brand.apps.print.slide.label': '簡報封面',
    'brand.apps.print.stickerLight.alt': '貼紙・淺',
    'brand.apps.print.stickerDark.alt': '貼紙・深',
    'brand.apps.print.sticker.label': '貼紙',
    'brand.apps.print.sticker.text': '沿磚外緣模切，白邊 3 mm',

    // ── 11 使用規範 ──────────────────────────────────────────────
    'brand.use.lede':
      '內容 CC BY-SA 4.0、程式碼 MIT，識別素材一樣開放；Taiwan.md 這個名字要先問。',
    'brand.use.rights.title': '誰可以怎麼用',
    'brand.use.free.title': '不用問',
    'brand.use.free.1': '報導、評論、教學、研究裡提到 Taiwan.md',
    'brand.use.free.2': '連到 taiwan.md 的按鈕、徽章、簡報頁',
    'brand.use.free.3': '原樣使用下載區的檔案',
    'brand.use.free.4': '行線圖示（MIT）',
    'brand.use.credit.title': '註明出處',
    'brand.use.credit.1': 'Fork 的站沿用版型、圖示、地形行的產生方式',
    'brand.use.credit.2': '頁尾或 README 寫「Built on Taiwan.md」並連回來',
    'brand.use.ask.title': '要先問',
    'brand.use.ask.1': '暗示官方、背書或合作',
    'brand.use.ask.2': '商品、募款、選舉或政治宣傳',
    'brand.use.ask.3': '修改後仍叫 Taiwan.md',
    'brand.use.ask.4':
      '在 Taiwan.md 以外使用花磚產生器或花磚圖，包括 fork 出去的站與商業產品',
    'brand.use.ask.tile.before': '花磚產生器與花磚圖：先到',
    'brand.use.ask.tile.after':
      '聯繫作者吳哲宇（授權見 docs/brand/tile/NOTICE.md）。',
    'brand.use.ask.name': 'Taiwan.md 名稱與其他品牌使用：',
    'brand.use.forkbar.title': '分支品牌列',
    'brand.use.forkbar.desc':
      '給 fork 的站放在最上方或頁尾。想用花磚產生器做自己的標誌，先徵得作者吳哲宇同意（cheyuwu.com）。',
    'brand.use.forkbar.before': 'Japan.md 是基於',
    'brand.use.forkbar.after': '的開源知識庫架構',
    'brand.use.misuse.title': '錯誤用法',
    'brand.use.misuse.glaze.title': '換成表外的釉色',
    'brand.use.misuse.glaze.desc': '釉色只從兩套預設與文法的八種釉裡選。',
    'brand.use.misuse.stretch.title': '拉寬或壓扁',
    'brand.use.misuse.stretch.desc': '花磚是正方形。',
    'brand.use.misuse.rotate.title': '旋轉',
    'brand.use.misuse.rotate.desc': '島永遠北方朝上。',
    'brand.use.misuse.dark.title': '淺色預設放在深底',
    'brand.use.misuse.dark.desc':
      '瓶綠的磚底在深底上看不出邊，深底改用深色預設。',
    'brand.use.misuse.flat.title': '大尺寸用平塗版',
    'brand.use.misuse.flat.desc': '平塗版只給 32 px 以下；64 px 以上用渲染版。',
    'brand.use.misuse.crop.title': '裁掉四角的花',
    'brand.use.misuse.crop.desc': '四角各是四分之一朵花，裁掉就拼不成牆。',
    'brand.use.misuse.flag.title': '用國旗代替標誌',
    'brand.use.misuse.flag.desc': 'Taiwan.md 不是政府也不是政黨。',
    'brand.use.misuse.photo.title': '直接壓在照片上',
    'brand.use.misuse.photo.desc': '花磚放在素色底上，四周留淨空。',

    // ── 12 下載 ──────────────────────────────────────────────────
    'brand.downloads.lede':
      '對外預設給「標誌・淺」與「標誌・深」兩張 PNG。向量檔沒有釉面質感，給印刷與切割用。',
    'brand.downloads.render.title': '標誌・渲染版',
    'brand.downloads.render.note': '64 px 以上用這一組，透明底 PNG。',
    'brand.downloads.render.light': '標誌・淺 {n}',
    'brand.downloads.render.dark': '標誌・深 {n}',
    'brand.downloads.vector.title': '標誌・向量',
    'brand.downloads.vector.note': '印刷與雷射切割用；沒有釉面質感。',
    'brand.downloads.vector.light': '向量・淺',
    'brand.downloads.vector.dark': '向量・深',
    'brand.downloads.vector.mono': '向量・單色',
    'brand.downloads.vector.wordmark': '標準字',
    'brand.downloads.small.title': '小尺寸',
    'brand.downloads.small.note': '32 px 平塗、16 px 凍結版。',
    'brand.downloads.small.light': '{n} px・淺',
    'brand.downloads.small.dark': '{n} px・深',
    'brand.downloads.wall.title': '花磚牆與色彩',
    'brand.downloads.wall.wall': '花磚牆 4800 × 1920',
    'brand.downloads.wall.glazeTokens': '釉色 tokens',
    'brand.downloads.wall.uiTokens': '介面色彩 tokens',
    'brand.downloads.ridge.title': '地形行',
    'brand.downloads.ridge.note':
      '圖形元素，資料頁與地圖頁用。v2 的行島標誌已下架。',
    'brand.downloads.ridge.light': '地形行・淺底',
    'brand.downloads.ridge.dark': '地形行・深底',

    // ── 版本與致謝 ───────────────────────────────────────────────
    'brand.colophon.v3':
      '標誌換成花磚：台灣本島嵌在中央、冰裂紋三色、四角四分之一朵玫瑰。加入釉色兩套預設、可變主視覺、花磚牆；渲染圖預先燒好再上頁面。行島標誌下架，留作圖形元素（地形行）。',
    'brand.colophon.v2_2':
      '標準字改 Newsreader 單一家族、中文副標改思源黑體、標誌改 {n} 行。',
    'brand.colophon.v2_0': '行島標誌、色彩 tokens 兩模式、行線圖示、本手冊。',
    'brand.colophon.v1_0': '頁首 logo 第一次抽成可交付資產。',
    'brand.colophon.credits.before':
      '方法參考成大 ICID 知識庫的識別系統與 CHEYUWU 2023 規範手冊。設計研究：',
    'brand.colophon.credits.mid': '；原始碼與字體授權：',
    'brand.colophon.credits.end': '。',

    // ── 資料檔帶來的詞（模板比對中文原文後才翻譯，見檔頭）────────
    'brand.data.role.tile-ground': '釉底',
    'brand.data.role.tile-island': '島身',
    'brand.data.role.tile-island2': '島的第二色',
    'brand.data.role.tile-petal': '花瓣',
    'brand.data.role.tile-petal2': '花心外圈',
    'brand.data.role.tile-core': '花心',
    'brand.data.role.tile-leaf': '葉',
    'brand.data.role.tile-line': '凸線',
    'brand.data.corner.rose': '玫瑰',
    'brand.data.corner.fan': '圓扇',
    'brand.data.corner.round-petal': '圓瓣',
    'brand.data.corner.cross-leaf': '十字葉',
    'brand.data.fill.two-tone': '兩色',
    'brand.data.fill.scale': '鱗',
    'brand.data.fill.vein': '脈',
    'brand.data.fill.crackle': '裂',
    'brand.data.glaze.mark-light': '標誌・淺',
    'brand.data.glaze.mark-dark': '標誌・深',
    'brand.data.glaze.magpie': '藍鵲',
    'brand.data.glaze.brick': '紅磚',
    'brand.data.glaze.bougainvillea': '九重葛',
    'brand.data.glaze.acacia': '相思',
    'brand.data.glaze.cream': '奶油黃',
    'brand.data.glaze.chinaberry': '苦楝',
    'brand.data.motif.history': '卷軸',
    'brand.data.motif.geography': '等高線（山）',
    'brand.data.motif.culture': '廟',
    'brand.data.motif.food': '鳳梨、桃、香蕉',
    'brand.data.motif.art': '調色盤',
    'brand.data.motif.music': '月琴',
    'brand.data.motif.technology': '晶片、蝴蝶蘭',
    'brand.data.motif.nature': '台灣百合',
    'brand.data.motif.people': '側臉浮雕',
    'brand.data.motif.society': '圍成一圈',
    'brand.data.motif.economy': '古錢',
    'brand.data.motif.lifestyle': '機車',
    'brand.data.motif.politics': '票匭',
    'brand.data.datacolor.formosan-green': '臺灣青',
    'brand.data.datacolor.magpie-blue': '藍鵲藍',
    'brand.data.datacolor.bougainvillea': '九重葛',
    'brand.data.datacolor.acacia-green': '相思綠',
    'brand.data.datacolor.chinaberry-purple': '苦楝紫',
    'brand.data.datacolor.brick-orange': '紅磚橙',
  },
} as const;
