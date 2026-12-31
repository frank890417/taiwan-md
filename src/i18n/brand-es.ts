/**
 * brand-es.ts — /es/brand Manual de identidad. Same keys as brand-zh-TW.ts
 * (canonical); loaded by src/i18n/brand.ts. Translated from the Chinese, with
 * brand-en.ts as the structural reference.
 *
 * Glossary: majolica tile = azulejo de mayólica (short: azulejo) · Identity
 * Manual = Manual de identidad · mark = símbolo · wordmark = logotipo ·
 * lockup = combinación · topic tiles = azulejos temáticos · corner flower =
 * flor de esquina · crackle (island fill) = craquelado · crazing (glaze flaw) =
 * cuarteado · glaze = esmalte · raised lines = líneas en relieve · Row Island =
 * Isla en filas · terrain rows = filas de terreno · gene strip = franja
 * genética · preset = variante · key visual = imagen principal · Plate =
 * Lámina · fire / firing = cocer / cocción · Japanese colonial period = periodo
 * colonial japonés · <i>Myriad Tiles</i> · <i>Glazed Island Chronicles</i>
 * (both working titles, see docs/brand/tile/NOTICE.md).
 * Quotation marks: « ». Values that go into alt / aria-label must not contain
 * double quotes.
 */
export const brandEs = {
  es: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': 'Manual de identidad',
    'brand.meta.description':
      'Manual de identidad de Taiwan.md: la isla principal de Taiwán está engastada en el centro de un azulejo de mayólica, con un cuarto de flor en cada esquina; la flor solo se abre entera cuando los azulejos forman una pared. Especificaciones y descargas del símbolo, el logotipo, el color, la tipografía, los iconos, los elementos gráficos y los azulejos temáticos.',
    'brand.manualName': 'Manual de identidad de Taiwan.md',
    'brand.list.sep': ', ',
    'brand.plate': 'Lámina {n}',
    'brand.lockup.aria': 'Combinación del símbolo y el logotipo de Taiwan.md',
    'brand.spec.useIn': 'Se usa en',
    'brand.spec.notIn': 'No se usa en',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      'La isla principal de Taiwán está engastada en el centro de un azulejo de mayólica, con un cuarto de flor en cada esquina. Solo cuando los azulejos se colocan uno junto a otro se abre la flor entera.',
    'brand.cover.wall.alt':
      'Pared de azulejos de mayólica: {cols} × {rows}, {tiles} azulejos',
    'brand.cover.plate.caption':
      'Pared de azulejos de mayólica, {cols} × {rows}, {tiles} azulejos, {kinds} motivos',
    'brand.cover.nav.aria': 'Capítulos del manual',
    'brand.ch.origin': 'Origen y concepto',
    'brand.ch.mark': 'Símbolo',
    'brand.ch.wordmark': 'Logotipo',
    'brand.ch.color': 'Color',
    'brand.ch.type': 'Tipografía',
    'brand.ch.icons': 'Iconos',
    'brand.ch.graphics': 'Elementos gráficos',
    'brand.ch.categories': 'Azulejos temáticos',
    'brand.ch.layout': 'Maquetación y tono',
    'brand.ch.sources': 'Niveles de fuente y puntuación de fuentes',
    'brand.ch.apps': 'Aplicaciones',
    'brand.ch.use': 'Normas de uso',
    'brand.ch.downloads': 'Descargas',

    // ── 01 Origin and concept ────────────────────────────────────
    'brand.origin.lede.html':
      'La identidad de Taiwan.md procede de la obra de arte generativo <i>Myriad Tiles</i>, creada en simbiosis por el artista Che-Yu Wu y Taiwan.md.',
    'brand.origin.panel.alt':
      'Myriad Tiles: dieciséis azulejos de mayólica en una cuadrícula de cuatro por cuatro, en ocho esmaltes. El centro de uno de ellos es la isla principal de Taiwán',
    'brand.origin.panel.caption.html':
      '<i>Myriad Tiles</i>, 4 × 4. Un fragmento tomado de la pared de {cols} × {rows} de <i>Glazed Island Chronicles</i>. Donde los azulejos se encuentran, las flores de esquina se unen en flores enteras.',
    'brand.origin.quote.source':
      'Che-Yu Wu, entrevista del 4 de diciembre de 2026',
    'brand.origin.quote.note':
      'Las citas de Che-Yu Wu están traducidas del chino.',
    'brand.origin.source':
      'Fuente de la cita: Che-Yu Wu, entrevista del 4 de diciembre de 2026',

    'brand.origin.work.title': 'La obra',
    'brand.origin.work.desc': 'Título, artista, versión y ámbito de uso.',
    'brand.origin.work.algorithm.term': 'Algoritmo',
    'brand.origin.work.algorithm.name.html':
      '<i>Myriad Tiles</i> (título provisional)',
    'brand.origin.work.algorithm.desc':
      'Un algoritmo que genera azulejos de mayólica taiwaneses',
    'brand.origin.work.wall.term': 'Pared',
    'brand.origin.work.wall.name.html':
      '<i>Glazed Island Chronicles</i> (título provisional)',
    'brand.origin.work.wall.desc.html':
      'La pared de azulejos de mayólica cocida con <i>Myriad Tiles</i> para Taiwan.md',
    'brand.origin.work.artist.term': 'Artista',
    'brand.origin.work.artist.name': 'Che-Yu Wu',
    'brand.origin.work.artist.rest': ', en creación simbiótica con Taiwan.md',
    'brand.origin.work.version.term': 'Versión',
    'brand.origin.work.version.desc':
      'v1.0, primera versión conceptual, 4 de diciembre de 2026',
    'brand.origin.work.scope.term': 'Ámbito de uso',
    'brand.origin.work.scope.desc':
      'Uso libre dentro del proyecto Taiwan.md. Para cualquier uso fuera de ese ámbito, hay que contactar primero con el autor. Aviso completo: ',
    'brand.origin.work.quote':
      'Creo que es simbiosis, es decir, es una obra de arte que Taiwan.md y yo creamos juntos. Pero como está plenamente conectada con mi propia trayectoria artística, espero que la gente pueda también, de paso, conocer las ideas y la historia que hay detrás de toda esta identidad visual.',

    'brand.origin.question.title': 'Todo empezó con una pregunta',
    'brand.origin.question.desc':
      'Del 10 de noviembre al 4 de diciembre de 2026.',
    'brand.origin.question.p1.html':
      '<i>Myriad Tiles</i> nació de una pregunta formulada el 10 de noviembre de 2026: ¿podía la imagen principal de Taiwan.md componerse con azulejos de mayólica? Che-Yu Wu buscaba una identidad con más carácter, capaz de representar a Taiwán y de extenderse a todos los usos del sitio web. En la primera serie de pruebas, el símbolo era un solo azulejo, con la isla principal de Taiwán como flor central.',
    'brand.origin.question.p2':
      'En menos de un mes, la obra tomó forma a través de unas pocas decisiones. La imagen principal pasó a ser un sistema variable, generado por reglas del mismo modo en que se producen los azulejos de mayólica. Como referencia solo se tomaron azulejos de Taiwán y del periodo colonial japonés. La superficie pasó del color plano al esmalte, con textura, relieve y difuminado, y la saturación se redujo en consecuencia. Se conservaron las imperfecciones orgánicas de una cocción normal. La primera versión tenía demasiadas; solo después de reducirlas se fijó la medida actual.',

    'brand.origin.home.title': 'Azulejos en casas antiguas',
    'brand.origin.home.desc': 'La memoria y la docencia del artista.',
    'brand.origin.home.p1':
      'De niño, Che-Yu Wu vio azulejos de mayólica en las casas antiguas de su abuela paterna y de su abuela materna, aunque entonces no les prestó especial atención. Años después, cuando personas comprometidas los rescataron, ordenaron y expusieron uno a uno, volvió a ver su belleza: «Solo después de que alguien se tomara la molestia de hacer su curaduría, descubrí la belleza de aquello».',
    'brand.origin.home.oblique.alt':
      'El mismo 4 × 4 visto en ángulo desde el frente: las líneas en relieve sobresalen y el esmalte refleja la luz',
    'brand.origin.home.oblique.caption':
      'El mismo 4 × 4 visto en ángulo desde el frente: el grosor de las líneas en relieve y los reflejos del esmalte.',
    'brand.origin.home.p2':
      'Los azulejos de mayólica también han estado presentes en su docencia. Cuando enseña p5.js, habla del ritmo que crea la repetición y de los colores que se ordenan en la pantalla como versos visuales. En la unidad dedicada a la «repetición» de su curso en línea de Hahow «Introducción a la programación creativa para el arte interactivo», el primer ejemplo que pone son los azulejos de mayólica taiwaneses.',
    'brand.origin.home.source':
      'Fuente de la cita: Che-Yu Wu, entrevista del 4 de diciembre de 2026. Curso: Hahow, «Introducción a la programación creativa para el arte interactivo», 5-1 «Bucles básicos»',

    'brand.origin.algorithm.title': 'El algoritmo dentro del azulejo',
    'brand.origin.algorithm.desc.html':
      'Cómo <i>Myriad Tiles</i> cuece un azulejo.',
    'brand.origin.algorithm.p1':
      'Para Che-Yu Wu, los azulejos de mayólica son un algoritmo que existe desde hace mucho en la estética humana. Las reglas van primero, y las esquinas de cada azulejo pueden unirse: «Estas cosas, se junten como se junten, siempre pueden formar un motivo completo». Por eso los azulejos se sitúan en el cruce entre las humanidades y el arte de código, y se enlazan en una misma línea con sus muchos años de creación en arte generativo.',
    'brand.origin.algorithm.p2.html':
      '<i>Myriad Tiles</i> convierte este oficio en un programa. Cada azulejo lleva un cuarto de flor en cada una de sus cuatro esquinas, y solo al unirse los azulejos se abren las flores enteras allí donde se encuentran. El contorno de la isla principal de Taiwán y la Cordillera Central se calculan a partir de datos de elevación, y las flores y las hojas se generan mediante reglas; nada se ha dibujado a mano ni calcado de azulejos reales. El motivo central, las flores de esquina y los esmaltes, así como el moteado y la acumulación de esmalte de la cocción, los deciden las reglas y una semilla. El mismo molde con otro esmalte da otro azulejo.',
    'brand.origin.algorithm.junction.alt':
      'Donde se encuentran cuatro azulejos, cuatro cuartos de flor forman una flor rosa',
    'brand.origin.algorithm.junction.caption':
      'La esquina donde se encuentran cuatro azulejos. Cada azulejo lleva un cuarto de flor en su esquina; al unirse, se abren en una flor entera.',

    'brand.origin.steps.title': 'Cómo se cuece un azulejo',
    'brand.origin.steps.desc':
      'Un mismo fragmento de 2 × 2, en seis pasos desde el dibujo lineal hasta la cocción.',
    'brand.origin.steps.intro.html':
      'Todos los azulejos de <i>Myriad Tiles</i> salen de la misma línea de producción. Las seis imágenes muestran el mismo fragmento de 2 × 2 de la pared. Los tres primeros pasos son texturas planas; en los tres últimos, three.js calcula las líneas en relieve, el esmalte y las huellas de la cocción.',
    'brand.origin.steps.1.title': 'Dibujo lineal',
    'brand.origin.steps.1.text':
      'El programa elige el motivo de cada azulejo según sus coordenadas en la pared y añade flores de esquina donde se encuentran cuatro azulejos. Las líneas blancas se convertirán después en líneas en relieve.',
    'brand.origin.steps.1.alt':
      'Dibujo lineal blanco sobre fondo gris oscuro: los motivos de cuatro azulejos y el contorno de Taiwán',
    'brand.origin.steps.2.title': 'Colores base',
    'brand.origin.steps.2.text':
      'Cada área de color se rellena con el color base de su juego de esmaltes. Las líneas en relieve son siempre blanco crema.',
    'brand.origin.steps.2.alt':
      'Los cuatro azulejos rellenos con colores base saturados: rojo vino, blanco crema y verde hierba',
    'brand.origin.steps.3.title': 'Atenuación',
    'brand.origin.steps.3.text':
      'Cada color se desplaza a mitad de camino hacia su muestra atenuada en el espacio de color OKLab (DULL = 0.5), interpolando a la vez luminosidad, croma y tono.',
    'brand.origin.steps.3.alt':
      'Los mismos cuatro azulejos, con los colores atenuados a la mitad',
    'brand.origin.steps.4.title': 'Líneas en relieve',
    'brand.origin.steps.4.text':
      'three.js eleva las líneas del dibujo, calcula las normales y deja juntas entre los azulejos. En este punto, cada color sigue siendo una superficie uniforme.',
    'brand.origin.steps.4.alt':
      'Cuatro azulejos en relieve, con las líneas elevadas y las áreas de color planas y uniformes',
    'brand.origin.steps.5.title': 'Esmaltado',
    'brand.origin.steps.5.text':
      'El esmalte se adelgaza en los bordes de las líneas en relieve y se acumula en las zonas bajas, con una dirección de flujo, grano fino, un cuarteado tenue y una ondulación de piel de naranja.',
    'brand.origin.steps.5.alt':
      'Los cuatro azulejos esmaltados, con variaciones de intensidad y de brillo',
    'brand.origin.steps.6.title': 'Cocción',
    'brand.origin.steps.6.text':
      'Por último se añaden las imperfecciones de una cocción normal: líneas en relieve de grosor irregular, esmalte de color que se sale ligeramente de las líneas, puntos de hierro dispersos y un leve alabeo en la superficie del azulejo.',
    'brand.origin.steps.6.alt':
      'Los cuatro azulejos ya cocidos, con las líneas en relieve algo torcidas y pequeñas imperfecciones en el esmalte',

    'brand.origin.society.title': 'Azulejos distintos forman una sola pared',
    'brand.origin.society.desc':
      'Los azulejos de mayólica y la sociedad taiwanesa.',
    'brand.origin.society.p1':
      'Los azulejos de mayólica son una parte importante de la memoria cultural de Taiwán. A Che-Yu Wu le gusta su manera de combinarse: cada azulejo es distinto en color y en forma, y aun así juntos forman una pared completa y hermosa.',
    'brand.origin.society.field.alt':
      'Cuarenta y ocho azulejos de la pared Glazed Island Chronicles, en ocho esmaltes y motivos diversos, vistos en ángulo desde el frente',
    'brand.origin.society.field.caption.html':
      'Un fragmento de 8 × 6 de la pared <i>Glazed Island Chronicles</i>, visto en ángulo desde el frente.',
    'brand.origin.society.p2':
      'Él ve en ello la sociedad taiwanesa. Las personas difieren en posturas e ideas, y a veces discuten, pero lo que al final componen juntas sigue siendo una cara bondadosa y llena de calidez humana, tal como la ve el mundo y tal como la recuerdan los propios taiwaneses.',

    'brand.origin.flaws.title': 'Imperfecciones en el esmalte',
    'brand.origin.flaws.desc':
      'Las discrepancias de la memoria, y crecer a través de la corrección.',
    'brand.origin.flaws.p1':
      'Cada azulejo lleva el moteado y la acumulación de esmalte que deja la cocción, en una cantidad que determina la semilla. Estas imperfecciones corresponden a la situación de una base de conocimiento: distintas comunidades ven un mismo hecho desde su propio punto de vista, sus ideas y sentimientos no siempre coinciden, y entre las fuentes de información hay brechas. Che-Yu Wu sostiene que las pequeñas discrepancias de la memoria son, sin más, el estado del mundo real, y que las imperfecciones y las ambigüedades hacen las cosas más tridimensionales: «Por eso, con más razón, tenemos que dejar que permanezcan esas perspectivas y facetas tridimensionales».',
    'brand.origin.flaws.closeup.alt':
      'Primer plano del esmalte: cuarteado fino en un esmalte blanco crema, un punto de hierro marrón y esmalte azul acumulado a lo largo de una línea en relieve',
    'brand.origin.flaws.closeup.caption':
      'Primer plano del esmalte. Cuarteado fino en el esmalte blanco crema, un punto de hierro marrón y el esmalte azul, más denso a lo largo de las líneas en relieve.',
    'brand.origin.flaws.p2':
      'Las imperfecciones registran también la forma de trabajar de Taiwan.md. El proyecto avanza en un ciclo de probar, equivocarse y corregir, y su exactitud mejora paso a paso. El estado perfecto no se alcanzará nunca; aun así, el proyecto procura diseñar sus mecanismos de forma completa para que más personas puedan participar.',

    'brand.origin.concept.title': 'La primera versión conceptual',
    'brand.origin.concept.desc':
      'Una obra que crece y muta, y su registro de versiones.',
    'brand.origin.concept.p1.html':
      'Lo que está en línea ahora es la primera versión conceptual de <i>Myriad Tiles</i>. Che-Yu Wu define el alcance de la obra como todas las combinaciones que el algoritmo puede producir: «Todo lo que está dentro de este campo de posibilidades es la definición de esta obra». También ha imaginado para ella genes y evolución, para que los azulejos de mayólica, como oficio cultural, recobren vida y sigan creciendo y mutando.',
    'brand.origin.concept.p2':
      'Algunas preguntas quedan para la próxima versión: cómo la categoría de un artículo, sus palabras clave y la actualización de la cultura y del tiempo podrían corresponder a un azulejo, y a qué tipo de crecimiento de la base de conocimiento corresponde el proceso de esmaltado.',
    'brand.origin.concept.log.1.date': '10 de noviembre',
    'brand.origin.concept.log.1.text':
      'Pruebas R1–R5. El símbolo es un solo azulejo de mayólica, con la isla como flor central.',
    'brand.origin.concept.log.2.date': '3 de diciembre',
    'brand.origin.concept.log.2.text':
      'R6. Imagen principal variable, variantes clara y oscura, pared de azulejos de 20 × 8, renderizado del esmalte en three.js.',
    'brand.origin.concept.log.3.date': '4 de diciembre',
    'brand.origin.concept.log.3.text.html':
      'v1.0. Solo azulejos de Taiwán y del periodo colonial japonés, esmalte y saturación reducida, imperfecciones de una cocción normal, prerrenderizado, Manual de identidad v3. Las obras reciben los títulos <i>Myriad Tiles</i> y <i>Glazed Island Chronicles</i>.',

    'brand.origin.memory.title': 'Un azulejo, un recuerdo',
    'brand.origin.memory.desc.html':
      'Cómo crece la pared <i>Glazed Island Chronicles</i>.',
    'brand.origin.memory.p1.html':
      '<i>Glazed Island Chronicles</i> crece junto con Taiwan.md. Cuantas más personas aporten conocimiento y recuerdos compartidos, más material tendrá el algoritmo y más variados serán los azulejos que cueza. Unir fragmentos de distintos colores hasta formar una imagen completa es, en sí mismo, un acto de curaduría.',
    'brand.origin.memory.quote':
      'Cada uno de ellos representa un recuerdo. Cuando se juntan los recuerdos de todos, forman la pared de azulejos de mayólica de nuestra memoria colectiva.',

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      'Un solo azulejo de mayólica: la isla principal de Taiwán en el centro y un cuarto de flor en cada esquina.',
    'brand.mark.hero.light.alt':
      'Símbolo de Taiwan.md, un azulejo de mayólica, visto en ángulo',
    'brand.mark.hero.dark.alt':
      'Símbolo de Taiwan.md, un azulejo de mayólica, variante oscura, visto en ángulo',
    'brand.mark.hero.caption':
      'Símbolo, variante clara (en modo oscuro se usa la variante oscura)',
    'brand.mark.structure.title': 'Construcción',
    'brand.mark.structure.desc':
      'La forma procede de los azulejos de mayólica de colores que revestían las paredes de las casas taiwanesas durante el periodo colonial japonés.',
    'brand.mark.light.alt':
      'Símbolo de Taiwan.md, un azulejo de mayólica, variante clara',
    'brand.mark.dark.alt':
      'Símbolo de Taiwan.md, un azulejo de mayólica, variante oscura',
    'brand.mark.structure.shape.term': 'Forma',
    'brand.mark.structure.shape.desc':
      'Cuadrado. Las cuatro esquinas son simétricas y las líneas en relieve delimitan las áreas de color; al juntar cuatro azulejos, las flores de las esquinas se unen en una sola.',
    'brand.mark.structure.island.term': 'Isla',
    'brand.mark.structure.island.desc':
      'El contorno de la isla principal de Taiwán, dividido en pequeñas celdas por un craquelado en tres colores alternos: blanco roto, amarillo crema y rosa.',
    'brand.mark.structure.corners.term': 'Esquinas',
    'brand.mark.structure.corners.desc':
      'Un cuarto de rosa en cada esquina: dos niveles de pétalos, un centro y dos hojas.',
    'brand.mark.structure.lines.term': 'Líneas en relieve',
    'brand.mark.structure.lines.desc':
      'Entre todas las áreas de color hay líneas en relieve, y el esmalte rellena las celdas que ellas encierran.',
    'brand.mark.structure.glaze.term': 'Esmalte',
    'brand.mark.structure.glaze.desc':
      'El esmalte se acumula en los bordes de las líneas en relieve, las superficies planas ondulan levemente y hay unas pocas imperfecciones de una cocción normal. La ondulación y las imperfecciones dependen de las coordenadas, de modo que el mismo azulejo se renderiza igual cada vez.',
    'brand.mark.structure.source.term': 'Código fuente',
    'brand.mark.sizes.title': 'Tres tamaños',
    'brand.mark.sizes.desc':
      'Cuando el azulejo es tan pequeño que ya no se distinguen el esmalte ni las flores de esquina, se pasa a la versión plana; a 16 px hay además una versión congelada aparte.',
    'brand.mark.sizes.render.label': 'Renderizada',
    'brand.mark.sizes.render.text': '64 px o más, PNG con fondo transparente',
    'brand.mark.sizes.flat.label': 'Plana',
    'brand.mark.sizes.flat.text':
      '20–63 px: solo el fondo del azulejo y la isla, con la isla ampliada y un contorno rosa',
    'brand.mark.sizes.px16.text':
      '19 px o menos: fondo del azulejo e isla, sin contorno',
    'brand.mark.sizes.actual': 'Tamaño real 16 · 32 · 64 · 128',
    'brand.mark.versions.title': 'Versiones de color',
    'brand.mark.versions.desc':
      'Sobre fondo claro, el azulejo verde botella; sobre fondo oscuro, el fondo del azulejo y la isla intercambian sus colores.',
    'brand.mark.versions.light': 'Variante clara sobre fondo claro',
    'brand.mark.versions.dark': 'Variante oscura sobre fondo oscuro',
    'brand.mark.versions.mono':
      'Monocromo (vectorial, para impresión y usos a una sola tinta)',
    'brand.mark.variable.title': 'Imagen principal variable',
    'brand.mark.variable.desc':
      'El símbolo es un conjunto de reglas. El sitio web y la app usan siempre las dos variantes fijas; los eventos y las presentaciones pueden generar sus propios azulejos con las mismas reglas.',
    'brand.mark.variable.alt':
      'Doce azulejos de mayólica generados con las mismas reglas',
    'brand.mark.variable.fixed.term': 'Fijo',
    'brand.mark.variable.fixed.desc':
      'Cuadrado, isla en el centro, un cuarto de flor en cada esquina, líneas en relieve',
    'brand.mark.variable.vary.term': 'Variable',
    'brand.mark.variable.vary.desc':
      '{glazes} esmaltes × {corners} flores de esquina ({cornerNames}) × {fills} divisiones de la isla ({fillNames}) × con o sin hojas: {combos} combinaciones en total',
    'brand.mark.variable.mark.term': 'Símbolo',
    'brand.mark.variable.mark.desc':
      'Flores de esquina de rosa, isla con craquelado, con hojas; esmalte de las dos variantes.',

    'brand.preset.light': 'Variante clara',
    'brand.preset.dark': 'Variante oscura',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede':
      'Las nueve letras usan la misma tipografía; solo .md cambia de color.',
    'brand.wordmark.guide.aria':
      'Línea de base, altura de x y altura de mayúsculas del logotipo',
    'brand.wordmark.guide.cap': 'Altura de mayúsculas {n}',
    'brand.wordmark.guide.xh': 'Altura de x {n}',
    'brand.wordmark.guide.base': 'Línea de base 0',
    'brand.wordmark.glyphs.title': 'Letras',
    'brand.wordmark.glyphs.font.term': 'Tipografía',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader, tamaño óptico 72, peso 500 (OFL)',
    'brand.wordmark.glyphs.spacing.term': 'Espaciado',
    'brand.wordmark.glyphs.spacing.desc':
      'Reducido {n}/1000 em en conjunto, con los pares de kerning propios de la fuente',
    'brand.wordmark.glyphs.delivery.term': 'Entrega',
    'brand.wordmark.glyphs.delivery.desc':
      'Todo convertido en contornos vectoriales; no hace falta instalar ninguna fuente',
    'brand.wordmark.glyphs.note':
      'Newsreader es una tipografía con serifas para la lectura de noticias, diseñada por Production Type para Google Fonts, con eje de tamaño óptico. El logotipo usa el tamaño mayor, 72, en el que el contraste de los trazos es más marcado que en las versiones para texto. Al ser una tipografía de código abierto, los forks pueden recrear legalmente su propio logotipo.',
    'brand.wordmark.ratio.title': 'Proporciones',
    'brand.wordmark.ratio.desc':
      'Se mide en unidades de la altura de mayúsculas X (la altura de la T), de modo que nada se deforma al ampliar ni al reducir.',
    'brand.wordmark.ratio.markHeight.term': 'Altura del símbolo',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X, centrado verticalmente respecto a la altura de mayúsculas',
    'brand.wordmark.ratio.gap.term': 'Del símbolo al texto',
    'brand.wordmark.ratio.clear.term': 'Área de respeto',
    'brand.wordmark.ratio.clear.desc':
      '{n} X por todos los lados, sin nada en su interior',
    'brand.wordmark.ratio.zh.term': 'Subtítulo en chino',
    'brand.wordmark.ratio.zh.desc':
      'Source Han Sans TC 500, cuerpo {size} X, interletraje 0.14 em, línea de base {base} X por debajo de la línea de base de «Taiwan», borde izquierdo alineado con el borde de tinta de la T',
    'brand.wordmark.ratio.min.term': 'Mínimo',
    'brand.wordmark.ratio.min.desc':
      'Altura de mayúsculas de la combinación: {cap} px (unos {px} px de alto en total); por debajo, solo el símbolo',
    'brand.wordmark.lockups.title': 'Combinaciones',
    'brand.wordmark.lockups.desc':
      'El subtítulo en chino se usa donde los lectores quizá no conozcan Taiwan.md.',

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      'La interfaz usa tinta y papel, con el Verde Formosa solo como acento; los azulejos de mayólica tienen su propio juego de colores de esmalte.',
    'brand.color.primary.title': 'Colores principales',
    'brand.color.darkValue': 'Oscuro',
    'brand.color.token.paper.name': 'Papel',
    'brand.color.token.paper.use': 'Fondo de página',
    'brand.color.token.ink-1.name': 'Tinta Kuroshio',
    'brand.color.token.ink-1.use': 'Títulos, texto, logotipo',
    'brand.color.token.brand.name': 'Verde Formosa',
    'brand.color.token.brand.use':
      '.md, enlaces, anillos de foco, la fila del trópico de Cáncer en las filas de terreno',
    'brand.color.token.signal.name': 'Buganvilla',
    'brand.color.token.signal.use':
      'Una vez por página: correcciones, la cifra más importante',
    'brand.color.token.paper-2.name': 'Papel 2',
    'brand.color.token.paper-2.use': 'Tarjetas, secciones alternas',
    'brand.color.token.ink-2.name': 'Tinta 2',
    'brand.color.token.ink-2.use': 'Texto secundario, descripciones',
    'brand.color.token.ink-3.name': 'Tinta 3',
    'brand.color.token.ink-3.use': 'Pies de imagen, marcas de tiempo',
    'brand.color.token.line.name': 'Línea',
    'brand.color.token.line.use': 'Bordes, separadores',
    'brand.color.token.ok.name': 'Correcto',
    'brand.color.token.ok.use': 'Aprobado, verificado',
    'brand.color.token.warn.name': 'Atención',
    'brand.color.token.warn.use': 'Pendiente de confirmar, desactualizado',
    'brand.color.token.bad.name': 'Grave',
    'brand.color.token.bad.use': 'Fallido, enlaces rotos',
    'brand.color.glaze.title': 'Colores de esmalte',
    'brand.color.glaze.desc':
      'Solo en los azulejos de mayólica. Sobre fondo claro, la variante clara; sobre fondo oscuro, la variante oscura. Los textos, los botones y los enlaces de la interfaz no usan colores de esmalte.',
    'brand.color.glaze.note':
      'Los colores de esmalte toman tonos más claros y más oscuros del Verde Formosa y de la Buganvilla, además del blanco roto y el amarillo crema; su croma es menor que el de la paleta de la interfaz, para que se lean como esmalte cocido. El uso de cada color figura en',
    'brand.color.glaze.noteEnd': '.',
    'brand.color.glaze.contrast':
      'Fondo del azulejo frente al fondo de página {n}:1',
    'brand.color.area.title': 'Superficie',
    'brand.color.area.desc':
      'El verde puede leerse como color de un partido político, y la causa es la superficie. En la interfaz, el Verde Formosa no ocupa más del 10 % de la maqueta; el azulejo se usa como una imagen, y sus colores de esmalte no se emplean como fondos de la interfaz.',
    'brand.color.area.paper': 'Papel {n} %',
    'brand.color.area.paper-2': 'Papel 2 {n} %',
    'brand.color.area.ink-1': 'Tinta {n} %',
    'brand.color.area.brand': 'Verde {n} %',
    'brand.color.area.note':
      'El Verde Formosa es el Formosan Green de los «Tres Colores de Taiwán» del Ministerio de Cultura (Pantone 3295 C), presentados en 2007 por la Asociación Nacional de Cultura; es también el color de .md que Taiwan.md ha usado siempre. La Buganvilla toma un magenta de la familia del Rojo Taiwán de esos mismos tres colores, un tono que no usa ninguno de los colores habituales de los partidos políticos.',
    'brand.color.secondary.title': 'Colores secundarios',
    'brand.color.secondary.desc':
      'Los colores de estado van siempre con un icono y un texto, nunca solo con el color.',
    'brand.color.contrast.title': 'Contraste',
    'brand.color.contrast.desc':
      'El umbral es el de WCAG para texto, 4.5:1. Para la verificación completa se ejecuta',
    'brand.color.contrast.descEnd': '. Los dos modos la superan.',
    'brand.color.data.title': 'Colores para datos',
    'brand.color.data.desc':
      'Los colores categóricos tienen un orden fijo y no se repiten en ciclo. Los diagramas de dispersión y los mapas llevan siempre etiquetas directas, porque el Azul urraca y el Morado cinamomo no se distinguen con daltonismo rojo-verde.',
    'brand.color.data.sequential': 'Secuencial, 5 pasos',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      'Las tipografías base son todas de código abierto; el sitio web taiwan.md usa además fuentes patrocinadas por justfont.',
    'brand.type.base.title': 'Tipografías base',
    'brand.type.base.desc':
      'Licencia SIL Open Font License: los forks las tienen sin configurar nada. El chino sigue las formas estándar de los caracteres del Ministerio de Educación.',
    'brand.type.base.latin': 'Títulos en caracteres latinos, logotipo',
    'brand.type.base.zhTitle': 'Títulos en chino',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC / Source Han Serif TC · 600–900',
    'brand.type.base.sans': 'Interfaz, texto, subtítulo en chino',
    'brand.type.base.sans.font': 'Noto Sans TC / Source Han Sans TC · 400–700',
    'brand.type.base.mono': 'Cifras, notas al pie, código',
    'brand.type.web.title': 'Tipografías del sitio web',
    'brand.type.web.desc':
      'justfont patrocina las tipografías de Taiwan.md, y la licencia web cubre solo el dominio taiwan.md. Cada una tiene una tipografía base como respaldo.',
    'brand.type.web.body': 'Texto · jf Jinxuan Latte',
    'brand.type.web.subhead': 'Subtítulos · jf Lanyang Hei',
    'brand.type.web.quote': 'Citas · jf Lanyang Ming',
    'brand.type.web.headline': 'Títulos de artículo · Rixing Song No. 2',

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      '{n} iconos de línea: trazo de 1.75, extremos rectos, esquinas vivas; las superficies se dibujan con rayas, sin relleno.',
    'brand.icons.grammar.title': 'Gramática',
    'brand.icons.grammar.aria': 'Diagrama de la retícula de los iconos',
    'brand.icons.grammar.grid.term': 'Retícula',
    'brand.icons.grammar.grid.desc':
      '24 unidades, con el dibujo dentro de las 20 centrales; coordenadas en números enteros y .5.',
    'brand.icons.grammar.rows.term': 'Rayas',
    'brand.icons.grammar.rows.desc':
      'Como máximo dos, separadas al menos 4 unidades; los trazos paralelos, al menos 3 unidades.',
    'brand.icons.grammar.taiwan.term': 'Taiwán',
    'brand.icons.grammar.taiwan.desc':
      'island se calcula a partir de la línea de costa, con el mismo código que el símbolo.',
    'brand.icons.grammar.color.term': 'Color',
    'brand.icons.grammar.color.desc':
      'Siempre currentColor, que sigue al texto.',
    'brand.icons.grammar.a11y.term': 'Accesibilidad',
    'brand.icons.grammar.a11y.desc':
      'aria-hidden si es decorativo; aria-label solo en los botones que consisten únicamente en un icono.',
    'brand.icons.grammar.names.term': 'Nombres',
    'brand.icons.grammar.names.desc':
      'Una sola palabra en inglés, en minúsculas; no se renombra una vez publicada.',
    'brand.icons.group.category': 'Categorías',
    'brand.icons.group.interface': 'Interfaz',
    'brand.icons.group.content': 'Contenido',
    'brand.icons.group.count': '{n} iconos',
    'brand.icons.sizes.title': 'Tamaños',
    'brand.icons.sizes.desc':
      'Los emoji del sitio se sustituyen por iconos al compilar, mediante {n} correspondencias; los comentarios de los lectores y las banderas se dejan tal cual.',
    'brand.icons.size.16': 'Barra de navegación, tablas, etiquetas',
    'brand.icons.size.20': 'En línea con el texto, botones',
    'brand.icons.size.24': 'Tarjetas, pasos',
    'brand.icons.size.32': 'Cuadrícula de categorías, junto a los títulos',
    'brand.icons.size.48': 'Títulos grandes, estados vacíos',
    'brand.icons.label.island': 'Isla principal',
    'brand.icons.label.scroll': 'Historia',
    'brand.icons.label.contour': 'Geografía',
    'brand.icons.label.temple': 'Cultura',
    'brand.icons.label.bowl': 'Gastronomía',
    'brand.icons.label.brush': 'Arte',
    'brand.icons.label.music': 'Música',
    'brand.icons.label.chip': 'Tecnología',
    'brand.icons.label.leaf': 'Naturaleza',
    'brand.icons.label.person': 'Personas',
    'brand.icons.label.community': 'Sociedad',
    'brand.icons.label.coins': 'Economía',
    'brand.icons.label.scooter': 'Estilo de vida',
    'brand.icons.label.ballot': 'Política',
    'brand.icons.label.search': 'Buscar',
    'brand.icons.label.arrow': 'Ir',
    'brand.icons.label.arrow-up': 'Arriba',
    'brand.icons.label.arrow-down': 'Abajo',
    'brand.icons.label.chevron': 'Siguiente',
    'brand.icons.label.chevron-left': 'Anterior',
    'brand.icons.label.chevron-down': 'Desplegar',
    'brand.icons.label.chevron-up': 'Contraer',
    'brand.icons.label.external': 'Enlace externo',
    'brand.icons.label.menu': 'Menú',
    'brand.icons.label.check': 'Hecho',
    'brand.icons.label.close': 'Cerrar',
    'brand.icons.label.alert': 'Atención',
    'brand.icons.label.info': 'Información',
    'brand.icons.label.question': 'Pregunta',
    'brand.icons.label.ban': 'Prohibido',
    'brand.icons.label.clock': 'Hora',
    'brand.icons.label.calendar': 'Fecha',
    'brand.icons.label.id': 'Identificación',
    'brand.icons.label.link': 'Enlace',
    'brand.icons.label.refresh': 'Actualizar',
    'brand.icons.label.copy': 'Copiar',
    'brand.icons.label.share': 'Compartir',
    'brand.icons.label.download': 'Descargar',
    'brand.icons.label.eye': 'Ver',
    'brand.icons.label.pin': 'Lugar',
    'brand.icons.label.flag': 'Marcador',
    'brand.icons.label.mail': 'Correo',
    'brand.icons.label.comment': 'Comentario',
    'brand.icons.label.language': 'Idioma',
    'brand.icons.label.globe': 'Mundo',
    'brand.icons.label.home': 'Inicio',
    'brand.icons.label.pen': 'Escribir',
    'brand.icons.label.clip': 'Adjunto',
    'brand.icons.label.save': 'Guardar',
    'brand.icons.label.code': 'Código',
    'brand.icons.label.branch': 'Rama',
    'brand.icons.label.commit': 'Commit',
    'brand.icons.label.play': 'Reproducir',
    'brand.icons.label.pause': 'Pausa',
    'brand.icons.label.stop': 'Detener',
    'brand.icons.label.volume': 'Leer en voz alta',
    'brand.icons.label.type': 'Tamaño del texto',
    'brand.icons.label.sun': 'Claro',
    'brand.icons.label.moon': 'Oscuro',
    'brand.icons.label.book': 'Libro',
    'brand.icons.label.archive': 'Documento',
    'brand.icons.label.news': 'Reportaje',
    'brand.icons.label.chart': 'Datos',
    'brand.icons.label.map': 'Mapa',
    'brand.icons.label.mountain': 'Montaña',
    'brand.icons.label.wave': 'Mar',
    'brand.icons.label.seed': 'Brote',
    'brand.icons.label.city': 'Ciudad',
    'brand.icons.label.civic': 'Institución pública',
    'brand.icons.label.train': 'Transporte',
    'brand.icons.label.lantern': 'Farol',
    'brand.icons.label.camera': 'Imagen',
    'brand.icons.label.screen': 'Pantalla',
    'brand.icons.label.mic': 'Micrófono',
    'brand.icons.label.headphones': 'Sonido',
    'brand.icons.label.art': 'Paleta',
    'brand.icons.label.cap': 'Aprendizaje',
    'brand.icons.label.briefcase': 'Trabajo',
    'brand.icons.label.medical': 'Medicina',
    'brand.icons.label.balance': 'Comparar',
    'brand.icons.label.heart': 'Favorito',
    'brand.icons.label.trophy': 'Logro',
    'brand.icons.label.spark': 'Destacado',
    'brand.icons.label.shield': 'Protección',
    'brand.icons.label.tool': 'Herramienta',
    'brand.icons.label.network': 'Red',
    'brand.icons.label.dna': 'Organismo',
    'brand.icons.label.bug': 'Informe de error',
    'brand.icons.label.door': 'Entrada',
    'brand.icons.label.dice': 'Aleatorio',
    'brand.icons.label.plug': 'Conectar',
    'brand.icons.label.antenna': 'Señal',
    'brand.icons.label.flame': 'Tendencia',
    'brand.icons.label.brain': 'Conciencia',
    'brand.icons.label.bone': 'Esqueleto',
    'brand.icons.label.lungs': 'Respiración',
    'brand.icons.label.petri': 'Cultivo',

    // ── 07 Graphic elements ──────────────────────────────────────
    'brand.graphics.lede':
      'Los azulejos de mayólica se colocan uno a uno hasta formar una pared; las filas de terreno de la isla principal y las franjas genéticas de los artículos son los otros dos gráficos.',
    'brand.graphics.wall.title': 'Pared de azulejos',
    'brand.graphics.wall.desc':
      'Las esquinas de cuatro azulejos forman una flor donde se encuentran. El azulejo del símbolo está mezclado en la pared y sigue las mismas reglas que los demás.',
    'brand.graphics.wall.alt': 'Pared de azulejos de mayólica {cols} × {rows}',
    'brand.graphics.wall.spec.term': 'Especificación',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}, {tiles} azulejos, {kinds} motivos',
    'brand.graphics.wall.useIn':
      'Grandes superficies de la página de inicio y de las categorías, portadas de presentaciones, fondos de eventos',
    'brand.graphics.wall.notIn':
      'El cuerpo de los artículos; tampoco se reduce hasta el punto de que ya no se distingan los azulejos uno a uno',
    'brand.graphics.close.alt': 'Pared de azulejos de mayólica, vista de cerca',
    'brand.graphics.close.caption':
      'La pared de azulejos de cerca: las esquinas de cuatro azulejos forman una flor donde se encuentran',
    'brand.graphics.mold.title': 'Mismo molde, otro esmalte',
    'brand.graphics.mold.desc':
      'El mismo molde con otro esmalte es otro azulejo.',
    'brand.graphics.mold.alt': 'El mismo molde en ocho esmaltes',
    'brand.graphics.macro.alt':
      'El esmalte de un azulejo de mayólica, visto de cerca',
    'brand.graphics.macro.caption':
      'Cocción: el esmalte se acumula en los bordes de las líneas en relieve, las superficies planas ondulan y hay unas pocas imperfecciones de una cocción normal',
    'brand.graphics.ridge.title': 'Filas de terreno',
    'brand.graphics.ridge.desc':
      'La isla principal de Taiwán se corta en {n} filas que se elevan según la altitud real; la fila del trópico de Cáncer va en Verde Formosa.',
    'brand.graphics.ridge.history':
      'El símbolo de la v2, «Isla en filas», es este mismo gráfico en plano. Desde la v3, el símbolo es siempre el azulejo de mayólica, y la Isla en filas se usa solo como gráfico.',
    'brand.graphics.ridge.flat.aria': 'Símbolo de Taiwan.md: Isla en filas',
    'brand.graphics.ridge.raised.aria':
      'Filas de terreno: la isla principal de Taiwán en {n} filas, elevadas según la altitud real',
    'brand.graphics.ridge.flat.label': 'En plano',
    'brand.graphics.ridge.flat.text': 'Isla en filas, {n} filas',
    'brand.graphics.ridge.raised.label': 'Elevadas',
    'brand.graphics.ridge.raised.text':
      'Filas de terreno, {n} filas; la altura de cada punto procede de la altitud real',
    'brand.graphics.ridge.useIn':
      'Páginas de datos, páginas de mapas, cualquier lugar donde se hable del relieve de Taiwán',
    'brand.graphics.ridge.notIn':
      'El cuerpo de los artículos; tampoco como trama de fondo que cubra toda una superficie',
    'brand.graphics.ridge.lift.term': 'Elevación',
    'brand.graphics.ridge.lift.desc':
      'El punto más alto no supera el 15 % de la altura de la maqueta',
    'brand.graphics.genes.title': 'Franja genética',
    'brand.graphics.genes.desc':
      'Se toma una fila de píxeles de la imagen de portada de la tarjeta del artículo y se estira en una franja de color; todos los colores proceden del propio artículo. El concepto viene de la franja genética del manual de marca CHEYUWU 2023.',
    'brand.graphics.genes.owl': 'Búho pescador leonado',
    'brand.graphics.genes.taiwania': 'La Espada Yitian del Río Daan',
    'brand.graphics.genes.typhoon': 'Tifones',
    'brand.graphics.genes.nightMarket': 'Cultura de los mercados nocturnos',
    'brand.graphics.genes.soySauce': 'Salsa de soja de Taiwán',
    'brand.graphics.genes.breakfast': 'Cultura del desayuno en Taiwán',

    // ── 08 Topic tiles ───────────────────────────────────────────
    'brand.categories.lede':
      'Cada uno de los trece grandes temas tiene su propio azulejo. El centro lleva el motivo de ese tema, y las esquinas y los bordes son los mismos que los de los azulejos de la pared; al juntar los trece, las flores de esquina siguen abriéndose enteras.',
    'brand.categories.set.title': 'Los trece azulejos',
    'brand.categories.set.redrawn':
      '{names} ya se han redibujado al modo de los azulejos de mayólica reales; los {n} marcados como «Primera ronda» se redibujarán de la misma manera.',
    'brand.categories.set.all':
      'Los trece están dibujados al modo de los azulejos de mayólica reales: los motivos grandes y superpuestos, y cada área de color delimitada por líneas en relieve.',
    'brand.categories.firstRound': 'Primera ronda',
    'brand.categories.tile.alt':
      'Azulejo temático de {name}: {motif}, esmalte {glaze}',
    'brand.categories.tile.meta': '{motif} · {glaze}',
    'brand.categories.method.title': 'Método de dibujo',
    'brand.categories.method.desc':
      'Se dibujan a partir de los azulejos de mayólica que se vendían en Taiwán durante el periodo colonial japonés: primero se miran los azulejos reales y después se dibuja.',
    'brand.categories.method.rule.1':
      'Buscar primero un ejemplo real. Si los azulejos reales trataron el tema, seguir su composición y su trazo; si nunca lo trataron (por ejemplo, la tecnología o la política), conservar el tema de la primera ronda y dibujarlo con el mismo método.',
    'brand.categories.method.rule.2':
      'Dibujar los motivos grandes y superpuestos, no flotando cada uno por su lado sobre el fondo.',
    'brand.categories.method.rule.3':
      'Las formas tienen degradados y textura: el melocotón pasa del carmín al verde pálido, y cada celda de la piña lleva una pincelada de esmalte brillante.',
    'brand.categories.method.rule.4':
      'Las hojas, mitad oscuras y mitad claras, separadas por una nervadura central.',
    'brand.categories.method.rule.5':
      'Cada área de color está delimitada por líneas en relieve. Las líneas en relieve tienen solo dos grosores: el contorno exterior, tan grueso como el de las flores de esquina, y las divisiones interiores, un grado más finas; lo que está delante tapa las líneas de lo que está detrás.',
    'brand.categories.method.rule.6':
      'Los detalles se resuelven con áreas de color, no con líneas finas: las vetas de los pétalos, la pintura, las cuentas y los nudos son piezas de esmalte separadas.',
    'brand.categories.method.center.term': 'Centro del azulejo',
    'brand.categories.method.center.desc':
      'Un tema por azulejo. El motivo se dibuja dentro de un área en forma de cruz (las esquinas quedan para las flores de esquina y los puntos medios de los bordes para los capullos), con su centro de masa a menos del 2 % del centro del azulejo en cualquier dirección',
    'brand.categories.method.glaze.term': 'Esmalte',
    'brand.categories.method.glaze.desc':
      'Por ahora, seis esmaltes: Acacia para geografía y naturaleza, Ladrillo rojo para historia y política, Urraca azul para sociedad y personas, Amarillo crema para gastronomía y estilo de vida, Buganvilla para arte, música y cultura, Cinamomo para economía y tecnología. La agrupación aún no es definitiva',
    'brand.categories.method.useIn':
      'Los trece grandes temas de la página de inicio (la maqueta aún está en pruebas)',
    'brand.categories.method.details.term': 'Detalles',
    'brand.categories.method.details.desc':
      ': principios de dibujo y lecciones aprendidas, con una herramienta para comprobar el centro de masa',

    // ── 09 Layout and voice ──────────────────────────────────────
    'brand.layout.lede':
      'Esquinas rectas, líneas finas, espacio en blanco; hablar como quien presenta Taiwán a un amigo.',
    'brand.layout.measure.title': 'Anchos de contenido',
    'brand.layout.measure.desc': 'Los valores están en',
    'brand.layout.measure.descEnd': '.',
    'brand.layout.measure.prose': 'Inicio, Acerca de, Diario',
    'brand.layout.measure.article': 'Artículos a dos columnas',
    'brand.layout.measure.wide': 'Listas, datos, cronología',
    'brand.layout.spacing.term': 'Espaciado',
    'brand.layout.spacing.desc': 'Cinco pasos: 1.5 / 2 / 2.5 / 3 / 4 rem',
    'brand.layout.radius.term': 'Radio de esquina',
    'brand.layout.radius.desc':
      'Esquinas rectas en el símbolo y en las filas; tarjetas, 8 px; etiquetas, 16 px; fotos, sin redondear.',
    'brand.layout.shadow.term': 'Sombra',
    'brand.layout.shadow.desc':
      'Solo para menús y ventanas emergentes que flotan sobre el contenido; las tarjetas usan una línea de 1 px.',
    'brand.layout.voice.title': 'Tono',
    'brand.layout.voice.desc':
      'Se puede tomar partido, pero con pruebas. La contención en la escritura se regula en MANIFESTO §11.',
    'brand.layout.voice.yes': 'Así',
    'brand.layout.voice.no': 'Así no',
    'brand.layout.voice.yes.1':
      'En 1988, un fotógrafo cargó con su equipo hasta las salinas de Yunlin.',
    'brand.layout.voice.no.1':
      'Bienvenidos a Taiwán, la hermosa isla tesoro. Exploremos juntos…',
    'brand.layout.voice.yes.2':
      'Una pareja de búhos pescadores leonados necesita seis kilómetros de arroyo para sobrevivir.',
    'brand.layout.voice.no.2':
      'Seguimos mejorando para construir un ecosistema de conocimiento mejor.',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      'Cada cita lleva un nivel y cada artículo una puntuación de fuentes. El nivel se marca a la vez con color, símbolo y texto, para que siga siendo legible si falta uno de los tres.',
    'brand.sources.grades.title': 'Cuatro niveles',
    'brand.sources.grades.desc':
      'Una misma familia de verdes, de oscuro a claro, para que las personas con daltonismo distingan los niveles por la luminosidad. El texto siempre va en tinta y cumple WCAG AA. Las definiciones siguen la tabla de SOURCES.md.',
    'brand.sources.col.sample': 'Muestra',
    'brand.sources.col.glyph': 'Símbolo',
    'brand.sources.col.color': 'Color (claro / oscuro)',
    'brand.sources.col.def': 'Definición',
    'brand.sources.glyph.h': 'Tres barras llenas',
    'brand.sources.glyph.m': 'Dos barras llenas',
    'brand.sources.glyph.l': 'Una barra llena',
    'brand.sources.glyph.u': 'Tres barras vacías, contorno discontinuo',
    'brand.sources.unrated.title':
      'En qué se diferencia Sin clasificar de Baja',
    'brand.sources.unrated.desc':
      'Baja es un juicio ya hecho: blogs personales, reproducciones y sitios sin responsable visible. Sin clasificar significa que la tabla aún no incluye ese sitio. Por ahora pesa como Baja, pero la página no debe etiquetarlo como Baja; por eso usa barras vacías y contorno discontinuo en lugar de una barra llena.',
    'brand.sources.score.title': 'Puntuación de fuentes',
    'brand.sources.score.desc':
      'El recuadro de resumen destaca la puntuación; la barra de al lado muestra la composición, y «Cómo se clasifican las fuentes» se despliega en una fila por nivel. Las reglas de cálculo y las advertencias van al final en letra pequeña.',
    'brand.sources.score.color':
      'La puntuación siempre va en tinta y no cambia de color por tramos. Resume una composición, y el rojo, ámbar y verde se leerían como un veredicto. Para saber de dónde sale el número, mira la barra.',
    'brand.sources.use.title': 'Uso',
    'brand.sources.use.1':
      'Lista de referencias: una etiqueta con contorno al inicio de cada nota.',
    'brand.sources.use.2':
      'Recuadro de resumen: cifras sin contorno junto a la barra; etiquetas con contorno en la leyenda.',
    'brand.sources.use.3':
      'Tarjeta flotante de la nota: la etiqueta pasa a la primera línea de la tarjeta y el título de la fuente queda entero.',
    'brand.sources.use.code.before':
      'Los tres usos llaman al mismo componente, ',
    'brand.sources.use.code.after': '; nunca escribas la etiqueta a mano.',
    'brand.sources.dont.title': 'No hagas esto',
    'brand.sources.dont.color.title': 'Solo color',
    'brand.sources.dont.color.desc':
      'Sin símbolo ni texto, quien tiene daltonismo no distingue los niveles.',
    'brand.sources.dont.traffic.title': 'Puntuación en semáforo',
    'brand.sources.dont.traffic.desc':
      'La puntuación resume una composición; colorearla se lee como un veredicto.',
    'brand.sources.dont.bare.title': 'Texto suelto pegado al título',
    'brand.sources.dont.bare.desc':
      'Renderiza el nivel con el componente para que la tarjeta flotante pueda moverlo.',
    'brand.sources.dont.alarm.title': 'Baja o Sin clasificar como alerta',
    'brand.sources.dont.alarm.desc':
      'Baja es un tipo de fuente y Sin clasificar aún no está evaluada; ninguna de las dos significa que el artículo esté mal.',

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      'Por debajo de 64 px, el azulejo en versión plana; las grandes superficies, para la pared de azulejos; el símbolo y el texto, siempre sobre fondo liso.',
    'brand.apps.web.title': 'Sitio web',
    'brand.apps.web.desc':
      'El azulejo de la cabecera mide solo 22 px, así que usa la versión plana. Las grandes superficies de la página de inicio son para la pared de azulejos; el título va sobre el papel, debajo de la pared, no encima de ella.',
    'brand.apps.web.home.label': 'Página de inicio',
    'brand.apps.web.home.text':
      'Pared de azulejos a todo el ancho, de una altura de aproximadamente un tercio de la primera pantalla; título y botón sobre el papel, debajo de la pared',
    'brand.apps.web.header.label': 'Cabecera, tamaño real',
    'brand.apps.web.header.text':
      'Altura de mayúsculas de la combinación: 13 px; azulejo de 22 px en versión plana; en modo oscuro, la versión plana oscura',
    'brand.apps.web.card.label': 'Tarjeta de artículo',
    'brand.apps.web.card.text':
      'Imagen de portada y franja genética, sin azulejo: primero van los colores del propio artículo',
    'brand.apps.share.title': 'Compartir',
    'brand.apps.share.desc':
      'En las imágenes para compartir, el azulejo debe ser lo bastante grande para que se vea la flor: altura de mayúsculas de la combinación de al menos 38 px y azulejo de 64 px o más, en versión renderizada.',
    'brand.apps.share.og.label': 'Imagen OG para compartir',
    'brand.apps.share.og.text':
      '1200 × 630, con la pared a sangre por el borde derecho',
    'brand.apps.share.spore.label': 'Publicación cuadrada para redes (espora)',
    'brand.apps.share.spore.text': '1080 × 1080, pared arriba, texto abajo',
    'brand.apps.devices.title': 'App y pestañas',
    'brand.apps.devices.desc':
      'El icono de la app es el azulejo entero, sin fondo añadido; las pestañas del navegador usan la versión congelada de 16 px.',
    'brand.apps.devices.appLight.alt': 'Icono de la app, claro',
    'brand.apps.devices.appDark.alt': 'Icono de la app, oscuro',
    'brand.apps.devices.homeLight': 'Pantalla de inicio, clara',
    'brand.apps.devices.homeDark': 'Pantalla de inicio, oscura',
    'brand.apps.devices.tabs.label': 'Pestañas y escala de iconos, tamaño real',
    'brand.apps.devices.tabs.text':
      '192 · 128 · 64 renderizada, 32 plana, 16 congelada',
    'brand.apps.print.title': 'Presentaciones e impresos',
    'brand.apps.print.desc':
      'Las portadas de presentación usan la pared como fondo, con el contenido sobre una tarjeta de papel; los adhesivos se cortan siguiendo el borde exterior del azulejo, con un margen blanco alrededor.',
    'brand.apps.print.slide.label': 'Portada de presentación',
    'brand.apps.print.stickerLight.alt': 'Adhesivo, claro',
    'brand.apps.print.stickerDark.alt': 'Adhesivo, oscuro',
    'brand.apps.print.sticker.label': 'Adhesivo',
    'brand.apps.print.sticker.text':
      'Troquelado siguiendo el borde del azulejo, margen blanco de 3 mm',

    // ── 11 Usage guidelines ──────────────────────────────────────
    'brand.use.lede':
      'El contenido está bajo CC BY-SA 4.0 y el código bajo MIT, y los recursos de identidad también son abiertos; para usar el nombre Taiwan.md hay que preguntar antes.',
    'brand.use.rights.title': 'Quién puede usar qué, y cómo',
    'brand.use.free.title': 'Sin preguntar',
    'brand.use.free.1':
      'Mencionar Taiwan.md en reportajes, reseñas, docencia o investigación',
    'brand.use.free.2':
      'Botones, insignias y diapositivas que enlacen a taiwan.md',
    'brand.use.free.3':
      'Usar sin cambios los archivos de la sección de descargas',
    'brand.use.free.4': 'Los iconos de línea (MIT)',
    'brand.use.credit.title': 'Citando la fuente',
    'brand.use.credit.1':
      'Forks que reutilicen la maquetación, los iconos o el método de generación de las filas de terreno',
    'brand.use.credit.2':
      'Escribir «Built on Taiwan.md» en el pie de página o en el README, con un enlace de vuelta',
    'brand.use.ask.title': 'Preguntar antes',
    'brand.use.ask.1': 'Sugerir carácter oficial, respaldo o colaboración',
    'brand.use.ask.2':
      'Productos, recaudación de fondos, campañas electorales o propaganda política',
    'brand.use.ask.3': 'Versiones modificadas que sigan llamándose Taiwan.md',
    'brand.use.ask.4':
      'Usar el generador de azulejos o las imágenes de azulejos fuera de Taiwan.md, incluidos los forks y los productos comerciales',
    'brand.use.ask.tile.before':
      'Generador de azulejos e imágenes de azulejos: contactar primero con el autor, Che-Yu Wu, en',
    'brand.use.ask.tile.after': '(licencia: docs/brand/tile/NOTICE.md).',
    'brand.use.ask.name': 'Nombre Taiwan.md y otros usos de la marca:',
    'brand.use.forkbar.title': 'Barra de atribución para forks',
    'brand.use.forkbar.desc':
      'Para los forks, en la parte superior de la página o en el pie. Para crear un símbolo propio con el generador de azulejos, hay que obtener antes el permiso del autor, Che-Yu Wu (cheyuwu.com).',
    'brand.use.forkbar.before': 'Japan.md se basa en',
    'brand.use.forkbar.after':
      'y su arquitectura de base de conocimiento de código abierto',
    'brand.use.misuse.title': 'Usos incorrectos',
    'brand.use.misuse.glaze.title': 'Esmaltes fuera de la paleta',
    'brand.use.misuse.glaze.desc':
      'Los esmaltes se eligen solo entre las dos variantes y los ocho esmaltes de la gramática.',
    'brand.use.misuse.stretch.title': 'Estirar o aplastar',
    'brand.use.misuse.stretch.desc': 'El azulejo es cuadrado.',
    'brand.use.misuse.rotate.title': 'Girar',
    'brand.use.misuse.rotate.desc': 'La isla tiene siempre el norte arriba.',
    'brand.use.misuse.dark.title': 'Variante clara sobre fondo oscuro',
    'brand.use.misuse.dark.desc':
      'El fondo verde botella del azulejo pierde su borde sobre fondo oscuro; ahí se usa la variante oscura.',
    'brand.use.misuse.flat.title': 'Versión plana en tamaños grandes',
    'brand.use.misuse.flat.desc':
      'La versión plana es solo para 32 px o menos; a partir de 64 px, la versión renderizada.',
    'brand.use.misuse.crop.title': 'Recortar las flores de las esquinas',
    'brand.use.misuse.crop.desc':
      'Cada esquina es un cuarto de flor; si se recortan, los azulejos ya no forman una pared.',
    'brand.use.misuse.flag.title': 'Una bandera nacional en lugar del símbolo',
    'brand.use.misuse.flag.desc':
      'Taiwan.md no es un gobierno ni un partido político.',
    'brand.use.misuse.photo.title': 'Directamente sobre una foto',
    'brand.use.misuse.photo.desc':
      'El azulejo va sobre fondo liso, con área de respeto alrededor.',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      'Los archivos que se entregan por defecto son los dos PNG «Símbolo, claro» y «Símbolo, oscuro». Los archivos vectoriales no tienen la textura del esmalte y son para impresión y corte.',
    'brand.downloads.render.title': 'Símbolo, versión renderizada',
    'brand.downloads.render.note':
      'Este juego se usa a partir de 64 px. PNG con fondo transparente.',
    'brand.downloads.render.light': 'Símbolo, claro {n}',
    'brand.downloads.render.dark': 'Símbolo, oscuro {n}',
    'brand.downloads.vector.title': 'Símbolo, vectorial',
    'brand.downloads.vector.note':
      'Para impresión y corte láser; sin textura de esmalte.',
    'brand.downloads.vector.light': 'Vectorial, claro',
    'brand.downloads.vector.dark': 'Vectorial, oscuro',
    'brand.downloads.vector.mono': 'Vectorial, monocromo',
    'brand.downloads.vector.wordmark': 'Logotipo',
    'brand.downloads.small.title': 'Tamaños pequeños',
    'brand.downloads.small.note':
      'Versión plana de 32 px, versión congelada de 16 px.',
    'brand.downloads.small.light': '{n} px, claro',
    'brand.downloads.small.dark': '{n} px, oscuro',
    'brand.downloads.wall.title': 'Pared de azulejos y color',
    'brand.downloads.wall.wall': 'Pared de azulejos 4800 × 1920',
    'brand.downloads.wall.glazeTokens': 'Tokens de esmalte',
    'brand.downloads.wall.uiTokens': 'Tokens de color de la interfaz',
    'brand.downloads.ridge.title': 'Filas de terreno',
    'brand.downloads.ridge.note':
      'Elemento gráfico para páginas de datos y de mapas. El símbolo Isla en filas de la v2 se ha retirado.',
    'brand.downloads.ridge.light': 'Filas de terreno, fondo claro',
    'brand.downloads.ridge.dark': 'Filas de terreno, fondo oscuro',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      'El símbolo pasa a ser un azulejo de mayólica: la isla principal de Taiwán engastada en el centro, un craquelado en tres colores y un cuarto de rosa en cada esquina. Se añaden las dos variantes de esmalte, la imagen principal variable y la pared de azulejos; los renderizados se cuecen de antemano antes de pasar a la página. Se retira el símbolo Isla en filas, que se conserva como elemento gráfico (filas de terreno).',
    'brand.colophon.v2_2':
      'Logotipo con la familia única Newsreader, subtítulo en chino con Source Han Sans, símbolo de {n} filas.',
    'brand.colophon.v2_0':
      'Símbolo Isla en filas, tokens de color en dos modos, iconos de línea, este manual.',
    'brand.colophon.v1_0':
      'El logo de la cabecera se extrae por primera vez como recurso entregable.',
    'brand.colophon.credits.before':
      'Método basado en el sistema de identidad de la base de conocimiento ICID de la NCKU y en el manual de marca CHEYUWU 2023. Investigación de diseño: ',
    'brand.colophon.credits.mid': '. Código fuente y licencias tipográficas: ',
    'brand.colophon.credits.end': '.',

    // ── Terms from data files ────────────────────────────────────
    'brand.data.role.tile-ground': 'Fondo de esmalte',
    'brand.data.role.tile-island': 'Cuerpo de la isla',
    'brand.data.role.tile-island2': 'Isla, segundo color',
    'brand.data.role.tile-petal': 'Pétalos',
    'brand.data.role.tile-petal2': 'Anillo exterior del centro',
    'brand.data.role.tile-core': 'Centro de la flor',
    'brand.data.role.tile-leaf': 'Hojas',
    'brand.data.role.tile-line': 'Líneas en relieve',
    'brand.data.corner.rose': 'rosa',
    'brand.data.corner.fan': 'abanico redondo',
    'brand.data.corner.round-petal': 'pétalo redondo',
    'brand.data.corner.cross-leaf': 'hojas en cruz',
    'brand.data.fill.two-tone': 'bicolor',
    'brand.data.fill.scale': 'escamas',
    'brand.data.fill.vein': 'venas',
    'brand.data.fill.crackle': 'craquelado',
    'brand.data.glaze.mark-light': 'Símbolo, claro',
    'brand.data.glaze.mark-dark': 'Símbolo, oscuro',
    'brand.data.glaze.magpie': 'Urraca azul',
    'brand.data.glaze.brick': 'Ladrillo rojo',
    'brand.data.glaze.bougainvillea': 'Buganvilla',
    'brand.data.glaze.acacia': 'Acacia',
    'brand.data.glaze.cream': 'Amarillo crema',
    'brand.data.glaze.chinaberry': 'Cinamomo',
    'brand.data.motif.history': 'Pergamino',
    'brand.data.motif.geography': 'Curvas de nivel (montaña)',
    'brand.data.motif.culture': 'Templo',
    'brand.data.motif.food': 'Piña, melocotón, plátano',
    'brand.data.motif.art': 'Paleta',
    'brand.data.motif.music': 'Yueqin (laúd luna)',
    'brand.data.motif.technology': 'Chip, orquídea mariposa',
    'brand.data.motif.nature': 'Lirio de Formosa',
    'brand.data.motif.people': 'Perfil en relieve',
    'brand.data.motif.society': 'Personas en círculo',
    'brand.data.motif.economy': 'Monedas antiguas',
    'brand.data.motif.lifestyle': 'Scooter',
    'brand.data.motif.politics': 'Urna',
    'brand.data.datacolor.formosan-green': 'Verde Formosa',
    'brand.data.datacolor.magpie-blue': 'Azul urraca',
    'brand.data.datacolor.bougainvillea': 'Buganvilla',
    'brand.data.datacolor.acacia-green': 'Verde acacia',
    'brand.data.datacolor.chinaberry-purple': 'Morado cinamomo',
    'brand.data.datacolor.brick-orange': 'Naranja ladrillo',
  },
} as const;
