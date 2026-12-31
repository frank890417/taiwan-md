/**
 * brand-en.ts — /en/brand Identity Manual strings. Same keys as brand-zh-TW.ts
 * (canonical); loaded by src/i18n/brand.ts.
 *
 * Glossary: 花磚 majolica tiles · 識別手冊 Identity Manual · 標準字 wordmark ·
 * 主題磚 topic tiles · 角花 corner flower · 冰裂 crackle · 開片 crazing · 釉 glaze ·
 * 凸線 raised lines · 行島 Row Island · 地形行 terrain rows · 圖版 Plate ·
 * 《萬花磚》<i>Myriad Tiles</i> · 《島嶼釉記》<i>Glazed Island Chronicles</i>
 * (both working titles, see docs/brand/tile/NOTICE.md).
 * Values that go into alt / aria-label must not contain double quotes.
 */
export const brandEn = {
  en: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': 'Identity Manual',
    'brand.meta.description':
      'Taiwan.md Identity Manual: the main island of Taiwan is set into the center of a majolica tile, with a quarter flower in each corner that opens in full only when the tiles form a wall. Specifications and downloads for the mark, wordmark, color, typefaces, icons, graphic elements and topic tiles.',
    'brand.manualName': 'Taiwan.md Identity Manual',
    'brand.list.sep': ', ',
    'brand.plate': 'Plate {n}',
    'brand.lockup.aria': 'Taiwan.md mark and wordmark lockup',
    'brand.spec.useIn': 'Use for',
    'brand.spec.notIn': 'Not for',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      'The main island of Taiwan is set into the center of a majolica tile, with a quarter flower in each corner. Only when the tiles are laid together does each flower open in full.',
    'brand.cover.wall.alt':
      'Majolica tile wall: {cols} × {rows}, {tiles} tiles',
    'brand.cover.plate.caption':
      'Majolica tile wall, {cols} × {rows}, {tiles} tiles, {kinds} patterns',
    'brand.cover.nav.aria': 'Manual chapters',
    'brand.ch.origin': 'Origin and Concept',
    'brand.ch.mark': 'Mark',
    'brand.ch.wordmark': 'Wordmark',
    'brand.ch.color': 'Color',
    'brand.ch.type': 'Typefaces',
    'brand.ch.icons': 'Icons',
    'brand.ch.graphics': 'Graphic Elements',
    'brand.ch.categories': 'Topic Tiles',
    'brand.ch.layout': 'Layout and Voice',
    'brand.ch.sources': 'Source Grades and Quality Score',
    'brand.ch.apps': 'Applications',
    'brand.ch.use': 'Usage Guidelines',
    'brand.ch.downloads': 'Downloads',

    // ── 01 Origin and Concept ────────────────────────────────────
    'brand.origin.lede.html':
      'The Taiwan.md identity comes from the generative artwork <i>Myriad Tiles</i>, co-created by the artist Che-Yu Wu and Taiwan.md.',
    'brand.origin.panel.alt':
      'Myriad Tiles: sixteen majolica tiles in a four-by-four grid, in eight glazes. The center of one tile is the main island of Taiwan',
    'brand.origin.panel.caption.html':
      '<i>Myriad Tiles</i>, 4 × 4. A section taken from the {cols} × {rows} wall of <i>Glazed Island Chronicles</i>. Where the tiles meet, the corner flowers join into whole flowers.',
    'brand.origin.quote.source': 'Che-Yu Wu, interview, 4 December 2026',
    'brand.origin.quote.note':
      'Quotations from Che-Yu Wu are translated from Chinese.',
    'brand.origin.source':
      'Source of quotation: Che-Yu Wu, interview, 4 December 2026',

    'brand.origin.work.title': 'The Work',
    'brand.origin.work.desc': 'Title, artist, version and scope of use.',
    'brand.origin.work.algorithm.term': 'Algorithm',
    'brand.origin.work.algorithm.name.html':
      '<i>Myriad Tiles</i> (working title)',
    'brand.origin.work.algorithm.desc':
      'An algorithm that generates Taiwanese majolica tiles',
    'brand.origin.work.wall.term': 'Wall',
    'brand.origin.work.wall.name.html':
      '<i>Glazed Island Chronicles</i> (working title)',
    'brand.origin.work.wall.desc.html':
      'The majolica tile wall fired with <i>Myriad Tiles</i> for Taiwan.md',
    'brand.origin.work.artist.term': 'Artist',
    'brand.origin.work.artist.name': 'Che-Yu Wu',
    'brand.origin.work.artist.rest': ', co-created with Taiwan.md',
    'brand.origin.work.version.term': 'Version',
    'brand.origin.work.version.desc':
      'v1.0, first concept version, 4 December 2026',
    'brand.origin.work.scope.term': 'Scope of use',
    'brand.origin.work.scope.desc':
      'Free to use within the Taiwan.md project. For any use outside the project, please contact the author first. Full notice: ',
    'brand.origin.work.quote':
      "I think it's symbiosis, meaning it's an artwork that Taiwan.md and I created together. But because it is fully connected to my own artistic lineage, I hope people can also get to know the ideas and the story behind this whole visual identity.",

    'brand.origin.question.title': 'It Began with a Question',
    'brand.origin.question.desc': '10 November to 4 December 2026.',
    'brand.origin.question.p1.html':
      '<i>Myriad Tiles</i> began with a question on 10 November 2026: could the key visual of Taiwan.md be built from majolica tiles instead? Che-Yu Wu wanted an identity with more character, one that could represent Taiwan and extend to every kind of use across the website. The first set of samples made the mark a single tile, with the main island of Taiwan as the principal flower at its center.',
    'brand.origin.question.p2':
      'In less than a month, the work took shape through a few decisions. The key visual became a variable system, generated by rules in the same way majolica tiles are produced. Sources were limited to tiles from Taiwan and from the Japanese colonial period. The surface moved from flat color to glaze, bringing out texture, relief and soft bleeding of color, and the saturation was reduced to match. The organic flaws of normal firing were kept. The first version had too many flaws, and the present balance was set only after they were reduced.',

    'brand.origin.home.title': 'Tiles in Old Houses',
    'brand.origin.home.desc': "The artist's memories and teaching.",
    'brand.origin.home.p1':
      'As a child, Che-Yu Wu saw majolica tiles in the old houses of his paternal and maternal grandmothers, but did not pay them much attention. Years later, after dedicated people had saved, sorted and exhibited the tiles one by one, he saw their beauty again: "It was only after someone had gone to the trouble of curating it that I discovered the beauty of it."',
    'brand.origin.home.oblique.alt':
      'The same 4 × 4 tiles seen at an angle from the front, with the raised lines standing out and light reflecting off the glaze',
    'brand.origin.home.oblique.caption':
      'The same 4 × 4, seen at an angle from the front: the thickness of the raised lines and the reflections on the glaze.',
    'brand.origin.home.p2':
      'Majolica tiles have also run through his teaching. When he teaches p5.js, he talks about the rhythm that repetition creates, and about colors arranged on the screen as lines of visual poetry. In the unit on "repetition" in his Hahow online course "Introduction to Creative Coding for Interactive Art", the first example he gives is Taiwanese majolica tiles.',
    'brand.origin.home.source':
      'Source of quotation: Che-Yu Wu, interview, 4 December 2026. Course: Hahow, "Introduction to Creative Coding for Interactive Art", 5-1 "Basic Loops"',

    'brand.origin.algorithm.title': 'The Algorithm in a Tile',
    'brand.origin.algorithm.desc.html': 'How <i>Myriad Tiles</i> fires a tile.',
    'brand.origin.algorithm.p1':
      'In Che-Yu Wu\'s view, majolica tiles are an algorithm that has long existed in human aesthetics. The rules come first, and the corners of every tile can join: "No matter how you put these together, they can always form a complete pattern." Majolica tiles therefore sit where the humanities meet code art, and they join his many years of generative art in one continuous lineage.',
    'brand.origin.algorithm.p2.html':
      "<i>Myriad Tiles</i> writes this craft as a program. Each tile carries a quarter flower in each of its four corners, and only when tiles are joined do the flowers open in full where they meet. The outline of Taiwan's main island and the Central Mountain Range are computed from elevation data, and the flowers and leaves are generated by rules. Nothing is drawn by hand or traced from real tiles. The central pattern, the corner flowers and the glazes, along with the mottling and pooled glaze of firing, are decided by rules and a seed. The same mold with a different glaze makes a different tile.",
    'brand.origin.algorithm.junction.alt':
      'Where four tiles meet, four quarter flowers join into one pink flower',
    'brand.origin.algorithm.junction.caption':
      'The corner where four tiles meet. Each tile carries a quarter flower at its corner, and together they open into a whole flower.',

    'brand.origin.steps.title': 'How a Tile Is Fired',
    'brand.origin.steps.desc':
      'One 2 × 2 section, in six steps from line drawing to firing.',
    'brand.origin.steps.intro.html':
      'Every tile in <i>Myriad Tiles</i> comes off the same production line. The six images below show the same 2 × 2 section of the wall. The first three steps are flat textures. The last three compute the raised lines, the glaze and the marks of firing in three.js.',
    'brand.origin.steps.1.title': 'Line drawing',
    'brand.origin.steps.1.text':
      'The program picks a pattern for each tile from its coordinates on the wall and adds corner flowers where four tiles meet. The white lines later become raised lines.',
    'brand.origin.steps.1.alt':
      'White line drawing on a dark gray ground: the patterns of four tiles and the outline of Taiwan',
    'brand.origin.steps.2.title': 'Base colors',
    'brand.origin.steps.2.text':
      'Each color area is filled with the base color of its glaze set. Raised lines are always cream white.',
    'brand.origin.steps.2.alt':
      'The four tiles filled with saturated base colors: wine red, cream white and grass green',
    'brand.origin.steps.3.title': 'Muting',
    'brand.origin.steps.3.text':
      'Each color moves halfway toward its dulled swatch in the OKLab color space (DULL = 0.5), interpolating lightness, chroma and hue together.',
    'brand.origin.steps.3.alt':
      'The same four tiles, with the colors dulled by half',
    'brand.origin.steps.4.title': 'Raised lines',
    'brand.origin.steps.4.text':
      'three.js raises the lines of the drawing, computes the normals and leaves grout gaps between the tiles. At this stage each color is still one even area.',
    'brand.origin.steps.4.alt':
      'Four tiles in relief, with raised lines and flat, even color areas',
    'brand.origin.steps.5.title': 'Glazing',
    'brand.origin.steps.5.text':
      'The glaze thins at the edges of the raised lines and pools in the low areas, with a direction of flow, fine glaze grain, faint crazing and an orange-peel undulation.',
    'brand.origin.steps.5.alt':
      'The four tiles glazed, with variations in depth of color and gloss',
    'brand.origin.steps.6.title': 'Fired',
    'brand.origin.steps.6.text':
      'Last come the flaws of normal firing: raised lines of uneven width, colored glaze running slightly past the lines, scattered iron specks, and a slight warp across the tile surface.',
    'brand.origin.steps.6.alt':
      'The four fired tiles, with slightly crooked raised lines and small flaws in the glaze',

    'brand.origin.society.title': 'Different Tiles Make One Wall',
    'brand.origin.society.desc': 'Majolica tiles and Taiwanese society.',
    'brand.origin.society.p1':
      "Majolica tiles are an important part of Taiwan's cultural memory. Che-Yu Wu likes the way they combine: every tile differs in color and form, yet together they still make a complete and beautiful wall.",
    'brand.origin.society.field.alt':
      'Forty-eight tiles from the Glazed Island Chronicles wall, in eight glazes and many patterns, seen at an angle from the front',
    'brand.origin.society.field.caption.html':
      'An 8 × 6 section of the <i>Glazed Island Chronicles</i> wall, seen at an angle from the front.',
    'brand.origin.society.p2':
      'He sees Taiwanese society in this. People differ in their positions and ideas, and they sometimes argue, but what they piece together in the end is still a kind and warm-hearted side, as the world sees it and as Taiwanese people remember it themselves.',

    'brand.origin.flaws.title': 'Flaws in the Glaze',
    'brand.origin.flaws.desc':
      'The unevenness of memory, and growing through correction.',
    'brand.origin.flaws.p1':
      'Every tile carries the mottling and pooled glaze left by firing, in amounts set by the seed. These flaws correspond to the situation of a knowledge base: different communities see the same event from their own vantage points, their views and feelings do not always match, and there are gaps between sources of information. Che-Yu Wu holds that small discrepancies in memory are simply the state of the real world, and that flaws and ambiguity make things more multidimensional: "So we should all the more let these multidimensional perspectives and facets remain."',
    'brand.origin.flaws.closeup.alt':
      'Close-up of the glaze: fine crazing in a cream-white glaze, a brown iron speck, and blue glaze pooled deep along a raised line',
    'brand.origin.flaws.closeup.caption':
      'Close-up of the glaze. Fine crazing in the cream-white glaze, a brown iron speck, and blue glaze pooling deeper along the raised lines.',
    'brand.origin.flaws.p2':
      'The flaws also record how Taiwan.md works. The project iterates in a loop of trying, making mistakes and correcting them, and its accuracy improves step by step. A perfect state will never be reached. The project still does its best to design its mechanisms completely, so that more people can take part.',

    'brand.origin.concept.title': 'The First Concept Version',
    'brand.origin.concept.desc':
      'A work that grows and mutates, and its version history.',
    'brand.origin.concept.p1.html':
      'What is online now is the first concept version of <i>Myriad Tiles</i>. Che-Yu Wu defines the scope of the work as every combination the algorithm can produce: "Everything within this field of possibilities is the definition of this work." He has also imagined genes and evolution for it, so that majolica tiles, as a cultural craft, gain new life and keep growing and mutating.',
    'brand.origin.concept.p2':
      "Some questions are left for the next version to answer: how an article's category, its keywords, and updates in culture and time could map to a tile, and which kind of growth in the knowledge base the glazing process corresponds to.",
    'brand.origin.concept.log.1.date': '10 November',
    'brand.origin.concept.log.1.text':
      'R1–R5 samples. The mark is a single majolica tile, with the island as its principal flower.',
    'brand.origin.concept.log.2.date': '3 December',
    'brand.origin.concept.log.2.text':
      'R6. Variable key visual, light and dark presets, a 20 × 8 tile wall, glaze rendering in three.js.',
    'brand.origin.concept.log.3.date': '4 December',
    'brand.origin.concept.log.3.text.html':
      'v1.0. Sources limited to tiles from Taiwan and the Japanese colonial period, glaze and reduced saturation, the flaws of normal firing, pre-rendering, Identity Manual v3. The works are titled <i>Myriad Tiles</i> and <i>Glazed Island Chronicles</i>.',

    'brand.origin.memory.title': 'One Tile, One Memory',
    'brand.origin.memory.desc.html':
      'How the <i>Glazed Island Chronicles</i> wall grows.',
    'brand.origin.memory.p1.html':
      '<i>Glazed Island Chronicles</i> grows along with Taiwan.md. The more people bring knowledge and shared memories, the more material the algorithm has, and the more varied the tiles it fires. Piecing fragments of different colors together into a complete image is itself a kind of curation.',
    'brand.origin.memory.quote':
      "Each of them represents a certain memory. When everyone's memories are pieced together, they form the majolica tile wall of our collective memory.",

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      'A single majolica tile: the main island of Taiwan in the center, a quarter flower in each corner.',
    'brand.mark.hero.light.alt':
      'Taiwan.md majolica tile mark, seen at an angle',
    'brand.mark.hero.dark.alt':
      'Taiwan.md majolica tile mark, dark preset, seen at an angle',
    'brand.mark.hero.caption':
      'Mark, light preset (switches to the dark preset in dark mode)',
    'brand.mark.structure.title': 'Construction',
    'brand.mark.structure.desc':
      'The form comes from the colored majolica tiles on the walls of Taiwanese homes in the Japanese colonial period.',
    'brand.mark.light.alt': 'Taiwan.md majolica tile mark, light preset',
    'brand.mark.dark.alt': 'Taiwan.md majolica tile mark, dark preset',
    'brand.mark.structure.shape.term': 'Shape',
    'brand.mark.structure.shape.desc':
      'Square. The four corners are symmetrical and raised lines enclose the color areas. When four tiles are laid together, their corner flowers join into one.',
    'brand.mark.structure.island.term': 'Island',
    'brand.mark.structure.island.desc':
      "The outline of Taiwan's main island, divided into small cells by a crackle pattern in three alternating colors: off-white, cream yellow and rose.",
    'brand.mark.structure.corners.term': 'Corners',
    'brand.mark.structure.corners.desc':
      'A quarter rose in each corner: two tiers of petals, a center and two leaves.',
    'brand.mark.structure.lines.term': 'Raised lines',
    'brand.mark.structure.lines.desc':
      'Raised lines run between all color areas, and the glaze fills the cells they enclose.',
    'brand.mark.structure.glaze.term': 'Glaze',
    'brand.mark.structure.glaze.desc':
      'The glaze pools along the edges of the raised lines, the flat areas undulate slightly, and there are a few flaws from normal firing. The undulation and flaws are set by coordinates, so the same tile renders the same way every time.',
    'brand.mark.structure.source.term': 'Source code',
    'brand.mark.sizes.title': 'Three Sizes',
    'brand.mark.sizes.desc':
      'Once the tile is too small to show the glaze and the corner flowers, switch to the flat version. A separate version is frozen at 16 px.',
    'brand.mark.sizes.render.label': 'Rendered',
    'brand.mark.sizes.render.text':
      '64 px and above, PNG with transparent background',
    'brand.mark.sizes.flat.label': 'Flat',
    'brand.mark.sizes.flat.text':
      '20–63 px: only the tile ground and the island, the island enlarged and outlined in rose',
    'brand.mark.sizes.px16.text':
      '19 px and below: tile ground and island, no outline',
    'brand.mark.sizes.actual': 'Actual size 16 · 32 · 64 · 128',
    'brand.mark.versions.title': 'Color Versions',
    'brand.mark.versions.desc':
      'On light backgrounds, use the bottle-green tile. On dark backgrounds, the ground and the island swap colors.',
    'brand.mark.versions.light': 'Light preset on a light background',
    'brand.mark.versions.dark': 'Dark preset on a dark background',
    'brand.mark.versions.mono':
      'Monochrome (vector, for print and single-color use)',
    'brand.mark.variable.title': 'Variable Key Visual',
    'brand.mark.variable.desc':
      'The mark is a set of rules. The website and the app always use the two presets. Events and presentations can generate their own tiles from the same rules.',
    'brand.mark.variable.alt':
      'Twelve majolica tiles generated from the same rules',
    'brand.mark.variable.fixed.term': 'Fixed',
    'brand.mark.variable.fixed.desc':
      'Square, island in the center, a quarter flower in each corner, raised lines',
    'brand.mark.variable.vary.term': 'Variable',
    'brand.mark.variable.vary.desc':
      '{glazes} glazes × {corners} corner flowers ({cornerNames}) × {fills} island fills ({fillNames}) × with or without leaves, {combos} combinations in all',
    'brand.mark.variable.mark.term': 'Mark',
    'brand.mark.variable.mark.desc':
      'Rose corner flowers, crackle-pattern island, with leaves. Glaze from the two presets.',

    'brand.preset.light': 'Light preset',
    'brand.preset.dark': 'Dark preset',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede':
      'All nine letters use the same typeface. Only the .md changes color.',
    'brand.wordmark.guide.aria': 'Wordmark baseline, x-height and cap height',
    'brand.wordmark.guide.cap': 'Cap height {n}',
    'brand.wordmark.guide.xh': 'x-height {n}',
    'brand.wordmark.guide.base': 'Baseline 0',
    'brand.wordmark.glyphs.title': 'Letterforms',
    'brand.wordmark.glyphs.font.term': 'Typeface',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader, optical size 72, weight 500 (OFL)',
    'brand.wordmark.glyphs.spacing.term': 'Spacing',
    'brand.wordmark.glyphs.spacing.desc':
      "Tightened by {n}/1000 em overall, with the font's built-in kerning pairs",
    'brand.wordmark.glyphs.delivery.term': 'Delivery',
    'brand.wordmark.glyphs.delivery.desc':
      'Everything converted to vector outlines, so no fonts need to be installed',
    'brand.wordmark.glyphs.note':
      'Newsreader is a serif for news reading, made by Production Type for Google Fonts, with an optical size axis. The wordmark uses the largest size, 72, where the stroke contrast is sharper than in the text sizes. Because the typeface is open source, forked sites can legally recreate their own wordmarks.',
    'brand.wordmark.ratio.title': 'Proportions',
    'brand.wordmark.ratio.desc':
      'Measured in units of the cap height X (the height of the T), so the lockup keeps its proportions at any size.',
    'brand.wordmark.ratio.markHeight.term': 'Mark height',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X, centered vertically on the cap height',
    'brand.wordmark.ratio.gap.term': 'Mark to text',
    'brand.wordmark.ratio.clear.term': 'Clear space',
    'brand.wordmark.ratio.clear.desc':
      '{n} X on all sides, with nothing inside it',
    'brand.wordmark.ratio.zh.term': 'Chinese subtitle',
    'brand.wordmark.ratio.zh.desc':
      'Source Han Sans TC 500, size {size} X, tracking 0.14 em, baseline {base} X below the Taiwan baseline, left edge aligned with the ink edge of the T',
    'brand.wordmark.ratio.min.term': 'Minimum',
    'brand.wordmark.ratio.min.desc':
      'Lockup cap height {cap} px (about {px} px for the whole lockup). Below that, use the mark alone.',
    'brand.wordmark.lockups.title': 'Lockups',
    'brand.wordmark.lockups.desc':
      'Use the Chinese subtitle where readers may not know Taiwan.md.',

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      'The interface uses ink and paper, with Formosan Green only as an accent. The majolica tiles have their own set of glaze colors.',
    'brand.color.primary.title': 'Primary Colors',
    'brand.color.darkValue': 'Dark',
    'brand.color.token.paper.name': 'Paper',
    'brand.color.token.paper.use': 'Page background',
    'brand.color.token.ink-1.name': 'Kuroshio Ink',
    'brand.color.token.ink-1.use': 'Headings, body text, wordmark',
    'brand.color.token.brand.name': 'Formosan Green',
    'brand.color.token.brand.use':
      '.md, links, focus rings, the Tropic of Cancer row in the terrain rows',
    'brand.color.token.signal.name': 'Bougainvillea',
    'brand.color.token.signal.use':
      'Once per page: corrections, the most important number',
    'brand.color.token.paper-2.name': 'Paper 2',
    'brand.color.token.paper-2.use': 'Cards, alternating sections',
    'brand.color.token.ink-2.name': 'Ink 2',
    'brand.color.token.ink-2.use': 'Secondary text, descriptions',
    'brand.color.token.ink-3.name': 'Ink 3',
    'brand.color.token.ink-3.use': 'Captions, timestamps',
    'brand.color.token.line.name': 'Line',
    'brand.color.token.line.use': 'Borders, dividers',
    'brand.color.token.ok.name': 'OK',
    'brand.color.token.ok.use': 'Passed, verified',
    'brand.color.token.warn.name': 'Caution',
    'brand.color.token.warn.use': 'Pending, out of date',
    'brand.color.token.bad.name': 'Severe',
    'brand.color.token.bad.use': 'Failed, broken links',
    'brand.color.glaze.title': 'Glaze Colors',
    'brand.color.glaze.desc':
      'Used only on the majolica tiles. Use the light preset on light backgrounds and the dark preset on dark backgrounds. Interface text, buttons and links never use glaze colors.',
    'brand.color.glaze.note':
      'The glaze colors are lighter and darker shades of Formosan Green and Bougainvillea, plus off-white and cream yellow. Their chroma is lower than the interface palette, so they read as fired glaze. The use of each color is listed in',
    'brand.color.glaze.noteEnd': '.',
    'brand.color.glaze.contrast': 'Tile ground to page background {n}:1',
    'brand.color.area.title': 'Proportion',
    'brand.color.area.desc':
      'Green can be read as a political party color, and the cause is area. In the interface, Formosan Green covers no more than 10% of the layout. The majolica tile is used as an image, and its glaze colors are not used as interface backgrounds.',
    'brand.color.area.paper': 'Paper {n}%',
    'brand.color.area.paper-2': 'Paper 2 {n}%',
    'brand.color.area.ink-1': 'Ink {n}%',
    'brand.color.area.brand': 'Green {n}%',
    'brand.color.area.note':
      'Formosan Green is one of the "Three Colors of Taiwan" of the Ministry of Culture (Pantone 3295 C), published in 2007 by the National Culture Association. It is also the .md color Taiwan.md has always used. Bougainvillea takes a magenta from the Taiwan Red family of the same three colors, a hue that none of the common political party colors use.',
    'brand.color.secondary.title': 'Secondary Colors',
    'brand.color.secondary.desc':
      'Status colors always come with an icon and text, never color alone.',
    'brand.color.contrast.title': 'Contrast',
    'brand.color.contrast.desc':
      'The threshold is WCAG 4.5:1 for body text. For full verification, run',
    'brand.color.contrast.descEnd': '. Both modes pass.',
    'brand.color.data.title': 'Data Colors',
    'brand.color.data.desc':
      'Categorical colors have a fixed order and do not cycle. Scatter plots and maps always get direct labels, because Magpie Blue and Chinaberry Purple cannot be told apart with red-green color blindness.',
    'brand.color.data.sequential': 'Sequential, 5 steps',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      'The base typefaces are all open source. The taiwan.md website also uses typefaces sponsored by justfont.',
    'brand.type.base.title': 'Base Typefaces',
    'brand.type.base.desc':
      'SIL Open Font License, so forked sites have them with no setup. Chinese follows the standard character forms of the Ministry of Education.',
    'brand.type.base.latin': 'Latin headings, wordmark',
    'brand.type.base.zhTitle': 'Chinese headings',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC / Source Han Serif TC · 600–900',
    'brand.type.base.sans': 'Interface, body text, Chinese subtitle',
    'brand.type.base.sans.font': 'Noto Sans TC / Source Han Sans TC · 400–700',
    'brand.type.base.mono': 'Numbers, footnotes, code',
    'brand.type.web.title': 'Website Typefaces',
    'brand.type.web.desc':
      'justfont is the type sponsor of Taiwan.md, and the web license covers only the taiwan.md domain. Every one of these typefaces falls back to a base typeface.',
    'brand.type.web.body': 'Body text · jf Jinxuan Latte',
    'brand.type.web.subhead': 'Subheadings · jf Lanyang Hei',
    'brand.type.web.quote': 'Quotations · jf Lanyang Ming',
    'brand.type.web.headline': 'Article titles · Rixing Song No. 2',

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      '{n} line icons: stroke width 1.75, butt caps, mitered corners. Areas are drawn with row lines, not filled.',
    'brand.icons.grammar.title': 'Grammar',
    'brand.icons.grammar.aria': 'Icon grid diagram',
    'brand.icons.grammar.grid.term': 'Grid',
    'brand.icons.grammar.grid.desc':
      '24 units, with the drawing kept within the central 20. Coordinates use whole numbers and .5.',
    'brand.icons.grammar.rows.term': 'Row lines',
    'brand.icons.grammar.rows.desc':
      'At most two, at least 4 units apart. Parallel strokes at least 3 units apart.',
    'brand.icons.grammar.taiwan.term': 'Taiwan',
    'brand.icons.grammar.taiwan.desc':
      'island is computed from the coastline, by the same code as the mark.',
    'brand.icons.grammar.color.term': 'Color',
    'brand.icons.grammar.color.desc':
      'Always currentColor, following the text.',
    'brand.icons.grammar.a11y.term': 'Accessibility',
    'brand.icons.grammar.a11y.desc':
      'Add aria-hidden when decorative. Add aria-label only to icon-only buttons.',
    'brand.icons.grammar.names.term': 'Names',
    'brand.icons.grammar.names.desc':
      'One lowercase English word, never renamed once released.',
    'brand.icons.group.category': 'Categories',
    'brand.icons.group.interface': 'Interface',
    'brand.icons.group.content': 'Content',
    'brand.icons.group.count': '{n} icons',
    'brand.icons.sizes.title': 'Sizes',
    'brand.icons.sizes.desc':
      'Emoji on the site are replaced with icons at build time, through {n} mappings. Reader comments and flags are left as they are.',
    'brand.icons.size.16': 'Navigation bar, tables, tags',
    'brand.icons.size.20': 'Inline in text, buttons',
    'brand.icons.size.24': 'Cards, steps',
    'brand.icons.size.32': 'Category grid, beside headings',
    'brand.icons.size.48': 'Large headings, empty states',
    'brand.icons.label.island': 'Main island',
    'brand.icons.label.scroll': 'History',
    'brand.icons.label.contour': 'Geography',
    'brand.icons.label.temple': 'Culture',
    'brand.icons.label.bowl': 'Food',
    'brand.icons.label.brush': 'Art',
    'brand.icons.label.music': 'Music',
    'brand.icons.label.chip': 'Technology',
    'brand.icons.label.leaf': 'Nature',
    'brand.icons.label.person': 'People',
    'brand.icons.label.community': 'Society',
    'brand.icons.label.coins': 'Economy',
    'brand.icons.label.scooter': 'Lifestyle',
    'brand.icons.label.ballot': 'Politics',
    'brand.icons.label.search': 'Search',
    'brand.icons.label.arrow': 'Go',
    'brand.icons.label.arrow-up': 'Up',
    'brand.icons.label.arrow-down': 'Down',
    'brand.icons.label.chevron': 'Next',
    'brand.icons.label.chevron-left': 'Previous',
    'brand.icons.label.chevron-down': 'Expand',
    'brand.icons.label.chevron-up': 'Collapse',
    'brand.icons.label.external': 'External link',
    'brand.icons.label.menu': 'Menu',
    'brand.icons.label.check': 'Done',
    'brand.icons.label.close': 'Close',
    'brand.icons.label.alert': 'Caution',
    'brand.icons.label.info': 'Info',
    'brand.icons.label.question': 'Question',
    'brand.icons.label.ban': 'Not allowed',
    'brand.icons.label.clock': 'Time',
    'brand.icons.label.calendar': 'Date',
    'brand.icons.label.id': 'ID',
    'brand.icons.label.link': 'Link',
    'brand.icons.label.refresh': 'Refresh',
    'brand.icons.label.copy': 'Copy',
    'brand.icons.label.share': 'Share',
    'brand.icons.label.download': 'Download',
    'brand.icons.label.eye': 'View',
    'brand.icons.label.pin': 'Location',
    'brand.icons.label.flag': 'Marker',
    'brand.icons.label.mail': 'Mail',
    'brand.icons.label.comment': 'Comment',
    'brand.icons.label.language': 'Language',
    'brand.icons.label.globe': 'World',
    'brand.icons.label.home': 'Home',
    'brand.icons.label.pen': 'Write',
    'brand.icons.label.clip': 'Attachment',
    'brand.icons.label.save': 'Save',
    'brand.icons.label.code': 'Code',
    'brand.icons.label.branch': 'Branch',
    'brand.icons.label.commit': 'Commit',
    'brand.icons.label.play': 'Play',
    'brand.icons.label.pause': 'Pause',
    'brand.icons.label.stop': 'Stop',
    'brand.icons.label.volume': 'Read aloud',
    'brand.icons.label.type': 'Text size',
    'brand.icons.label.sun': 'Light',
    'brand.icons.label.moon': 'Dark',
    'brand.icons.label.book': 'Book',
    'brand.icons.label.archive': 'Document',
    'brand.icons.label.news': 'Reporting',
    'brand.icons.label.chart': 'Data',
    'brand.icons.label.map': 'Map',
    'brand.icons.label.mountain': 'Mountain',
    'brand.icons.label.wave': 'Sea',
    'brand.icons.label.seed': 'Sprout',
    'brand.icons.label.city': 'City',
    'brand.icons.label.civic': 'Public institution',
    'brand.icons.label.train': 'Transport',
    'brand.icons.label.lantern': 'Lantern',
    'brand.icons.label.camera': 'Image',
    'brand.icons.label.screen': 'Screen',
    'brand.icons.label.mic': 'Microphone',
    'brand.icons.label.headphones': 'Sound',
    'brand.icons.label.art': 'Palette',
    'brand.icons.label.cap': 'Learning',
    'brand.icons.label.briefcase': 'Work',
    'brand.icons.label.medical': 'Medical',
    'brand.icons.label.balance': 'Compare',
    'brand.icons.label.heart': 'Favorite',
    'brand.icons.label.trophy': 'Achievement',
    'brand.icons.label.spark': 'Highlight',
    'brand.icons.label.shield': 'Protection',
    'brand.icons.label.tool': 'Tool',
    'brand.icons.label.network': 'Network',
    'brand.icons.label.dna': 'Organism',
    'brand.icons.label.bug': 'Bug report',
    'brand.icons.label.door': 'Entrance',
    'brand.icons.label.dice': 'Random',
    'brand.icons.label.plug': 'Connect',
    'brand.icons.label.antenna': 'Signal',
    'brand.icons.label.flame': 'Trending',
    'brand.icons.label.brain': 'Consciousness',
    'brand.icons.label.bone': 'Skeleton',
    'brand.icons.label.lungs': 'Breathing',
    'brand.icons.label.petri': 'Cultivation',

    // ── 07 Graphic Elements ──────────────────────────────────────
    'brand.graphics.lede':
      'Majolica tiles are laid tile by tile into a wall. The terrain rows of the main island and the gene strips of articles are the other two graphics.',
    'brand.graphics.wall.title': 'Tile Wall',
    'brand.graphics.wall.desc':
      'The corners of four tiles join into a flower where they meet. The mark tile is mixed into the wall and follows the same rules as every other tile.',
    'brand.graphics.wall.alt': 'Majolica tile wall {cols} × {rows}',
    'brand.graphics.wall.spec.term': 'Specification',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}, {tiles} tiles, {kinds} patterns',
    'brand.graphics.wall.useIn':
      'Large areas on the home and category pages, presentation covers, event backdrops',
    'brand.graphics.wall.notIn':
      'Article body text. Never scaled down until the individual tiles can no longer be seen.',
    'brand.graphics.close.alt': 'Majolica tile wall, close up',
    'brand.graphics.close.caption':
      'The tile wall up close: the corners of four tiles join into a flower where they meet',
    'brand.graphics.mold.title': 'One Mold, Many Glazes',
    'brand.graphics.mold.desc':
      'The same mold with a different glaze is a different tile.',
    'brand.graphics.mold.alt': 'The same mold in eight glazes',
    'brand.graphics.macro.alt': 'The glaze of a majolica tile, close up',
    'brand.graphics.macro.caption':
      'Fired: the glaze pools along the edges of the raised lines, the flat areas undulate, and there are a few flaws from normal firing',
    'brand.graphics.ridge.title': 'Terrain Rows',
    'brand.graphics.ridge.desc':
      'The main island of Taiwan is cut into {n} rows and raised according to real elevation. The row on the Tropic of Cancer is in Formosan Green.',
    'brand.graphics.ridge.history':
      'The v2 mark, "Row Island", is this graphic laid flat. From v3 on, the mark is always the majolica tile, and Row Island is used only as a graphic.',
    'brand.graphics.ridge.flat.aria': 'Taiwan.md mark: Row Island',
    'brand.graphics.ridge.raised.aria':
      'Terrain rows: the main island of Taiwan in {n} rows, raised by real elevation',
    'brand.graphics.ridge.flat.label': 'Flat',
    'brand.graphics.ridge.flat.text': 'Row Island, {n} rows',
    'brand.graphics.ridge.raised.label': 'Raised',
    'brand.graphics.ridge.raised.text':
      "Terrain rows, {n} rows, each point's height taken from real elevation",
    'brand.graphics.ridge.useIn':
      "Data pages, map pages, anywhere Taiwan's terrain is discussed",
    'brand.graphics.ridge.notIn':
      'Article body text. Never as a background pattern covering a whole surface.',
    'brand.graphics.ridge.lift.term': 'Lift',
    'brand.graphics.ridge.lift.desc':
      'The highest point is no more than 15% of the layout height',
    'brand.graphics.genes.title': 'Gene Strip',
    'brand.graphics.genes.desc':
      "A single row of pixels from an article card's cover image, stretched into a band of color. Every color comes from the article itself. The concept comes from the gene strip in the CHEYUWU 2023 brand guidelines.",
    'brand.graphics.genes.owl': 'Tawny Fish Owl',
    'brand.graphics.genes.taiwania': "The Heaven-Slaying Sword of Da'an River",
    'brand.graphics.genes.typhoon': 'Typhoons',
    'brand.graphics.genes.nightMarket': 'Night Market Culture',
    'brand.graphics.genes.soySauce': 'Taiwanese Soy Sauce',
    'brand.graphics.genes.breakfast': 'Taiwanese Breakfast Culture',

    // ── 08 Topic Tiles ───────────────────────────────────────────
    'brand.categories.lede':
      "Each of the thirteen main topics has its own tile. The center shows that topic's motif, and the corners and edges are the same as on the wall tiles, so when the thirteen are laid together, the corner flowers still open in full.",
    'brand.categories.set.title': 'The Thirteen Tiles',
    'brand.categories.set.redrawn':
      '{names} have been redrawn in the manner of real majolica tiles. The {n} tiles marked "First round" will be redrawn the same way.',
    'brand.categories.set.all':
      'All thirteen are drawn in the manner of real majolica tiles: the subjects drawn large and overlapping, and every color area enclosed by raised lines.',
    'brand.categories.firstRound': 'First round',
    'brand.categories.tile.alt': '{name} topic tile: {motif}, {glaze} glaze',
    'brand.categories.tile.meta': '{motif} · {glaze}',
    'brand.categories.method.title': 'Drawing Method',
    'brand.categories.method.desc':
      'Drawn after the majolica tiles sold in Taiwan during the Japanese colonial period. Look at real tiles before drawing.',
    'brand.categories.method.rule.1':
      'Find a real example first. For subjects that real tiles depicted, follow their composition and brushwork. For subjects that real tiles never had (technology or politics, for example), keep the subject from the first round and draw it in the same way.',
    'brand.categories.method.rule.2':
      'Draw the subjects large and overlapping, not floating separately on the ground.',
    'brand.categories.method.rule.3':
      'Forms carry gradients and texture: the peach shades from rouge to pale green, and each cell of the pineapple gets one stroke of bright glaze.',
    'brand.categories.method.rule.4':
      'Leaves are half dark and half light, divided by a central vein.',
    'brand.categories.method.rule.5':
      'Every color area is enclosed by raised lines. Raised lines come in only two widths: outer contours as thick as the corner flowers, inner divisions one step thinner. Objects in front cover the raised lines of objects behind.',
    'brand.categories.method.rule.6':
      'Details are color areas, not thin lines: the markings on petals, paint, beads and knots are all separate areas of glaze.',
    'brand.categories.method.center.term': 'Tile center',
    'brand.categories.method.center.desc':
      'One topic per tile. The motif is drawn within a cross-shaped area (the corners are left for the corner flowers and the midpoints of the edges for the buds), with its center of mass within 2% of the tile center in every direction',
    'brand.categories.method.glaze.term': 'Glaze',
    'brand.categories.method.glaze.desc':
      'Six glazes for now: Acacia for geography and nature, Red Brick for history and politics, Blue Magpie for society and people, Cream Yellow for food and lifestyle, Bougainvillea for art, music and culture, Chinaberry for economy and technology. The grouping is not final',
    'brand.categories.method.useIn':
      'The thirteen main topics on the home page (layout still being tested)',
    'brand.categories.method.details.term': 'Details',
    'brand.categories.method.details.desc':
      ': drawing principles and lessons learned, including a tool for checking the center of mass',

    // ── 09 Layout and Voice ──────────────────────────────────────
    'brand.layout.lede':
      'Square corners, thin lines, white space. Speak as if introducing Taiwan to a friend.',
    'brand.layout.measure.title': 'Content Widths',
    'brand.layout.measure.desc': 'Values are in',
    'brand.layout.measure.descEnd': '.',
    'brand.layout.measure.prose': 'Home, About, Diary',
    'brand.layout.measure.article': 'Two-column articles',
    'brand.layout.measure.wide': 'Lists, data, timeline',
    'brand.layout.spacing.term': 'Spacing',
    'brand.layout.spacing.desc': 'Five steps: 1.5 / 2 / 2.5 / 3 / 4 rem',
    'brand.layout.radius.term': 'Corner radius',
    'brand.layout.radius.desc':
      'Square for the mark and the rows. Cards 8 px, tags 16 px, none on photos.',
    'brand.layout.shadow.term': 'Shadow',
    'brand.layout.shadow.desc':
      'Only for menus and pop-ups that float above the content. Cards use a 1 px line.',
    'brand.layout.voice.title': 'Voice',
    'brand.layout.voice.desc':
      'Taking a position is fine, but it needs evidence. Restraint in writing is set out in MANIFESTO §11.',
    'brand.layout.voice.yes': 'Say this',
    'brand.layout.voice.no': 'Not this',
    'brand.layout.voice.yes.1':
      'In 1988, a photographer carried his equipment into the salt fields of Yunlin.',
    'brand.layout.voice.no.1':
      "Welcome to Taiwan, the beautiful Treasure Island. Let's explore together…",
    'brand.layout.voice.yes.2':
      'A pair of tawny fish owls needs six kilometers of stream to survive.',
    'brand.layout.voice.no.2':
      'Continuously improving to build a better knowledge ecosystem.',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      'Every citation gets a grade and every article gets a source quality score. Grades are marked with color, symbol and text together, so they stay readable if any one of them is lost.',
    'brand.sources.grades.title': 'Four grades',
    'brand.sources.grades.desc':
      'One green family from dark to light, so color-blind readers can still tell grades apart by lightness. Text is always ink and passes WCAG AA. Definitions follow the grading table in SOURCES.md.',
    'brand.sources.col.sample': 'Sample',
    'brand.sources.col.glyph': 'Symbol',
    'brand.sources.col.color': 'Color (light / dark)',
    'brand.sources.col.def': 'Definition',
    'brand.sources.glyph.h': 'Three solid bars',
    'brand.sources.glyph.m': 'Two solid bars',
    'brand.sources.glyph.l': 'One solid bar',
    'brand.sources.glyph.u': 'Three empty bars, dashed outline',
    'brand.sources.unrated.title': 'How Unrated differs from Low',
    'brand.sources.unrated.desc':
      'Low is a judgement already made: personal blogs, reposts, sites where no one is accountable. Unrated means the grading table has not covered the site yet. It is weighted like Low for now, but the page must not label it Low, so Unrated uses empty bars and a dashed outline instead of one solid bar.',
    'brand.sources.score.title': 'Source quality score',
    'brand.sources.score.desc':
      'The summary box leads with the score. The bar beside it shows the mix, and "How sources are graded" opens to one row per grade. Counting rules and caveats sit in small print at the end.',
    'brand.sources.score.color':
      'The score is always ink and never changes color by range. It summarizes the mix, and red, amber and green would read as a verdict. To see where the number comes from, read the bar.',
    'brand.sources.use.title': 'Usage',
    'brand.sources.use.1':
      'Reference list: one outlined tag at the start of each footnote.',
    'brand.sources.use.2':
      'Summary box: plain counts next to the bar, outlined tags in the grading key.',
    'brand.sources.use.3':
      'Footnote hover card: the tag moves to the top line of the card so the source title stays whole.',
    'brand.sources.use.code.before': 'All three call the same component, ',
    'brand.sources.use.code.after': '; never hand-write the tag.',
    'brand.sources.dont.title': "Don't",
    'brand.sources.dont.color.title': 'Color alone',
    'brand.sources.dont.color.desc':
      'Without the symbol and text, color-blind readers cannot tell the grades apart.',
    'brand.sources.dont.traffic.title': 'Traffic-light score',
    'brand.sources.dont.traffic.desc':
      'The score summarizes a mix; coloring it reads as a verdict.',
    'brand.sources.dont.bare.title': 'Bare text glued to the title',
    'brand.sources.dont.bare.desc':
      'Render grades with the component so the hover card can move them.',
    'brand.sources.dont.alarm.title': 'Low or Unrated as a warning',
    'brand.sources.dont.alarm.desc':
      'Low is a type of source and Unrated is not yet judged; neither means the article is wrong.',

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      'Below 64 px, use the flat tile. Large areas go to the tile wall. The mark and text always sit on a plain background.',
    'brand.apps.web.title': 'Website',
    'brand.apps.web.desc':
      'The tile in the site header is only 22 px, so it uses the flat version. Large areas of the home page go to the tile wall, with the heading on the paper below the wall, not on top of it.',
    'brand.apps.web.home.label': 'Home page',
    'brand.apps.web.home.text':
      'Full-width tile wall, about a third of the first screen in height. Heading and button sit on the paper below the wall',
    'brand.apps.web.header.label': 'Header, actual size',
    'brand.apps.web.header.text':
      'Lockup cap height 13 px, tile 22 px in the flat version. Dark mode switches to the dark flat version',
    'brand.apps.web.card.label': 'Article card',
    'brand.apps.web.card.text':
      "Cover image and gene strip, no majolica tile. The article's own colors come first",
    'brand.apps.share.title': 'Sharing',
    'brand.apps.share.desc':
      'Share images need the tile large enough for the flowers to show: lockup cap height at least 38 px, tile 64 px or larger, in the rendered version.',
    'brand.apps.share.og.label': 'OG share image',
    'brand.apps.share.og.text': '1200 × 630, wall bleeding off the right edge',
    'brand.apps.share.spore.label': 'Social post (spore), square',
    'brand.apps.share.spore.text': '1080 × 1080, wall above, text below',
    'brand.apps.devices.title': 'App and Browser Tabs',
    'brand.apps.devices.desc':
      'The app icon is the whole tile, with no added background. Browser tabs use the frozen 16 px version.',
    'brand.apps.devices.appLight.alt': 'App icon, light',
    'brand.apps.devices.appDark.alt': 'App icon, dark',
    'brand.apps.devices.homeLight': 'Home screen, light',
    'brand.apps.devices.homeDark': 'Home screen, dark',
    'brand.apps.devices.tabs.label': 'Tabs and icon sizes, actual size',
    'brand.apps.devices.tabs.text':
      '192 · 128 · 64 rendered, 32 flat, 16 frozen',
    'brand.apps.print.title': 'Presentations and Print',
    'brand.apps.print.desc':
      'Presentation covers use the wall as the background, with the content on a paper card. Stickers are cut along the outer edge of the tile, leaving a white border.',
    'brand.apps.print.slide.label': 'Presentation cover',
    'brand.apps.print.stickerLight.alt': 'Sticker, light',
    'brand.apps.print.stickerDark.alt': 'Sticker, dark',
    'brand.apps.print.sticker.label': 'Sticker',
    'brand.apps.print.sticker.text':
      'Die-cut along the tile edge, 3 mm white border',

    // ── 11 Usage Guidelines ──────────────────────────────────────
    'brand.use.lede':
      'Content is CC BY-SA 4.0 and code is MIT, and the identity assets are open as well. Using the name Taiwan.md needs permission first.',
    'brand.use.rights.title': 'Who Can Use What, and How',
    'brand.use.free.title': 'No need to ask',
    'brand.use.free.1':
      'Mentioning Taiwan.md in reporting, reviews, teaching or research',
    'brand.use.free.2':
      'Buttons, badges and presentation slides linking to taiwan.md',
    'brand.use.free.3': 'Using the files in the Downloads section unchanged',
    'brand.use.free.4': 'The line icons (MIT)',
    'brand.use.credit.title': 'Give credit',
    'brand.use.credit.1':
      'Forked sites reusing the layout, the icons, or the method for generating the terrain rows',
    'brand.use.credit.2':
      'Write "Built on Taiwan.md" in the footer or README, with a link back',
    'brand.use.ask.title': 'Ask first',
    'brand.use.ask.1': 'Implying official status, endorsement or partnership',
    'brand.use.ask.2':
      'Merchandise, fundraising, election or political campaigns',
    'brand.use.ask.3': 'Modified versions that still use the name Taiwan.md',
    'brand.use.ask.4':
      'Using the tile generator or tile images outside Taiwan.md, including forked sites and commercial products',
    'brand.use.ask.tile.before':
      'Tile generator and tile images: first contact the author, Che-Yu Wu, at',
    'brand.use.ask.tile.after': '(license: docs/brand/tile/NOTICE.md).',
    'brand.use.ask.name': 'The Taiwan.md name and other brand use:',
    'brand.use.forkbar.title': 'Fork Attribution Bar',
    'brand.use.forkbar.desc':
      'For forked sites, placed at the very top of the page or in the footer. To make your own mark with the tile generator, first get permission from the author, Che-Yu Wu (cheyuwu.com).',
    'brand.use.forkbar.before': 'Japan.md is built on the',
    'brand.use.forkbar.after': 'open-source knowledge base architecture',
    'brand.use.misuse.title': 'Incorrect Use',
    'brand.use.misuse.glaze.title': 'Off-palette glazes',
    'brand.use.misuse.glaze.desc':
      'Glazes come only from the two presets and the eight glazes of the grammar.',
    'brand.use.misuse.stretch.title': 'Stretching or squashing',
    'brand.use.misuse.stretch.desc': 'The tile is square.',
    'brand.use.misuse.rotate.title': 'Rotating',
    'brand.use.misuse.rotate.desc': 'North is always up on the island.',
    'brand.use.misuse.dark.title': 'Light preset on a dark background',
    'brand.use.misuse.dark.desc':
      'The bottle-green tile ground loses its edge on a dark background. Use the dark preset there.',
    'brand.use.misuse.flat.title': 'Flat version at large sizes',
    'brand.use.misuse.flat.desc':
      'The flat version is only for 32 px and below. Use the rendered version at 64 px and above.',
    'brand.use.misuse.crop.title': 'Cropping the corner flowers',
    'brand.use.misuse.crop.desc':
      'Each corner is a quarter flower. Crop them and the tiles no longer join into a wall.',
    'brand.use.misuse.flag.title': 'A national flag in place of the mark',
    'brand.use.misuse.flag.desc':
      'Taiwan.md is neither a government nor a political party.',
    'brand.use.misuse.photo.title': 'Placed directly on a photo',
    'brand.use.misuse.photo.desc':
      'Put the tile on a plain background, with clear space around it.',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      'The default files to give out are the two PNGs, "Mark, light" and "Mark, dark". The vector files have no glaze texture and are for print and cutting.',
    'brand.downloads.render.title': 'Mark, rendered',
    'brand.downloads.render.note':
      'Use this set at 64 px and above. PNG with transparent background.',
    'brand.downloads.render.light': 'Mark, light {n}',
    'brand.downloads.render.dark': 'Mark, dark {n}',
    'brand.downloads.vector.title': 'Mark, vector',
    'brand.downloads.vector.note':
      'For print and laser cutting. No glaze texture.',
    'brand.downloads.vector.light': 'Vector, light',
    'brand.downloads.vector.dark': 'Vector, dark',
    'brand.downloads.vector.mono': 'Vector, monochrome',
    'brand.downloads.vector.wordmark': 'Wordmark',
    'brand.downloads.small.title': 'Small sizes',
    'brand.downloads.small.note': '32 px flat, 16 px frozen.',
    'brand.downloads.small.light': '{n} px, light',
    'brand.downloads.small.dark': '{n} px, dark',
    'brand.downloads.wall.title': 'Tile wall and color',
    'brand.downloads.wall.wall': 'Tile wall 4800 × 1920',
    'brand.downloads.wall.glazeTokens': 'Glaze tokens',
    'brand.downloads.wall.uiTokens': 'Interface color tokens',
    'brand.downloads.ridge.title': 'Terrain rows',
    'brand.downloads.ridge.note':
      'Graphic element, for data and map pages. The v2 Row Island mark has been retired.',
    'brand.downloads.ridge.light': 'Terrain rows, light background',
    'brand.downloads.ridge.dark': 'Terrain rows, dark background',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      'The mark became a majolica tile: the main island of Taiwan set in the center, a three-color crackle pattern, a quarter rose in each corner. Added the two glaze presets, the variable key visual and the tile wall. Renders are fired in advance before they go on the page. The Row Island mark was retired and kept as a graphic element (terrain rows).',
    'brand.colophon.v2_2':
      'Wordmark changed to the single Newsreader family, Chinese subtitle to Source Han Sans, mark to {n} rows.',
    'brand.colophon.v2_0':
      'Row Island mark, color tokens in two modes, line icons, this manual.',
    'brand.colophon.v1_0':
      'The header logo extracted as a deliverable asset for the first time.',
    'brand.colophon.credits.before':
      'Method based on the identity system of the NCKU ICID knowledge base and the CHEYUWU 2023 brand guidelines. Design research: ',
    'brand.colophon.credits.mid': '. Source code and font licenses: ',
    'brand.colophon.credits.end': '.',

    // ── Terms from data files ────────────────────────────────────
    'brand.data.role.tile-ground': 'Glaze ground',
    'brand.data.role.tile-island': 'Island body',
    'brand.data.role.tile-island2': 'Island, second color',
    'brand.data.role.tile-petal': 'Petals',
    'brand.data.role.tile-petal2': 'Outer ring of center',
    'brand.data.role.tile-core': 'Flower center',
    'brand.data.role.tile-leaf': 'Leaves',
    'brand.data.role.tile-line': 'Raised lines',
    'brand.data.corner.rose': 'rose',
    'brand.data.corner.fan': 'round fan',
    'brand.data.corner.round-petal': 'round petal',
    'brand.data.corner.cross-leaf': 'cross leaf',
    'brand.data.fill.two-tone': 'two-tone',
    'brand.data.fill.scale': 'scales',
    'brand.data.fill.vein': 'veins',
    'brand.data.fill.crackle': 'crackle',
    'brand.data.glaze.mark-light': 'Mark, light',
    'brand.data.glaze.mark-dark': 'Mark, dark',
    'brand.data.glaze.magpie': 'Blue Magpie',
    'brand.data.glaze.brick': 'Red Brick',
    'brand.data.glaze.bougainvillea': 'Bougainvillea',
    'brand.data.glaze.acacia': 'Acacia',
    'brand.data.glaze.cream': 'Cream Yellow',
    'brand.data.glaze.chinaberry': 'Chinaberry',
    'brand.data.motif.history': 'Scroll',
    'brand.data.motif.geography': 'Contour lines (mountain)',
    'brand.data.motif.culture': 'Temple',
    'brand.data.motif.food': 'Pineapple, peach, banana',
    'brand.data.motif.art': 'Palette',
    'brand.data.motif.music': 'Yueqin (moon lute)',
    'brand.data.motif.technology': 'Chip, moth orchid',
    'brand.data.motif.nature': 'Formosa lily',
    'brand.data.motif.people': 'Profile in relief',
    'brand.data.motif.society': 'People in a circle',
    'brand.data.motif.economy': 'Old coins',
    'brand.data.motif.lifestyle': 'Scooter',
    'brand.data.motif.politics': 'Ballot box',
    'brand.data.datacolor.formosan-green': 'Formosan Green',
    'brand.data.datacolor.magpie-blue': 'Magpie Blue',
    'brand.data.datacolor.bougainvillea': 'Bougainvillea',
    'brand.data.datacolor.acacia-green': 'Acacia Green',
    'brand.data.datacolor.chinaberry-purple': 'Chinaberry Purple',
    'brand.data.datacolor.brick-orange': 'Brick Orange',
  },
} as const;
