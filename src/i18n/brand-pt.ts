/**
 * brand-pt.ts — /pt/brand Manual de identidade (pt-BR). Same keys as
 * brand-zh-TW.ts (canonical); loaded by src/i18n/brand.ts. Translated from the
 * Chinese, with brand-en.ts as the structural reference.
 *
 * Glossary: majolica tile = azulejo de majólica (short: azulejo) · Identity
 * Manual = Manual de identidade · mark = símbolo · wordmark = logotipo ·
 * lockup = combinação · topic tiles = azulejos temáticos · corner flower =
 * flor de canto · crackle (island fill) = craquelê · crazing (glaze flaw) =
 * gretamento · glaze = esmalte · raised lines = linhas em relevo · Row Island =
 * Ilha em fileiras · terrain rows = fileiras de terreno · gene strip = faixa
 * genética · preset = variante · key visual = imagem principal · flat version =
 * versão chapada · Plate = Prancha · fire / firing = queimar / queima ·
 * Japanese colonial period = período colonial japonês · <i>Myriad Tiles</i> ·
 * <i>Glazed Island Chronicles</i> (both working titles, see
 * docs/brand/tile/NOTICE.md).
 * Quotation marks: straight double quotes in running text only. Values that go
 * into alt / aria-label must not contain double quotes.
 */
export const brandPt = {
  pt: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': 'Manual de identidade',
    'brand.meta.description':
      'Manual de identidade do Taiwan.md: a ilha principal de Taiwan está incrustada no centro de um azulejo de majólica, com um quarto de flor em cada canto; a flor só se abre por inteiro quando os azulejos formam uma parede. Especificações e downloads do símbolo, do logotipo, das cores, da tipografia, dos ícones, dos elementos gráficos e dos azulejos temáticos.',
    'brand.manualName': 'Manual de identidade do Taiwan.md',
    'brand.list.sep': ', ',
    'brand.plate': 'Prancha {n}',
    'brand.lockup.aria': 'Combinação do símbolo e do logotipo do Taiwan.md',
    'brand.spec.useIn': 'Usar em',
    'brand.spec.notIn': 'Não usar em',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      'A ilha principal de Taiwan está incrustada no centro de um azulejo de majólica, com um quarto de flor em cada canto. Só quando os azulejos são assentados lado a lado a flor se abre por inteiro.',
    'brand.cover.wall.alt':
      'Parede de azulejos de majólica: {cols} × {rows}, {tiles} azulejos',
    'brand.cover.plate.caption':
      'Parede de azulejos de majólica, {cols} × {rows}, {tiles} azulejos, {kinds} padrões',
    'brand.cover.nav.aria': 'Capítulos do manual',
    'brand.ch.origin': 'Origem e conceito',
    'brand.ch.mark': 'Símbolo',
    'brand.ch.wordmark': 'Logotipo',
    'brand.ch.color': 'Cor',
    'brand.ch.type': 'Tipografia',
    'brand.ch.icons': 'Ícones',
    'brand.ch.graphics': 'Elementos gráficos',
    'brand.ch.categories': 'Azulejos temáticos',
    'brand.ch.layout': 'Diagramação e tom',
    'brand.ch.sources': 'Níveis de fonte e pontuação de fontes',
    'brand.ch.apps': 'Aplicações',
    'brand.ch.use': 'Normas de uso',
    'brand.ch.downloads': 'Downloads',

    // ── 01 Origin and concept ────────────────────────────────────
    'brand.origin.lede.html':
      'A identidade do Taiwan.md vem da obra de arte generativa <i>Myriad Tiles</i>, criada em simbiose pelo artista Che-Yu Wu e pelo Taiwan.md.',
    'brand.origin.panel.alt':
      'Myriad Tiles: dezesseis azulejos de majólica numa grade de quatro por quatro, em oito esmaltes. O centro de um deles é a ilha principal de Taiwan',
    'brand.origin.panel.caption.html':
      '<i>Myriad Tiles</i>, 4 × 4. Um trecho recortado da parede de {cols} × {rows} de <i>Glazed Island Chronicles</i>. Onde os azulejos se encontram, as flores de canto se juntam em flores inteiras.',
    'brand.origin.quote.source':
      'Che-Yu Wu, entrevista de 4 de dezembro de 2026',
    'brand.origin.quote.note':
      'As citações de Che-Yu Wu foram traduzidas do chinês.',
    'brand.origin.source':
      'Fonte da citação: Che-Yu Wu, entrevista de 4 de dezembro de 2026',

    'brand.origin.work.title': 'A obra',
    'brand.origin.work.desc': 'Título, artista, versão e âmbito de uso.',
    'brand.origin.work.algorithm.term': 'Algoritmo',
    'brand.origin.work.algorithm.name.html':
      '<i>Myriad Tiles</i> (título provisório)',
    'brand.origin.work.algorithm.desc':
      'Um algoritmo que gera azulejos de majólica taiwaneses',
    'brand.origin.work.wall.term': 'Parede',
    'brand.origin.work.wall.name.html':
      '<i>Glazed Island Chronicles</i> (título provisório)',
    'brand.origin.work.wall.desc.html':
      'A parede de azulejos de majólica queimada com <i>Myriad Tiles</i> para o Taiwan.md',
    'brand.origin.work.artist.term': 'Artista',
    'brand.origin.work.artist.name': 'Che-Yu Wu',
    'brand.origin.work.artist.rest': ', em criação simbiótica com o Taiwan.md',
    'brand.origin.work.version.term': 'Versão',
    'brand.origin.work.version.desc':
      'v1.0, primeira versão conceitual, 4 de dezembro de 2026',
    'brand.origin.work.scope.term': 'Âmbito de uso',
    'brand.origin.work.scope.desc':
      'Uso livre dentro do projeto Taiwan.md. Para qualquer uso fora desse âmbito, é preciso entrar em contato antes com o autor. Aviso completo: ',
    'brand.origin.work.quote':
      'Acho que é simbiose, ou seja, é uma obra de arte que eu e o Taiwan.md criamos juntos. Mas, como ela está totalmente ligada à minha trajetória artística, espero que as pessoas também possam aproveitar para conhecer as ideias e a história por trás de toda esta identidade visual.',

    'brand.origin.question.title': 'Tudo começou com uma pergunta',
    'brand.origin.question.desc': 'De 10 de novembro a 4 de dezembro de 2026.',
    'brand.origin.question.p1.html':
      '<i>Myriad Tiles</i> começou com uma pergunta feita em 10 de novembro de 2026: a imagem principal do Taiwan.md poderia ser composta de azulejos de majólica? Che-Yu Wu queria uma identidade com mais personalidade, capaz de representar Taiwan e de se estender a todos os usos do site. Na primeira série de provas, o símbolo era um único azulejo, com a ilha principal de Taiwan como flor central.',
    'brand.origin.question.p2':
      'Em menos de um mês, a obra tomou forma por meio de algumas decisões. A imagem principal tornou-se um sistema variável, gerado por regras da mesma forma que se produzem os azulejos de majólica. Como referência, foram usados apenas azulejos de Taiwan e do período colonial japonês. A superfície passou da cor chapada ao esmalte, com textura, relevo e esfumado, e a saturação foi reduzida na mesma medida. Mantiveram-se as imperfeições orgânicas de uma queima normal. A primeira versão tinha imperfeições demais; só depois de reduzi-las se chegou à medida atual.',

    'brand.origin.home.title': 'Azulejos em casas antigas',
    'brand.origin.home.desc': 'A memória e o ensino do artista.',
    'brand.origin.home.p1':
      'Na infância, Che-Yu Wu viu azulejos de majólica nas casas antigas da avó paterna e da avó materna, mas na época não lhes deu muita atenção. Anos depois, quando pessoas dedicadas os resgataram, organizaram e expuseram um a um, ele voltou a enxergar a sua beleza: "Só depois que alguém se deu ao trabalho de fazer a curadoria disso é que descobri a beleza dessa coisa."',
    'brand.origin.home.oblique.alt':
      'O mesmo 4 × 4 visto de frente, em ângulo: as linhas em relevo sobressaem e o esmalte reflete a luz',
    'brand.origin.home.oblique.caption':
      'O mesmo 4 × 4 visto de frente, em ângulo: a espessura das linhas em relevo e os reflexos do esmalte.',
    'brand.origin.home.p2':
      'Os azulejos de majólica também estão presentes no seu ensino. Quando ensina p5.js, ele fala do ritmo criado pela repetição e das cores dispostas na tela como versos visuais. Na unidade sobre "repetição" do seu curso on-line na Hahow, "Introdução à programação criativa para arte interativa", o primeiro exemplo que ele dá são os azulejos de majólica taiwaneses.',
    'brand.origin.home.source':
      'Fonte da citação: Che-Yu Wu, entrevista de 4 de dezembro de 2026. Curso: Hahow, "Introdução à programação criativa para arte interativa", 5-1 "Laços básicos"',

    'brand.origin.algorithm.title': 'O algoritmo dentro do azulejo',
    'brand.origin.algorithm.desc.html':
      'Como <i>Myriad Tiles</i> queima um azulejo.',
    'brand.origin.algorithm.p1':
      'Para Che-Yu Wu, os azulejos de majólica são um algoritmo que existe há muito tempo na estética humana. As regras vêm primeiro, e os cantos de cada azulejo podem se encaixar: "Essas coisas, não importa como você as junte, sempre conseguem formar um padrão completo." Por isso os azulejos ficam no cruzamento entre as humanidades e a arte de código, e se ligam numa mesma linha aos seus muitos anos de criação em arte generativa.',
    'brand.origin.algorithm.p2.html':
      '<i>Myriad Tiles</i> transforma esse ofício em programa. Cada azulejo traz um quarto de flor em cada um dos quatro cantos, e só quando os azulejos se juntam as flores se abrem por inteiro onde eles se encontram. O contorno da ilha principal de Taiwan e a Cordilheira Central são calculados a partir de dados de elevação, e as flores e as folhas são geradas por regras; nada foi desenhado à mão nem decalcado de azulejos reais. O padrão central, as flores de canto e os esmaltes, assim como as manchas e o acúmulo de esmalte da queima, são definidos pelas regras e por uma semente. O mesmo molde com outro esmalte resulta em outro azulejo.',
    'brand.origin.algorithm.junction.alt':
      'Onde quatro azulejos se encontram, quatro quartos de flor formam uma flor rosa',
    'brand.origin.algorithm.junction.caption':
      'O canto onde quatro azulejos se encontram. Cada azulejo traz um quarto de flor no canto; juntos, eles se abrem numa flor inteira.',

    'brand.origin.steps.title': 'Como se queima um azulejo',
    'brand.origin.steps.desc':
      'Um mesmo trecho de 2 × 2, em seis etapas, do desenho de linhas à queima.',
    'brand.origin.steps.intro.html':
      'Todos os azulejos de <i>Myriad Tiles</i> saem da mesma linha de produção. As seis imagens mostram o mesmo trecho de 2 × 2 da parede. As três primeiras etapas são texturas planas; nas três últimas, o three.js calcula as linhas em relevo, o esmalte e as marcas da queima.',
    'brand.origin.steps.1.title': 'Desenho de linhas',
    'brand.origin.steps.1.text':
      'O programa escolhe o padrão de cada azulejo pelas suas coordenadas na parede e acrescenta flores de canto onde quatro azulejos se encontram. As linhas brancas depois se tornam linhas em relevo.',
    'brand.origin.steps.1.alt':
      'Desenho de linhas brancas sobre fundo cinza-escuro: os padrões de quatro azulejos e o contorno de Taiwan',
    'brand.origin.steps.2.title': 'Cores de base',
    'brand.origin.steps.2.text':
      'Cada área de cor é preenchida com a cor de base do seu conjunto de esmaltes. As linhas em relevo são sempre branco-creme.',
    'brand.origin.steps.2.alt':
      'Os quatro azulejos preenchidos com cores de base saturadas: vermelho-vinho, branco-creme e verde-grama',
    'brand.origin.steps.3.title': 'Atenuação',
    'brand.origin.steps.3.text':
      'Cada cor se desloca até a metade do caminho em direção à sua amostra atenuada no espaço de cor OKLab (DULL = 0.5), interpolando ao mesmo tempo luminosidade, croma e matiz.',
    'brand.origin.steps.3.alt':
      'Os mesmos quatro azulejos, com as cores atenuadas pela metade',
    'brand.origin.steps.4.title': 'Linhas em relevo',
    'brand.origin.steps.4.text':
      'O three.js eleva as linhas do desenho, calcula as normais e deixa juntas entre os azulejos. Nesta etapa, cada cor ainda é uma superfície uniforme.',
    'brand.origin.steps.4.alt':
      'Quatro azulejos em relevo, com as linhas elevadas e as áreas de cor planas e uniformes',
    'brand.origin.steps.5.title': 'Esmaltação',
    'brand.origin.steps.5.text':
      'O esmalte fica mais fino nas bordas das linhas em relevo e se acumula nas partes baixas, com uma direção de escorrimento, grão fino, um gretamento leve e uma ondulação de casca de laranja.',
    'brand.origin.steps.5.alt':
      'Os quatro azulejos esmaltados, com variações de intensidade e de brilho',
    'brand.origin.steps.6.title': 'Queima',
    'brand.origin.steps.6.text':
      'Por fim entram as imperfeições de uma queima normal: linhas em relevo de espessura irregular, esmalte colorido que escapa um pouco das linhas, pontos de ferro esparsos e um leve empeno na superfície do azulejo.',
    'brand.origin.steps.6.alt':
      'Os quatro azulejos queimados, com as linhas em relevo um pouco tortas e pequenas imperfeições no esmalte',

    'brand.origin.society.title': 'Azulejos diferentes formam uma só parede',
    'brand.origin.society.desc':
      'Os azulejos de majólica e a sociedade taiwanesa.',
    'brand.origin.society.p1':
      'Os azulejos de majólica são uma parte importante da memória cultural de Taiwan. Che-Yu Wu gosta da forma como eles se combinam: cada azulejo é diferente em cor e forma, e ainda assim, juntos, formam uma parede completa e bonita.',
    'brand.origin.society.field.alt':
      'Quarenta e oito azulejos da parede Glazed Island Chronicles, em oito esmaltes e padrões variados, vistos de frente, em ângulo',
    'brand.origin.society.field.caption.html':
      'Um trecho de 8 × 6 da parede <i>Glazed Island Chronicles</i>, visto de frente, em ângulo.',
    'brand.origin.society.p2':
      'Ele vê nisso a sociedade taiwanesa. As pessoas divergem em posições e ideias, às vezes discutem, mas o que acabam compondo juntas continua sendo uma face bondosa e cheia de calor humano, tal como o mundo a vê e tal como os próprios taiwaneses a guardam na memória.',

    'brand.origin.flaws.title': 'Imperfeições no esmalte',
    'brand.origin.flaws.desc':
      'As discrepâncias da memória, e crescer por meio da correção.',
    'brand.origin.flaws.p1':
      'Cada azulejo traz as manchas e o acúmulo de esmalte deixados pela queima, numa quantidade definida pela semente. Essas imperfeições correspondem à situação de uma base de conhecimento: comunidades diferentes veem o mesmo fato do seu próprio ponto de vista, suas ideias e sentimentos nem sempre coincidem, e entre as fontes de informação há lacunas. Che-Yu Wu considera que as pequenas discrepâncias da memória são simplesmente o estado do mundo real, e que as imperfeições e as ambiguidades tornam as coisas mais tridimensionais: "Por isso, mais ainda, precisamos deixar que essas perspectivas e facetas tridimensionais permaneçam."',
    'brand.origin.flaws.closeup.alt':
      'Detalhe do esmalte: gretamento fino num esmalte branco-creme, um ponto de ferro marrom e esmalte azul acumulado ao longo de uma linha em relevo',
    'brand.origin.flaws.closeup.caption':
      'Detalhe do esmalte. Gretamento fino no esmalte branco-creme, um ponto de ferro marrom e o esmalte azul, mais denso ao longo das linhas em relevo.',
    'brand.origin.flaws.p2':
      'As imperfeições também registram o modo de trabalhar do Taiwan.md. O projeto avança num ciclo de tentar, errar e corrigir, e sua exatidão melhora passo a passo. O estado perfeito nunca será alcançado; ainda assim, o projeto se empenha em projetar seus mecanismos de forma completa, para que mais pessoas possam participar.',

    'brand.origin.concept.title': 'A primeira versão conceitual',
    'brand.origin.concept.desc':
      'Uma obra que cresce e sofre mutações, e o seu registro de versões.',
    'brand.origin.concept.p1.html':
      'O que está no ar agora é a primeira versão conceitual de <i>Myriad Tiles</i>. Che-Yu Wu define o alcance da obra como todas as combinações que o algoritmo pode produzir: "Tudo o que está dentro deste campo de possibilidades é a definição desta obra." Ele também imaginou para ela genes e evolução, para que os azulejos de majólica, como ofício cultural, ganhem vida nova e continuem crescendo e sofrendo mutações.',
    'brand.origin.concept.p2':
      'Algumas perguntas ficam para a próxima versão: como a categoria de um artigo, suas palavras-chave e as atualizações da cultura e do tempo poderiam corresponder a um azulejo, e a que tipo de crescimento da base de conhecimento corresponde o processo de esmaltação.',
    'brand.origin.concept.log.1.date': '10 de novembro',
    'brand.origin.concept.log.1.text':
      'Provas R1–R5. O símbolo é um único azulejo de majólica, com a ilha como flor central.',
    'brand.origin.concept.log.2.date': '3 de dezembro',
    'brand.origin.concept.log.2.text':
      'R6. Imagem principal variável, variantes clara e escura, parede de azulejos de 20 × 8, renderização do esmalte em three.js.',
    'brand.origin.concept.log.3.date': '4 de dezembro',
    'brand.origin.concept.log.3.text.html':
      'v1.0. Apenas azulejos de Taiwan e do período colonial japonês, esmalte e saturação reduzida, imperfeições de uma queima normal, pré-renderização, Manual de identidade v3. As obras recebem os títulos <i>Myriad Tiles</i> e <i>Glazed Island Chronicles</i>.',

    'brand.origin.memory.title': 'Um azulejo, uma memória',
    'brand.origin.memory.desc.html':
      'Como cresce a parede <i>Glazed Island Chronicles</i>.',
    'brand.origin.memory.p1.html':
      '<i>Glazed Island Chronicles</i> cresce junto com o Taiwan.md. Quanto mais pessoas trouxerem conhecimento e memórias compartilhadas, mais material o algoritmo terá e mais variados serão os azulejos que ele queima. Juntar fragmentos de cores diferentes até formar uma imagem completa é, em si, um ato de curadoria.',
    'brand.origin.memory.quote':
      'Cada um deles representa uma certa memória. Quando as memórias de todos se juntam, formam a parede de azulejos de majólica da nossa memória coletiva.',

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      'Um único azulejo de majólica: a ilha principal de Taiwan no centro e um quarto de flor em cada canto.',
    'brand.mark.hero.light.alt':
      'Símbolo do Taiwan.md, um azulejo de majólica, visto em ângulo',
    'brand.mark.hero.dark.alt':
      'Símbolo do Taiwan.md, um azulejo de majólica, variante escura, visto em ângulo',
    'brand.mark.hero.caption':
      'Símbolo, variante clara (no modo escuro, usa-se a variante escura)',
    'brand.mark.structure.title': 'Construção',
    'brand.mark.structure.desc':
      'A forma vem dos azulejos de majólica coloridos que revestiam as paredes das casas taiwanesas no período colonial japonês.',
    'brand.mark.light.alt':
      'Símbolo do Taiwan.md, um azulejo de majólica, variante clara',
    'brand.mark.dark.alt':
      'Símbolo do Taiwan.md, um azulejo de majólica, variante escura',
    'brand.mark.structure.shape.term': 'Forma',
    'brand.mark.structure.shape.desc':
      'Quadrado. Os quatro cantos são simétricos e as linhas em relevo delimitam as áreas de cor; quando quatro azulejos se juntam, as flores dos cantos formam uma só.',
    'brand.mark.structure.island.term': 'Ilha',
    'brand.mark.structure.island.desc':
      'O contorno da ilha principal de Taiwan, dividido em pequenas células por um craquelê em três cores alternadas: branco-gelo, amarelo-creme e rosa.',
    'brand.mark.structure.corners.term': 'Cantos',
    'brand.mark.structure.corners.desc':
      'Um quarto de rosa em cada canto: duas camadas de pétalas, um miolo e duas folhas.',
    'brand.mark.structure.lines.term': 'Linhas em relevo',
    'brand.mark.structure.lines.desc':
      'Entre todas as áreas de cor há linhas em relevo, e o esmalte preenche as células que elas delimitam.',
    'brand.mark.structure.glaze.term': 'Esmalte',
    'brand.mark.structure.glaze.desc':
      'O esmalte se acumula nas bordas das linhas em relevo, as superfícies planas ondulam levemente e há algumas poucas imperfeições de uma queima normal. A ondulação e as imperfeições são definidas pelas coordenadas, de modo que o mesmo azulejo é renderizado igual todas as vezes.',
    'brand.mark.structure.source.term': 'Código-fonte',
    'brand.mark.sizes.title': 'Três tamanhos',
    'brand.mark.sizes.desc':
      'Quando o azulejo fica tão pequeno que já não se veem o esmalte nem as flores dos cantos, passa-se à versão chapada; em 16 px há ainda uma versão congelada à parte.',
    'brand.mark.sizes.render.label': 'Renderizada',
    'brand.mark.sizes.render.text': '64 px ou mais, PNG com fundo transparente',
    'brand.mark.sizes.flat.label': 'Chapada',
    'brand.mark.sizes.flat.text':
      '20–63 px: só o fundo do azulejo e a ilha, com a ilha ampliada e contornada em rosa',
    'brand.mark.sizes.px16.text':
      '19 px ou menos: fundo do azulejo e ilha, sem contorno',
    'brand.mark.sizes.actual': 'Tamanho real 16 · 32 · 64 · 128',
    'brand.mark.versions.title': 'Versões de cor',
    'brand.mark.versions.desc':
      'Sobre fundo claro, o azulejo verde-garrafa; sobre fundo escuro, o fundo do azulejo e a ilha trocam de cor.',
    'brand.mark.versions.light': 'Variante clara sobre fundo claro',
    'brand.mark.versions.dark': 'Variante escura sobre fundo escuro',
    'brand.mark.versions.mono':
      'Monocromático (vetorial, para impressão e usos em uma só cor)',
    'brand.mark.variable.title': 'Imagem principal variável',
    'brand.mark.variable.desc':
      'O símbolo é um conjunto de regras. O site e o app usam sempre as duas variantes fixas; eventos e apresentações podem gerar seus próprios azulejos com as mesmas regras.',
    'brand.mark.variable.alt':
      'Doze azulejos de majólica gerados com as mesmas regras',
    'brand.mark.variable.fixed.term': 'Fixo',
    'brand.mark.variable.fixed.desc':
      'Quadrado, ilha no centro, um quarto de flor em cada canto, linhas em relevo',
    'brand.mark.variable.vary.term': 'Variável',
    'brand.mark.variable.vary.desc':
      '{glazes} esmaltes × {corners} flores de canto ({cornerNames}) × {fills} divisões da ilha ({fillNames}) × com ou sem folhas: {combos} combinações no total',
    'brand.mark.variable.mark.term': 'Símbolo',
    'brand.mark.variable.mark.desc':
      'Flores de canto de rosa, ilha em craquelê, com folhas; esmalte das duas variantes.',

    'brand.preset.light': 'Variante clara',
    'brand.preset.dark': 'Variante escura',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede':
      'As nove letras usam a mesma fonte; só o .md muda de cor.',
    'brand.wordmark.guide.aria':
      'Linha de base, altura de x e altura das maiúsculas do logotipo',
    'brand.wordmark.guide.cap': 'Altura das maiúsculas {n}',
    'brand.wordmark.guide.xh': 'Altura de x {n}',
    'brand.wordmark.guide.base': 'Linha de base 0',
    'brand.wordmark.glyphs.title': 'Letras',
    'brand.wordmark.glyphs.font.term': 'Fonte',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader, tamanho óptico 72, peso 500 (OFL)',
    'brand.wordmark.glyphs.spacing.term': 'Espacejamento',
    'brand.wordmark.glyphs.spacing.desc':
      'Reduzido em {n}/1000 em no conjunto, com os pares de kerning da própria fonte',
    'brand.wordmark.glyphs.delivery.term': 'Entrega',
    'brand.wordmark.glyphs.delivery.desc':
      'Tudo convertido em contornos vetoriais; não é preciso instalar nenhuma fonte',
    'brand.wordmark.glyphs.note':
      'Newsreader é uma fonte serifada para leitura de notícias, criada pela Production Type para o Google Fonts, com eixo de tamanho óptico. O logotipo usa o maior tamanho, 72, em que o contraste dos traços é mais marcado do que nas versões para texto. Por ser uma fonte de código aberto, os forks podem recriar legalmente o próprio logotipo.',
    'brand.wordmark.ratio.title': 'Proporções',
    'brand.wordmark.ratio.desc':
      'Medidas em unidades da altura das maiúsculas X (a altura do T), para que nada se deforme ao ampliar ou reduzir.',
    'brand.wordmark.ratio.markHeight.term': 'Altura do símbolo',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X, centralizado verticalmente na altura das maiúsculas',
    'brand.wordmark.ratio.gap.term': 'Do símbolo ao texto',
    'brand.wordmark.ratio.clear.term': 'Área de proteção',
    'brand.wordmark.ratio.clear.desc':
      '{n} X em todos os lados, sem nada dentro',
    'brand.wordmark.ratio.zh.term': 'Subtítulo em chinês',
    'brand.wordmark.ratio.zh.desc':
      'Source Han Sans TC 500, corpo {size} X, entreletra 0.14 em, linha de base {base} X abaixo da linha de base de "Taiwan", borda esquerda alinhada com a borda de tinta do T',
    'brand.wordmark.ratio.min.term': 'Mínimo',
    'brand.wordmark.ratio.min.desc':
      'Altura das maiúsculas da combinação: {cap} px (cerca de {px} px de altura no total); abaixo disso, só o símbolo',
    'brand.wordmark.lockups.title': 'Combinações',
    'brand.wordmark.lockups.desc':
      'O subtítulo em chinês é usado onde os leitores talvez não conheçam o Taiwan.md.',

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      'A interface usa tinta e papel, com o Verde Formosa apenas como destaque; os azulejos de majólica têm seu próprio conjunto de cores de esmalte.',
    'brand.color.primary.title': 'Cores principais',
    'brand.color.darkValue': 'Escuro',
    'brand.color.token.paper.name': 'Papel',
    'brand.color.token.paper.use': 'Fundo da página',
    'brand.color.token.ink-1.name': 'Tinta Kuroshio',
    'brand.color.token.ink-1.use': 'Títulos, texto, logotipo',
    'brand.color.token.brand.name': 'Verde Formosa',
    'brand.color.token.brand.use':
      '.md, links, anéis de foco, a fileira do Trópico de Câncer nas fileiras de terreno',
    'brand.color.token.signal.name': 'Buganvília',
    'brand.color.token.signal.use':
      'Uma vez por página: correções, o número mais importante',
    'brand.color.token.paper-2.name': 'Papel 2',
    'brand.color.token.paper-2.use': 'Cartões, seções alternadas',
    'brand.color.token.ink-2.name': 'Tinta 2',
    'brand.color.token.ink-2.use': 'Texto secundário, descrições',
    'brand.color.token.ink-3.name': 'Tinta 3',
    'brand.color.token.ink-3.use': 'Legendas, data e hora',
    'brand.color.token.line.name': 'Linha',
    'brand.color.token.line.use': 'Bordas, divisores',
    'brand.color.token.ok.name': 'Correto',
    'brand.color.token.ok.use': 'Aprovado, verificado',
    'brand.color.token.warn.name': 'Atenção',
    'brand.color.token.warn.use': 'A confirmar, desatualizado',
    'brand.color.token.bad.name': 'Grave',
    'brand.color.token.bad.use': 'Falha, links quebrados',
    'brand.color.glaze.title': 'Cores de esmalte',
    'brand.color.glaze.desc':
      'Só nos azulejos de majólica. Sobre fundo claro, a variante clara; sobre fundo escuro, a variante escura. Textos, botões e links da interface não usam cores de esmalte.',
    'brand.color.glaze.note':
      'As cores de esmalte vêm de tons mais claros e mais escuros do Verde Formosa e da Buganvília, além do branco-gelo e do amarelo-creme; seu croma é menor que o da paleta da interface, para que pareçam esmalte queimado. O uso de cada cor está descrito em',
    'brand.color.glaze.noteEnd': '.',
    'brand.color.glaze.contrast':
      'Fundo do azulejo em relação ao fundo da página {n}:1',
    'brand.color.area.title': 'Área',
    'brand.color.area.desc':
      'O verde pode ser lido como cor de partido político, e a causa é a área. Na interface, o Verde Formosa não ocupa mais de 10% do layout; o azulejo é usado como imagem, e suas cores de esmalte não servem de fundo para a interface.',
    'brand.color.area.paper': 'Papel {n}%',
    'brand.color.area.paper-2': 'Papel 2 {n}%',
    'brand.color.area.ink-1': 'Tinta {n}%',
    'brand.color.area.brand': 'Verde {n}%',
    'brand.color.area.note':
      'O Verde Formosa é o Formosan Green das "Três Cores de Taiwan" do Ministério da Cultura (Pantone 3295 C), apresentadas em 2007 pela Associação Nacional de Cultura; é também a cor do .md que o Taiwan.md sempre usou. A Buganvília toma um magenta da família do Vermelho Taiwan dessas mesmas três cores, um matiz que nenhuma das cores habituais dos partidos políticos usa.',
    'brand.color.secondary.title': 'Cores secundárias',
    'brand.color.secondary.desc':
      'As cores de status vêm sempre com um ícone e um texto, nunca só com a cor.',
    'brand.color.contrast.title': 'Contraste',
    'brand.color.contrast.desc':
      'O limite é o da WCAG para texto, 4.5:1. Para a verificação completa, executa-se',
    'brand.color.contrast.descEnd': '. Os dois modos passam.',
    'brand.color.data.title': 'Cores para dados',
    'brand.color.data.desc':
      'As cores categóricas têm ordem fixa e não se repetem em ciclo. Gráficos de dispersão e mapas levam sempre rótulos diretos, porque o Azul-pega e o Roxo-cinamomo não se distinguem com daltonismo vermelho-verde.',
    'brand.color.data.sequential': 'Sequencial, 5 níveis',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      'As fontes básicas são todas de código aberto; o site taiwan.md usa também fontes patrocinadas pela justfont.',
    'brand.type.base.title': 'Fontes básicas',
    'brand.type.base.desc':
      'Licença SIL Open Font License: os forks já as têm, sem configurar nada. O chinês segue as formas padrão dos caracteres do Ministério da Educação.',
    'brand.type.base.latin': 'Títulos em caracteres latinos, logotipo',
    'brand.type.base.zhTitle': 'Títulos em chinês',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC / Source Han Serif TC · 600–900',
    'brand.type.base.sans': 'Interface, texto, subtítulo em chinês',
    'brand.type.base.sans.font': 'Noto Sans TC / Source Han Sans TC · 400–700',
    'brand.type.base.mono': 'Números, notas de rodapé, código',
    'brand.type.web.title': 'Fontes do site',
    'brand.type.web.desc':
      'A justfont é a patrocinadora de fontes do Taiwan.md, e a licença web cobre apenas o domínio taiwan.md. Cada uma delas tem uma fonte básica como alternativa.',
    'brand.type.web.body': 'Texto · jf Jinxuan Latte',
    'brand.type.web.subhead': 'Subtítulos · jf Lanyang Hei',
    'brand.type.web.quote': 'Citações · jf Lanyang Ming',
    'brand.type.web.headline': 'Títulos de artigo · Rixing Song No. 2',

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      '{n} ícones de linha: traço de 1.75, pontas retas, cantos vivos; as áreas são desenhadas com listras, sem preenchimento.',
    'brand.icons.grammar.title': 'Gramática',
    'brand.icons.grammar.aria': 'Diagrama da grade dos ícones',
    'brand.icons.grammar.grid.term': 'Grade',
    'brand.icons.grammar.grid.desc':
      '24 unidades, com o desenho dentro das 20 centrais; coordenadas em números inteiros e .5.',
    'brand.icons.grammar.rows.term': 'Listras',
    'brand.icons.grammar.rows.desc':
      'No máximo duas, a pelo menos 4 unidades uma da outra; traços paralelos, a pelo menos 3 unidades.',
    'brand.icons.grammar.taiwan.term': 'Taiwan',
    'brand.icons.grammar.taiwan.desc':
      'island é calculado a partir da linha costeira, com o mesmo código do símbolo.',
    'brand.icons.grammar.color.term': 'Cor',
    'brand.icons.grammar.color.desc':
      'Sempre currentColor, acompanhando o texto.',
    'brand.icons.grammar.a11y.term': 'Acessibilidade',
    'brand.icons.grammar.a11y.desc':
      'aria-hidden quando decorativo; aria-label só em botões que são apenas um ícone.',
    'brand.icons.grammar.names.term': 'Nomes',
    'brand.icons.grammar.names.desc':
      'Uma única palavra em inglês, em minúsculas; não muda de nome depois de publicada.',
    'brand.icons.group.category': 'Categorias',
    'brand.icons.group.interface': 'Interface',
    'brand.icons.group.content': 'Conteúdo',
    'brand.icons.group.count': '{n} ícones',
    'brand.icons.sizes.title': 'Tamanhos',
    'brand.icons.sizes.desc':
      'Os emojis do site são trocados por ícones na compilação, por meio de {n} correspondências; comentários de leitores e bandeiras ficam como estão.',
    'brand.icons.size.16': 'Barra de navegação, tabelas, etiquetas',
    'brand.icons.size.20': 'No meio do texto, botões',
    'brand.icons.size.24': 'Cartões, etapas',
    'brand.icons.size.32': 'Grade de categorias, ao lado de títulos',
    'brand.icons.size.48': 'Títulos grandes, estados vazios',
    'brand.icons.label.island': 'Ilha principal',
    'brand.icons.label.scroll': 'História',
    'brand.icons.label.contour': 'Geografia',
    'brand.icons.label.temple': 'Cultura',
    'brand.icons.label.bowl': 'Gastronomia',
    'brand.icons.label.brush': 'Arte',
    'brand.icons.label.music': 'Música',
    'brand.icons.label.chip': 'Tecnologia',
    'brand.icons.label.leaf': 'Natureza',
    'brand.icons.label.person': 'Personalidades',
    'brand.icons.label.community': 'Sociedade',
    'brand.icons.label.coins': 'Economia',
    'brand.icons.label.scooter': 'Estilo de vida',
    'brand.icons.label.ballot': 'Política',
    'brand.icons.label.search': 'Buscar',
    'brand.icons.label.arrow': 'Ir',
    'brand.icons.label.arrow-up': 'Para cima',
    'brand.icons.label.arrow-down': 'Para baixo',
    'brand.icons.label.chevron': 'Próximo',
    'brand.icons.label.chevron-left': 'Anterior',
    'brand.icons.label.chevron-down': 'Expandir',
    'brand.icons.label.chevron-up': 'Recolher',
    'brand.icons.label.external': 'Link externo',
    'brand.icons.label.menu': 'Menu',
    'brand.icons.label.check': 'Concluído',
    'brand.icons.label.close': 'Fechar',
    'brand.icons.label.alert': 'Atenção',
    'brand.icons.label.info': 'Informação',
    'brand.icons.label.question': 'Pergunta',
    'brand.icons.label.ban': 'Proibido',
    'brand.icons.label.clock': 'Hora',
    'brand.icons.label.calendar': 'Data',
    'brand.icons.label.id': 'Identificação',
    'brand.icons.label.link': 'Link',
    'brand.icons.label.refresh': 'Atualizar',
    'brand.icons.label.copy': 'Copiar',
    'brand.icons.label.share': 'Compartilhar',
    'brand.icons.label.download': 'Baixar',
    'brand.icons.label.eye': 'Ver',
    'brand.icons.label.pin': 'Local',
    'brand.icons.label.flag': 'Marcador',
    'brand.icons.label.mail': 'E-mail',
    'brand.icons.label.comment': 'Comentário',
    'brand.icons.label.language': 'Idioma',
    'brand.icons.label.globe': 'Mundo',
    'brand.icons.label.home': 'Início',
    'brand.icons.label.pen': 'Escrever',
    'brand.icons.label.clip': 'Anexo',
    'brand.icons.label.save': 'Salvar',
    'brand.icons.label.code': 'Código',
    'brand.icons.label.branch': 'Ramo',
    'brand.icons.label.commit': 'Commit',
    'brand.icons.label.play': 'Reproduzir',
    'brand.icons.label.pause': 'Pausar',
    'brand.icons.label.stop': 'Parar',
    'brand.icons.label.volume': 'Ler em voz alta',
    'brand.icons.label.type': 'Tamanho do texto',
    'brand.icons.label.sun': 'Claro',
    'brand.icons.label.moon': 'Escuro',
    'brand.icons.label.book': 'Livro',
    'brand.icons.label.archive': 'Documento',
    'brand.icons.label.news': 'Reportagem',
    'brand.icons.label.chart': 'Dados',
    'brand.icons.label.map': 'Mapa',
    'brand.icons.label.mountain': 'Montanha',
    'brand.icons.label.wave': 'Mar',
    'brand.icons.label.seed': 'Broto',
    'brand.icons.label.city': 'Cidade',
    'brand.icons.label.civic': 'Instituição pública',
    'brand.icons.label.train': 'Transporte',
    'brand.icons.label.lantern': 'Lanterna',
    'brand.icons.label.camera': 'Imagem',
    'brand.icons.label.screen': 'Tela',
    'brand.icons.label.mic': 'Microfone',
    'brand.icons.label.headphones': 'Som',
    'brand.icons.label.art': 'Paleta',
    'brand.icons.label.cap': 'Aprendizado',
    'brand.icons.label.briefcase': 'Trabalho',
    'brand.icons.label.medical': 'Medicina',
    'brand.icons.label.balance': 'Comparar',
    'brand.icons.label.heart': 'Favorito',
    'brand.icons.label.trophy': 'Conquista',
    'brand.icons.label.spark': 'Destaque',
    'brand.icons.label.shield': 'Proteção',
    'brand.icons.label.tool': 'Ferramenta',
    'brand.icons.label.network': 'Rede',
    'brand.icons.label.dna': 'Organismo',
    'brand.icons.label.bug': 'Relatar erro',
    'brand.icons.label.door': 'Entrada',
    'brand.icons.label.dice': 'Aleatório',
    'brand.icons.label.plug': 'Conectar',
    'brand.icons.label.antenna': 'Sinal',
    'brand.icons.label.flame': 'Em alta',
    'brand.icons.label.brain': 'Consciência',
    'brand.icons.label.bone': 'Esqueleto',
    'brand.icons.label.lungs': 'Respiração',
    'brand.icons.label.petri': 'Cultivo',

    // ── 07 Graphic elements ──────────────────────────────────────
    'brand.graphics.lede':
      'Os azulejos de majólica são assentados um a um até formar uma parede; as fileiras de terreno da ilha principal e as faixas genéticas dos artigos são os outros dois gráficos.',
    'brand.graphics.wall.title': 'Parede de azulejos',
    'brand.graphics.wall.desc':
      'Os cantos de quatro azulejos formam uma flor onde se encontram. O azulejo do símbolo fica misturado na parede e segue as mesmas regras que os demais.',
    'brand.graphics.wall.alt': 'Parede de azulejos de majólica {cols} × {rows}',
    'brand.graphics.wall.spec.term': 'Especificação',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}, {tiles} azulejos, {kinds} padrões',
    'brand.graphics.wall.useIn':
      'Grandes áreas da página inicial e das categorias, capas de apresentações, painéis de fundo de eventos',
    'brand.graphics.wall.notIn':
      'O corpo dos artigos; também não deve ser reduzida a ponto de não se distinguirem os azulejos um a um',
    'brand.graphics.close.alt':
      'Parede de azulejos de majólica, vista de perto',
    'brand.graphics.close.caption':
      'A parede de azulejos de perto: os cantos de quatro azulejos formam uma flor onde se encontram',
    'brand.graphics.mold.title': 'Mesmo molde, outro esmalte',
    'brand.graphics.mold.desc':
      'O mesmo molde com outro esmalte é outro azulejo.',
    'brand.graphics.mold.alt': 'O mesmo molde em oito esmaltes',
    'brand.graphics.macro.alt':
      'O esmalte de um azulejo de majólica, visto de perto',
    'brand.graphics.macro.caption':
      'Queima: o esmalte se acumula nas bordas das linhas em relevo, as superfícies planas ondulam e há algumas poucas imperfeições de uma queima normal',
    'brand.graphics.ridge.title': 'Fileiras de terreno',
    'brand.graphics.ridge.desc':
      'A ilha principal de Taiwan é cortada em {n} fileiras, elevadas de acordo com a altitude real; a fileira do Trópico de Câncer fica em Verde Formosa.',
    'brand.graphics.ridge.history':
      'O símbolo da v2, "Ilha em fileiras", é este mesmo gráfico deitado. A partir da v3, o símbolo é sempre o azulejo de majólica, e a Ilha em fileiras é usada apenas como gráfico.',
    'brand.graphics.ridge.flat.aria': 'Símbolo do Taiwan.md: Ilha em fileiras',
    'brand.graphics.ridge.raised.aria':
      'Fileiras de terreno: a ilha principal de Taiwan em {n} fileiras, elevadas de acordo com a altitude real',
    'brand.graphics.ridge.flat.label': 'Deitada',
    'brand.graphics.ridge.flat.text': 'Ilha em fileiras, {n} fileiras',
    'brand.graphics.ridge.raised.label': 'Elevada',
    'brand.graphics.ridge.raised.text':
      'Fileiras de terreno, {n} fileiras; a altura de cada ponto vem da altitude real',
    'brand.graphics.ridge.useIn':
      'Páginas de dados, páginas de mapas, qualquer lugar onde se fale do relevo de Taiwan',
    'brand.graphics.ridge.notIn':
      'O corpo dos artigos; também não como padrão de fundo cobrindo toda uma superfície',
    'brand.graphics.ridge.lift.term': 'Elevação',
    'brand.graphics.ridge.lift.desc':
      'O ponto mais alto não passa de 15% da altura do layout',
    'brand.graphics.genes.title': 'Faixa genética',
    'brand.graphics.genes.desc':
      'Uma linha de pixels da imagem de capa do cartão do artigo é esticada numa faixa de cor; todas as cores vêm do próprio artigo. O conceito vem da faixa genética do manual de marca CHEYUWU 2023.',
    'brand.graphics.genes.owl': 'Coruja-pescadora-taiwanesa',
    'brand.graphics.genes.taiwania': "A Espada Yitian do Rio Da'an",
    'brand.graphics.genes.typhoon': 'Tufões',
    'brand.graphics.genes.nightMarket': 'Cultura dos mercados noturnos',
    'brand.graphics.genes.soySauce': 'Molho de soja de Taiwan',
    'brand.graphics.genes.breakfast': 'Cultura do café da manhã em Taiwan',

    // ── 08 Topic tiles ───────────────────────────────────────────
    'brand.categories.lede':
      'Cada um dos treze grandes temas tem seu próprio azulejo. O centro traz o motivo daquele tema, e os cantos e as bordas são os mesmos dos azulejos da parede; quando os treze se juntam, as flores de canto continuam se abrindo por inteiro.',
    'brand.categories.set.title': 'Os treze azulejos',
    'brand.categories.set.redrawn':
      '{names} já foram redesenhados à maneira dos azulejos de majólica reais; os {n} marcados como "Primeira rodada" serão redesenhados da mesma forma.',
    'brand.categories.set.all':
      'Os treze são desenhados à maneira dos azulejos de majólica reais: os motivos grandes e sobrepostos, e cada área de cor delimitada por linhas em relevo.',
    'brand.categories.firstRound': 'Primeira rodada',
    'brand.categories.tile.alt':
      'Azulejo temático de {name}: {motif}, esmalte {glaze}',
    'brand.categories.tile.meta': '{motif} · {glaze}',
    'brand.categories.method.title': 'Método de desenho',
    'brand.categories.method.desc':
      'Desenhados a partir dos azulejos de majólica vendidos em Taiwan no período colonial japonês: primeiro se observam os azulejos reais, depois se desenha.',
    'brand.categories.method.rule.1':
      'Procurar primeiro um exemplo real. Se os azulejos reais trataram o tema, seguir sua composição e seu traço; se nunca o trataram (por exemplo, tecnologia ou política), manter o tema da primeira rodada e desenhá-lo com o mesmo método.',
    'brand.categories.method.rule.2':
      'Desenhar os motivos grandes e sobrepostos, não soltos cada um no fundo.',
    'brand.categories.method.rule.3':
      'As formas têm degradês e textura: o pêssego vai do carmim ao verde-claro, e cada gomo do abacaxi leva uma pincelada de esmalte brilhante.',
    'brand.categories.method.rule.4':
      'As folhas, metade escuras e metade claras, separadas por uma nervura central.',
    'brand.categories.method.rule.5':
      'Cada área de cor é delimitada por linhas em relevo. As linhas em relevo têm só duas espessuras: o contorno externo, tão grosso quanto o das flores de canto, e as divisões internas, um nível mais finas; o que está na frente cobre as linhas do que está atrás.',
    'brand.categories.method.rule.6':
      'Os detalhes são resolvidos com áreas de cor, não com linhas finas: os veios das pétalas, a tinta, as contas e os nós são peças de esmalte separadas.',
    'brand.categories.method.center.term': 'Centro do azulejo',
    'brand.categories.method.center.desc':
      'Um tema por azulejo. O motivo é desenhado dentro de uma área em forma de cruz (os cantos ficam para as flores de canto, e os pontos médios das bordas, para os botões), com seu centro de massa a menos de 2% do centro do azulejo em qualquer direção',
    'brand.categories.method.glaze.term': 'Esmalte',
    'brand.categories.method.glaze.desc':
      'Por enquanto, seis esmaltes: Acácia para geografia e natureza, Tijolo vermelho para história e política, Pega-azul para sociedade e personalidades, Amarelo-creme para gastronomia e estilo de vida, Buganvília para arte, música e cultura, Cinamomo para economia e tecnologia. O agrupamento ainda não é definitivo',
    'brand.categories.method.useIn':
      'Os treze grandes temas da página inicial (o layout ainda está em teste)',
    'brand.categories.method.details.term': 'Detalhes',
    'brand.categories.method.details.desc':
      ': princípios de desenho e lições aprendidas, com uma ferramenta para verificar o centro de massa',

    // ── 09 Layout and voice ──────────────────────────────────────
    'brand.layout.lede':
      'Cantos retos, linhas finas, espaço em branco; falar como quem apresenta Taiwan a um amigo.',
    'brand.layout.measure.title': 'Larguras de conteúdo',
    'brand.layout.measure.desc': 'Os valores estão em',
    'brand.layout.measure.descEnd': '.',
    'brand.layout.measure.prose': 'Início, Sobre, Diário',
    'brand.layout.measure.article': 'Artigos em duas colunas',
    'brand.layout.measure.wide': 'Listas, dados, linha do tempo',
    'brand.layout.spacing.term': 'Espaçamento',
    'brand.layout.spacing.desc': 'Cinco níveis: 1.5 / 2 / 2.5 / 3 / 4 rem',
    'brand.layout.radius.term': 'Raio dos cantos',
    'brand.layout.radius.desc':
      'Cantos retos no símbolo e nas fileiras; cartões, 8 px; etiquetas, 16 px; fotos, sem arredondamento.',
    'brand.layout.shadow.term': 'Sombra',
    'brand.layout.shadow.desc':
      'Só para menus e pop-ups que flutuam sobre o conteúdo; os cartões usam uma linha de 1 px.',
    'brand.layout.voice.title': 'Tom',
    'brand.layout.voice.desc':
      'Pode-se tomar posição, mas com provas. A contenção na escrita está definida no MANIFESTO §11.',
    'brand.layout.voice.yes': 'Assim',
    'brand.layout.voice.no': 'Assim não',
    'brand.layout.voice.yes.1':
      'Em 1988, um fotógrafo carregou seu equipamento até as salinas de Yunlin.',
    'brand.layout.voice.no.1':
      'Bem-vindos a Taiwan, a bela ilha-tesouro. Vamos explorar juntos…',
    'brand.layout.voice.yes.2':
      'Um casal de corujas-pescadoras-taiwanesas precisa de seis quilômetros de riacho para sobreviver.',
    'brand.layout.voice.no.2':
      'Seguimos aprimorando para construir um ecossistema de conhecimento melhor.',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      'Cada citação recebe um nível e cada artigo uma pontuação de fontes. O nível é marcado ao mesmo tempo por cor, símbolo e texto, para continuar legível se faltar um deles.',
    'brand.sources.grades.title': 'Quatro níveis',
    'brand.sources.grades.desc':
      'Uma mesma família de verdes, do escuro ao claro, para que pessoas com daltonismo distingam os níveis pela luminosidade. O texto é sempre em tinta e atende ao WCAG AA. As definições seguem a tabela do SOURCES.md.',
    'brand.sources.col.sample': 'Amostra',
    'brand.sources.col.glyph': 'Símbolo',
    'brand.sources.col.color': 'Cor (claro / escuro)',
    'brand.sources.col.def': 'Definição',
    'brand.sources.glyph.h': 'Três barras cheias',
    'brand.sources.glyph.m': 'Duas barras cheias',
    'brand.sources.glyph.l': 'Uma barra cheia',
    'brand.sources.glyph.u': 'Três barras vazias, contorno tracejado',
    'brand.sources.unrated.title': 'Como Sem classificação difere de Baixa',
    'brand.sources.unrated.desc':
      'Baixa é um julgamento já feito: blogs pessoais, republicações e sites sem responsável visível. Sem classificação significa que a tabela ainda não inclui o site. Por enquanto pesa como Baixa, mas a página não deve rotulá-lo como Baixa; por isso usa barras vazias e contorno tracejado em vez de uma barra cheia.',
    'brand.sources.score.title': 'Pontuação de fontes',
    'brand.sources.score.desc':
      'A caixa de resumo destaca a pontuação; a barra ao lado mostra a composição, e «Como as fontes são classificadas» se abre em uma linha por nível. Regras de cálculo e ressalvas ficam no fim, em letra miúda.',
    'brand.sources.score.color':
      'A pontuação é sempre em tinta e não muda de cor por faixa. Ela resume uma composição, e vermelho, âmbar e verde seriam lidos como veredito. Para saber de onde vem o número, veja a barra.',
    'brand.sources.use.title': 'Uso',
    'brand.sources.use.1':
      'Lista de referências: uma etiqueta com contorno no início de cada nota.',
    'brand.sources.use.2':
      'Caixa de resumo: números sem contorno ao lado da barra; etiquetas com contorno na legenda.',
    'brand.sources.use.3':
      'Cartão flutuante da nota: a etiqueta vai para a primeira linha do cartão e o título da fonte fica inteiro.',
    'brand.sources.use.code.before': 'Os três usos chamam o mesmo componente, ',
    'brand.sources.use.code.after': '; nunca escreva a etiqueta à mão.',
    'brand.sources.dont.title': 'Não faça isso',
    'brand.sources.dont.color.title': 'Só cor',
    'brand.sources.dont.color.desc':
      'Sem símbolo e texto, quem tem daltonismo não distingue os níveis.',
    'brand.sources.dont.traffic.title': 'Pontuação em semáforo',
    'brand.sources.dont.traffic.desc':
      'A pontuação resume uma composição; colori-la é lido como veredito.',
    'brand.sources.dont.bare.title': 'Texto solto colado ao título',
    'brand.sources.dont.bare.desc':
      'Renderize o nível com o componente para que o cartão flutuante consiga movê-lo.',
    'brand.sources.dont.alarm.title': 'Baixa ou Sem classificação como alerta',
    'brand.sources.dont.alarm.desc':
      'Baixa é um tipo de fonte e Sem classificação ainda não foi avaliada; nenhuma das duas quer dizer que o artigo está errado.',

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      'Abaixo de 64 px, o azulejo na versão chapada; as grandes áreas ficam com a parede de azulejos; o símbolo e o texto, sempre sobre fundo liso.',
    'brand.apps.web.title': 'Site',
    'brand.apps.web.desc':
      'O azulejo do cabeçalho tem apenas 22 px, por isso usa a versão chapada. As grandes áreas da página inicial ficam com a parede de azulejos; o título fica sobre o papel, abaixo da parede, e não em cima dela.',
    'brand.apps.web.home.label': 'Página inicial',
    'brand.apps.web.home.text':
      'Parede de azulejos de largura total, com cerca de um terço da altura da primeira tela; título e botão sobre o papel, abaixo da parede',
    'brand.apps.web.header.label': 'Cabeçalho, tamanho real',
    'brand.apps.web.header.text':
      'Altura das maiúsculas da combinação: 13 px; azulejo de 22 px na versão chapada; no modo escuro, a versão chapada escura',
    'brand.apps.web.card.label': 'Cartão de artigo',
    'brand.apps.web.card.text':
      'Imagem de capa e faixa genética, sem azulejo: as cores do próprio artigo vêm primeiro',
    'brand.apps.share.title': 'Compartilhamento',
    'brand.apps.share.desc':
      'Nas imagens de compartilhamento, o azulejo precisa ser grande o bastante para que se veja a flor: altura das maiúsculas da combinação de pelo menos 38 px e azulejo de 64 px ou mais, na versão renderizada.',
    'brand.apps.share.og.label': 'Imagem OG de compartilhamento',
    'brand.apps.share.og.text':
      '1200 × 630, com a parede sangrando pela borda direita',
    'brand.apps.share.spore.label': 'Post quadrado para redes (esporo)',
    'brand.apps.share.spore.text': '1080 × 1080, parede em cima, texto embaixo',
    'brand.apps.devices.title': 'App e abas',
    'brand.apps.devices.desc':
      'O ícone do app é o azulejo inteiro, sem fundo adicional; as abas do navegador usam a versão congelada de 16 px.',
    'brand.apps.devices.appLight.alt': 'Ícone do app, claro',
    'brand.apps.devices.appDark.alt': 'Ícone do app, escuro',
    'brand.apps.devices.homeLight': 'Tela inicial, clara',
    'brand.apps.devices.homeDark': 'Tela inicial, escura',
    'brand.apps.devices.tabs.label': 'Abas e escala de ícones, tamanho real',
    'brand.apps.devices.tabs.text':
      '192 · 128 · 64 renderizada, 32 chapada, 16 congelada',
    'brand.apps.print.title': 'Apresentações e impressos',
    'brand.apps.print.desc':
      'As capas de apresentação usam a parede como fundo, com o conteúdo sobre um cartão de papel; os adesivos são cortados seguindo a borda externa do azulejo, com uma margem branca em volta.',
    'brand.apps.print.slide.label': 'Capa de apresentação',
    'brand.apps.print.stickerLight.alt': 'Adesivo, claro',
    'brand.apps.print.stickerDark.alt': 'Adesivo, escuro',
    'brand.apps.print.sticker.label': 'Adesivo',
    'brand.apps.print.sticker.text':
      'Corte especial seguindo a borda do azulejo, margem branca de 3 mm',

    // ── 11 Usage guidelines ──────────────────────────────────────
    'brand.use.lede':
      'O conteúdo está sob CC BY-SA 4.0 e o código sob MIT, e os recursos de identidade também são abertos; para usar o nome Taiwan.md, é preciso perguntar antes.',
    'brand.use.rights.title': 'Quem pode usar o quê, e como',
    'brand.use.free.title': 'Sem precisar perguntar',
    'brand.use.free.1':
      'Mencionar o Taiwan.md em reportagens, resenhas, ensino ou pesquisa',
    'brand.use.free.2':
      'Botões, selos e slides de apresentação com link para taiwan.md',
    'brand.use.free.3': 'Usar sem alterações os arquivos da seção de downloads',
    'brand.use.free.4': 'Os ícones de linha (MIT)',
    'brand.use.credit.title': 'Citando a fonte',
    'brand.use.credit.1':
      'Forks que reutilizem o layout, os ícones ou o método de geração das fileiras de terreno',
    'brand.use.credit.2':
      'Escrever "Built on Taiwan.md" no rodapé ou no README, com um link de volta',
    'brand.use.ask.title': 'Perguntar antes',
    'brand.use.ask.1': 'Sugerir caráter oficial, endosso ou parceria',
    'brand.use.ask.2':
      'Produtos, arrecadação de fundos, campanhas eleitorais ou propaganda política',
    'brand.use.ask.3':
      'Versões modificadas que continuem se chamando Taiwan.md',
    'brand.use.ask.4':
      'Usar o gerador de azulejos ou as imagens de azulejos fora do Taiwan.md, inclusive em forks e produtos comerciais',
    'brand.use.ask.tile.before':
      'Gerador de azulejos e imagens de azulejos: entrar em contato antes com o autor, Che-Yu Wu, em',
    'brand.use.ask.tile.after': '(licença: docs/brand/tile/NOTICE.md).',
    'brand.use.ask.name': 'Nome Taiwan.md e outros usos da marca:',
    'brand.use.forkbar.title': 'Barra de atribuição para forks',
    'brand.use.forkbar.desc':
      'Para forks, no topo da página ou no rodapé. Para criar o próprio símbolo com o gerador de azulejos, é preciso obter antes a permissão do autor, Che-Yu Wu (cheyuwu.com).',
    'brand.use.forkbar.before': 'Japan.md é baseado no',
    'brand.use.forkbar.after':
      'e em sua arquitetura de base de conhecimento de código aberto',
    'brand.use.misuse.title': 'Usos incorretos',
    'brand.use.misuse.glaze.title': 'Esmaltes fora da paleta',
    'brand.use.misuse.glaze.desc':
      'Os esmaltes são escolhidos apenas entre as duas variantes e os oito esmaltes da gramática.',
    'brand.use.misuse.stretch.title': 'Esticar ou achatar',
    'brand.use.misuse.stretch.desc': 'O azulejo é quadrado.',
    'brand.use.misuse.rotate.title': 'Girar',
    'brand.use.misuse.rotate.desc': 'A ilha fica sempre com o norte para cima.',
    'brand.use.misuse.dark.title': 'Variante clara sobre fundo escuro',
    'brand.use.misuse.dark.desc':
      'O fundo verde-garrafa do azulejo perde a borda sobre fundo escuro; nesse caso, usa-se a variante escura.',
    'brand.use.misuse.flat.title': 'Versão chapada em tamanhos grandes',
    'brand.use.misuse.flat.desc':
      'A versão chapada é só para 32 px ou menos; a partir de 64 px, a versão renderizada.',
    'brand.use.misuse.crop.title': 'Cortar as flores dos cantos',
    'brand.use.misuse.crop.desc':
      'Cada canto é um quarto de flor; se forem cortados, os azulejos já não formam uma parede.',
    'brand.use.misuse.flag.title': 'Uma bandeira nacional no lugar do símbolo',
    'brand.use.misuse.flag.desc':
      'O Taiwan.md não é um governo nem um partido político.',
    'brand.use.misuse.photo.title': 'Diretamente sobre uma foto',
    'brand.use.misuse.photo.desc':
      'O azulejo fica sobre fundo liso, com área de proteção em volta.',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      'Os arquivos entregues por padrão são os dois PNG "Símbolo, claro" e "Símbolo, escuro". Os arquivos vetoriais não têm a textura do esmalte e servem para impressão e corte.',
    'brand.downloads.render.title': 'Símbolo, versão renderizada',
    'brand.downloads.render.note':
      'Este conjunto é usado a partir de 64 px. PNG com fundo transparente.',
    'brand.downloads.render.light': 'Símbolo, claro {n}',
    'brand.downloads.render.dark': 'Símbolo, escuro {n}',
    'brand.downloads.vector.title': 'Símbolo, vetorial',
    'brand.downloads.vector.note':
      'Para impressão e corte a laser; sem textura de esmalte.',
    'brand.downloads.vector.light': 'Vetorial, claro',
    'brand.downloads.vector.dark': 'Vetorial, escuro',
    'brand.downloads.vector.mono': 'Vetorial, monocromático',
    'brand.downloads.vector.wordmark': 'Logotipo',
    'brand.downloads.small.title': 'Tamanhos pequenos',
    'brand.downloads.small.note':
      'Versão chapada de 32 px, versão congelada de 16 px.',
    'brand.downloads.small.light': '{n} px, claro',
    'brand.downloads.small.dark': '{n} px, escuro',
    'brand.downloads.wall.title': 'Parede de azulejos e cor',
    'brand.downloads.wall.wall': 'Parede de azulejos 4800 × 1920',
    'brand.downloads.wall.glazeTokens': 'Tokens de esmalte',
    'brand.downloads.wall.uiTokens': 'Tokens de cor da interface',
    'brand.downloads.ridge.title': 'Fileiras de terreno',
    'brand.downloads.ridge.note':
      'Elemento gráfico para páginas de dados e de mapas. O símbolo Ilha em fileiras da v2 foi retirado.',
    'brand.downloads.ridge.light': 'Fileiras de terreno, fundo claro',
    'brand.downloads.ridge.dark': 'Fileiras de terreno, fundo escuro',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      'O símbolo passa a ser um azulejo de majólica: a ilha principal de Taiwan incrustada no centro, um craquelê em três cores e um quarto de rosa em cada canto. Entram as duas variantes de esmalte, a imagem principal variável e a parede de azulejos; as renderizações são queimadas com antecedência antes de ir para a página. O símbolo Ilha em fileiras é retirado e mantido como elemento gráfico (fileiras de terreno).',
    'brand.colophon.v2_2':
      'Logotipo na família única Newsreader, subtítulo em chinês em Source Han Sans, símbolo de {n} fileiras.',
    'brand.colophon.v2_0':
      'Símbolo Ilha em fileiras, tokens de cor em dois modos, ícones de linha, este manual.',
    'brand.colophon.v1_0':
      'O logo do cabeçalho é extraído pela primeira vez como recurso entregável.',
    'brand.colophon.credits.before':
      'Método baseado no sistema de identidade da base de conhecimento ICID da NCKU e no manual de marca CHEYUWU 2023. Pesquisa de design: ',
    'brand.colophon.credits.mid': '. Código-fonte e licenças das fontes: ',
    'brand.colophon.credits.end': '.',

    // ── Terms from data files ────────────────────────────────────
    'brand.data.role.tile-ground': 'Fundo de esmalte',
    'brand.data.role.tile-island': 'Corpo da ilha',
    'brand.data.role.tile-island2': 'Ilha, segunda cor',
    'brand.data.role.tile-petal': 'Pétalas',
    'brand.data.role.tile-petal2': 'Anel externo do miolo',
    'brand.data.role.tile-core': 'Miolo da flor',
    'brand.data.role.tile-leaf': 'Folhas',
    'brand.data.role.tile-line': 'Linhas em relevo',
    'brand.data.corner.rose': 'rosa',
    'brand.data.corner.fan': 'leque redondo',
    'brand.data.corner.round-petal': 'pétala redonda',
    'brand.data.corner.cross-leaf': 'folhas em cruz',
    'brand.data.fill.two-tone': 'bicolor',
    'brand.data.fill.scale': 'escamas',
    'brand.data.fill.vein': 'veios',
    'brand.data.fill.crackle': 'craquelê',
    'brand.data.glaze.mark-light': 'Símbolo, claro',
    'brand.data.glaze.mark-dark': 'Símbolo, escuro',
    'brand.data.glaze.magpie': 'Pega-azul',
    'brand.data.glaze.brick': 'Tijolo vermelho',
    'brand.data.glaze.bougainvillea': 'Buganvília',
    'brand.data.glaze.acacia': 'Acácia',
    'brand.data.glaze.cream': 'Amarelo-creme',
    'brand.data.glaze.chinaberry': 'Cinamomo',
    'brand.data.motif.history': 'Pergaminho',
    'brand.data.motif.geography': 'Curvas de nível (montanha)',
    'brand.data.motif.culture': 'Templo',
    'brand.data.motif.food': 'Abacaxi, pêssego, banana',
    'brand.data.motif.art': 'Paleta',
    'brand.data.motif.music': 'Yueqin (alaúde lua)',
    'brand.data.motif.technology': 'Chip, orquídea-borboleta',
    'brand.data.motif.nature': 'Lírio-de-formosa',
    'brand.data.motif.people': 'Perfil em relevo',
    'brand.data.motif.society': 'Pessoas em círculo',
    'brand.data.motif.economy': 'Moedas antigas',
    'brand.data.motif.lifestyle': 'Scooter',
    'brand.data.motif.politics': 'Urna',
    'brand.data.datacolor.formosan-green': 'Verde Formosa',
    'brand.data.datacolor.magpie-blue': 'Azul-pega',
    'brand.data.datacolor.bougainvillea': 'Buganvília',
    'brand.data.datacolor.acacia-green': 'Verde-acácia',
    'brand.data.datacolor.chinaberry-purple': 'Roxo-cinamomo',
    'brand.data.datacolor.brick-orange': 'Laranja-tijolo',
  },
} as const;
