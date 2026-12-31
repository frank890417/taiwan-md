/**
 * brand-ru.ts — /ru/brand: strings of the Identity Manual in Russian.
 * Same keys as brand-zh-TW.ts (canonical); loaded by src/i18n/brand.ts.
 *
 * Glossary (en → ru): majolica tiles майоликовая плитка · Identity Manual
 * руководство по фирменному стилю · mark знак · wordmark логотип · lockup
 * фирменный блок · key visual ключевой визуал · preset пресет · topic tiles
 * тематические плитки · corner flower угловой цветок · crackle кракле · crazing
 * сетка трещин · glaze глазурь · raised lines рельефные линии · Row Island Остров
 * из строк · terrain rows строки рельефа · gene strip генная полоса · seed зерно ·
 * Formosan Green тайваньский зелёный · Japanese colonial period период японского
 * колониального правления · Plate Илл. · works: <i>Myriad Tiles</i>, <i>Glazed Island
 * Chronicles</i> (both working titles, see docs/brand/tile/NOTICE.md).
 * Counts are written as «плиток: {n}» so that no plural form depends on {n}.
 * Values that go into alt / aria-label must not contain double quotes.
 */
export const brandRu = {
  ru: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': 'Руководство по фирменному стилю',
    'brand.meta.description':
      'Руководство по фирменному стилю Taiwan.md: главный остров Тайваня вписан в центр майоликовой плитки, в каждом углу по четверти цветка, и целым цветок становится, только когда плитки складываются в стену. Спецификации и файлы для загрузки: знак, логотип, цвет, шрифты, иконки, графические элементы, тематические плитки.',
    'brand.manualName': 'Руководство по фирменному стилю Taiwan.md',
    'brand.list.sep': ', ',
    'brand.plate': 'Илл. {n}',
    'brand.lockup.aria': 'Фирменный блок Taiwan.md: знак и логотип',
    'brand.spec.useIn': 'Где применять',
    'brand.spec.notIn': 'Где не применять',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      'Главный остров Тайваня вписан в центр майоликовой плитки, в каждом углу по четверти цветка. Плитки укладываются одна к другой, и только тогда цветы раскрываются целиком.',
    'brand.cover.wall.alt':
      'Стена из майоликовой плитки: {cols} × {rows}, всего плиток: {tiles}',
    'brand.cover.plate.caption':
      'Стена из майоликовой плитки {cols} × {rows}, плиток: {tiles}, узоров: {kinds}',
    'brand.cover.nav.aria': 'Разделы руководства',
    'brand.ch.origin': 'Истоки и концепция',
    'brand.ch.mark': 'Знак',
    'brand.ch.wordmark': 'Логотип',
    'brand.ch.color': 'Цвет',
    'brand.ch.type': 'Шрифты',
    'brand.ch.icons': 'Иконки',
    'brand.ch.graphics': 'Графические элементы',
    'brand.ch.categories': 'Тематические плитки',
    'brand.ch.layout': 'Вёрстка и тон',
    'brand.ch.sources': 'Уровни источников и оценка источников',
    'brand.ch.apps': 'Применение',
    'brand.ch.use': 'Правила использования',
    'brand.ch.downloads': 'Файлы',

    // ── 01 Origin and concept ────────────────────────────────────
    'brand.origin.lede.html':
      'Фирменный стиль Taiwan.md восходит к генеративному произведению <i>Myriad Tiles</i>, которое художник Che-Yu Wu создал совместно с Taiwan.md.',
    'brand.origin.panel.alt':
      'Myriad Tiles: шестнадцать майоликовых плиток, четыре на четыре, в восьми глазурях; в центре одной из плиток главный остров Тайваня',
    'brand.origin.panel.caption.html':
      '<i>Myriad Tiles</i>, 4 × 4. Фрагмент стены <i>Glazed Island Chronicles</i> размером {cols} × {rows}. Там, где плитки сходятся, угловые цветы складываются в целые.',
    'brand.origin.quote.source': 'Che-Yu Wu, интервью 4 декабря 2026 года',
    'brand.origin.quote.note':
      'Высказывания Che-Yu Wu приводятся в переводе с китайского.',
    'brand.origin.source':
      'Источник цитаты: Che-Yu Wu, интервью 4 декабря 2026 года',

    'brand.origin.work.title': 'Произведение',
    'brand.origin.work.desc':
      'Название, художник, версия и рамки использования.',
    'brand.origin.work.algorithm.term': 'Алгоритм',
    'brand.origin.work.algorithm.name.html':
      '<i>Myriad Tiles</i> (рабочее название)',
    'brand.origin.work.algorithm.desc':
      'Алгоритм, порождающий тайваньскую майоликовую плитку',
    'brand.origin.work.wall.term': 'Стена',
    'brand.origin.work.wall.name.html':
      '<i>Glazed Island Chronicles</i> (рабочее название)',
    'brand.origin.work.wall.desc.html':
      'Стена из майоликовой плитки, обожжённая с помощью <i>Myriad Tiles</i> для Taiwan.md',
    'brand.origin.work.artist.term': 'Художник',
    'brand.origin.work.artist.name': 'Che-Yu Wu',
    'brand.origin.work.artist.rest': ', в соавторстве с Taiwan.md',
    'brand.origin.work.version.term': 'Версия',
    'brand.origin.work.version.desc':
      'v1.0, первая концептуальная версия, 4 декабря 2026 года',
    'brand.origin.work.scope.term': 'Рамки использования',
    'brand.origin.work.scope.desc':
      'Свободное использование в пределах проекта Taiwan.md; за его пределами сначала свяжитесь с автором. Полный текст уведомления: ',
    'brand.origin.work.quote':
      'Мне кажется, это симбиоз, то есть это художественное произведение, которое мы создали вместе с Taiwan.md. Но поскольку оно полностью связано с моей художественной линией, я надеюсь, что люди заодно смогут узнать идеи и историю, которые стоят за всем этим визуальным образом.',

    'brand.origin.question.title': 'Всё началось с вопроса',
    'brand.origin.question.desc': 'С 10 ноября по 4 декабря 2026 года.',
    'brand.origin.question.p1.html':
      'Работа над <i>Myriad Tiles</i> началась с вопроса, заданного 10 ноября 2026 года: нельзя ли собрать ключевой визуал Taiwan.md из майоликовой плитки? Che-Yu Wu хотел, чтобы фирменный стиль стал своеобразнее, представлял Тайвань и распространялся на самые разные применения по всему сайту. В первой серии образцов знак стал одной плиткой, а главный остров Тайваня стал основным цветком в её центре.',
    'brand.origin.question.p2':
      'Меньше чем за месяц произведение сложилось через несколько решений. Ключевой визуал стал вариативной системой и порождается правилами, так же как производится майоликовая плитка. Материалом служит только майоликовая плитка Тайваня и периода японского колониального правления. Поверхность перешла от плоской заливки к глазури, появились фактура, рельеф и размытые переходы цвета, а насыщенность соответственно снизилась. Остались органичные дефекты, которые бывают при обычном обжиге. В первой версии дефектов было слишком много, и нынешняя мера установилась только после того, как их стало меньше.',

    'brand.origin.home.title': 'Плитка в старых домах',
    'brand.origin.home.desc': 'Воспоминания художника и его преподавание.',
    'brand.origin.home.p1':
      'В детстве Che-Yu Wu видел майоликовую плитку в старых домах бабушки по отцу и бабушки по матери, но тогда не обращал на неё особого внимания. Много лет спустя, когда неравнодушные люди одну за другой сохранили, разобрали и выставили эти плитки, он заново увидел их красоту: «Только когда кто-то специально всё это откурировал, я обнаружил красоту этого».',
    'brand.origin.home.oblique.alt':
      'Тот же фрагмент 4 × 4 под углом спереди: рельефные линии выступают, глазурь отражает свет',
    'brand.origin.home.oblique.caption':
      'Тот же фрагмент 4 × 4 под углом спереди: толщина рельефных линий и блики на глазури.',
    'brand.origin.home.p2':
      'Майоликовая плитка постоянно появляется и в его преподавании. Обучая p5.js, он говорит о ритме, который рождается из повторения, и о том, как цвета выстраиваются на экране в строки визуального стихотворения. В онлайн-курсе на платформе Hahow «Введение в креативное программирование интерактивного искусства», в разделе о «повторении», первым примером у него служит тайваньская майоликовая плитка.',
    'brand.origin.home.source':
      'Источник цитаты: Che-Yu Wu, интервью 4 декабря 2026 года. Курс: Hahow, «Введение в креативное программирование интерактивного искусства», 5-1 «Базовые циклы»',

    'brand.origin.algorithm.title': 'Алгоритм в плитке',
    'brand.origin.algorithm.desc.html':
      'Как произведение <i>Myriad Tiles</i> обжигает плитку.',
    'brand.origin.algorithm.p1':
      'По мнению Che-Yu Wu, майоликовая плитка — это алгоритм, давно существующий в человеческой эстетике. Правила идут первыми, и углы каждой плитки могут стыковаться: «Эти вещи как ни складывай, они всё равно могут образовать цельный узор». Поэтому майоликовая плитка находится на пересечении гуманитарного знания и искусства кода и смыкается в одну линию с его многолетними работами в генеративном искусстве.',
    'brand.origin.algorithm.p2.html':
      'Произведение <i>Myriad Tiles</i> переводит это ремесло в программу. В каждом из четырёх углов плитки по четверти цветка, и только когда плитки соединяются, цветы раскрываются целиком в месте стыка. Контур главного острова Тайваня и Центральный хребет рассчитаны по данным о высотах, цветы и листья порождаются правилами; ничего не нарисовано от руки и не скопировано с настоящей плитки. Узор в центре плитки, угловые цветы, глазури, а также пятнистость и затёки глазури при обжиге определяются правилами и зерном генератора. Одна и та же форма с другой глазурью даёт другую плитку.',
    'brand.origin.algorithm.junction.alt':
      'Место стыка четырёх плиток: четыре четверти цветка складываются в один розовый цветок',
    'brand.origin.algorithm.junction.caption':
      'Угол, где сходятся четыре плитки. На углу каждой плитки по четверти цветка, вместе они раскрываются в целый цветок.',

    'brand.origin.steps.title': 'Как обжигают плитку',
    'brand.origin.steps.desc':
      'Один и тот же фрагмент 2 × 2: шесть шагов от контурного рисунка до обжига.',
    'brand.origin.steps.intro.html':
      'Каждая плитка <i>Myriad Tiles</i> выходит с одной и той же производственной линии. Шесть изображений ниже показывают один и тот же фрагмент стены 2 × 2. Первые три шага — плоские текстуры, на последних трёх three.js рассчитывает рельефные линии, глазурь и следы обжига.',
    'brand.origin.steps.1.title': 'Контурный рисунок',
    'brand.origin.steps.1.text':
      'Программа выбирает узор для каждой плитки по её координатам на стене и добавляет угловые цветы там, где сходятся четыре плитки. Белые линии потом станут рельефными.',
    'brand.origin.steps.1.alt':
      'Белый контурный рисунок на тёмно-сером фоне: узоры четырёх плиток и контур Тайваня',
    'brand.origin.steps.2.title': 'Основные цвета',
    'brand.origin.steps.2.text':
      'Каждое цветовое поле заливается основным цветом своего набора глазурей; рельефные линии всегда молочно-белые.',
    'brand.origin.steps.2.alt':
      'Четыре плитки, залитые насыщенными основными цветами: винно-красным, молочно-белым, травянисто-зелёным',
    'brand.origin.steps.3.title': 'Приглушение',
    'brand.origin.steps.3.text':
      'Каждый цвет сдвигается на полпути к своему приглушённому образцу в цветовом пространстве OKLab (DULL = 0.5); светлота, хрома и цветовой тон интерполируются вместе.',
    'brand.origin.steps.3.alt':
      'Те же четыре плитки, цвета приглушены наполовину',
    'brand.origin.steps.4.title': 'Рельефные линии',
    'brand.origin.steps.4.text':
      'three.js приподнимает линии по контурному рисунку, рассчитывает нормали и оставляет швы между плитками. На этом этапе каждый цвет ещё лежит ровным однородным полем.',
    'brand.origin.steps.4.alt':
      'Четыре объёмные плитки: рельефные линии выступают, цветовые поля ровные и однородные',
    'brand.origin.steps.5.title': 'Глазурование',
    'brand.origin.steps.5.text':
      'У краёв рельефных линий глазурь истончается, в углублениях скапливается; у неё есть направление потёка, мелкое зерно, едва заметная сетка трещин и волнистость, как у апельсиновой корки.',
    'brand.origin.steps.5.alt':
      'Четыре плитки под глазурью: цвет с переходами по глубине и блеском',
    'brand.origin.steps.6.title': 'Обжиг',
    'brand.origin.steps.6.text':
      'В конце добавляются дефекты обычного обжига: рельефные линии разной толщины, цветная глазурь, слегка выходящая за линии, редкие железистые точки и лёгкое коробление поверхности плитки.',
    'brand.origin.steps.6.alt':
      'Четыре обожжённые плитки: рельефные линии слегка кривые, на глазури мелкие дефекты',

    'brand.origin.society.title': 'Разные плитки складываются в одну стену',
    'brand.origin.society.desc': 'Майоликовая плитка и тайваньское общество.',
    'brand.origin.society.p1':
      'Майоликовая плитка — важная часть культурной памяти Тайваня. Che-Yu Wu нравится то, как она складывается: цвет и облик у каждой плитки свои, и всё же вместе они образуют цельную и красивую стену.',
    'brand.origin.society.field.alt':
      'Сорок восемь плиток со стены Glazed Island Chronicles: восемь глазурей и разные узоры вместе, вид под углом спереди',
    'brand.origin.society.field.caption.html':
      'Фрагмент 8 × 6 стены <i>Glazed Island Chronicles</i>, вид под углом спереди.',
    'brand.origin.society.p2':
      'Он видит в этом облик тайваньского общества. Позиции и взгляды у людей разные, иногда они спорят, но в итоге из всего этого складывается добрая и человечная сторона, какой её видит мир и какой её помнят сами тайваньцы.',

    'brand.origin.flaws.title': 'Дефекты глазури',
    'brand.origin.flaws.desc': 'Неровности памяти и рост через исправление.',
    'brand.origin.flaws.p1':
      'На каждой плитке есть пятнистость и затёки глазури, оставленные обжигом; их количество задаётся зерном. Эти дефекты соответствуют положению базы знаний: разные сообщества смотрят на одно и то же событие со своих точек зрения, их мысли и чувства не всегда совпадают, а между источниками информации есть разрывы. Che-Yu Wu считает, что мелкие расхождения в памяти — это и есть естественное состояние реального мира, а дефекты и неоднозначность делают вещи объёмнее: «Поэтому нам тем более нужно сохранить эти объёмные точки зрения и грани».',
    'brand.origin.flaws.closeup.alt':
      'Глазурь крупным планом: тонкая сетка трещин на молочно-белой глазури, коричневая железистая точка и синяя глазурь, скопившаяся вдоль рельефной линии',
    'brand.origin.flaws.closeup.caption':
      'Глазурь крупным планом. Тонкая сетка трещин на молочно-белой глазури, коричневая железистая точка и синяя глазурь, сгустившаяся вдоль рельефных линий.',
    'brand.origin.flaws.p2':
      'Дефекты также фиксируют то, как работает Taiwan.md. Проект развивается итерациями, в цикле попыток, ошибок и исправлений, и точность постепенно растёт. Совершенного состояния не достичь никогда, но проект всё равно старается выстроить свои механизмы как можно полнее, чтобы в работе могло участвовать больше людей.',

    'brand.origin.concept.title': 'Первая концептуальная версия',
    'brand.origin.concept.desc':
      'Произведение, которое растёт и мутирует, и история его версий.',
    'brand.origin.concept.p1.html':
      'Сейчас на сайте работает первая концептуальная версия <i>Myriad Tiles</i>. Che-Yu Wu определяет границы произведения как все комбинации, которые способен породить алгоритм: «Всё, что лежит в пределах этого поля возможностей, — это и есть определение этого произведения». Он также задумал для него гены и эволюцию, чтобы майоликовая плитка как культурное ремесло обрела новую жизнь, продолжала расти и мутировать.',
    'brand.origin.concept.p2':
      'Несколько вопросов оставлены для следующей версии: как категория статьи, её ключевые слова, обновления в культуре и во времени могут соответствовать плитке и какому росту базы знаний соответствует процесс глазурования.',
    'brand.origin.concept.log.1.date': '10 ноября',
    'brand.origin.concept.log.1.text':
      'Образцы R1–R5. Знак — одна майоликовая плитка, остров — основной цветок этой плитки.',
    'brand.origin.concept.log.2.date': '3 декабря',
    'brand.origin.concept.log.2.text':
      'R6. Вариативный ключевой визуал, светлый и тёмный пресеты, стена из плитки 20 × 8, рендеринг глазури в three.js.',
    'brand.origin.concept.log.3.date': '4 декабря',
    'brand.origin.concept.log.3.text.html':
      'v1.0. Только плитка Тайваня и периода японского колониального правления, глазурь и сниженная насыщенность, дефекты обычного обжига, предварительный рендеринг, руководство по фирменному стилю v3. Произведения получили названия <i>Myriad Tiles</i> и <i>Glazed Island Chronicles</i>.',

    'brand.origin.memory.title': 'Одна плитка, одно воспоминание',
    'brand.origin.memory.desc.html':
      'Как растёт стена <i>Glazed Island Chronicles</i>.',
    'brand.origin.memory.p1.html':
      'Стена <i>Glazed Island Chronicles</i> растёт вместе с Taiwan.md. Чем больше людей приносят знания и общие воспоминания, тем больше материала у алгоритма и тем разнообразнее плитки, которые он обжигает. Сам процесс, в котором осколки разных цветов складываются в цельное изображение, уже несёт в себе черты кураторской работы.',
    'brand.origin.memory.quote':
      'Каждая из них представляет какое-то воспоминание, и когда воспоминания всех складываются вместе, получается стена майоликовой плитки нашей коллективной памяти.',

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      'Одна майоликовая плитка: главный остров Тайваня в центре, по четверти цветка в каждом углу.',
    'brand.mark.hero.light.alt':
      'Знак Taiwan.md из майоликовой плитки, вид под углом',
    'brand.mark.hero.dark.alt':
      'Знак Taiwan.md из майоликовой плитки, тёмный пресет, вид под углом',
    'brand.mark.hero.caption':
      'Знак, светлый пресет (в тёмном режиме заменяется тёмным пресетом)',
    'brand.mark.structure.title': 'Построение',
    'brand.mark.structure.desc':
      'Форма взята от цветной майоликовой плитки на стенах тайваньских жилых домов периода японского колониального правления.',
    'brand.mark.light.alt':
      'Знак Taiwan.md из майоликовой плитки, светлый пресет',
    'brand.mark.dark.alt':
      'Знак Taiwan.md из майоликовой плитки, тёмный пресет',
    'brand.mark.structure.shape.term': 'Форма',
    'brand.mark.structure.shape.desc':
      'Квадрат. Четыре угла симметричны, рельефные линии окружают цветовые поля; если сложить четыре плитки, угловые цветы соединятся в один.',
    'brand.mark.structure.island.term': 'Остров',
    'brand.mark.structure.island.desc':
      'Контур главного острова Тайваня, разбитый узором кракле на мелкие ячейки, в которых чередуются три цвета: светло-бежевый, сливочно-жёлтый и розовый.',
    'brand.mark.structure.corners.term': 'Углы',
    'brand.mark.structure.corners.desc':
      'В каждом углу четверть розы: два яруса лепестков, сердцевина и два листа.',
    'brand.mark.structure.lines.term': 'Рельефные линии',
    'brand.mark.structure.lines.desc':
      'Между всеми цветовыми полями проходят рельефные линии, глазурь заполняет ячейки, которые они окружают.',
    'brand.mark.structure.glaze.term': 'Глазурь',
    'brand.mark.structure.glaze.desc':
      'Глазурь утолщается у краёв рельефных линий, плоские участки слегка волнистые, есть немного дефектов обычного обжига. Волнистость и дефекты задаются координатами, поэтому одна и та же плитка при каждом рендеринге выглядит одинаково.',
    'brand.mark.structure.source.term': 'Исходный код',
    'brand.mark.sizes.title': 'Три размера',
    'brand.mark.sizes.desc':
      'Когда плитка становится слишком мелкой, чтобы различить глазурь и угловые цветы, переходите на плоскую версию; для 16 px отдельно зафиксирована своя версия.',
    'brand.mark.sizes.render.label': 'Рендер',
    'brand.mark.sizes.render.text': 'От 64 px, PNG с прозрачным фоном',
    'brand.mark.sizes.flat.label': 'Плоская',
    'brand.mark.sizes.flat.text':
      '20–63 px: только фон плитки и остров; остров увеличен и обведён розовым контуром',
    'brand.mark.sizes.px16.text':
      '19 px и меньше: фон плитки и остров, без обводки',
    'brand.mark.sizes.actual': 'Реальный размер 16 · 32 · 64 · 128',
    'brand.mark.versions.title': 'Цветовые версии',
    'brand.mark.versions.desc':
      'На светлом фоне используется плитка бутылочно-зелёного цвета, на тёмном фон плитки и остров меняются цветами.',
    'brand.mark.versions.light': 'Светлый пресет, светлый фон',
    'brand.mark.versions.dark': 'Тёмный пресет, тёмный фон',
    'brand.mark.versions.mono':
      'Одноцветная (вектор, для печати и одноцветных случаев)',
    'brand.mark.variable.title': 'Вариативный ключевой визуал',
    'brand.mark.variable.desc':
      'Знак — это набор правил. Сайт и приложение всегда используют два пресета; для мероприятий и презентаций можно породить собственные плитки по тем же правилам.',
    'brand.mark.variable.alt':
      'Двенадцать майоликовых плиток, порождённых по одним и тем же правилам',
    'brand.mark.variable.fixed.term': 'Неизменно',
    'brand.mark.variable.fixed.desc':
      'Квадрат, остров в центре, по четверти цветка в каждом углу, рельефные линии',
    'brand.mark.variable.vary.term': 'Изменяемо',
    'brand.mark.variable.vary.desc':
      'Глазури: {glazes} × угловые цветы: {corners} ({cornerNames}) × заполнение острова: {fills} ({fillNames}) × с листьями или без; всего комбинаций: {combos}',
    'brand.mark.variable.mark.term': 'Знак',
    'brand.mark.variable.mark.desc':
      'Угловые цветы-розы, остров с узором кракле, с листьями; глазурь из двух пресетов',

    // Names of the two presets (tile.json presets.*.name)
    'brand.preset.light': 'Светлый пресет',
    'brand.preset.dark': 'Тёмный пресет',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede':
      'Все девять букв набраны одним шрифтом, у .md меняется только цвет.',
    'brand.wordmark.guide.aria':
      'Базовая линия, высота строчных и высота прописных логотипа',
    'brand.wordmark.guide.cap': 'Высота прописных {n}',
    'brand.wordmark.guide.xh': 'Высота строчных {n}',
    'brand.wordmark.guide.base': 'Базовая линия 0',
    'brand.wordmark.glyphs.title': 'Начертания букв',
    'brand.wordmark.glyphs.font.term': 'Шрифт',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader, оптический размер 72, насыщенность 500 (OFL)',
    'brand.wordmark.glyphs.spacing.term': 'Интервалы',
    'brand.wordmark.glyphs.spacing.desc':
      'Трекинг всего слова уменьшен на {n}/1000 em, кернинг по встроенным парам шрифта',
    'brand.wordmark.glyphs.delivery.term': 'Передача',
    'brand.wordmark.glyphs.delivery.desc':
      'Всё переведено в векторные контуры, устанавливать шрифты получателю не нужно',
    'brand.wordmark.glyphs.note':
      'Newsreader — шрифт с засечками для чтения новостей, созданный Production Type для Google Fonts, с осью оптического размера. Логотип использует наибольший размер, 72, где контраст штрихов выразительнее, чем в текстовых размерах. Шрифт открытый, поэтому сайты-форки могут на законных основаниях воспроизвести собственный логотип.',
    'brand.wordmark.ratio.title': 'Пропорции',
    'brand.wordmark.ratio.desc':
      'Единица измерения — высота прописных X (высота буквы T), поэтому при любом масштабе пропорции не искажаются.',
    'brand.wordmark.ratio.markHeight.term': 'Высота знака',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X, по вертикали по центру высоты прописных',
    'brand.wordmark.ratio.gap.term': 'От знака до текста',
    'brand.wordmark.ratio.clear.term': 'Охранное поле',
    'brand.wordmark.ratio.clear.desc':
      '{n} X со всех сторон, внутри ничего не размещается',
    'brand.wordmark.ratio.zh.term': 'Китайский подзаголовок',
    'brand.wordmark.ratio.zh.desc':
      'Source Han Sans TC 500, кегль {size} X, трекинг 0.14 em, базовая линия на {base} X ниже базовой линии слова Taiwan, левый край выровнен по видимому краю буквы T',
    'brand.wordmark.ratio.min.term': 'Минимум',
    'brand.wordmark.ratio.min.desc':
      'Высота прописных в блоке {cap} px (весь блок около {px} px в высоту); при меньшем размере только знак',
    'brand.wordmark.lockups.title': 'Фирменные блоки',
    'brand.wordmark.lockups.desc':
      'Китайский подзаголовок используется там, где читатели могут не знать Taiwan.md.',

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      'Интерфейс построен на туши и бумаге, тайваньский зелёный только как акцент; у майоликовой плитки свой набор цветов глазури.',
    'brand.color.primary.title': 'Основные цвета',
    'brand.color.darkValue': 'Тёмный',
    'brand.color.token.paper.name': 'Бумага',
    'brand.color.token.paper.use': 'Фон страницы',
    'brand.color.token.ink-1.name': 'Тушь Куросио',
    'brand.color.token.ink-1.use': 'Заголовки, основной текст, логотип',
    'brand.color.token.brand.name': 'Тайваньский зелёный',
    'brand.color.token.brand.use':
      '.md, ссылки, рамка фокуса, строка тропика Рака в строках рельефа',
    'brand.color.token.signal.name': 'Бугенвиллея',
    'brand.color.token.signal.use':
      'Одно место на странице: исправления, самое важное число',
    'brand.color.token.paper-2.name': 'Бумага 2',
    'brand.color.token.paper-2.use': 'Карточки, чередующиеся блоки',
    'brand.color.token.ink-2.name': 'Тушь 2',
    'brand.color.token.ink-2.use': 'Второстепенный текст, пояснения',
    'brand.color.token.ink-3.name': 'Тушь 3',
    'brand.color.token.ink-3.use': 'Подписи, отметки времени',
    'brand.color.token.line.name': 'Линия',
    'brand.color.token.line.use': 'Рамки, разделители',
    'brand.color.token.ok.name': 'Норма',
    'brand.color.token.ok.use': 'Пройдено, проверено',
    'brand.color.token.warn.name': 'Внимание',
    'brand.color.token.warn.use': 'Требует проверки, устарело',
    'brand.color.token.bad.name': 'Критично',
    'brand.color.token.bad.use': 'Сбой, битые ссылки',
    'brand.color.glaze.title': 'Цвета глазури',
    'brand.color.glaze.desc':
      'Только для майоликовой плитки. На светлом фоне светлый пресет, на тёмном тёмный; текст, кнопки и ссылки интерфейса цвета глазури не используют.',
    'brand.color.glaze.note':
      'Цвета глазури взяты из светлых и тёмных оттенков тайваньского зелёного и бугенвиллеи, к ним добавлены светло-бежевый и сливочно-жёлтый; хрома у них ниже, чем у палитры интерфейса, чтобы они выглядели как обожжённая глазурь. Назначение каждого цвета указано в',
    'brand.color.glaze.noteEnd': '.',
    'brand.color.glaze.contrast': 'Контраст фона плитки к фону страницы {n}:1',
    'brand.color.area.title': 'Площадь',
    'brand.color.area.desc':
      'Зелёный могут прочитать как цвет политической партии, и дело в площади. В интерфейсе тайваньский зелёный занимает не более 10% макета; майоликовая плитка используется как изображение, и цвета глазури не служат фоном интерфейса.',
    'brand.color.area.paper': 'Бумага {n}%',
    'brand.color.area.paper-2': 'Бумага 2 {n}%',
    'brand.color.area.ink-1': 'Тушь {n}%',
    'brand.color.area.brand': 'Зел. {n}%',
    'brand.color.area.note':
      'Тайваньский зелёный — это Formosan Green (Pantone 3295 C) из «Трёх цветов Тайваня» Министерства культуры, представленных в 2007 году Национальной ассоциацией культуры; это также цвет .md, который Taiwan.md использует с самого начала. Бугенвиллея — маджента из семейства тайваньского красного той же тройки цветов; этого цветового тона нет среди цветов распространённых политических партий.',
    'brand.color.secondary.title': 'Дополнительные цвета',
    'brand.color.secondary.desc':
      'Цвета статусов всегда сопровождаются иконкой и текстом и никогда не используются сами по себе.',
    'brand.color.contrast.title': 'Контраст',
    'brand.color.contrast.desc':
      'Порог — WCAG 4.5:1 для основного текста. Для полной проверки запустите',
    'brand.color.contrast.descEnd': '; оба режима проходят все проверки.',
    'brand.color.data.title': 'Цвета данных',
    'brand.color.data.desc':
      'Категориальные цвета идут в фиксированном порядке и не повторяются по кругу. На точечных диаграммах и картах всегда ставятся прямые подписи: при красно-зелёной цветовой слепоте сорочий синий и мелиевый фиолетовый неразличимы.',
    'brand.color.data.sequential': 'Последовательная шкала, 5 ступеней',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      'Все базовые шрифты открытые; на сайте taiwan.md дополнительно используются шрифты, предоставленные спонсором justfont.',
    'brand.type.base.title': 'Базовые шрифты',
    'brand.type.base.desc':
      'Лицензия SIL Open Font License, поэтому у сайтов-форков они есть без всякой настройки. Китайские иероглифы соответствуют стандартным начертаниям Министерства образования.',
    'brand.type.base.latin': 'Латинские заголовки, логотип',
    'brand.type.base.zhTitle': 'Китайские заголовки',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC / Source Han Serif TC · 600–900',
    'brand.type.base.sans': 'Интерфейс, основной текст, китайский подзаголовок',
    'brand.type.base.sans.font': 'Noto Sans TC / Source Han Sans TC · 400–700',
    'brand.type.base.mono': 'Цифры, сноски, код',
    'brand.type.web.title': 'Шрифты сайта',
    'brand.type.web.desc':
      'justfont — шрифтовой спонсор Taiwan.md; веб-лицензия действует только на домене taiwan.md. У каждого из этих шрифтов есть запасной базовый шрифт.',
    'brand.type.web.body': 'Основной текст · jf Jinxuan Latte',
    'brand.type.web.subhead': 'Подзаголовки · jf Lanyang Hei',
    'brand.type.web.quote': 'Цитаты · jf Lanyang Ming',
    'brand.type.web.headline': 'Заголовки статей · Rixing Song No. 2',

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      'Набор линейных иконок ({n}): толщина линии 1.75, плоские концы, острые углы; площади передаются линиями заполнения, без сплошной заливки.',
    'brand.icons.grammar.title': 'Грамматика',
    'brand.icons.grammar.aria': 'Схема сетки иконок',
    'brand.icons.grammar.grid.term': 'Сетка',
    'brand.icons.grammar.grid.desc':
      '24 единицы, изображение остаётся в центральных 20; координаты целые или с шагом .5.',
    'brand.icons.grammar.rows.term': 'Линии заполнения',
    'brand.icons.grammar.rows.desc':
      'Не больше двух, интервал не меньше 4 единиц; параллельные штрихи не ближе 3 единиц друг к другу.',
    'brand.icons.grammar.taiwan.term': 'Тайвань',
    'brand.icons.grammar.taiwan.desc':
      'island рассчитывается по береговой линии той же программой, что и знак.',
    'brand.icons.grammar.color.term': 'Цвет',
    'brand.icons.grammar.color.desc':
      'Всегда currentColor, следует за цветом текста.',
    'brand.icons.grammar.a11y.term': 'Доступность',
    'brand.icons.grammar.a11y.desc':
      'Декоративным иконкам ставится aria-hidden; aria-label только кнопкам, состоящим из одной иконки.',
    'brand.icons.grammar.names.term': 'Имена',
    'brand.icons.grammar.names.desc':
      'Одно английское слово строчными буквами; после публикации не переименовывается.',
    'brand.icons.group.category': 'Категории',
    'brand.icons.group.interface': 'Интерфейс',
    'brand.icons.group.content': 'Контент',
    'brand.icons.group.count': 'Иконок: {n}',
    'brand.icons.sizes.title': 'Размеры',
    'brand.icons.sizes.desc':
      'Эмодзи на сайте при сборке заменяются иконками, всего соответствий: {n}; комментарии читателей и флаги остаются как есть.',
    'brand.icons.size.16': 'Панель навигации, таблицы, метки',
    'brand.icons.size.20': 'В строке текста, кнопки',
    'brand.icons.size.24': 'Карточки, шаги',
    'brand.icons.size.32': 'Сетка категорий, рядом с заголовками',
    'brand.icons.size.48': 'Крупные заголовки, пустые состояния',
    // Icon names (iconGroups in src/icons/taiwan-icons.mjs)
    'brand.icons.label.island': 'Главный остров',
    'brand.icons.label.scroll': 'История',
    'brand.icons.label.contour': 'География',
    'brand.icons.label.temple': 'Культура',
    'brand.icons.label.bowl': 'Кулинария',
    'brand.icons.label.brush': 'Искусство',
    'brand.icons.label.music': 'Музыка',
    'brand.icons.label.chip': 'Технологии',
    'brand.icons.label.leaf': 'Природа',
    'brand.icons.label.person': 'Личности',
    'brand.icons.label.community': 'Общество',
    'brand.icons.label.coins': 'Экономика',
    'brand.icons.label.scooter': 'Образ жизни',
    'brand.icons.label.ballot': 'Политика',
    'brand.icons.label.search': 'Поиск',
    'brand.icons.label.arrow': 'Перейти',
    'brand.icons.label.arrow-up': 'Вверх',
    'brand.icons.label.arrow-down': 'Вниз',
    'brand.icons.label.chevron': 'Следующий',
    'brand.icons.label.chevron-left': 'Предыдущий',
    'brand.icons.label.chevron-down': 'Развернуть',
    'brand.icons.label.chevron-up': 'Свернуть',
    'brand.icons.label.external': 'Внешняя ссылка',
    'brand.icons.label.menu': 'Меню',
    'brand.icons.label.check': 'Готово',
    'brand.icons.label.close': 'Закрыть',
    'brand.icons.label.alert': 'Внимание',
    'brand.icons.label.info': 'Пояснение',
    'brand.icons.label.question': 'Вопрос',
    'brand.icons.label.ban': 'Запрещено',
    'brand.icons.label.clock': 'Время',
    'brand.icons.label.calendar': 'Дата',
    'brand.icons.label.id': 'Удостоверение',
    'brand.icons.label.link': 'Ссылка',
    'brand.icons.label.refresh': 'Обновить',
    'brand.icons.label.copy': 'Копировать',
    'brand.icons.label.share': 'Поделиться',
    'brand.icons.label.download': 'Скачать',
    'brand.icons.label.eye': 'Просмотр',
    'brand.icons.label.pin': 'Место',
    'brand.icons.label.flag': 'Отметка',
    'brand.icons.label.mail': 'Письмо',
    'brand.icons.label.comment': 'Комментарий',
    'brand.icons.label.language': 'Язык',
    'brand.icons.label.globe': 'Мир',
    'brand.icons.label.home': 'Главная',
    'brand.icons.label.pen': 'Написать',
    'brand.icons.label.clip': 'Вложение',
    'brand.icons.label.save': 'Сохранить',
    'brand.icons.label.code': 'Код',
    'brand.icons.label.branch': 'Ветка',
    'brand.icons.label.commit': 'Коммит',
    'brand.icons.label.play': 'Воспроизвести',
    'brand.icons.label.pause': 'Пауза',
    'brand.icons.label.stop': 'Стоп',
    'brand.icons.label.volume': 'Читать вслух',
    'brand.icons.label.type': 'Размер текста',
    'brand.icons.label.sun': 'Светлая тема',
    'brand.icons.label.moon': 'Тёмная тема',
    'brand.icons.label.book': 'Книга',
    'brand.icons.label.archive': 'Документ',
    'brand.icons.label.news': 'Репортаж',
    'brand.icons.label.chart': 'Данные',
    'brand.icons.label.map': 'Карта',
    'brand.icons.label.mountain': 'Гора',
    'brand.icons.label.wave': 'Море',
    'brand.icons.label.seed': 'Росток',
    'brand.icons.label.city': 'Город',
    'brand.icons.label.civic': 'Общественное учреждение',
    'brand.icons.label.train': 'Транспорт',
    'brand.icons.label.lantern': 'Фонарь',
    'brand.icons.label.camera': 'Изображение',
    'brand.icons.label.screen': 'Экран',
    'brand.icons.label.mic': 'Микрофон',
    'brand.icons.label.headphones': 'Звук',
    'brand.icons.label.art': 'Палитра',
    'brand.icons.label.cap': 'Учёба',
    'brand.icons.label.briefcase': 'Работа',
    'brand.icons.label.medical': 'Медицина',
    'brand.icons.label.balance': 'Сравнение',
    'brand.icons.label.heart': 'Избранное',
    'brand.icons.label.trophy': 'Достижение',
    'brand.icons.label.spark': 'Акцент',
    'brand.icons.label.shield': 'Защита',
    'brand.icons.label.tool': 'Инструмент',
    'brand.icons.label.network': 'Сеть',
    'brand.icons.label.dna': 'Организм',
    'brand.icons.label.bug': 'Сообщить об ошибке',
    'brand.icons.label.door': 'Вход',
    'brand.icons.label.dice': 'Случайное',
    'brand.icons.label.plug': 'Подключение',
    'brand.icons.label.antenna': 'Сигнал',
    'brand.icons.label.flame': 'Популярное',
    'brand.icons.label.brain': 'Сознание',
    'brand.icons.label.bone': 'Скелет',
    'brand.icons.label.lungs': 'Дыхание',
    'brand.icons.label.petri': 'Культивирование',

    // ── 07 Graphic elements ──────────────────────────────────────
    'brand.graphics.lede':
      'Майоликовые плитки, одна к другой, складываются в стену; строки рельефа главного острова и генные полосы статей — два других графических элемента.',
    'brand.graphics.wall.title': 'Стена из плитки',
    'brand.graphics.wall.desc':
      'Углы четырёх плиток в месте стыка складываются в цветок. Плитка-знак вмешана в стену и подчиняется тем же правилам, что и остальные.',
    'brand.graphics.wall.alt': 'Стена из майоликовой плитки {cols} × {rows}',
    'brand.graphics.wall.spec.term': 'Параметры',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}, плиток: {tiles}, узоров: {kinds}',
    'brand.graphics.wall.useIn':
      'Крупные плоскости на главной странице и страницах категорий, обложки презентаций, задники мероприятий',
    'brand.graphics.wall.notIn':
      'Основной текст статей; также не уменьшать настолько, что отдельные плитки перестают различаться',
    'brand.graphics.close.alt': 'Стена из майоликовой плитки вблизи',
    'brand.graphics.close.caption':
      'Стена из плитки вблизи: углы четырёх плиток в месте стыка складываются в цветок',
    'brand.graphics.mold.title': 'Одна форма, разные глазури',
    'brand.graphics.mold.desc':
      'Одна и та же форма с другой глазурью даёт другую плитку.',
    'brand.graphics.mold.alt': 'Одна и та же форма в восьми глазурях',
    'brand.graphics.macro.alt': 'Глазурь майоликовой плитки вблизи',
    'brand.graphics.macro.caption':
      'После обжига: глазурь утолщается у краёв рельефных линий, плоские участки волнистые, есть немного дефектов обычного обжига',
    'brand.graphics.ridge.title': 'Строки рельефа',
    'brand.graphics.ridge.desc':
      'Главный остров Тайваня разрезан на строки (их {n}), поднятые по реальным высотам; строка на тропике Рака окрашена тайваньским зелёным.',
    'brand.graphics.ridge.history':
      'Знак v2 «Остров из строк» — это та же графика, положенная плашмя. Начиная с v3 знаком всегда служит майоликовая плитка, а «Остров из строк» используется только как графика.',
    'brand.graphics.ridge.flat.aria': 'Знак Taiwan.md: Остров из строк',
    'brand.graphics.ridge.raised.aria':
      'Строки рельефа: главный остров Тайваня, строк: {n}, подняты по реальным высотам',
    'brand.graphics.ridge.flat.label': 'Плашмя',
    'brand.graphics.ridge.flat.text': 'Остров из строк, строк: {n}',
    'brand.graphics.ridge.raised.label': 'С подъёмом',
    'brand.graphics.ridge.raised.text':
      'Строки рельефа, строк: {n}, высота каждой точки взята из реальных высотных данных',
    'brand.graphics.ridge.useIn':
      'Страницы данных и карт, места, где речь идёт о рельефе Тайваня',
    'brand.graphics.ridge.notIn':
      'Основной текст статей; также не использовать как фоновый узор на всю поверхность',
    'brand.graphics.ridge.lift.term': 'Подъём',
    'brand.graphics.ridge.lift.desc': 'Высшая точка не выше 15% высоты макета',
    'brand.graphics.genes.title': 'Генная полоса',
    'brand.graphics.genes.desc':
      'Из обложки карточки статьи берётся один ряд пикселей и растягивается в цветовую полосу; все цвета берутся из самой статьи. Идея взята из генной полосы в руководстве по стилю CHEYUWU 2023.',
    'brand.graphics.genes.owl': 'Желтоногий рыбный филин',
    'brand.graphics.genes.taiwania': 'Небесный меч реки Даань',
    'brand.graphics.genes.typhoon': 'Тайфуны',
    'brand.graphics.genes.nightMarket': 'Культура ночных рынков',
    'brand.graphics.genes.soySauce': 'Тайваньский соевый соус',
    'brand.graphics.genes.breakfast': 'Тайваньская культура завтрака',

    // ── 08 Topic tiles ───────────────────────────────────────────
    'brand.categories.lede':
      'Для каждой из тринадцати основных тем обожжена своя плитка. В центре плитки мотив её темы, углы и края такие же, как у плиток стены, поэтому, если сложить тринадцать плиток вместе, угловые цветы всё так же раскроются целиком.',
    'brand.categories.set.title': 'Тринадцать плиток',
    'brand.categories.set.redrawn':
      'Уже перерисованы в манере настоящей майоликовой плитки: {names}. Плитки с пометкой «Первый круг» (их {n}) будут перерисованы так же.',
    'brand.categories.set.all':
      'Все тринадцать нарисованы в манере настоящей майоликовой плитки: предметы крупные и перекрывают друг друга, каждое цветовое поле окружено рельефными линиями.',
    'brand.categories.firstRound': 'Первый круг',
    'brand.categories.tile.alt':
      'Тематическая плитка «{name}»: {motif}, глазурь «{glaze}»',
    'brand.categories.tile.meta': '{motif} · {glaze}',
    'brand.categories.method.title': 'Метод рисования',
    'brand.categories.method.desc':
      'По образцу майоликовой плитки, продававшейся на Тайване в период японского колониального правления; сначала смотреть на настоящую плитку, потом рисовать.',
    'brand.categories.method.rule.1':
      'Сначала найти реальный образец: если сюжет встречался на настоящей плитке, следовать её композиции и манере; для сюжетов, которых на настоящей плитке не было (например, технологии или политика), сюжет сохраняется из первого круга, а рисуется тем же методом.',
    'brand.categories.method.rule.2':
      'Предметы рисуются крупно и перекрывают друг друга, а не висят по отдельности на фоне.',
    'brand.categories.method.rule.3':
      'Внутри форм есть переходы и фактура: персик переходит от румяно-красного к бледно-зелёному, каждая ячейка ананаса получает один мазок яркой глазури.',
    'brand.categories.method.rule.4':
      'Листья наполовину тёмные, наполовину светлые, их разделяет центральная жилка.',
    'brand.categories.method.rule.5':
      'Каждое цветовое поле окружено рельефными линиями. Толщин у линий только две: внешний контур такой же толщины, как у угловых цветов, внутренние границы на ступень тоньше; предмет на переднем плане перекрывает рельефные линии того, что позади.',
    'brand.categories.method.rule.6':
      'Детали передаются цветовыми полями, а не тонкими линиями: прожилки на лепестках, краски, бусины, узлы — всё это отдельные участки глазури.',
    'brand.categories.method.center.term': 'Центр плитки',
    'brand.categories.method.center.desc':
      'Одна тема на плитку. Мотив рисуется в пределах крестообразной области (углы оставлены для угловых цветов, середины сторон для бутонов), а его центр тяжести не дальше 2% от центра плитки по вертикали и горизонтали',
    'brand.categories.method.glaze.term': 'Глазурь',
    'brand.categories.method.glaze.desc':
      'Пока шесть глазурей: «Акация» для географии и природы, «Красный кирпич» для истории и политики, «Голубая сорока» для общества и личностей, «Сливочно-жёлтый» для кулинарии и образа жизни, «Бугенвиллея» для искусства, музыки и культуры, «Мелия» для экономики и технологий. Распределение ещё не окончательное',
    'brand.categories.method.useIn':
      'Тринадцать основных тем на главной странице (вёрстка ещё в пробе)',
    'brand.categories.method.details.term': 'Подробности',
    'brand.categories.method.details.desc':
      ': принципы рисования и накопленный опыт, включая инструмент проверки центра тяжести',

    // ── 09 Layout and voice ──────────────────────────────────────
    'brand.layout.lede':
      'Прямые углы, тонкие линии, свободное пространство; говорить так, будто рассказываешь другу о Тайване.',
    'brand.layout.measure.title': 'Ширина набора',
    'brand.layout.measure.desc': 'Значения указаны в',
    'brand.layout.measure.descEnd': '.',
    'brand.layout.measure.prose': 'Главная, «О проекте», дневник',
    'brand.layout.measure.article': 'Статьи в две колонки',
    'brand.layout.measure.wide': 'Списки, данные, хронология',
    'brand.layout.spacing.term': 'Отступы',
    'brand.layout.spacing.desc': 'Пять ступеней: 1.5 / 2 / 2.5 / 3 / 4 rem',
    'brand.layout.radius.term': 'Скругление углов',
    'brand.layout.radius.desc':
      'У знака и строк прямые углы; карточки 8 px; метки 16 px; у фотографий без скругления',
    'brand.layout.shadow.term': 'Тени',
    'brand.layout.shadow.desc':
      'Только у меню и всплывающих окон поверх контента; у карточек линия 1 px',
    'brand.layout.voice.title': 'Тон',
    'brand.layout.voice.desc':
      'Позиция допустима, но нужны доказательства. Сдержанность в письме описана в MANIFESTO §11.',
    'brand.layout.voice.yes': 'Так говорим',
    'brand.layout.voice.no': 'Так не говорим',
    'brand.layout.voice.yes.1':
      'В 1988 году фотограф, взвалив на плечи аппаратуру, пришёл на соляные поля Юньлиня.',
    'brand.layout.voice.no.1':
      'Добро пожаловать на прекрасный остров-сокровище Тайвань, давайте исследовать его вместе…',
    'brand.layout.voice.yes.2':
      'Паре желтоногих рыбных филинов нужно шесть километров горной речки, чтобы прокормиться.',
    'brand.layout.voice.no.2':
      'Мы постоянно совершенствуемся, чтобы создать лучшую экосистему знаний.',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      'Каждая ссылка получает уровень, каждая статья — оценку источников. Уровень обозначается сразу цветом, знаком и текстом, чтобы его можно было прочитать, даже если одного из трёх нет.',
    'brand.sources.grades.title': 'Четыре уровня',
    'brand.sources.grades.desc':
      'Одно семейство зелёного от тёмного к светлому, чтобы читатели с дальтонизмом различали уровни по яркости. Текст всегда цвета чернил и проходит WCAG AA. Определения следуют таблице в SOURCES.md.',
    'brand.sources.col.sample': 'Образец',
    'brand.sources.col.glyph': 'Знак',
    'brand.sources.col.color': 'Цвет (светлая / тёмная тема)',
    'brand.sources.col.def': 'Определение',
    'brand.sources.glyph.h': 'Три закрашенных столбика',
    'brand.sources.glyph.m': 'Два закрашенных столбика',
    'brand.sources.glyph.l': 'Один закрашенный столбик',
    'brand.sources.glyph.u': 'Три пустых столбика, пунктирная рамка',
    'brand.sources.unrated.title': 'Чем «Без оценки» отличается от «Низкий»',
    'brand.sources.unrated.desc':
      '«Низкий» — уже вынесенная оценка: личные блоги, перепечатки и сайты без видимого ответственного. «Без оценки» значит, что сайта пока нет в таблице. Пока он учитывается с весом «Низкий», но на странице его нельзя подписывать как «Низкий», поэтому вместо одного закрашенного столбика — пустые столбики и пунктирная рамка.',
    'brand.sources.score.title': 'Оценка источников',
    'brand.sources.score.desc':
      'В сводке главное — число оценки; полоса рядом показывает состав, а «Как оцениваются источники» раскрывается по строке на уровень. Правила подсчёта и оговорки идут в конце мелким шрифтом.',
    'brand.sources.score.color':
      'Оценка всегда цвета чернил и не меняет цвет по диапазонам. Это сводка состава, а красный, жёлтый и зелёный читались бы как приговор. Откуда взялось число, видно по полосе.',
    'brand.sources.use.title': 'Применение',
    'brand.sources.use.1':
      'Список источников: одна метка в рамке в начале каждой сноски.',
    'brand.sources.use.2':
      'Сводка: числа без рамки рядом с полосой, метки в рамке в пояснении.',
    'brand.sources.use.3':
      'Всплывающая карточка сноски: метка переходит в верхнюю строку карточки, заголовок источника остаётся целым.',
    'brand.sources.use.code.before': 'Все три места вызывают один компонент, ',
    'brand.sources.use.code.after': '; метку никогда не пишут вручную.',
    'brand.sources.dont.title': 'Так нельзя',
    'brand.sources.dont.color.title': 'Только цвет',
    'brand.sources.dont.color.desc':
      'Без знака и текста читатели с дальтонизмом не различат уровни.',
    'brand.sources.dont.traffic.title': 'Оценка цветами светофора',
    'brand.sources.dont.traffic.desc':
      'Оценка — сводка состава; окраска читается как приговор.',
    'brand.sources.dont.bare.title': 'Голый текст, прилипший к заголовку',
    'brand.sources.dont.bare.desc':
      'Выводите уровень компонентом, чтобы карточка могла его перенести.',
    'brand.sources.dont.alarm.title':
      '«Низкий» или «Без оценки» как предупреждение',
    'brand.sources.dont.alarm.desc':
      '«Низкий» — тип источника, «Без оценки» — ещё не проверено; ни то ни другое не значит, что статья ошибочна.',

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      'Плитка меньше 64 px — в плоской версии; крупные плоскости отданы стене из плитки; знак и текст всегда на однотонном фоне.',
    'brand.apps.web.title': 'Сайт',
    'brand.apps.web.desc':
      'Плитка в шапке сайта всего 22 px, поэтому она в плоской версии. Крупные плоскости главной страницы отданы стене из плитки; заголовок стоит на бумаге под стеной, а не поверх неё.',
    'brand.apps.web.home.label': 'Главная',
    'brand.apps.web.home.text':
      'Стена из плитки на всю ширину, высотой около трети первого экрана; заголовок и кнопка на бумаге под стеной',
    'brand.apps.web.header.label': 'Шапка, реальный размер',
    'brand.apps.web.header.text':
      'Высота прописных в блоке 13 px, плитка 22 px в плоской версии; в тёмном режиме тёмная плоская версия',
    'brand.apps.web.card.label': 'Карточка статьи',
    'brand.apps.web.card.text':
      'Обложка и генная полоса, без майоликовой плитки: собственные цвета статьи в приоритете',
    'brand.apps.share.title': 'Для соцсетей',
    'brand.apps.share.desc':
      'На картинке для соцсетей плитка должна быть достаточно крупной, чтобы различались цветы: высота прописных в блоке не меньше 38 px, плитка от 64 px, в рендер-версии.',
    'brand.apps.share.og.label': 'Картинка OG',
    'brand.apps.share.og.text': '1200 × 630, стена уходит под обрез справа',
    'brand.apps.share.spore.label': 'Квадратный пост (спора)',
    'brand.apps.share.spore.text': '1080 × 1080, стена сверху, текст снизу',
    'brand.apps.devices.title': 'Приложение и вкладки',
    'brand.apps.devices.desc':
      'Иконка приложения — это вся плитка целиком, без дополнительного фона; во вкладках браузера используется зафиксированная версия 16 px.',
    'brand.apps.devices.appLight.alt': 'Иконка приложения, светлая',
    'brand.apps.devices.appDark.alt': 'Иконка приложения, тёмная',
    'brand.apps.devices.homeLight': 'Главный экран, светлый',
    'brand.apps.devices.homeDark': 'Главный экран, тёмный',
    'brand.apps.devices.tabs.label':
      'Вкладки и ряд размеров иконки, реальный размер',
    'brand.apps.devices.tabs.text':
      '192 · 128 · 64 рендер, 32 плоская, 16 зафиксированная',
    'brand.apps.print.title': 'Презентации и печать',
    'brand.apps.print.desc':
      'На обложке презентации фоном служит стена, содержание размещается на бумажной карточке; наклейки вырезаются по внешнему краю плитки с белой каймой.',
    'brand.apps.print.slide.label': 'Обложка презентации',
    'brand.apps.print.stickerLight.alt': 'Наклейка, светлая',
    'brand.apps.print.stickerDark.alt': 'Наклейка, тёмная',
    'brand.apps.print.sticker.label': 'Наклейка',
    'brand.apps.print.sticker.text': 'Вырубка по краю плитки, белая кайма 3 мм',

    // ── 11 Usage guidelines ──────────────────────────────────────
    'brand.use.lede':
      'Контент распространяется по CC BY-SA 4.0, код по MIT, материалы фирменного стиля тоже открыты; на использование имени Taiwan.md нужно сначала спросить разрешение.',
    'brand.use.rights.title': 'Кто и как может использовать',
    'brand.use.free.title': 'Можно без запроса',
    'brand.use.free.1':
      'Упоминание Taiwan.md в журналистике, обзорах, преподавании и исследованиях',
    'brand.use.free.2':
      'Кнопки, значки и слайды презентаций со ссылкой на taiwan.md',
    'brand.use.free.3':
      'Использование файлов из раздела загрузок без изменений',
    'brand.use.free.4': 'Линейные иконки (MIT)',
    'brand.use.credit.title': 'С указанием источника',
    'brand.use.credit.1':
      'Сайты-форки, перенимающие вёрстку, иконки или способ построения строк рельефа',
    'brand.use.credit.2':
      'Написать «Built on Taiwan.md» в подвале сайта или в README со ссылкой обратно',
    'brand.use.ask.title': 'Сначала спросить',
    'brand.use.ask.1': 'Намёк на официальный статус, одобрение или партнёрство',
    'brand.use.ask.2':
      'Товары, сбор средств, предвыборная или политическая агитация',
    'brand.use.ask.3':
      'Изменённые версии, которые по-прежнему называются Taiwan.md',
    'brand.use.ask.4':
      'Использование генератора плитки или изображений плитки за пределами Taiwan.md, включая сайты-форки и коммерческие продукты',
    'brand.use.ask.tile.before':
      'Генератор плитки и изображения плитки: сначала свяжитесь с автором, Che-Yu Wu, через',
    'brand.use.ask.tile.after': '(лицензия: docs/brand/tile/NOTICE.md).',
    'brand.use.ask.name': 'Имя Taiwan.md и иное использование бренда:',
    'brand.use.forkbar.title': 'Строка атрибуции форка',
    'brand.use.forkbar.desc':
      'Для сайтов-форков, размещается в самом верху страницы или в подвале. Чтобы сделать собственный знак с помощью генератора плитки, сначала получите согласие автора, Che-Yu Wu (cheyuwu.com).',
    'brand.use.forkbar.before': 'Japan.md построен на',
    'brand.use.forkbar.after': '— открытой архитектуре базы знаний',
    'brand.use.misuse.title': 'Неправильное использование',
    'brand.use.misuse.glaze.title': 'Глазурь не из палитры',
    'brand.use.misuse.glaze.desc':
      'Глазури выбираются только из двух пресетов и восьми глазурей грамматики.',
    'brand.use.misuse.stretch.title': 'Растягивание или сжатие',
    'brand.use.misuse.stretch.desc': 'Майоликовая плитка квадратная.',
    'brand.use.misuse.rotate.title': 'Поворот',
    'brand.use.misuse.rotate.desc': 'У острова север всегда наверху.',
    'brand.use.misuse.dark.title': 'Светлый пресет на тёмном фоне',
    'brand.use.misuse.dark.desc':
      'Бутылочно-зелёный фон плитки теряет край на тёмном фоне; на тёмном фоне используйте тёмный пресет.',
    'brand.use.misuse.flat.title': 'Плоская версия в крупном размере',
    'brand.use.misuse.flat.desc':
      'Плоская версия только для 32 px и меньше; от 64 px используйте рендер-версию.',
    'brand.use.misuse.crop.title': 'Обрезка угловых цветов',
    'brand.use.misuse.crop.desc':
      'В каждом углу четверть цветка; если их обрезать, плитки не сложатся в стену.',
    'brand.use.misuse.flag.title': 'Государственный флаг вместо знака',
    'brand.use.misuse.flag.desc':
      'Taiwan.md не является ни правительством, ни политической партией.',
    'brand.use.misuse.photo.title': 'Прямо поверх фотографии',
    'brand.use.misuse.photo.desc':
      'Плитка ставится на однотонный фон, с охранным полем вокруг.',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      'По умолчанию передаются два PNG: «Знак, светлый» и «Знак, тёмный». Векторные файлы без фактуры глазури, они для печати и резки.',
    'brand.downloads.render.title': 'Знак, рендер',
    'brand.downloads.render.note':
      'Этот набор для размеров от 64 px; PNG с прозрачным фоном.',
    'brand.downloads.render.light': 'Знак, светлый {n}',
    'brand.downloads.render.dark': 'Знак, тёмный {n}',
    'brand.downloads.vector.title': 'Знак, вектор',
    'brand.downloads.vector.note':
      'Для печати и лазерной резки; без фактуры глазури.',
    'brand.downloads.vector.light': 'Вектор, светлый',
    'brand.downloads.vector.dark': 'Вектор, тёмный',
    'brand.downloads.vector.mono': 'Вектор, одноцветный',
    'brand.downloads.vector.wordmark': 'Логотип',
    'brand.downloads.small.title': 'Малые размеры',
    'brand.downloads.small.note':
      '32 px плоская версия, 16 px зафиксированная.',
    'brand.downloads.small.light': '{n} px, светлый',
    'brand.downloads.small.dark': '{n} px, тёмный',
    'brand.downloads.wall.title': 'Стена из плитки и цвет',
    'brand.downloads.wall.wall': 'Стена из плитки 4800 × 1920',
    'brand.downloads.wall.glazeTokens': 'Токены цветов глазури',
    'brand.downloads.wall.uiTokens': 'Токены цветов интерфейса',
    'brand.downloads.ridge.title': 'Строки рельефа',
    'brand.downloads.ridge.note':
      'Графический элемент для страниц данных и карт. Знак v2 «Остров из строк» снят с использования.',
    'brand.downloads.ridge.light': 'Строки рельефа, светлый фон',
    'brand.downloads.ridge.dark': 'Строки рельефа, тёмный фон',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      'Знак заменён майоликовой плиткой: главный остров Тайваня в центре, трёхцветный узор кракле, по четверти розы в каждом углу. Добавлены два пресета глазури, вариативный ключевой визуал и стена из плитки; рендеры обжигаются заранее и только потом попадают на страницу. Знак «Остров из строк» снят и оставлен как графический элемент (строки рельефа).',
    'brand.colophon.v2_2':
      'Логотип переведён на единое семейство Newsreader, китайский подзаголовок на Source Han Sans, знак на строки (их {n}).',
    'brand.colophon.v2_0':
      'Знак «Остров из строк», цветовые токены для двух режимов, линейные иконки, это руководство.',
    'brand.colophon.v1_0':
      'Логотип из шапки сайта впервые выделен в отдельный передаваемый файл.',
    'brand.colophon.credits.before':
      'Метод опирается на систему фирменного стиля базы знаний ICID Национального университета Чэнгун (NCKU) и руководство по стилю CHEYUWU 2023. Дизайн-исследование: ',
    'brand.colophon.credits.mid': '; исходный код и лицензии шрифтов: ',
    'brand.colophon.credits.end': '.',

    // ── Terms from data files (translated only when the Chinese source matches; see brand-zh-TW.ts header)
    'brand.data.role.tile-ground': 'Фон глазури',
    'brand.data.role.tile-island': 'Остров',
    'brand.data.role.tile-island2': 'Остров, второй цвет',
    'brand.data.role.tile-petal': 'Лепестки',
    'brand.data.role.tile-petal2': 'Внешнее кольцо сердцевины',
    'brand.data.role.tile-core': 'Сердцевина',
    'brand.data.role.tile-leaf': 'Листья',
    'brand.data.role.tile-line': 'Рельефные линии',
    'brand.data.corner.rose': 'роза',
    'brand.data.corner.fan': 'круглый веер',
    'brand.data.corner.round-petal': 'круглые лепестки',
    'brand.data.corner.cross-leaf': 'крест из листьев',
    'brand.data.fill.two-tone': 'два цвета',
    'brand.data.fill.scale': 'чешуя',
    'brand.data.fill.vein': 'жилки',
    'brand.data.fill.crackle': 'кракле',
    'brand.data.glaze.mark-light': 'Знак, светлый',
    'brand.data.glaze.mark-dark': 'Знак, тёмный',
    'brand.data.glaze.magpie': 'Голубая сорока',
    'brand.data.glaze.brick': 'Красный кирпич',
    'brand.data.glaze.bougainvillea': 'Бугенвиллея',
    'brand.data.glaze.acacia': 'Акация',
    'brand.data.glaze.cream': 'Сливочно-жёлтый',
    'brand.data.glaze.chinaberry': 'Мелия',
    'brand.data.motif.history': 'Свиток',
    'brand.data.motif.geography': 'Горизонтали (гора)',
    'brand.data.motif.culture': 'Храм',
    'brand.data.motif.food': 'Ананас, персик, банан',
    'brand.data.motif.art': 'Палитра',
    'brand.data.motif.music': 'Юэцинь (лунная лютня)',
    'brand.data.motif.technology': 'Чип, орхидея фаленопсис',
    'brand.data.motif.nature': 'Тайваньская лилия',
    'brand.data.motif.people': 'Профиль в рельефе',
    'brand.data.motif.society': 'Люди в кругу',
    'brand.data.motif.economy': 'Старинные монеты',
    'brand.data.motif.lifestyle': 'Скутер',
    'brand.data.motif.politics': 'Урна для голосования',
    'brand.data.datacolor.formosan-green': 'Тайваньский зелёный',
    'brand.data.datacolor.magpie-blue': 'Сорочий синий',
    'brand.data.datacolor.bougainvillea': 'Бугенвиллея',
    'brand.data.datacolor.acacia-green': 'Акациевый зелёный',
    'brand.data.datacolor.chinaberry-purple': 'Мелиевый фиолетовый',
    'brand.data.datacolor.brick-orange': 'Кирпично-оранжевый',
  },
} as const;
