/**
 * brand-ja.ts — /ja/brand Identity Manual strings (Japanese). Same keys as
 * brand-zh-TW.ts (canonical); loaded by src/i18n/brand.ts.
 *
 * Follows docs/editorial/per-language/TRANSLATION-ja.md.
 * Register: prose in the plain である style of an exhibition catalogue;
 * quotations of the artist in spoken です/ます; UI labels kept short.
 * Names: 呉哲宇（ご・てつう／チェユー・ウー） at first mention, then 呉哲宇
 * (guide §2 three-part form, shinjitai).
 * Work titles: original kanji titles kept (guide §11.11) in 『』 (the ja corpus
 * convention for works) — 『萬花磚』 and
 * 『島嶼釉記』, with the English working titles <i>Myriad Tiles</i> /
 * <i>Glazed Island Chronicles</i> in parentheses at first mention
 * (see docs/brand/tile/NOTICE.md).
 * Glossary: 花磚 マジョリカタイル · 識別手冊 アイデンティティ・マニュアル ·
 * 標誌 シンボルマーク · 標準字 ロゴタイプ · 主題磚 テーマタイル · 角花 角花 ·
 * 冰裂 氷裂文 · 開片 貫入 · 凸線 凸線 · 上釉 施釉 · 行島 行の島 · 地形行 地形の行 ·
 * 行線 行の線 · 基因條 遺伝子の帯 · 日治時期 日本統治時代 · 中文（組版） 中文 ·
 * 華語（発言の言語） 台湾華語.
 * Values that go into alt / aria-label must not contain double quotes.
 */
export const brandJa = {
  ja: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': 'アイデンティティ・マニュアル',
    'brand.meta.description':
      'Taiwan.md アイデンティティ・マニュアル。台湾本島が一枚のマジョリカタイルの中央にはめ込まれ、四隅にはそれぞれ四分の一の花がある。タイルを並べて壁にしたとき、花ははじめて一輪に咲く。シンボルマーク、ロゴタイプ、色彩、書体、アイコン、グラフィック要素、テーマタイルの仕様とダウンロード。',
    'brand.manualName': 'Taiwan.md アイデンティティ・マニュアル',
    'brand.list.sep': '、',
    'brand.plate': '図版 {n}',
    'brand.lockup.aria': 'Taiwan.md のシンボルマークとロゴタイプの組み合わせ',
    'brand.spec.useIn': '使う場面',
    'brand.spec.notIn': '使わない場面',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      '台湾本島が一枚のマジョリカタイルの中央にはめ込まれ、四隅にはそれぞれ四分の一の花がある。タイルを一枚ずつ並べてはじめて、花は一輪に咲く。',
    'brand.cover.wall.alt':
      'マジョリカタイルの壁：{cols} × {rows}、計 {tiles} 枚',
    'brand.cover.plate.caption':
      'マジョリカタイルの壁 {cols} × {rows}、{tiles} 枚、{kinds} 種の文様',
    'brand.cover.nav.aria': 'マニュアルの章',
    'brand.ch.origin': '由来とコンセプト',
    'brand.ch.mark': 'シンボルマーク',
    'brand.ch.wordmark': 'ロゴタイプ',
    'brand.ch.color': '色彩',
    'brand.ch.type': '書体',
    'brand.ch.icons': 'アイコン',
    'brand.ch.graphics': 'グラフィック要素',
    'brand.ch.categories': 'テーマタイル',
    'brand.ch.layout': 'レイアウトと語り口',
    'brand.ch.sources': '出典の等級と出典スコア',
    'brand.ch.apps': '展開例',
    'brand.ch.use': '使用規定',
    'brand.ch.downloads': 'ダウンロード',

    // ── 01 Origin and Concept ────────────────────────────────────
    'brand.origin.lede.html':
      'Taiwan.md のアイデンティティは、アーティスト呉哲宇（ご・てつう／チェユー・ウー）と Taiwan.md が共生のなかで創作したジェネレーティブアート作品『萬花磚』（<i>Myriad Tiles</i>）に由来する。',
    'brand.origin.panel.alt':
      '『萬花磚』。4 × 4 に並んだ十六枚のマジョリカタイル、八種の釉色。そのうち一枚の中心は台湾本島',
    'brand.origin.panel.caption.html':
      '『萬花磚』、4 × 4。『島嶼釉記』（<i>Glazed Island Chronicles</i>）の {cols} × {rows} の壁から切り出した一部。タイルとタイルが接するところで、角花が合わさって一輪になる。',
    'brand.origin.quote.source': '呉哲宇、2026 年 12 月 4 日のインタビュー',
    'brand.origin.quote.note': '呉哲宇の発言は台湾華語からの翻訳である。',
    'brand.origin.source': '引用出典：呉哲宇、2026 年 12 月 4 日のインタビュー',

    'brand.origin.work.title': '作品',
    'brand.origin.work.desc': '作品名、アーティスト、バージョン、使用範囲。',
    'brand.origin.work.algorithm.term': 'アルゴリズム',
    'brand.origin.work.algorithm.name.html':
      '『萬花磚』<i>Myriad Tiles</i>（英語名は仮題）',
    'brand.origin.work.algorithm.desc':
      '台湾のマジョリカタイルを生成するアルゴリズム',
    'brand.origin.work.wall.term': '壁',
    'brand.origin.work.wall.name.html':
      '『島嶼釉記』<i>Glazed Island Chronicles</i>（英語名は仮題）',
    'brand.origin.work.wall.desc.html':
      '『萬花磚』によって Taiwan.md のために焼き上げたマジョリカタイルの壁',
    'brand.origin.work.artist.term': 'アーティスト',
    'brand.origin.work.artist.name': '呉哲宇',
    'brand.origin.work.artist.rest':
      '（Che-Yu Wu）、Taiwan.md との共生による創作',
    'brand.origin.work.version.term': 'バージョン',
    'brand.origin.work.version.desc':
      'v1.0、最初のコンセプト版、2026 年 12 月 4 日',
    'brand.origin.work.scope.term': '使用範囲',
    'brand.origin.work.scope.desc':
      'Taiwan.md プロジェクトの範囲内では自由に使用できる。範囲外で使用する場合は、事前に作者へ連絡すること。全文：',
    'brand.origin.work.quote':
      '共生だと思います。つまり、私と Taiwan.md が一緒につくった芸術作品だということです。ただ、これは私自身の芸術の文脈と完全につながっているので、このビジュアル全体の背後にある理念と物語も、あわせてみなさんに知ってもらえたらと思っています。',

    'brand.origin.question.title': '一つの問いから始まった',
    'brand.origin.question.desc': '2026 年 11 月 10 日から 12 月 4 日まで。',
    'brand.origin.question.p1.html':
      '『萬花磚』は、2026 年 11 月 10 日の一つの問いから始まった。Taiwan.md のキービジュアルを、マジョリカタイル（花磚）を組み合わせてつくることはできないか。呉哲宇は、このアイデンティティにより強い個性をもたせ、台湾を表し、ウェブサイト全体のさまざまな用途にも展開できるものにしたいと考えた。最初のサンプルではシンボルマークを一枚のタイルとし、台湾本島をその中心の主花とした。',
    'brand.origin.question.p2':
      '一か月足らずのあいだに、作品はいくつかの選択を経て形になった。キービジュアルは可変のシステムとなり、マジョリカタイルの生産と同じように規則から生成される。題材は台湾と日本統治時代（1895–1945）のマジョリカタイルに限った。タイルの面は平塗りから施釉に変わり、質感、凹凸、にじみが生まれ、それに合わせて彩度を抑えた。通常の焼成で生じる有機的な瑕疵も残した。最初の版は瑕疵が多すぎたため、それを減らしたうえで、現在の加減が定まった。',

    'brand.origin.home.title': '古い家のマジョリカタイル',
    'brand.origin.home.desc': 'アーティストの記憶と教育。',
    'brand.origin.home.p1':
      '呉哲宇は子どものころ、父方と母方それぞれの祖母の古い家でマジョリカタイルを見ていたが、当時は特に気にとめていなかった。何年も後、志ある人々がタイルを一枚ずつ保存し、整理し、展示したことで、彼はその美しさをあらためて見いだした。「誰かがわざわざキュレーションしたあとになって、はじめてそのことの美しさに気づいたんです」。',
    'brand.origin.home.oblique.alt':
      '同じ 4 × 4 のタイルを斜め前から見たところ。凸線が浮き上がり、釉面が光を反射している',
    'brand.origin.home.oblique.caption':
      '同じ 4 × 4 を斜め前から見る。凸線の厚みと、釉面の反射。',
    'brand.origin.home.p2':
      'マジョリカタイルは、彼の授業にもたびたび登場してきた。p5.js を教えるとき、彼は繰り返しが生むリズムについて、そして色が画面の上に並んで視覚の詩句になることについて語る。Hahow のオンライン講座「インタラクティブアートのクリエイティブコーディング入門」の「繰り返し」の単元で、彼が最初に挙げる例は台湾のマジョリカタイルである。',
    'brand.origin.home.source':
      '引用出典：呉哲宇、2026 年 12 月 4 日のインタビュー。講座：Hahow「インタラクティブアートのクリエイティブコーディング入門」5-1「基本のループ」',

    'brand.origin.algorithm.title': 'マジョリカタイルのなかのアルゴリズム',
    'brand.origin.algorithm.desc.html':
      '『萬花磚』はどのように一枚のタイルを焼くのか。',
    'brand.origin.algorithm.p1':
      '呉哲宇にとって、マジョリカタイルは人類の美学のなかに古くから存在してきたアルゴリズムである。まず規則があり、どのタイルの角も隣のタイルと接続できる。「これらはどう組み合わせても、ひとつの完全な図柄になるんです」。そのためマジョリカタイルは、人文とプログラミングアートが交わるところに位置し、彼が長年続けてきたジェネレーティブアートの制作とも一つの系譜につながっている。',
    'brand.origin.algorithm.p2.html':
      '『萬花磚』は、この工芸をプログラムとして書き表す。各タイルの四隅にはそれぞれ四分の一の花があり、タイルどうしを合わせたとき、接するところで花ははじめて一輪に咲く。台湾本島の輪郭と中央山脈は標高データから計算し、花と葉は規則によって生成している。いずれも手描きではなく、実物のタイルをなぞったものでもない。中心の文様、角花、釉色、そして焼成によるむらや釉だまりは、規則とシードによって決まる。同じ型でも釉を替えれば、別のタイルになる。',
    'brand.origin.algorithm.junction.alt':
      '四枚のタイルが接する角で、四つの四分の一の花がピンク色の一輪になる',
    'brand.origin.algorithm.junction.caption':
      '四枚のタイルが接する一角。各タイルの角にある四分の一の花が、合わさって一輪に咲く。',

    'brand.origin.steps.title': 'マジョリカタイルの焼き方',
    'brand.origin.steps.desc':
      '同じ 2 × 2 の区画で見る、線画から焼成までの六つの工程。',
    'brand.origin.steps.intro.html':
      '『萬花磚』のタイルはすべて、同じ生産ラインから焼き上がる。以下の六枚は、壁の同じ 2 × 2 の区画を写したものである。最初の三工程は平面のテクスチャで、後の三工程では three.js で凸線、釉面、焼成の痕跡を計算する。',
    'brand.origin.steps.1.title': '線画',
    'brand.origin.steps.1.text':
      'プログラムが壁の上の座標に従って各タイルの文様を選び、四枚が接するところに角花を加える。白い線は、後に盛り上がって凸線になる。',
    'brand.origin.steps.1.alt':
      '濃いグレーの地に白い線画。四枚のタイルの文様と台湾島の輪郭',
    'brand.origin.steps.2.title': '基本色',
    'brand.origin.steps.2.text':
      'それぞれの色面を釉セットの基本色で塗る。凸線はすべて乳白色。',
    'brand.origin.steps.2.alt':
      '四枚のタイルを彩度の高い基本色で塗ったもの：ワインレッド、乳白色、草色',
    'brand.origin.steps.3.title': '減彩',
    'brand.origin.steps.3.text':
      '各色を OKLab 色空間のなかで、暗く調整した色見本の方へ半分だけ近づける（DULL = 0.5）。明度、彩度、色相を同時に補間する。',
    'brand.origin.steps.3.alt': '同じ四枚のタイル。色が半分ほど暗くなっている',
    'brand.origin.steps.4.title': '凸線',
    'brand.origin.steps.4.text':
      'three.js が線画に従って凸線を盛り上げ、法線を計算し、タイルとタイルのあいだに目地を残す。この段階では、各色面はまだ均一な一色である。',
    'brand.origin.steps.4.alt':
      '立体になった四枚のタイル。凸線が盛り上がり、色面は平らで均一',
    'brand.origin.steps.5.title': '施釉',
    'brand.origin.steps.5.text':
      '釉は凸線の縁で薄くなり、低いところにたまる。流れの向き、細かな釉の粒、かすかな貫入、柚子肌のような起伏をともなう。',
    'brand.origin.steps.5.alt': '施釉した四枚のタイル。色面に濃淡と光沢がある',
    'brand.origin.steps.6.title': '焼成',
    'brand.origin.steps.6.text':
      '最後に、通常の焼成で生じる瑕疵を加える。凸線の太さのばらつき、線からわずかにはみ出した色釉、点在する鉄粉、そしてタイル面のかすかな反り。',
    'brand.origin.steps.6.alt':
      '焼き上がった四枚のタイル。凸線がわずかに歪み、釉面に小さな瑕疵がある',

    'brand.origin.society.title': '異なるタイルが一つの壁になる',
    'brand.origin.society.desc': 'マジョリカタイルと台湾社会。',
    'brand.origin.society.p1':
      'マジョリカタイルは、台湾の重要な文化的記憶である。呉哲宇はその組み合わせ方を好む。一枚一枚の色も姿も異なるのに、並べればひとつの完全で美しい壁になる。',
    'brand.origin.society.field.alt':
      '『島嶼釉記』の壁の四十八枚のマジョリカタイル。八種の釉色とさまざまな文様が組み合わさっている。斜め前から見たところ',
    'brand.origin.society.field.caption.html':
      '『島嶼釉記』の壁の 8 × 6 枚を、斜め前から見る。',
    'brand.origin.society.p2':
      '彼はそこに台湾社会の姿を見る。人々の立場や考えはそれぞれ異なり、ときに言い争いもする。それでも最後に組み上がるのは、世界の目から見ても、台湾の人々自身の記憶のなかでも、善良で人情味のある一面である。',

    'brand.origin.flaws.title': '釉面の瑕疵',
    'brand.origin.flaws.desc': '記憶のずれと、修正のなかでの成長。',
    'brand.origin.flaws.p1':
      '一枚一枚のタイルには、焼成が残したむらと釉だまりがあり、その量はシードによって決まる。これらの瑕疵は、知識ベースが置かれた状況に対応している。異なる集団がそれぞれの視点から同じ出来事を見るとき、考えや感じ方は必ずしも一致せず、情報のあいだにも隔たりがある。呉哲宇は、記憶のなかの細かなずれこそが現実世界のありようであり、瑕疵や曖昧さが物事をより立体的にすると考える。「だからこそ、立体的な視点や側面を残していかなければならないんです」。',
    'brand.origin.flaws.closeup.alt':
      '釉面のクローズアップ：乳白釉の細かな貫入、褐色の鉄粉、凸線に沿って深くたまった青い釉',
    'brand.origin.flaws.closeup.caption':
      '釉面のクローズアップ。乳白釉の細かな貫入、褐色の鉄粉がひとつ、そして凸線に沿って深くたまった青い釉。',
    'brand.origin.flaws.p2':
      '瑕疵は、Taiwan.md の仕事の仕方の記録でもある。このプロジェクトは試行、失敗、修正のループのなかで反復を重ね、正確さを少しずつ高めてきた。完璧な状態にはいつまでもたどり着けない。それでもこのプロジェクトは、より多くの人が参加できるよう、仕組みをできる限り整えようとしている。',

    'brand.origin.concept.title': '最初のコンセプト版',
    'brand.origin.concept.desc': '成長し、変異する作品と、そのバージョン記録。',
    'brand.origin.concept.p1.html':
      'いま公開されているのは、『萬花磚』の最初のコンセプト版である。呉哲宇は作品の範囲を、アルゴリズムが生み出しうるすべての組み合わせと定めている。「この可能性の領域のなかにあるものはすべて、この作品の定義なんです」。彼はまた、作品のために遺伝子と進化を構想している。マジョリカタイルという文化的な工芸が新たな生命を得て、成長と変異を続けていくためである。',
    'brand.origin.concept.p2':
      'いくつかの問いは、次の版で答えることにしている。記事のカテゴリ、キーワード、文化と時間の更新を、どのように一枚のタイルに対応させるのか。施釉の工程は、知識ベースのどのような成長に対応するのか。',
    'brand.origin.concept.log.1.date': '11 月 10 日',
    'brand.origin.concept.log.1.text':
      'R1–R5 のサンプル。シンボルマークは一枚のマジョリカタイルで、島はそのタイルの主花。',
    'brand.origin.concept.log.2.date': '12 月 3 日',
    'brand.origin.concept.log.2.text':
      'R6。可変のキービジュアル、ライトとダークの二つのプリセット、20 × 8 のタイルの壁、three.js による釉面のレンダリング。',
    'brand.origin.concept.log.3.date': '12 月 4 日',
    'brand.origin.concept.log.3.text.html':
      'v1.0。題材を台湾と日本統治時代のマジョリカタイルに限定、釉面と彩度の抑制、通常の焼成による瑕疵、事前レンダリング、アイデンティティ・マニュアル v3。作品名を『萬花磚』と『島嶼釉記』と定めた。',

    'brand.origin.memory.title': '一枚のタイル、ひとつの記憶',
    'brand.origin.memory.desc.html': '『島嶼釉記』の壁はどのように育つのか。',
    'brand.origin.memory.p1.html':
      '『島嶼釉記』は、Taiwan.md とともに育っていく。より多くの人が知識と共有の記憶を持ち寄るほど、アルゴリズムの素材は増え、より多様なタイルが焼き上がる。色の異なる断片を組み合わせ、ひとつの完全な像をつくる過程そのものが、キュレーションの性格を帯びている。',
    'brand.origin.memory.quote':
      'それぞれが、ある記憶を表しています。みんなの記憶が寄り集まると、私たちの集合的記憶のマジョリカタイルの壁になるんです。',

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      '一枚のマジョリカタイル。中央に台湾本島、四隅にそれぞれ四分の一の花。',
    'brand.mark.hero.light.alt':
      'Taiwan.md のマジョリカタイルのシンボルマーク、斜めから見たところ',
    'brand.mark.hero.dark.alt':
      'Taiwan.md のマジョリカタイルのシンボルマーク、ダーク・プリセット、斜めから見たところ',
    'brand.mark.hero.caption':
      'シンボルマーク、ライト・プリセット（ダークモードではダーク・プリセットに切り替える）',
    'brand.mark.structure.title': '構造',
    'brand.mark.structure.desc':
      '形は、日本統治時代の台湾の民家の壁を飾った色鮮やかなマジョリカタイルに由来する。',
    'brand.mark.light.alt':
      'Taiwan.md のマジョリカタイルのシンボルマーク、ライト・プリセット',
    'brand.mark.dark.alt':
      'Taiwan.md のマジョリカタイルのシンボルマーク、ダーク・プリセット',
    'brand.mark.structure.shape.term': '形',
    'brand.mark.structure.shape.desc':
      '正方形。四隅は対称で、凸線が色面を囲む。四枚を並べると、角の花がつながって一輪になる。',
    'brand.mark.structure.island.term': '島',
    'brand.mark.structure.island.desc':
      '台湾本島の輪郭を氷裂文で小さな区画に分け、オフホワイト、クリームイエロー、ローズの三色を交互に配する。',
    'brand.mark.structure.corners.term': '四隅',
    'brand.mark.structure.corners.desc':
      '各隅に四分の一のバラ。二段の花弁、花心、二枚の葉。',
    'brand.mark.structure.lines.term': '凸線',
    'brand.mark.structure.lines.desc':
      'すべての色面のあいだに盛り上がった線があり、釉は線に囲まれた区画を満たす。',
    'brand.mark.structure.glaze.term': '釉面',
    'brand.mark.structure.glaze.desc':
      '釉は凸線の縁に厚くたまり、平らな面にはわずかな起伏があり、通常の焼成による瑕疵が少しある。起伏と瑕疵は座標によって決まるため、同じタイルは何度レンダリングしても同じになる。',
    'brand.mark.structure.source.term': 'ソースコード',
    'brand.mark.sizes.title': '三つのサイズ',
    'brand.mark.sizes.desc':
      '釉面や四隅の花が見分けられないほど小さくなったら、平塗り版に切り替える。16 px には別に固定した版がある。',
    'brand.mark.sizes.render.label': 'レンダリング版',
    'brand.mark.sizes.render.text': '64 px 以上、透明背景の PNG',
    'brand.mark.sizes.flat.label': '平塗り',
    'brand.mark.sizes.flat.text':
      '20–63 px：タイルの地と島だけを残し、島を拡大してローズ色の縁取りを加える',
    'brand.mark.sizes.px16.text': '19 px 以下：タイルの地と島、縁取りなし',
    'brand.mark.sizes.actual': '実寸 16 · 32 · 64 · 128',
    'brand.mark.versions.title': 'カラーバージョン',
    'brand.mark.versions.desc':
      '明るい背景にはボトルグリーンのタイルを使い、暗い背景では地と島の色を入れ替える。',
    'brand.mark.versions.light': 'ライト・プリセット／明るい背景',
    'brand.mark.versions.dark': 'ダーク・プリセット／暗い背景',
    'brand.mark.versions.mono': '単色（ベクター、印刷と単色の用途向け）',
    'brand.mark.variable.title': '可変のキービジュアル',
    'brand.mark.variable.desc':
      'シンボルマークは一組の規則である。ウェブサイトとアプリでは常に二つのプリセットを使う。イベントやプレゼンテーションでは、同じ規則から独自のタイルを生成できる。',
    'brand.mark.variable.alt': '同じ規則から生成した十二枚のマジョリカタイル',
    'brand.mark.variable.fixed.term': '固定',
    'brand.mark.variable.fixed.desc':
      '正方形、中央の島、四隅の四分の一の花、凸線',
    'brand.mark.variable.vary.term': '可変',
    'brand.mark.variable.vary.desc':
      '釉 {glazes} 種 × 角花 {corners} 種（{cornerNames}）× 島の分割 {fills} 種（{fillNames}）× 葉の有無、計 {combos} 通り',
    'brand.mark.variable.mark.term': 'シンボルマーク',
    'brand.mark.variable.mark.desc':
      'バラの角花、氷裂文の島、葉あり。釉は二つのプリセットを使う',

    'brand.preset.light': 'ライト・プリセット',
    'brand.preset.dark': 'ダーク・プリセット',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede': '九文字すべてを同じ書体で組み、.md だけ色を変える。',
    'brand.wordmark.guide.aria':
      'ロゴタイプのベースライン、x ハイト、キャップハイト',
    'brand.wordmark.guide.cap': 'キャップハイト {n}',
    'brand.wordmark.guide.xh': 'x ハイト {n}',
    'brand.wordmark.guide.base': 'ベースライン 0',
    'brand.wordmark.glyphs.title': '字形',
    'brand.wordmark.glyphs.font.term': '書体',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader、オプティカルサイズ 72、ウェイト 500（OFL）',
    'brand.wordmark.glyphs.spacing.term': '字間',
    'brand.wordmark.glyphs.spacing.desc':
      '全体を {n}／1000 em 詰め、カーニングは書体に内蔵のペアに従う',
    'brand.wordmark.glyphs.delivery.term': '納品形式',
    'brand.wordmark.glyphs.delivery.desc':
      'すべてベクターのアウトラインに変換し、受け取る側でのフォントのインストールは不要',
    'brand.wordmark.glyphs.note':
      'Newsreader は、Production Type が Google Fonts のために制作した、ニュースを読むためのセリフ書体で、オプティカルサイズの軸をもつ。ロゴタイプには最大の 72 を使い、本文用のサイズよりもストロークのコントラストがはっきりしている。オープンソースの書体を使うことで、フォークしたサイトも自分のロゴタイプを合法的に再現できる。',
    'brand.wordmark.ratio.title': '組み合わせの比率',
    'brand.wordmark.ratio.desc':
      'キャップハイト X（T の高さ）を単位とするので、拡大しても縮小しても比率は崩れない。',
    'brand.wordmark.ratio.markHeight.term': 'シンボルマークの高さ',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X、キャップハイトに対して上下中央に揃える',
    'brand.wordmark.ratio.gap.term': 'シンボルマークと文字の間隔',
    'brand.wordmark.ratio.clear.term': '余白',
    'brand.wordmark.ratio.clear.desc': '四方に {n} X。その内側には何も置かない',
    'brand.wordmark.ratio.zh.term': '中文の副題',
    'brand.wordmark.ratio.zh.desc':
      'Source Han Sans TC 500、サイズ {size} X、字間 0.14 em、ベースラインは Taiwan のベースラインから {base} X 下、左端は T のインクの端に揃える',
    'brand.wordmark.ratio.min.term': '最小サイズ',
    'brand.wordmark.ratio.min.desc':
      '組み合わせのキャップハイト {cap} px（全体の高さは約 {px} px）。これより小さい場合はシンボルマークのみを使う',
    'brand.wordmark.lockups.title': '組み合わせ',
    'brand.wordmark.lockups.desc':
      '中文の副題は、読者が Taiwan.md を知らない可能性がある場面で使う。',

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      'インターフェースには墨と紙を使い、台湾青はアクセントにとどめる。マジョリカタイルには、別に釉色の一式がある。',
    'brand.color.primary.title': 'メインカラー',
    'brand.color.darkValue': 'ダーク',
    'brand.color.token.paper.name': '紙',
    'brand.color.token.paper.use': 'ページの背景色',
    'brand.color.token.ink-1.name': '黒潮墨',
    'brand.color.token.ink-1.use': '見出し、本文、ロゴタイプ',
    'brand.color.token.brand.name': '台湾青',
    'brand.color.token.brand.use':
      '.md、リンク、フォーカス枠、地形の行のうち北回帰線の行',
    'brand.color.token.signal.name': 'ブーゲンビリア',
    'brand.color.token.signal.use': '1 ページに 1 か所：訂正、最も重要な数字',
    'brand.color.token.paper-2.name': '紙・副',
    'brand.color.token.paper-2.use': 'カード、セクションの交互配色',
    'brand.color.token.ink-2.name': '墨・副',
    'brand.color.token.ink-2.use': '副次的なテキスト、説明',
    'brand.color.token.ink-3.name': '墨・注記',
    'brand.color.token.ink-3.use': 'キャプション、タイムスタンプ',
    'brand.color.token.line.name': '線',
    'brand.color.token.line.use': '罫線、区切り',
    'brand.color.token.ok.name': '良好',
    'brand.color.token.ok.use': '合格、検証済み',
    'brand.color.token.warn.name': '注意',
    'brand.color.token.warn.use': '確認待ち、期限切れ',
    'brand.color.token.bad.name': '重大',
    'brand.color.token.bad.use': '失敗、リンク切れ',
    'brand.color.glaze.title': '釉色',
    'brand.color.glaze.desc':
      'マジョリカタイルにのみ使う。明るい背景にはライト・プリセット、暗い背景にはダーク・プリセットを使う。インターフェースの文字、ボタン、リンクには釉色を使わない。',
    'brand.color.glaze.note':
      '釉色は、台湾青とブーゲンビリアの濃淡に、オフホワイトとクリームイエローを加えたものである。彩度はインターフェースの色見本より低く、焼成した釉のように見せている。各色の用途は',
    'brand.color.glaze.noteEnd': 'に記載している。',
    'brand.color.glaze.contrast': 'タイルの地とページ背景のコントラスト {n}:1',
    'brand.color.area.title': '面積',
    'brand.color.area.desc':
      '緑が政党の色として読まれるのは、面積が原因である。インターフェースでは、台湾青をレイアウトの 10% 以下に抑える。マジョリカタイルは一枚の画像として扱い、釉色をインターフェースの背景に敷かない。',
    'brand.color.area.paper': '紙 {n}%',
    'brand.color.area.paper-2': '紙・副 {n}%',
    'brand.color.area.ink-1': '墨 {n}%',
    'brand.color.area.brand': '青 {n}%',
    'brand.color.area.note':
      '台湾青は、文化部の「台湾三色」の一つである Formosan Green（Pantone 3295 C）で、2007 年に国家文化総会が発表した。Taiwan.md がこれまで .md に使ってきた色でもある。ブーゲンビリアは、同じ三色のうち台湾紅の系統からとったマゼンタで、よく使われる政党色のどれにも使われていない色相である。',
    'brand.color.secondary.title': 'サブカラー',
    'brand.color.secondary.desc':
      '状態を表す色には必ずアイコンと文字を添え、色だけに頼らない。',
    'brand.color.contrast.title': 'コントラスト',
    'brand.color.contrast.desc':
      'しきい値は WCAG の本文用 4.5:1。完全な検証には',
    'brand.color.contrast.descEnd':
      'を実行する。両モードともすべて合格している。',
    'brand.color.data.title': 'データの色',
    'brand.color.data.desc':
      'カテゴリの色は順序を固定し、循環させない。散布図と地図には必ず直接ラベルを付ける。赤緑色覚異常があると、ヤマムスメブルーとセンダンパープルは見分けがつかないためである。',
    'brand.color.data.sequential': '連続 5 段階',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      '基本書体はすべてオープンソース。taiwan.md のウェブサイトでは、justfont が協賛する書体も使う。',
    'brand.type.base.title': '基本書体',
    'brand.type.base.desc':
      'SIL オープンフォントライセンスのため、フォークしたサイトでも設定なしで使える。中文の字形は台湾の教育部の標準字形に従う。',
    'brand.type.base.latin': 'ラテン文字の見出し、ロゴタイプ',
    'brand.type.base.zhTitle': '中文の見出し',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC／Source Han Serif TC · 600–900',
    'brand.type.base.sans': 'インターフェース、本文、中文の副題',
    'brand.type.base.sans.font': 'Noto Sans TC／Source Han Sans TC · 400–700',
    'brand.type.base.mono': '数字、脚注、コード',
    'brand.type.web.title': 'ウェブサイト用の書体',
    'brand.type.web.desc':
      'justfont は Taiwan.md の書体スポンサーで、ウェブライセンスは taiwan.md ドメインに限られる。いずれの書体にも、基本書体のフォールバックがある。',
    'brand.type.web.body': '本文 · jf Jinxuan Latte',
    'brand.type.web.subhead': '小見出し · jf Lanyang Hei',
    'brand.type.web.quote': '引用 · jf Lanyang Ming',
    'brand.type.web.headline': '記事タイトル · Rixing Song No. 2',

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      '{n} 個のラインアイコン。線幅 1.75、線端はバット、角はマイター。面は塗りつぶさず、行の線で描く。',
    'brand.icons.grammar.title': '文法',
    'brand.icons.grammar.aria': 'アイコンのグリッド図',
    'brand.icons.grammar.grid.term': 'グリッド',
    'brand.icons.grammar.grid.desc':
      '24 単位。図形は中央の 20 単位に収め、座標には整数と .5 を使う。',
    'brand.icons.grammar.rows.term': '行の線',
    'brand.icons.grammar.rows.desc':
      '最大 2 本、行の間隔は 4 単位以上。平行するストロークどうしは 3 単位以上あける。',
    'brand.icons.grammar.taiwan.term': '台湾',
    'brand.icons.grammar.taiwan.desc':
      'island は海岸線から計算し、シンボルマークと同じプログラムを使う。',
    'brand.icons.grammar.color.term': '色',
    'brand.icons.grammar.color.desc':
      '常に currentColor とし、文字の色に従う。',
    'brand.icons.grammar.a11y.term': 'アクセシビリティ',
    'brand.icons.grammar.a11y.desc':
      '装飾目的のものには aria-hidden を付ける。aria-label を付けるのは、アイコンだけのボタンに限る。',
    'brand.icons.grammar.names.term': '名前',
    'brand.icons.grammar.names.desc':
      '英小文字の一語。公開後は名前を変えない。',
    'brand.icons.group.category': 'カテゴリ',
    'brand.icons.group.interface': 'インターフェース',
    'brand.icons.group.content': 'コンテンツ',
    'brand.icons.group.count': '{n} 個',
    'brand.icons.sizes.title': 'サイズ',
    'brand.icons.sizes.desc':
      'サイト上の絵文字は、ビルド時にアイコンへ置き換える。対応は {n} 件。読者のコメントと国旗はそのまま残す。',
    'brand.icons.size.16': 'ナビゲーションバー、表、タグ',
    'brand.icons.size.20': '本文中、ボタン',
    'brand.icons.size.24': 'カード、手順',
    'brand.icons.size.32': 'カテゴリの一覧、見出しの横',
    'brand.icons.size.48': '大見出し、空の状態',
    'brand.icons.label.island': '台湾本島',
    'brand.icons.label.scroll': '歴史',
    'brand.icons.label.contour': '地理',
    'brand.icons.label.temple': '文化',
    'brand.icons.label.bowl': 'グルメ',
    'brand.icons.label.brush': '芸術',
    'brand.icons.label.music': '音楽',
    'brand.icons.label.chip': 'テクノロジー',
    'brand.icons.label.leaf': '自然',
    'brand.icons.label.person': '人物',
    'brand.icons.label.community': '社会',
    'brand.icons.label.coins': '経済',
    'brand.icons.label.scooter': 'ライフスタイル',
    'brand.icons.label.ballot': '政治',
    'brand.icons.label.search': '検索',
    'brand.icons.label.arrow': '進む',
    'brand.icons.label.arrow-up': '上へ',
    'brand.icons.label.arrow-down': '下へ',
    'brand.icons.label.chevron': '次へ',
    'brand.icons.label.chevron-left': '前へ',
    'brand.icons.label.chevron-down': '展開',
    'brand.icons.label.chevron-up': '折りたたむ',
    'brand.icons.label.external': '外部リンク',
    'brand.icons.label.menu': 'メニュー',
    'brand.icons.label.check': '完了',
    'brand.icons.label.close': '閉じる',
    'brand.icons.label.alert': '注意',
    'brand.icons.label.info': '説明',
    'brand.icons.label.question': '質問',
    'brand.icons.label.ban': '禁止',
    'brand.icons.label.clock': '時間',
    'brand.icons.label.calendar': '日付',
    'brand.icons.label.id': '身分証',
    'brand.icons.label.link': 'リンク',
    'brand.icons.label.refresh': '更新',
    'brand.icons.label.copy': 'コピー',
    'brand.icons.label.share': '共有',
    'brand.icons.label.download': 'ダウンロード',
    'brand.icons.label.eye': '閲覧',
    'brand.icons.label.pin': '場所',
    'brand.icons.label.flag': '目印',
    'brand.icons.label.mail': 'メール',
    'brand.icons.label.comment': 'コメント',
    'brand.icons.label.language': '言語',
    'brand.icons.label.globe': '世界',
    'brand.icons.label.home': 'ホーム',
    'brand.icons.label.pen': '執筆',
    'brand.icons.label.clip': '添付ファイル',
    'brand.icons.label.save': '保存',
    'brand.icons.label.code': 'コード',
    'brand.icons.label.branch': 'ブランチ',
    'brand.icons.label.commit': 'コミット',
    'brand.icons.label.play': '再生',
    'brand.icons.label.pause': '一時停止',
    'brand.icons.label.stop': '停止',
    'brand.icons.label.volume': '読み上げ',
    'brand.icons.label.type': '文字サイズ',
    'brand.icons.label.sun': 'ライト',
    'brand.icons.label.moon': 'ダーク',
    'brand.icons.label.book': '本',
    'brand.icons.label.archive': '文書',
    'brand.icons.label.news': '報道',
    'brand.icons.label.chart': 'データ',
    'brand.icons.label.map': '地図',
    'brand.icons.label.mountain': '山',
    'brand.icons.label.wave': '海',
    'brand.icons.label.seed': '新芽',
    'brand.icons.label.city': '都市',
    'brand.icons.label.civic': '公共機関',
    'brand.icons.label.train': '交通',
    'brand.icons.label.lantern': '提灯',
    'brand.icons.label.camera': '映像',
    'brand.icons.label.screen': '画面',
    'brand.icons.label.mic': 'マイク',
    'brand.icons.label.headphones': '音',
    'brand.icons.label.art': 'パレット',
    'brand.icons.label.cap': '学び',
    'brand.icons.label.briefcase': '仕事',
    'brand.icons.label.medical': '医療',
    'brand.icons.label.balance': '比較',
    'brand.icons.label.heart': 'お気に入り',
    'brand.icons.label.trophy': '達成',
    'brand.icons.label.spark': 'ハイライト',
    'brand.icons.label.shield': '防護',
    'brand.icons.label.tool': 'ツール',
    'brand.icons.label.network': 'ネットワーク',
    'brand.icons.label.dna': '生命体',
    'brand.icons.label.bug': 'バグ報告',
    'brand.icons.label.door': '入口',
    'brand.icons.label.dice': 'ランダム',
    'brand.icons.label.plug': '接続',
    'brand.icons.label.antenna': '信号',
    'brand.icons.label.flame': '人気',
    'brand.icons.label.brain': '意識',
    'brand.icons.label.bone': '骨格',
    'brand.icons.label.lungs': '呼吸',
    'brand.icons.label.petri': '培養',

    // ── 07 Graphic Elements ──────────────────────────────────────
    'brand.graphics.lede':
      'マジョリカタイルは一枚ずつ並べて壁になる。本島の地形の行と、記事の遺伝子の帯が、もう二つのグラフィックである。',
    'brand.graphics.wall.title': 'タイルの壁',
    'brand.graphics.wall.desc':
      '四枚のタイルの角が、接するところで一輪の花になる。シンボルマークのタイルも壁に混ざり、ほかのタイルと同じ規則に従う。',
    'brand.graphics.wall.alt': 'マジョリカタイルの壁 {cols} × {rows}',
    'brand.graphics.wall.spec.term': '仕様',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}、{tiles} 枚、{kinds} 種の文様',
    'brand.graphics.wall.useIn':
      'ホームとカテゴリページの大きな面、プレゼンテーションの表紙、イベントの背景パネル',
    'brand.graphics.wall.notIn':
      '記事の本文。また、一枚一枚のタイルが見分けられないほど縮小しない',
    'brand.graphics.close.alt': 'マジョリカタイルの壁の近景',
    'brand.graphics.close.caption':
      '近くで見たタイルの壁。四枚のタイルの角が、接するところで一輪の花になる',
    'brand.graphics.mold.title': '同じ型、異なる釉',
    'brand.graphics.mold.desc': '同じ型でも釉を替えれば、別のタイルになる。',
    'brand.graphics.mold.alt': '同じ型を八種の釉で焼いたもの',
    'brand.graphics.macro.alt': 'マジョリカタイルの釉面の近景',
    'brand.graphics.macro.caption':
      '焼成：釉は凸線の縁に厚くたまり、平らな面には起伏があり、通常の焼成による瑕疵が少しある',
    'brand.graphics.ridge.title': '地形の行',
    'brand.graphics.ridge.desc':
      '台湾本島を {n} 行に切り分け、実際の標高に従って持ち上げる。北回帰線の行は台湾青。',
    'brand.graphics.ridge.history':
      'v2 のシンボルマーク「行の島」は、これを平らに置いたものである。v3 からシンボルマークはすべてマジョリカタイルとなり、「行の島」はグラフィックとしてのみ使う。',
    'brand.graphics.ridge.flat.aria': 'Taiwan.md のシンボルマーク：行の島',
    'brand.graphics.ridge.raised.aria':
      '地形の行：台湾本島を {n} 行に分け、実際の標高に従って持ち上げたもの',
    'brand.graphics.ridge.flat.label': '平置き',
    'brand.graphics.ridge.flat.text': '行の島、{n} 行',
    'brand.graphics.ridge.raised.label': '持ち上げ',
    'brand.graphics.ridge.raised.text':
      '地形の行、{n} 行。各点の高さは実際の標高による',
    'brand.graphics.ridge.useIn':
      'データページ、地図ページ、台湾の地形を語る場面',
    'brand.graphics.ridge.notIn':
      '記事の本文。また、地紋として面全体に敷き詰めない',
    'brand.graphics.ridge.lift.term': '持ち上げの高さ',
    'brand.graphics.ridge.lift.desc':
      '最も高い点でも、レイアウトの高さの 15% を超えない',
    'brand.graphics.genes.title': '遺伝子の帯',
    'brand.graphics.genes.desc':
      '記事カードのカバー画像から 1 行のピクセルを取り出し、色の帯に引き伸ばす。色はすべて記事そのものから来ている。コンセプトは、CHEYUWU 2023 ガイドラインの遺伝子の帯に由来する。',
    'brand.graphics.genes.owl': 'キバシウオミミズク',
    'brand.graphics.genes.taiwania': '大安渓の倚天剣',
    'brand.graphics.genes.typhoon': '台風',
    'brand.graphics.genes.nightMarket': '夜市文化',
    'brand.graphics.genes.soySauce': '台湾の醤油',
    'brand.graphics.genes.breakfast': '台湾の朝食文化',

    // ── 08 Topic Tiles ───────────────────────────────────────────
    'brand.categories.lede':
      '十三の主要テーマに、それぞれ一枚のタイルを焼く。タイルの中心にはそのテーマのモチーフを描き、四隅と四辺は壁のタイルと共通にしている。そのため十三枚を並べても、角花はそのまま一輪に咲く。',
    'brand.categories.set.title': '十三枚',
    'brand.categories.set.redrawn':
      '{names}は、実物のマジョリカタイルの描き方に倣って描き直した。「第一稿」と記した {n} 枚も、同じ描き方で描き直す。',
    'brand.categories.set.all':
      '十三枚すべてを、実物のマジョリカタイルの描き方に倣って描いている。主題は大きく描いて互いに重ね、色面はすべて凸線で囲む。',
    'brand.categories.firstRound': '第一稿',
    'brand.categories.tile.alt': '{name}のテーマタイル：{motif}、{glaze}の釉',
    'brand.categories.tile.meta': '{motif}・{glaze}',
    'brand.categories.method.title': '描き方',
    'brand.categories.method.desc':
      '日本統治時代に台湾の市場で流通したマジョリカタイルに倣って描く。筆をとる前に、まず実物を見る。',
    'brand.categories.method.rule.1':
      'まず実物を探す。実際のマジョリカタイルに描かれた題材は、その構図と筆致に従う。実物にない題材（たとえばテクノロジーや政治）は、第一稿の題材を引き継ぎ、同じ描き方で描く。',
    'brand.categories.method.rule.2':
      '主題は大きく描いて互いに重ね、地の上にばらばらに浮かせない。',
    'brand.categories.method.rule.3':
      '形のなかにグラデーションとテクスチャをもたせる。桃は臙脂から淡い緑へとぼかし、パイナップルは一区画ごとに一筆の明るい釉を置く。',
    'brand.categories.method.rule.4':
      '葉は半分を濃く、半分を淡くし、中央の葉脈で分ける。',
    'brand.categories.method.rule.5':
      '色面はすべて凸線で囲む。凸線の太さは二種類だけで、外側の輪郭は角花と同じ太さ、内側の境界はそれより一段細くする。手前のものは、奥のものの凸線を覆う。',
    'brand.categories.method.rule.6':
      '細部は細い線ではなく色面で描く。花弁の模様、絵の具、玉、結び目は、どれも一つ一つの釉の面である。',
    'brand.categories.method.center.term': 'タイルの中心',
    'brand.categories.method.center.desc':
      'タイル一枚に一つのテーマ。モチーフは十字形の範囲内に描き（四隅は角花に、四辺の中点は花のつぼみに残す）、重心はタイルの中心から上下左右 2% 以内に収める',
    'brand.categories.method.glaze.term': '釉色',
    'brand.categories.method.glaze.desc':
      '暫定で六つの釉を使う。地理と自然にはソウシジュ、歴史と政治には赤レンガ、社会と人物にはヤマムスメ、グルメとライフスタイルにはクリームイエロー、芸術・音楽・文化にはブーゲンビリア、経済とテクノロジーにはセンダン。分け方はまだ確定していない',
    'brand.categories.method.useIn':
      'ホームの十三の主要テーマ（レイアウトは試行中）',
    'brand.categories.method.details.term': '細則',
    'brand.categories.method.details.desc':
      '：描画の原則と知見。重心をチェックするツールを含む',

    // ── 09 Layout and Voice ──────────────────────────────────────
    'brand.layout.lede': '直角、細い線、余白。友人に台湾を紹介するように語る。',
    'brand.layout.measure.title': 'コンテンツ幅',
    'brand.layout.measure.desc': '数値は',
    'brand.layout.measure.descEnd': 'に記載している。',
    'brand.layout.measure.prose': 'ホーム、概要、日記',
    'brand.layout.measure.article': '記事（2 カラム）',
    'brand.layout.measure.wide': '一覧、データ、年表',
    'brand.layout.spacing.term': '間隔',
    'brand.layout.spacing.desc': '1.5 / 2 / 2.5 / 3 / 4 rem の五段階',
    'brand.layout.radius.term': '角丸',
    'brand.layout.radius.desc':
      'シンボルマークと行は直角。カードは 8 px、タグは 16 px、写真には付けない',
    'brand.layout.shadow.term': '影',
    'brand.layout.shadow.desc':
      'コンテンツの上に浮かぶメニューとポップアップにのみ付ける。カードには 1 px の線を使う',
    'brand.layout.voice.title': '語り口',
    'brand.layout.voice.desc':
      '立場をもつのはかまわないが、証拠が必要である。書くうえでの節度は MANIFESTO §11 に定めている。',
    'brand.layout.voice.yes': 'このように言う',
    'brand.layout.voice.no': 'このようには言わない',
    'brand.layout.voice.yes.1':
      '一九八八年、写真家が機材を担いで雲林の塩田に入っていった。',
    'brand.layout.voice.no.1':
      '美しい宝島・台湾へようこそ。一緒に探検しましょう……',
    'brand.layout.voice.yes.2':
      'キバシウオミミズクのつがい一組が生きていくには、六キロメートルの渓流が必要だ。',
    'brand.layout.voice.no.2':
      'よりよい知識のエコシステムをつくるため、日々改善を続けています。',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      '引用ごとに等級を、記事ごとに出典スコアをつけます。等級は色・記号・文字の三つで示し、どれか一つが欠けても読み取れるようにします。',
    'brand.sources.grades.title': '四つの等級',
    'brand.sources.grades.desc':
      '同じ緑系を濃い順に並べ、色覚の違いがあっても明暗で区別できます。文字は常に墨色で、WCAG AA のコントラストを満たします。定義は SOURCES.md の等級表に従います。',
    'brand.sources.col.sample': '見本',
    'brand.sources.col.glyph': '記号',
    'brand.sources.col.color': '色（ライト／ダーク）',
    'brand.sources.col.def': '定義',
    'brand.sources.glyph.h': '3本とも塗り',
    'brand.sources.glyph.m': '2本塗り',
    'brand.sources.glyph.l': '1本塗り',
    'brand.sources.glyph.u': '3本とも枠だけ、外枠は破線',
    'brand.sources.unrated.title': '未評価と低の違い',
    'brand.sources.unrated.desc':
      '低は判定済みです。個人ブログ、転載、責任の所在がわからないサイトが入ります。未評価は等級表にまだそのサイトがない状態で、当面は低と同じ重みで数えますが、画面上で低と表示してはいけません。そのため未評価は枠だけの棒と破線で示し、1本塗りの低と区別します。',
    'brand.sources.score.title': '出典スコア',
    'brand.sources.score.desc':
      '集計欄はスコアを主役にし、横の比率バーで内訳を示します。「等級の見かた」を開くと等級ごとに1行ずつ並びます。数え方の規則と注意書きは最後に小さく置きます。',
    'brand.sources.score.color':
      'スコアは常に墨色で、範囲によって色を変えません。スコアは内訳の要約で、赤・黄・緑に塗ると良し悪しの判定に見えてしまいます。数字の根拠は比率バーで見せます。',
    'brand.sources.use.title': '使い方',
    'brand.sources.use.1': '参考資料の一覧：各脚注の先頭に枠付きのタグを1つ。',
    'brand.sources.use.2':
      '集計欄：比率バーの横は枠なしの件数、等級の説明は枠付きのタグ。',
    'brand.sources.use.3':
      '脚注のホバーカード：タグはカード最上段の行へ移し、出典タイトルを欠けさせません。',
    'brand.sources.use.code.before': '3か所とも同じコンポーネント ',
    'brand.sources.use.code.after': ' を呼び、タグを手書きしません。',
    'brand.sources.dont.title': 'やってはいけない使い方',
    'brand.sources.dont.color.title': '色だけで示す',
    'brand.sources.dont.color.desc':
      '記号と文字を外すと、色覚の違いがある読者は等級を見分けられません。',
    'brand.sources.dont.traffic.title': 'スコアを信号色に塗る',
    'brand.sources.dont.traffic.desc':
      'スコアは内訳の要約です。色を塗ると良し悪しの判定に見えます。',
    'brand.sources.dont.bare.title': 'タイトルの前に裸の文字',
    'brand.sources.dont.bare.desc':
      '等級はコンポーネントで描画します。そうしないとホバーカードで移せません。',
    'brand.sources.dont.alarm.title': '低や未評価を警告として描く',
    'brand.sources.dont.alarm.desc':
      '低は出典の種類、未評価はまだ判定していない状態で、どちらも記事の誤りを意味しません。',

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      '64 px 未満のタイルには平塗り版を使う。大きな面はタイルの壁に任せる。シンボルマークと文字は、必ず無地の背景に置く。',
    'brand.apps.web.title': 'ウェブサイト',
    'brand.apps.web.desc':
      'ヘッダーのタイルは 22 px しかないため、平塗り版を使う。ホームの大きな面はタイルの壁に任せ、見出しは壁に重ねず、壁の下の紙の上に置く。',
    'brand.apps.web.home.label': 'ホーム',
    'brand.apps.web.home.text':
      '全幅のタイルの壁。高さはファーストビューの約三分の一。見出しとボタンは壁の下の紙の上に置く',
    'brand.apps.web.header.label': 'ヘッダー・実寸',
    'brand.apps.web.header.text':
      '組み合わせのキャップハイト 13 px、タイル 22 px は平塗り版。ダークモードではダークの平塗り版に切り替える',
    'brand.apps.web.card.label': '記事カード',
    'brand.apps.web.card.text':
      'カバー画像と遺伝子の帯。マジョリカタイルは置かず、記事自身の色を優先する',
    'brand.apps.share.title': '共有',
    'brand.apps.share.desc':
      '共有画像では、花が見分けられる大きさでタイルを見せる。組み合わせのキャップハイトは 38 px 以上、タイルは 64 px 以上とし、レンダリング版を使う。',
    'brand.apps.share.og.label': 'OG 共有画像',
    'brand.apps.share.og.text': '1200 × 630、壁を右側に裁ち落とす',
    'brand.apps.share.spore.label': 'SNS 投稿（胞子）の正方形画像',
    'brand.apps.share.spore.text': '1080 × 1080、上に壁、下に文字',
    'brand.apps.devices.title': 'アプリとブラウザのタブ',
    'brand.apps.devices.desc':
      'アプリアイコンはタイル全体をそのまま使い、背景色を加えない。ブラウザのタブには 16 px の固定版を使う。',
    'brand.apps.devices.appLight.alt': 'アプリアイコン・ライト',
    'brand.apps.devices.appDark.alt': 'アプリアイコン・ダーク',
    'brand.apps.devices.homeLight': 'ホーム画面・ライト',
    'brand.apps.devices.homeDark': 'ホーム画面・ダーク',
    'brand.apps.devices.tabs.label': 'タブとアイコンのサイズ段階・実寸',
    'brand.apps.devices.tabs.text':
      '192 · 128 · 64 はレンダリング版、32 は平塗り、16 は固定版',
    'brand.apps.print.title': 'プレゼンテーションと印刷',
    'brand.apps.print.desc':
      'プレゼンテーションの表紙は壁を背景にし、内容は紙のカードの上に置く。ステッカーはタイルの外縁に沿って切り、白い縁を一周残す。',
    'brand.apps.print.slide.label': 'プレゼンテーションの表紙',
    'brand.apps.print.stickerLight.alt': 'ステッカー・ライト',
    'brand.apps.print.stickerDark.alt': 'ステッカー・ダーク',
    'brand.apps.print.sticker.label': 'ステッカー',
    'brand.apps.print.sticker.text': 'タイルの外縁に沿って型抜き、白縁 3 mm',

    // ── 11 Usage Guidelines ──────────────────────────────────────
    'brand.use.lede':
      'コンテンツは CC BY-SA 4.0、コードは MIT で、アイデンティティの素材も同じく公開している。Taiwan.md という名前を使う場合は、事前に問い合わせること。',
    'brand.use.rights.title': '誰が、どう使えるか',
    'brand.use.free.title': '問い合わせ不要',
    'brand.use.free.1': '報道、論評、教育、研究で Taiwan.md に言及する',
    'brand.use.free.2': 'taiwan.md へリンクするボタン、バッジ、スライド',
    'brand.use.free.3': 'ダウンロードのファイルをそのまま使う',
    'brand.use.free.4': 'ラインアイコン（MIT）',
    'brand.use.credit.title': '出典を明記',
    'brand.use.credit.1':
      'フォークしたサイトが、レイアウト、アイコン、地形の行の生成方法を引き継ぐ場合',
    'brand.use.credit.2':
      'フッターまたは README に「Built on Taiwan.md」と書き、リンクを張る',
    'brand.use.ask.title': '事前に問い合わせ',
    'brand.use.ask.1': '公式であること、公認、提携を示唆する使い方',
    'brand.use.ask.2': '商品、募金、選挙や政治的な宣伝',
    'brand.use.ask.3': '改変したうえで Taiwan.md の名前を使い続ける',
    'brand.use.ask.4':
      'Taiwan.md 以外でタイル生成プログラムやタイル画像を使う。フォークしたサイトや商用製品を含む',
    'brand.use.ask.tile.before': 'タイル生成プログラムとタイル画像：事前に',
    'brand.use.ask.tile.after':
      'から作者の呉哲宇に連絡すること（ライセンスは docs/brand/tile/NOTICE.md を参照）。',
    'brand.use.ask.name': 'Taiwan.md の名称とその他のブランドの使用：',
    'brand.use.forkbar.title': 'フォーク表記バー',
    'brand.use.forkbar.desc':
      'フォークしたサイト向けで、ページの最上部またはフッターに置く。タイル生成プログラムで自分のシンボルマークをつくりたい場合は、事前に作者の呉哲宇の同意を得ること（cheyuwu.com）。',
    'brand.use.forkbar.before': 'Japan.md は',
    'brand.use.forkbar.after':
      'のオープンソース知識ベース・アーキテクチャを基盤としている',
    'brand.use.misuse.title': '誤った使用例',
    'brand.use.misuse.glaze.title': '規定外の釉色に替える',
    'brand.use.misuse.glaze.desc':
      '釉色は、二つのプリセットと文法で定めた八種の釉からのみ選ぶ。',
    'brand.use.misuse.stretch.title': '横に引き伸ばす、縦につぶす',
    'brand.use.misuse.stretch.desc': 'マジョリカタイルは正方形である。',
    'brand.use.misuse.rotate.title': '回転させる',
    'brand.use.misuse.rotate.desc': '島は常に北を上にする。',
    'brand.use.misuse.dark.title': 'ライト・プリセットを暗い背景に置く',
    'brand.use.misuse.dark.desc':
      'ボトルグリーンのタイルの地は、暗い背景では輪郭が見えなくなる。暗い背景にはダーク・プリセットを使う。',
    'brand.use.misuse.flat.title': '大きなサイズで平塗り版を使う',
    'brand.use.misuse.flat.desc':
      '平塗り版は 32 px 以下に限る。64 px 以上ではレンダリング版を使う。',
    'brand.use.misuse.crop.title': '四隅の花を切り落とす',
    'brand.use.misuse.crop.desc':
      '四隅はそれぞれ四分の一の花であり、切り落とすと壁として組めなくなる。',
    'brand.use.misuse.flag.title': 'シンボルマークの代わりに国旗を使う',
    'brand.use.misuse.flag.desc': 'Taiwan.md は政府でも政党でもない。',
    'brand.use.misuse.photo.title': '写真の上に直接置く',
    'brand.use.misuse.photo.desc':
      'マジョリカタイルは無地の背景に置き、周囲に余白を確保する。',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      '外部には「シンボルマーク・ライト」と「シンボルマーク・ダーク」の二つの PNG を標準で渡す。ベクターファイルには釉面の質感がなく、印刷とカッティング用である。',
    'brand.downloads.render.title': 'シンボルマーク・レンダリング版',
    'brand.downloads.render.note':
      '64 px 以上ではこの一式を使う。透明背景の PNG。',
    'brand.downloads.render.light': 'シンボルマーク・ライト {n}',
    'brand.downloads.render.dark': 'シンボルマーク・ダーク {n}',
    'brand.downloads.vector.title': 'シンボルマーク・ベクター',
    'brand.downloads.vector.note': '印刷とレーザーカット用。釉面の質感はない。',
    'brand.downloads.vector.light': 'ベクター・ライト',
    'brand.downloads.vector.dark': 'ベクター・ダーク',
    'brand.downloads.vector.mono': 'ベクター・単色',
    'brand.downloads.vector.wordmark': 'ロゴタイプ',
    'brand.downloads.small.title': '小さいサイズ',
    'brand.downloads.small.note': '32 px は平塗り版、16 px は固定版。',
    'brand.downloads.small.light': '{n} px・ライト',
    'brand.downloads.small.dark': '{n} px・ダーク',
    'brand.downloads.wall.title': 'タイルの壁と色彩',
    'brand.downloads.wall.wall': 'タイルの壁 4800 × 1920',
    'brand.downloads.wall.glazeTokens': '釉色トークン',
    'brand.downloads.wall.uiTokens': 'インターフェースの色トークン',
    'brand.downloads.ridge.title': '地形の行',
    'brand.downloads.ridge.note':
      'グラフィック要素。データページと地図ページで使う。v2 の「行の島」シンボルマークは使用を終了した。',
    'brand.downloads.ridge.light': '地形の行・明るい背景',
    'brand.downloads.ridge.dark': '地形の行・暗い背景',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      'シンボルマークをマジョリカタイルに変更。台湾本島を中央にはめ込み、三色の氷裂文、四隅に四分の一のバラ。釉色の二つのプリセット、可変のキービジュアル、タイルの壁を追加。レンダリング画像はあらかじめ焼き上げてからページに載せる。「行の島」シンボルマークは使用を終了し、グラフィック要素（地形の行）として残す。',
    'brand.colophon.v2_2':
      'ロゴタイプを Newsreader の単一ファミリーに、中文の副題をSource Han Sans に、シンボルマークを {n} 行に変更。',
    'brand.colophon.v2_0':
      '「行の島」シンボルマーク、2 モードの色トークン、ラインアイコン、本マニュアル。',
    'brand.colophon.v1_0':
      'ヘッダーのロゴを、はじめて納品可能なアセットとして切り出した。',
    'brand.colophon.credits.before':
      '方法は、国立成功大学 ICID 知識ベースのアイデンティティ・システムと CHEYUWU 2023 ガイドラインを参考にした。デザインリサーチ：',
    'brand.colophon.credits.mid': '。ソースコードとフォントのライセンス：',
    'brand.colophon.credits.end': '。',

    // ── Terms from data files ────────────────────────────────────
    'brand.data.role.tile-ground': '釉の地',
    'brand.data.role.tile-island': '島',
    'brand.data.role.tile-island2': '島の第二色',
    'brand.data.role.tile-petal': '花弁',
    'brand.data.role.tile-petal2': '花心の外輪',
    'brand.data.role.tile-core': '花心',
    'brand.data.role.tile-leaf': '葉',
    'brand.data.role.tile-line': '凸線',
    'brand.data.corner.rose': 'バラ',
    'brand.data.corner.fan': '丸扇',
    'brand.data.corner.round-petal': '丸弁',
    'brand.data.corner.cross-leaf': '十字葉',
    'brand.data.fill.two-tone': '二色',
    'brand.data.fill.scale': '鱗',
    'brand.data.fill.vein': '葉脈',
    'brand.data.fill.crackle': '氷裂',
    'brand.data.glaze.mark-light': 'シンボルマーク・ライト',
    'brand.data.glaze.mark-dark': 'シンボルマーク・ダーク',
    'brand.data.glaze.magpie': 'ヤマムスメ',
    'brand.data.glaze.brick': '赤レンガ',
    'brand.data.glaze.bougainvillea': 'ブーゲンビリア',
    'brand.data.glaze.acacia': 'ソウシジュ',
    'brand.data.glaze.cream': 'クリームイエロー',
    'brand.data.glaze.chinaberry': 'センダン',
    'brand.data.motif.history': '巻物',
    'brand.data.motif.geography': '等高線（山）',
    'brand.data.motif.culture': '廟',
    'brand.data.motif.food': 'パイナップル、桃、バナナ',
    'brand.data.motif.art': 'パレット',
    'brand.data.motif.music': '月琴',
    'brand.data.motif.technology': 'チップ、コチョウラン',
    'brand.data.motif.nature': 'タカサゴユリ',
    'brand.data.motif.people': '横顔のレリーフ',
    'brand.data.motif.society': '輪になった人々',
    'brand.data.motif.economy': '古銭',
    'brand.data.motif.lifestyle': 'スクーター',
    'brand.data.motif.politics': '投票箱',
    'brand.data.datacolor.formosan-green': '台湾青',
    'brand.data.datacolor.magpie-blue': 'ヤマムスメブルー',
    'brand.data.datacolor.bougainvillea': 'ブーゲンビリア',
    'brand.data.datacolor.acacia-green': 'ソウシジュグリーン',
    'brand.data.datacolor.chinaberry-purple': 'センダンパープル',
    'brand.data.datacolor.brick-orange': 'レンガオレンジ',
  },
} as const;
