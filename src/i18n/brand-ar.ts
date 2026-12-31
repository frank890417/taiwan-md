/**
 * brand-ar.ts — /ar/brand Identity Manual strings (Modern Standard Arabic).
 * Same keys as brand-zh-TW.ts (canonical); loaded by src/i18n/brand.ts.
 *
 * Glossary: 花磚 بلاط المايوليكا · 識別手冊 دليل الهوية البصرية · 標誌 الشعار ·
 * 標準字 الشعار النصي · 主題磚 بلاطات المواضيع · 角花 زهرة الزاوية ·
 * 冰裂 نقش التشقق · 開片 تشققات دقيقة · 釉 الطلاء (الزجاجي) · 凸線 الخطوط البارزة ·
 * 行島 جزيرة الصفوف · 地形行 صفوف التضاريس · 圖版 اللوحة · 燒製 الحرق ·
 * 瑕疵 العيوب · 日治時期 فترة الحكم الاستعماري الياباني ·
 * 《萬花磚》<i>Myriad Tiles</i> · 《島嶼釉記》<i>Glazed Island Chronicles</i>
 * (both working titles, see docs/brand/tile/NOTICE.md).
 * The page renders RTL. ‎ (LRM) appears only before a bare `.md`, so its
 * leading period does not jump to the other side of the letters.
 * Values that go into alt / aria-label must not contain double quotes.
 */
export const brandAr = {
  ar: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': 'دليل الهوية البصرية',
    'brand.meta.description':
      'دليل الهوية البصرية لـ Taiwan.md: جزيرة تايوان الرئيسية مرصَّعة في وسط بلاطة مايوليكا، وفي كل زاوية ربع زهرة لا تتفتح كاملة إلا حين تتجاور البلاطات لتشكّل جدارًا. مواصفات الشعار والشعار النصي والألوان والخطوط والأيقونات والعناصر الجرافيكية وبلاطات المواضيع، وملفات تنزيلها.',
    'brand.manualName': 'دليل الهوية البصرية لـ Taiwan.md',
    'brand.list.sep': '، ',
    'brand.plate': 'اللوحة {n}',
    'brand.lockup.aria': 'تركيبة شعار Taiwan.md وشعاره النصي',
    'brand.spec.useIn': 'يُستخدم في',
    'brand.spec.notIn': 'لا يُستخدم في',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      'جزيرة تايوان الرئيسية مرصَّعة في وسط بلاطة مايوليكا، وفي كل زاوية ربع زهرة؛ وحين تُرصف البلاطات واحدة بجانب أخرى، تتفتح الزهرة كاملة.',
    'brand.cover.wall.alt':
      'جدار من بلاط المايوليكا: {cols} × {rows}، وعدد البلاطات {tiles}',
    'brand.cover.plate.caption':
      'جدار من بلاط المايوليكا، {cols} × {rows}، وعدد البلاطات {tiles}، وعدد النقوش {kinds}',
    'brand.cover.nav.aria': 'فصول الدليل',
    'brand.ch.origin': 'الأصل والمفهوم',
    'brand.ch.mark': 'الشعار',
    'brand.ch.wordmark': 'الشعار النصي',
    'brand.ch.color': 'الألوان',
    'brand.ch.type': 'الخطوط',
    'brand.ch.icons': 'الأيقونات',
    'brand.ch.graphics': 'العناصر الجرافيكية',
    'brand.ch.categories': 'بلاطات المواضيع',
    'brand.ch.layout': 'التخطيط والنبرة',
    'brand.ch.sources': 'مستويات المصادر ومؤشر المصادر',
    'brand.ch.apps': 'التطبيقات',
    'brand.ch.use': 'إرشادات الاستخدام',
    'brand.ch.downloads': 'التنزيلات',

    // ── 01 Origin and Concept ────────────────────────────────────
    'brand.origin.lede.html':
      'تنبع هوية Taiwan.md من العمل الفني التوليدي <i>Myriad Tiles</i>، الذي أبدعه الفنان Che-Yu Wu وTaiwan.md معًا في شراكة تكافلية.',
    'brand.origin.panel.alt':
      'عمل Myriad Tiles: ست عشرة بلاطة مايوليكا في شبكة أربعة في أربعة، بثمانية ألوان من الطلاء. ومركز إحدى البلاطات هو جزيرة تايوان الرئيسية',
    'brand.origin.panel.caption.html':
      'عمل <i>Myriad Tiles</i>، 4 × 4. مقطع مأخوذ من جدار <i>Glazed Island Chronicles</i> بمقاس {cols} × {rows}. وحيث تلتقي البلاطات، تلتئم أزهار الزوايا في أزهار كاملة.',
    'brand.origin.quote.source': 'مقابلة مع Che-Yu Wu، 4 ديسمبر 2026',
    'brand.origin.quote.note': 'اقتباسات Che-Yu Wu مترجمة عن الصينية.',
    'brand.origin.source': 'مصدر الاقتباس: مقابلة مع Che-Yu Wu، 4 ديسمبر 2026',

    'brand.origin.work.title': 'العمل',
    'brand.origin.work.desc': 'العنوان والفنان والإصدار ونطاق الاستخدام.',
    'brand.origin.work.algorithm.term': 'الخوارزمية',
    'brand.origin.work.algorithm.name.html':
      '<i>Myriad Tiles</i> (العنوان الإنجليزي مؤقت)',
    'brand.origin.work.algorithm.desc':
      'خوارزمية تولّد بلاط المايوليكا التايواني',
    'brand.origin.work.wall.term': 'الجدار',
    'brand.origin.work.wall.name.html':
      '<i>Glazed Island Chronicles</i> (العنوان الإنجليزي مؤقت)',
    'brand.origin.work.wall.desc.html':
      'جدار بلاط المايوليكا الذي حُرق بواسطة <i>Myriad Tiles</i> من أجل Taiwan.md',
    'brand.origin.work.artist.term': 'الفنان',
    'brand.origin.work.artist.name': 'Che-Yu Wu',
    'brand.origin.work.artist.rest': '، في إبداع تكافلي مشترك مع Taiwan.md',
    'brand.origin.work.version.term': 'الإصدار',
    'brand.origin.work.version.desc':
      'v1.0، النسخة المفاهيمية الأولى، 4 ديسمبر 2026',
    'brand.origin.work.scope.term': 'نطاق الاستخدام',
    'brand.origin.work.scope.desc':
      'يُسمح باستخدامه بحرية ضمن مشروع Taiwan.md، أما أي استخدام خارج المشروع فيُرجى التواصل فيه مع المؤلف أولًا. الإشعار الكامل: ',
    'brand.origin.work.quote':
      'أظن أنه تكافل، أي أنه هذا العمل الفني الذي أبدعته أنا وTaiwan.md معًا. لكن لأنه متصل اتصالًا كاملًا بمساري الفني، آمل أن يتعرّف الناس أيضًا، في الوقت نفسه، على الأفكار والقصة الكامنة وراء هذه الهوية البصرية كلها.',

    'brand.origin.question.title': 'البداية سؤال',
    'brand.origin.question.desc': 'من 10 نوفمبر إلى 4 ديسمبر 2026.',
    'brand.origin.question.p1.html':
      'بدأ <i>Myriad Tiles</i> بسؤال طُرح في 10 نوفمبر 2026: هل يمكن أن تُبنى الصورة الرئيسية لـ Taiwan.md من بلاط المايوليكا بدلًا من ذلك؟ أراد Che-Yu Wu هوية أكثر تميزًا، قادرة على تمثيل تايوان، وقابلة للامتداد إلى كل أنواع الاستخدام في الموقع. وفي الدفعة الأولى من النماذج صار الشعار بلاطة مايوليكا واحدة، وجزيرة تايوان الرئيسية هي الزهرة الأساسية في مركزها.',
    'brand.origin.question.p2':
      'وفي أقل من شهر، اتخذ العمل شكله عبر بضعة خيارات. صارت الصورة الرئيسية نظامًا متغيرًا تولّده القواعد، كما يُنتَج بلاط المايوليكا. واقتصرت المصادر على البلاط من تايوان ومن فترة الحكم الاستعماري الياباني. وتحوّل سطح البلاطة من لون مسطح إلى طلاء زجاجي يُظهر الملمس والنتوء وانسياب الألوان، فخُفّض تشبّع الألوان تبعًا لذلك، وأُبقي على العيوب الطبيعية التي يخلّفها الحرق المعتاد. كانت العيوب في النسخة الأولى أكثر من اللازم، ولم يستقر التوازن الحالي إلا بعد تقليلها.',

    'brand.origin.home.title': 'البلاط في البيوت القديمة',
    'brand.origin.home.desc': 'ذكريات الفنان وتدريسه.',
    'brand.origin.home.p1':
      'رأى Che-Yu Wu في طفولته بلاط المايوليكا في البيتين القديمين لجدّته لأبيه وجدّته لأمه، لكنه لم يُعِره آنذاك اهتمامًا خاصًا. وبعد سنوات، حين أنقذ أناس مخلصون هذا البلاط وصنّفوه وعرضوه قطعةً قطعة، عاد فرأى جماله: «لم أكتشف جمال هذا الأمر إلا بعد أن تولّى أحدهم عن قصد تنظيم معرض له.»',
    'brand.origin.home.oblique.alt':
      'البلاطات نفسها 4 × 4 من زاوية مائلة من الأمام، تبرز فيها الخطوط وينعكس الضوء على الطلاء',
    'brand.origin.home.oblique.caption':
      'المقطع نفسه 4 × 4 من زاوية مائلة من الأمام: سماكة الخطوط البارزة وانعكاسات الضوء على الطلاء.',
    'brand.origin.home.p2':
      'وقد حضر بلاط المايوليكا في تدريسه أيضًا. فحين يدرّس p5.js يتحدث عن الإيقاع الذي يولّده التكرار، وعن الألوان وهي تنتظم على الشاشة كأبيات من الشعر البصري. وفي وحدة «التكرار» من دورته على منصة Hahow «مدخل إلى البرمجة الإبداعية للفن التفاعلي»، كان أول مثال قدّمه هو بلاط المايوليكا التايواني.',
    'brand.origin.home.source':
      'مصدر الاقتباس: مقابلة مع Che-Yu Wu، 4 ديسمبر 2026. الدورة: Hahow، «مدخل إلى البرمجة الإبداعية للفن التفاعلي»، 5-1 «الحلقات التكرارية الأساسية»',

    'brand.origin.algorithm.title': 'الخوارزمية في البلاطة',
    'brand.origin.algorithm.desc.html': 'كيف يحرق <i>Myriad Tiles</i> بلاطةً.',
    'brand.origin.algorithm.p1':
      'يرى Che-Yu Wu أن بلاط المايوليكا خوارزمية قائمة منذ زمن بعيد في الجماليات الإنسانية. فالقواعد تأتي أولًا، وزوايا كل بلاطة قابلة للالتقاء: «مهما ركّبتَ هذه الأشياء، فإنها تستطيع دائمًا أن تشكّل نقشًا كاملًا». ولذلك يقع بلاط المايوليكا عند ملتقى الإنسانيات وفن البرمجة، ويتصل بسنوات عمله الطويلة في الفن التوليدي في مسار واحد.',
    'brand.origin.algorithm.p2.html':
      'يكتب <i>Myriad Tiles</i> هذه الحرفة برنامجًا. تحمل كل بلاطة ربع زهرة في كل زاوية من زواياها الأربع، ولا تتفتح الأزهار كاملة عند نقاط الالتقاء إلا حين تتجاور البلاطات. ويُحسب محيط جزيرة تايوان الرئيسية وسلسلة الجبال المركزية من بيانات الارتفاع، وتتولد الأزهار والأوراق بالقواعد، فلا شيء مرسوم باليد أو منقول عن بلاط حقيقي. أما نقش المركز وأزهار الزوايا وألوان الطلاء، ومعها التبقّع وتجمّع الطلاء الناتجان عن الحرق، فتحددها القواعد والبذرة. والقالب نفسه بطلاء آخر يصنع بلاطة أخرى.',
    'brand.origin.algorithm.junction.alt':
      'حيث تلتقي أربع بلاطات، تلتئم أربعة أرباع زهرة في زهرة وردية واحدة',
    'brand.origin.algorithm.junction.caption':
      'الزاوية التي تلتقي عندها أربع بلاطات. تحمل كل بلاطة ربع زهرة عند زاويتها، فإذا تجاورت تفتّحت زهرة كاملة.',

    'brand.origin.steps.title': 'كيف تُحرق البلاطة',
    'brand.origin.steps.desc':
      'المقطع نفسه 2 × 2، في ست خطوات من الرسم الخطي إلى الحرق.',
    'brand.origin.steps.intro.html':
      'تخرج كل بلاطة في <i>Myriad Tiles</i> من خط الإنتاج نفسه. تُظهر الصور الست أدناه المقطع نفسه 2 × 2 من الجدار: الخطوات الثلاث الأولى خامات مسطحة، وفي الثلاث الأخيرة تُحسب الخطوط البارزة والطلاء وآثار الحرق في three.js.',
    'brand.origin.steps.1.title': 'الرسم الخطي',
    'brand.origin.steps.1.text':
      'يختار البرنامج نقش كل بلاطة وفق إحداثياتها على الجدار، ويضيف أزهار الزوايا حيث تلتقي أربع بلاطات. وتصير الخطوط البيضاء لاحقًا خطوطًا بارزة.',
    'brand.origin.steps.1.alt':
      'رسم خطي أبيض على أرضية رمادية داكنة: نقوش أربع بلاطات ومحيط جزيرة تايوان',
    'brand.origin.steps.2.title': 'الألوان الأساسية',
    'brand.origin.steps.2.text':
      'تُملأ كل مساحة لونية باللون الأساسي لمجموعة طلائها. والخطوط البارزة دائمًا بيضاء كريمية.',
    'brand.origin.steps.2.alt':
      'البلاطات الأربع مملوءة بألوان أساسية مشبعة: الأحمر النبيذي والأبيض الكريمي والأخضر العشبي',
    'brand.origin.steps.3.title': 'تخفيف الألوان',
    'brand.origin.steps.3.text':
      'يتحرك كل لون نصف المسافة نحو عيّنته المعتَّمة في فضاء الألوان OKLab (DULL = 0.5)، مع استيفاء السطوع والكروما والصبغة معًا.',
    'brand.origin.steps.3.alt':
      'البلاطات الأربع نفسها، وقد عُتّمت ألوانها إلى النصف',
    'brand.origin.steps.4.title': 'الخطوط البارزة',
    'brand.origin.steps.4.text':
      'ترفع three.js خطوط الرسم وتحسب المتجهات العمودية، وتترك فواصل بين البلاطات. وفي هذه المرحلة يبقى كل لون مساحة واحدة متجانسة.',
    'brand.origin.steps.4.alt':
      'أربع بلاطات بارزة، بخطوط ناتئة ومساحات لونية مسطحة متجانسة',
    'brand.origin.steps.5.title': 'التزجيج',
    'brand.origin.steps.5.text':
      'يرقّ الطلاء عند حواف الخطوط البارزة ويتجمّع في المواضع المنخفضة، وله اتجاه انسياب وحبيبات دقيقة وتشققات خفيفة وتموّج يشبه قشرة البرتقال.',
    'brand.origin.steps.5.alt':
      'البلاطات الأربع بعد التزجيج، بدرجات لونية متفاوتة ولمعان',
    'brand.origin.steps.6.title': 'بعد الحرق',
    'brand.origin.steps.6.text':
      'وأخيرًا تُضاف عيوب الحرق المعتاد: خطوط بارزة متفاوتة السماكة، وطلاء ملوّن يتجاوز الخطوط قليلًا، ونقاط حديد متفرقة، وتقوّس طفيف في سطح البلاطة.',
    'brand.origin.steps.6.alt':
      'البلاطات الأربع بعد الحرق، بخطوط بارزة مائلة قليلًا وعيوب صغيرة في الطلاء',

    'brand.origin.society.title': 'بلاطات مختلفة تصنع جدارًا واحدًا',
    'brand.origin.society.desc': 'بلاط المايوليكا والمجتمع التايواني.',
    'brand.origin.society.p1':
      'بلاط المايوليكا جزء مهم من الذاكرة الثقافية لتايوان. ويحب Che-Yu Wu طريقة تركيبه: لكل بلاطة لونها وهيئتها، ومع ذلك تجتمع في جدار مكتمل وجميل.',
    'brand.origin.society.field.alt':
      'ثمانٍ وأربعون بلاطة من جدار Glazed Island Chronicles، بثمانية ألوان من الطلاء ونقوش شتى، من زاوية مائلة من الأمام',
    'brand.origin.society.field.caption.html':
      'مقطع 8 × 6 من جدار <i>Glazed Island Chronicles</i>، من زاوية مائلة من الأمام.',
    'brand.origin.society.p2':
      'ويرى في ذلك صورة المجتمع التايواني. فالناس تختلف مواقفهم وأفكارهم، ويتجادلون أحيانًا، لكن ما يجتمع في النهاية يظل وجهًا طيبًا دافئًا، كما يراه العالم وكما يحفظه التايوانيون أنفسهم في ذاكرتهم.',

    'brand.origin.flaws.title': 'عيوب في الطلاء',
    'brand.origin.flaws.desc': 'تفاوت الذاكرة، والنمو عبر التصحيح.',
    'brand.origin.flaws.p1':
      'تحمل كل بلاطة ما يخلّفه الحرق من تبقّع وتجمّع للطلاء، بمقدار تحدده البذرة. وتقابل هذه العيوب حال قاعدة المعرفة: فالجماعات المختلفة ترى الحدث نفسه من زوايا نظرها الخاصة، ولا تتطابق آراؤها ومشاعرها دائمًا، وبين مصادر المعلومات فجوات أيضًا. ويرى Che-Yu Wu أن التفاوتات الدقيقة في الذاكرة هي ببساطة حال العالم الحقيقي، وأن العيوب والالتباس تجعل الأشياء أكثر تعددًا في أبعادها: «لذلك ينبغي لنا من باب أولى أن نُبقي على هذه الرؤى والأوجه المتعددة الأبعاد».',
    'brand.origin.flaws.closeup.alt':
      'لقطة قريبة للطلاء: تشققات دقيقة في طلاء أبيض كريمي، ونقطة حديد بنية، وطلاء أزرق متجمّع بعمق على امتداد خط بارز',
    'brand.origin.flaws.closeup.caption':
      'لقطة قريبة للطلاء. تشققات دقيقة في الطلاء الأبيض الكريمي، ونقطة حديد بنية، وطلاء أزرق يتجمّع أعمق على امتداد الخطوط البارزة.',
    'brand.origin.flaws.p2':
      'وتسجّل العيوب كذلك طريقة عمل Taiwan.md. فالمشروع يتطور في حلقة من المحاولة والخطأ والتصحيح، وتتحسن دقته خطوة بعد خطوة. لن تُبلَغ حالة الكمال أبدًا، ومع ذلك يبذل المشروع ما في وسعه ليصمّم آلياته على نحو مكتمل، حتى يشارك فيه مزيد من الناس.',

    'brand.origin.concept.title': 'النسخة المفاهيمية الأولى',
    'brand.origin.concept.desc': 'عمل ينمو ويتحوّر، وسجلّ إصداراته.',
    'brand.origin.concept.p1.html':
      'المتاح على الإنترنت الآن هو النسخة المفاهيمية الأولى من <i>Myriad Tiles</i>. وقد حدّد Che-Yu Wu نطاق العمل بكل التركيبات التي يمكن أن تنتجها الخوارزمية: «كل ما يقع داخل مجال الاحتمالات هذا هو تعريف هذا العمل». وتصوّر له كذلك جينات وتطورًا، كي يكتسب بلاط المايوليكا، بوصفه حرفة ثقافية، حياة جديدة ويواصل النمو والتحوّر.',
    'brand.origin.concept.p2':
      'تُركت بضعة أسئلة لتجيب عنها النسخة القادمة: كيف يمكن لتصنيف المقالة وكلماتها المفتاحية، وللتحولات في الثقافة والزمن، أن تقابل بلاطةً بعينها، وأي نوع من نمو قاعدة المعرفة تقابله عملية التزجيج.',
    'brand.origin.concept.log.1.date': '10 نوفمبر',
    'brand.origin.concept.log.1.text':
      'نماذج R1–R5. الشعار بلاطة مايوليكا واحدة، والجزيرة هي زهرتها الأساسية.',
    'brand.origin.concept.log.2.date': '3 ديسمبر',
    'brand.origin.concept.log.2.text':
      'R6. صورة رئيسية متغيرة، وإعدادان مسبقان فاتح وداكن، وجدار بلاط 20 × 8، وتصيير الطلاء في three.js.',
    'brand.origin.concept.log.3.date': '4 ديسمبر',
    'brand.origin.concept.log.3.text.html':
      'v1.0. المصادر مقصورة على بلاط تايوان وفترة الحكم الاستعماري الياباني، والطلاء الزجاجي مع خفض التشبّع، وعيوب الحرق المعتاد، والتصيير المسبق، ودليل الهوية البصرية v3. واستقرّ عنوانا العملين على <i>Myriad Tiles</i> و<i>Glazed Island Chronicles</i>.',

    'brand.origin.memory.title': 'بلاطة واحدة، ذكرى واحدة',
    'brand.origin.memory.desc.html':
      'كيف ينمو جدار <i>Glazed Island Chronicles</i>.',
    'brand.origin.memory.p1.html':
      'ينمو جدار <i>Glazed Island Chronicles</i> مع Taiwan.md. فكلما جاء مزيد من الناس بالمعرفة والذكريات المشتركة، ازدادت المادة المتاحة للخوارزمية، وتنوّعت البلاطات التي تحرقها. وعملية جمع شظايا مختلفة الألوان في صورة واحدة مكتملة هي في ذاتها ضرب من التنسيق الفني.',
    'brand.origin.memory.quote':
      'كل واحدة منها تمثّل ذاكرةً ما، وحين تجتمع ذكريات الجميع، يتشكّل جدار بلاط المايوليكا لذاكرتنا الجماعية.',

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      'بلاطة مايوليكا واحدة: جزيرة تايوان الرئيسية في الوسط، وفي كل زاوية ربع زهرة.',
    'brand.mark.hero.light.alt':
      'شعار Taiwan.md على هيئة بلاطة مايوليكا، من زاوية مائلة',
    'brand.mark.hero.dark.alt':
      'شعار Taiwan.md على هيئة بلاطة مايوليكا، الإعداد المسبق الداكن، من زاوية مائلة',
    'brand.mark.hero.caption':
      'الشعار، الإعداد المسبق الفاتح (يحل محله الإعداد المسبق الداكن في الوضع الداكن)',
    'brand.mark.structure.title': 'البنية',
    'brand.mark.structure.desc':
      'الشكل مستوحى من بلاط المايوليكا الملوّن على جدران البيوت التايوانية في فترة الحكم الاستعماري الياباني.',
    'brand.mark.light.alt':
      'شعار Taiwan.md على هيئة بلاطة مايوليكا، الإعداد المسبق الفاتح',
    'brand.mark.dark.alt':
      'شعار Taiwan.md على هيئة بلاطة مايوليكا، الإعداد المسبق الداكن',
    'brand.mark.structure.shape.term': 'الشكل',
    'brand.mark.structure.shape.desc':
      'مربع. الزوايا الأربع متناظرة، والخطوط البارزة تحيط بالمساحات اللونية؛ وحين تتجاور أربع بلاطات تلتئم أزهار زواياها في زهرة واحدة.',
    'brand.mark.structure.island.term': 'الجزيرة',
    'brand.mark.structure.island.desc':
      'محيط جزيرة تايوان الرئيسية، مقسّمًا إلى خلايا صغيرة بنقش التشقق، بثلاثة ألوان متناوبة: الأبيض العاجي والأصفر الكريمي والوردي.',
    'brand.mark.structure.corners.term': 'الزوايا',
    'brand.mark.structure.corners.desc':
      'ربع وردة في كل زاوية: طبقتان من البتلات، وقلب الزهرة، وورقتان.',
    'brand.mark.structure.lines.term': 'الخطوط البارزة',
    'brand.mark.structure.lines.desc':
      'بين كل المساحات اللونية خطوط بارزة، ويملأ الطلاء الخلايا التي تحيط بها.',
    'brand.mark.structure.glaze.term': 'الطلاء',
    'brand.mark.structure.glaze.desc':
      'يتجمّع الطلاء ويثخن عند حواف الخطوط البارزة، وفي المساحات المسطحة تموّج خفيف، مع قليل من عيوب الحرق المعتاد. وتحدد الإحداثياتُ التموّجَ والعيوب، فتُصيَّر البلاطة نفسها بالشكل نفسه في كل مرة.',
    'brand.mark.structure.source.term': 'الشيفرة المصدرية',
    'brand.mark.sizes.title': 'ثلاثة أحجام',
    'brand.mark.sizes.desc':
      'حين تصغر البلاطة إلى حد لا يظهر معه الطلاء ولا أزهار الزوايا، تُستخدم النسخة المسطحة؛ وللحجم 16 px نسخة مثبّتة مستقلة.',
    'brand.mark.sizes.render.label': 'النسخة المُصيَّرة',
    'brand.mark.sizes.render.text': '64 px فأكبر، PNG بخلفية شفافة',
    'brand.mark.sizes.flat.label': 'المسطحة',
    'brand.mark.sizes.flat.text':
      '20–63 px: أرضية البلاطة والجزيرة فقط، مع تكبير الجزيرة وإحاطتها بحدّ وردي',
    'brand.mark.sizes.px16.text':
      '19 px فأصغر: أرضية البلاطة والجزيرة، بلا حدّ',
    'brand.mark.sizes.actual': 'الحجم الفعلي 16 · 32 · 64 · 128',
    'brand.mark.versions.title': 'نسخ الألوان',
    'brand.mark.versions.desc':
      'على الخلفيات الفاتحة تُستخدم البلاطة بلون أخضر القوارير، وعلى الخلفيات الداكنة تتبادل الأرضية والجزيرة لونيهما.',
    'brand.mark.versions.light': 'الإعداد المسبق الفاتح على خلفية فاتحة',
    'brand.mark.versions.dark': 'الإعداد المسبق الداكن على خلفية داكنة',
    'brand.mark.versions.mono':
      'أحادي اللون (متجهي، للطباعة والاستخدامات أحادية اللون)',
    'brand.mark.variable.title': 'الصورة الرئيسية المتغيرة',
    'brand.mark.variable.desc':
      'الشعار مجموعة من القواعد. يستخدم الموقع والتطبيق دائمًا الإعدادين المسبقين، أما الفعاليات والعروض التقديمية فيمكنها أن تولّد بلاطاتها الخاصة من القواعد نفسها.',
    'brand.mark.variable.alt':
      'اثنتا عشرة بلاطة مايوليكا مولّدة من القواعد نفسها',
    'brand.mark.variable.fixed.term': 'ثابت',
    'brand.mark.variable.fixed.desc':
      'مربع، الجزيرة في الوسط، ربع زهرة في كل زاوية، خطوط بارزة',
    'brand.mark.variable.vary.term': 'متغيّر',
    'brand.mark.variable.vary.desc':
      'الطلاء: {glazes} × زهرة الزاوية: {corners} ({cornerNames}) × تقسيم الجزيرة: {fills} ({fillNames}) × بأوراق أو بدونها؛ عدد التركيبات الكلي {combos}',
    'brand.mark.variable.mark.term': 'الشعار',
    'brand.mark.variable.mark.desc':
      'أزهار زوايا على هيئة وردة، وجزيرة بنقش التشقق، مع الأوراق؛ والطلاء من الإعدادين المسبقين',

    'brand.preset.light': 'الإعداد المسبق الفاتح',
    'brand.preset.dark': 'الإعداد المسبق الداكن',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede': 'الحروف التسعة بخط واحد، ولا يتغير إلا لون ‎.md.',
    'brand.wordmark.guide.aria':
      'خط الأساس وارتفاع x وارتفاع الحرف الكبير في الشعار النصي',
    'brand.wordmark.guide.cap': 'ارتفاع الحرف الكبير {n}',
    'brand.wordmark.guide.xh': 'ارتفاع x {n}',
    'brand.wordmark.guide.base': 'خط الأساس 0',
    'brand.wordmark.glyphs.title': 'أشكال الحروف',
    'brand.wordmark.glyphs.font.term': 'الخط',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader، الحجم البصري 72، الوزن 500 (OFL)',
    'brand.wordmark.glyphs.spacing.term': 'التباعد',
    'brand.wordmark.glyphs.spacing.desc':
      'تضييق إجمالي بمقدار {n}/1000 em، مع أزواج تقارب الحروف المدمجة في الخط',
    'brand.wordmark.glyphs.delivery.term': 'التسليم',
    'brand.wordmark.glyphs.delivery.desc':
      'كل شيء محوّل إلى مخططات متجهية، فلا حاجة إلى تثبيت أي خط',
    'brand.wordmark.glyphs.note':
      'خط Newsreader خط مذيّل لقراءة الأخبار، صمّمته Production Type لصالح Google Fonts، وله محور للحجم البصري. يستخدم الشعار النصي أكبر حجم، 72، حيث التباين بين سماكات الخطوط أوضح منه في أحجام النص. ولأن الخط مفتوح المصدر، تستطيع المواقع المتفرعة أن تعيد صنع شعاراتها النصية بصورة قانونية.',
    'brand.wordmark.ratio.title': 'النِّسَب',
    'brand.wordmark.ratio.desc':
      'تُقاس بوحدة ارتفاع الحرف الكبير X (ارتفاع الحرف T)، فتبقى النسب سليمة مهما كُبّرت التركيبة أو صُغّرت.',
    'brand.wordmark.ratio.markHeight.term': 'ارتفاع الشعار',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X، في المنتصف عموديًا بالنسبة إلى ارتفاع الحرف الكبير',
    'brand.wordmark.ratio.gap.term': 'المسافة بين الشعار والنص',
    'brand.wordmark.ratio.clear.term': 'المساحة الخالية',
    'brand.wordmark.ratio.clear.desc':
      '{n} X من كل الجهات، لا يوضع فيها أي شيء',
    'brand.wordmark.ratio.zh.term': 'العنوان الفرعي الصيني',
    'brand.wordmark.ratio.zh.desc':
      'خط Source Han Sans TC بوزن 500، بحجم {size} X، وتباعد أحرف 0.14 em، وخط أساس يقع أسفل خط أساس كلمة Taiwan بمقدار {base} X، والحافة اليسرى محاذية لحافة الحبر في الحرف T',
    'brand.wordmark.ratio.min.term': 'الحد الأدنى',
    'brand.wordmark.ratio.min.desc':
      'ارتفاع الحرف الكبير في التركيبة {cap} px (نحو {px} px للتركيبة كاملة)؛ وفيما دون ذلك يُستخدم الشعار وحده',
    'brand.wordmark.lockups.title': 'التركيبات',
    'brand.wordmark.lockups.desc':
      'يُستخدم العنوان الفرعي الصيني حيث قد لا يعرف القراء Taiwan.md.',

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      'تعتمد الواجهة على الحبر والورق، ولا يأتي أخضر فورموزا إلا للإبراز؛ ولبلاط المايوليكا مجموعته الخاصة من ألوان الطلاء.',
    'brand.color.primary.title': 'الألوان الرئيسية',
    'brand.color.darkValue': 'داكن',
    'brand.color.token.paper.name': 'الورق',
    'brand.color.token.paper.use': 'خلفية الصفحة',
    'brand.color.token.ink-1.name': 'حبر كوروشيو',
    'brand.color.token.ink-1.use': 'العناوين والنص الأساسي والشعار النصي',
    'brand.color.token.brand.name': 'أخضر فورموزا',
    'brand.color.token.brand.use':
      'اللاحقة ‎.md، والروابط، وإطارات التركيز، وصفّ مدار السرطان في صفوف التضاريس',
    'brand.color.token.signal.name': 'الجهنمية',
    'brand.color.token.signal.use': 'مرة واحدة في الصفحة: التصحيحات، وأهم رقم',
    'brand.color.token.paper-2.name': 'الورق 2',
    'brand.color.token.paper-2.use': 'البطاقات، والأقسام المتناوبة',
    'brand.color.token.ink-2.name': 'الحبر 2',
    'brand.color.token.ink-2.use': 'النص الثانوي، والشروح',
    'brand.color.token.ink-3.name': 'الحبر 3',
    'brand.color.token.ink-3.use': 'التعليقات على الصور، والطوابع الزمنية',
    'brand.color.token.line.name': 'الخط',
    'brand.color.token.line.use': 'الإطارات، والفواصل',
    'brand.color.token.ok.name': 'سليم',
    'brand.color.token.ok.use': 'ناجح، تم التحقق منه',
    'brand.color.token.warn.name': 'تنبيه',
    'brand.color.token.warn.use': 'بانتظار التأكيد، قديم',
    'brand.color.token.bad.name': 'حرج',
    'brand.color.token.bad.use': 'فاشل، روابط معطلة',
    'brand.color.glaze.title': 'ألوان الطلاء',
    'brand.color.glaze.desc':
      'تُستخدم على بلاط المايوليكا فقط. الإعداد المسبق الفاتح على الخلفيات الفاتحة، والداكن على الخلفيات الداكنة؛ ولا تستخدم نصوص الواجهة وأزرارها وروابطها ألوان الطلاء.',
    'brand.color.glaze.note':
      'ألوان الطلاء مأخوذة من درجات فاتحة وداكنة لأخضر فورموزا والجهنمية، يضاف إليها الأبيض العاجي والأصفر الكريمي؛ وصفاؤها أقل من ألوان الواجهة، لتبدو كطلاء مُحرَق. واستخدام كل لون مدوَّن في',
    'brand.color.glaze.noteEnd': '.',
    'brand.color.glaze.contrast': 'تباين أرضية البلاطة مع خلفية الصفحة {n}:1',
    'brand.color.area.title': 'المساحة',
    'brand.color.area.desc':
      'قد يُقرأ اللون الأخضر لونًا لحزب سياسي، والسبب هو المساحة. في الواجهة لا يتجاوز أخضر فورموزا 10% من التخطيط؛ ويُستخدم بلاط المايوليكا صورةً، ولا تُفرش ألوان طلائه خلفيةً للواجهة.',
    'brand.color.area.paper': 'الورق {n}%',
    'brand.color.area.paper-2': 'الورق 2 {n}%',
    'brand.color.area.ink-1': 'الحبر {n}%',
    'brand.color.area.brand': 'الأخضر {n}%',
    'brand.color.area.note':
      'أخضر فورموزا هو اللون Formosan Green (Pantone 3295 C) من «ألوان تايوان الثلاثة» لوزارة الثقافة، الذي أعلنته الجمعية الوطنية للثقافة عام 2007، وهو أيضًا لون ‎.md الذي استخدمه Taiwan.md دائمًا. أما الجهنمية فهي لون أرجواني (ماجنتا) من عائلة أحمر تايوان في الألوان الثلاثة نفسها، وهي صبغة لا يستخدمها أيٌّ من ألوان الأحزاب السياسية الشائعة.',
    'brand.color.secondary.title': 'الألوان المساعدة',
    'brand.color.secondary.desc':
      'ترافق ألوانَ الحالة دائمًا أيقونةٌ ونص، ولا يُعتمد على اللون وحده.',
    'brand.color.contrast.title': 'التباين',
    'brand.color.contrast.desc':
      'العتبة هي 4.5:1 وفق WCAG للنص الأساسي. وللتحقق الكامل، شغّل',
    'brand.color.contrast.descEnd': '، وكلا الوضعين يجتاز الفحص.',
    'brand.color.data.title': 'ألوان البيانات',
    'brand.color.data.desc':
      'للألوان الفئوية ترتيب ثابت ولا تتكرر دوريًا. وتحمل مخططات التبعثر والخرائط دائمًا تسميات مباشرة، لأن أزرق العقعق وبنفسجي الزنزلخت لا يمكن التمييز بينهما في عمى اللونين الأحمر والأخضر.',
    'brand.color.data.sequential': 'تدرّج متسلسل، 5 درجات',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      'الخطوط الأساسية كلها مفتوحة المصدر؛ ويستخدم موقع taiwan.md أيضًا خطوطًا ترعاها justfont.',
    'brand.type.base.title': 'الخطوط الأساسية',
    'brand.type.base.desc':
      'بترخيص SIL Open Font License، فتتوفر للمواقع المتفرعة دون أي إعداد. وتتبع الحروف الصينية الأشكال القياسية لوزارة التعليم.',
    'brand.type.base.latin': 'العناوين اللاتينية، والشعار النصي',
    'brand.type.base.zhTitle': 'العناوين الصينية',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC / Source Han Serif TC · 600–900',
    'brand.type.base.sans': 'الواجهة، والنص الأساسي، والعنوان الفرعي الصيني',
    'brand.type.base.sans.font': 'Noto Sans TC / Source Han Sans TC · 400–700',
    'brand.type.base.mono': 'الأرقام، والحواشي، والشيفرة البرمجية',
    'brand.type.web.title': 'خطوط الموقع',
    'brand.type.web.desc':
      'ترعى justfont خطوط Taiwan.md، وترخيص الويب يشمل نطاق taiwan.md وحده. ولكل واحد من هذه الخطوط خط أساسي احتياطي.',
    'brand.type.web.body': 'النص الأساسي · jf Jinxuan Latte',
    'brand.type.web.subhead': 'العناوين الفرعية · jf Lanyang Hei',
    'brand.type.web.quote': 'الاقتباسات · jf Lanyang Ming',
    'brand.type.web.headline': 'عناوين المقالات · Rixing Song No. 2',

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      'عدد الأيقونات الخطية: {n}. سماكة الخط 1.75، ونهايات مسطحة، وزوايا حادة؛ والمساحات تُرسم بخطوط صفّية ولا تُملأ.',
    'brand.icons.grammar.title': 'القواعد',
    'brand.icons.grammar.aria': 'مخطط شبكة الأيقونات',
    'brand.icons.grammar.grid.term': 'الشبكة',
    'brand.icons.grammar.grid.desc':
      '24 وحدة، ويبقى الرسم ضمن الوحدات العشرين الوسطى؛ والإحداثيات أعداد صحيحة أو أنصاف.',
    'brand.icons.grammar.rows.term': 'الخطوط الصفّية',
    'brand.icons.grammar.rows.desc':
      'اثنان على الأكثر، بفاصل لا يقل عن 4 وحدات؛ والخطوط المتوازية بفاصل لا يقل عن 3 وحدات.',
    'brand.icons.grammar.taiwan.term': 'تايوان',
    'brand.icons.grammar.taiwan.desc':
      'تُحسب الأيقونة island من خط الساحل، بالشيفرة نفسها التي يُصنع بها الشعار.',
    'brand.icons.grammar.color.term': 'اللون',
    'brand.icons.grammar.color.desc': 'دائمًا currentColor، فتتبع لون النص.',
    'brand.icons.grammar.a11y.term': 'إمكانية الوصول',
    'brand.icons.grammar.a11y.desc':
      'تُضاف aria-hidden للأيقونات الزخرفية، ولا تُضاف aria-label إلا للأزرار التي لا تحوي سوى أيقونة.',
    'brand.icons.grammar.names.term': 'الأسماء',
    'brand.icons.grammar.names.desc':
      'كلمة إنجليزية واحدة بأحرف صغيرة، ولا يتغير الاسم بعد الإطلاق.',
    'brand.icons.group.category': 'الفئات',
    'brand.icons.group.interface': 'الواجهة',
    'brand.icons.group.content': 'المحتوى',
    'brand.icons.group.count': 'الأيقونات: {n}',
    'brand.icons.sizes.title': 'الأحجام',
    'brand.icons.sizes.desc':
      'تُستبدل الرموز التعبيرية في الموقع بأيقونات عند البناء، وعدد المطابقات {n}؛ وتبقى تعليقات القراء والأعلام الوطنية كما هي.',
    'brand.icons.size.16': 'شريط التنقل، والجداول، والوسوم',
    'brand.icons.size.20': 'داخل النص، والأزرار',
    'brand.icons.size.24': 'البطاقات، والخطوات',
    'brand.icons.size.32': 'شبكة الفئات، وبجانب العناوين',
    'brand.icons.size.48': 'العناوين الكبيرة، والحالات الفارغة',
    'brand.icons.label.island': 'الجزيرة الرئيسية',
    'brand.icons.label.scroll': 'تاريخ',
    'brand.icons.label.contour': 'جغرافيا',
    'brand.icons.label.temple': 'ثقافة',
    'brand.icons.label.bowl': 'مأكولات',
    'brand.icons.label.brush': 'فن',
    'brand.icons.label.music': 'موسيقى',
    'brand.icons.label.chip': 'تكنولوجيا',
    'brand.icons.label.leaf': 'طبيعة',
    'brand.icons.label.person': 'أشخاص',
    'brand.icons.label.community': 'مجتمع',
    'brand.icons.label.coins': 'اقتصاد',
    'brand.icons.label.scooter': 'نمط الحياة',
    'brand.icons.label.ballot': 'سياسة',
    'brand.icons.label.search': 'بحث',
    'brand.icons.label.arrow': 'انتقال',
    'brand.icons.label.arrow-up': 'أعلى',
    'brand.icons.label.arrow-down': 'أسفل',
    'brand.icons.label.chevron': 'التالي',
    'brand.icons.label.chevron-left': 'السابق',
    'brand.icons.label.chevron-down': 'توسيع',
    'brand.icons.label.chevron-up': 'طيّ',
    'brand.icons.label.external': 'رابط خارجي',
    'brand.icons.label.menu': 'القائمة',
    'brand.icons.label.check': 'تم',
    'brand.icons.label.close': 'إغلاق',
    'brand.icons.label.alert': 'تنبيه',
    'brand.icons.label.info': 'معلومات',
    'brand.icons.label.question': 'سؤال',
    'brand.icons.label.ban': 'ممنوع',
    'brand.icons.label.clock': 'الوقت',
    'brand.icons.label.calendar': 'التقويم',
    'brand.icons.label.id': 'بطاقة الهوية',
    'brand.icons.label.link': 'رابط',
    'brand.icons.label.refresh': 'تحديث',
    'brand.icons.label.copy': 'نسخ',
    'brand.icons.label.share': 'مشاركة',
    'brand.icons.label.download': 'تنزيل',
    'brand.icons.label.eye': 'مشاهدة',
    'brand.icons.label.pin': 'المكان',
    'brand.icons.label.flag': 'علامة',
    'brand.icons.label.mail': 'بريد',
    'brand.icons.label.comment': 'تعليق',
    'brand.icons.label.language': 'اللغة',
    'brand.icons.label.globe': 'العالم',
    'brand.icons.label.home': 'الرئيسية',
    'brand.icons.label.pen': 'كتابة',
    'brand.icons.label.clip': 'مرفق',
    'brand.icons.label.save': 'حفظ',
    'brand.icons.label.code': 'الشيفرة',
    'brand.icons.label.branch': 'فرع',
    'brand.icons.label.commit': 'إيداع',
    'brand.icons.label.play': 'تشغيل',
    'brand.icons.label.pause': 'إيقاف مؤقت',
    'brand.icons.label.stop': 'إيقاف',
    'brand.icons.label.volume': 'قراءة بصوت عالٍ',
    'brand.icons.label.type': 'حجم الخط',
    'brand.icons.label.sun': 'فاتح',
    'brand.icons.label.moon': 'داكن',
    'brand.icons.label.book': 'كتاب',
    'brand.icons.label.archive': 'وثيقة',
    'brand.icons.label.news': 'تقارير صحفية',
    'brand.icons.label.chart': 'بيانات',
    'brand.icons.label.map': 'خريطة',
    'brand.icons.label.mountain': 'جبل',
    'brand.icons.label.wave': 'بحر',
    'brand.icons.label.seed': 'برعم',
    'brand.icons.label.city': 'مدينة',
    'brand.icons.label.civic': 'مؤسسة عامة',
    'brand.icons.label.train': 'النقل',
    'brand.icons.label.lantern': 'فانوس',
    'brand.icons.label.camera': 'صورة',
    'brand.icons.label.screen': 'شاشة',
    'brand.icons.label.mic': 'ميكروفون',
    'brand.icons.label.headphones': 'صوت',
    'brand.icons.label.art': 'لوحة الألوان',
    'brand.icons.label.cap': 'تعلّم',
    'brand.icons.label.briefcase': 'عمل',
    'brand.icons.label.medical': 'رعاية طبية',
    'brand.icons.label.balance': 'مقارنة',
    'brand.icons.label.heart': 'مفضّل',
    'brand.icons.label.trophy': 'إنجاز',
    'brand.icons.label.spark': 'أبرز النقاط',
    'brand.icons.label.shield': 'حماية',
    'brand.icons.label.tool': 'أداة',
    'brand.icons.label.network': 'شبكة',
    'brand.icons.label.dna': 'كائن حي',
    'brand.icons.label.bug': 'الإبلاغ عن خطأ',
    'brand.icons.label.door': 'مدخل',
    'brand.icons.label.dice': 'عشوائي',
    'brand.icons.label.plug': 'اتصال',
    'brand.icons.label.antenna': 'إشارة',
    'brand.icons.label.flame': 'رائج',
    'brand.icons.label.brain': 'وعي',
    'brand.icons.label.bone': 'هيكل عظمي',
    'brand.icons.label.lungs': 'تنفّس',
    'brand.icons.label.petri': 'استنبات',

    // ── 07 Graphic Elements ──────────────────────────────────────
    'brand.graphics.lede':
      'يُرصف بلاط المايوليكا بلاطةً بلاطة حتى يصير جدارًا؛ أما صفوف التضاريس للجزيرة الرئيسية وشرائط الجينات للمقالات فهما العنصران الجرافيكيان الآخران.',
    'brand.graphics.wall.title': 'جدار البلاط',
    'brand.graphics.wall.desc':
      'تلتقي زوايا أربع بلاطات فتلتئم في زهرة. وبلاطة الشعار ممزوجة في الجدار، وتتبع القواعد نفسها التي تتبعها سائر البلاطات.',
    'brand.graphics.wall.alt': 'جدار من بلاط المايوليكا {cols} × {rows}',
    'brand.graphics.wall.spec.term': 'المواصفات',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}، وعدد البلاطات {tiles}، وعدد النقوش {kinds}',
    'brand.graphics.wall.useIn':
      'المساحات الكبيرة في الصفحة الرئيسية وصفحات الفئات، وأغلفة العروض التقديمية، وخلفيات الفعاليات',
    'brand.graphics.wall.notIn':
      'نص المقالات؛ ولا يُصغَّر إلى حد لا تعود فيه البلاطات المفردة مرئية',
    'brand.graphics.close.alt': 'جدار بلاط المايوليكا عن قرب',
    'brand.graphics.close.caption':
      'جدار البلاط عن قرب: تلتقي زوايا أربع بلاطات فتلتئم في زهرة',
    'brand.graphics.mold.title': 'قالب واحد، طلاءات متعددة',
    'brand.graphics.mold.desc': 'القالب نفسه بطلاء آخر بلاطةٌ أخرى.',
    'brand.graphics.mold.alt': 'القالب نفسه بثمانية ألوان من الطلاء',
    'brand.graphics.macro.alt': 'طلاء بلاطة مايوليكا عن قرب',
    'brand.graphics.macro.caption':
      'بعد الحرق: يثخن الطلاء عند حواف الخطوط البارزة، وتتموّج المساحات المسطحة، مع قليل من عيوب الحرق المعتاد',
    'brand.graphics.ridge.title': 'صفوف التضاريس',
    'brand.graphics.ridge.desc':
      'تُقطع جزيرة تايوان الرئيسية إلى صفوف عددها {n} وتُرفع وفق الارتفاعات الحقيقية؛ والصف الواقع على مدار السرطان بلون أخضر فورموزا.',
    'brand.graphics.ridge.history':
      'شعار الإصدار v2، «جزيرة الصفوف»، هو هذا الرسم نفسه وقد وُضع مسطحًا. ومنذ v3 صار الشعار دائمًا بلاطة المايوليكا، ولم تعد «جزيرة الصفوف» تُستخدم إلا عنصرًا جرافيكيًا.',
    'brand.graphics.ridge.flat.aria': 'شعار Taiwan.md: جزيرة الصفوف',
    'brand.graphics.ridge.raised.aria':
      'صفوف التضاريس: جزيرة تايوان الرئيسية في صفوف عددها {n}، مرفوعة وفق الارتفاعات الحقيقية',
    'brand.graphics.ridge.flat.label': 'مسطّح',
    'brand.graphics.ridge.flat.text': 'جزيرة الصفوف، عدد الصفوف {n}',
    'brand.graphics.ridge.raised.label': 'مرفوع',
    'brand.graphics.ridge.raised.text':
      'صفوف التضاريس، عدد الصفوف {n}، وارتفاع كل نقطة مأخوذ من الارتفاع الحقيقي',
    'brand.graphics.ridge.useIn':
      'صفحات البيانات، وصفحات الخرائط، وكل موضع يتناول تضاريس تايوان',
    'brand.graphics.ridge.notIn':
      'نص المقالات؛ ولا تُستخدم نقشًا خلفيًا يغطي مساحة كاملة',
    'brand.graphics.ridge.lift.term': 'الرفع',
    'brand.graphics.ridge.lift.desc':
      'لا تتجاوز أعلى نقطة 15% من ارتفاع التخطيط',
    'brand.graphics.genes.title': 'شريط الجينات',
    'brand.graphics.genes.desc':
      'يُؤخذ صف واحد من بكسلات صورة غلاف بطاقة المقالة ويُمدّ شريطًا لونيًا، فتأتي كل ألوانه من المقالة نفسها. والفكرة مأخوذة من شريط الجينات في دليل CHEYUWU 2023 للهوية البصرية.',
    'brand.graphics.genes.owl': 'بومة السمك البنية',
    'brand.graphics.genes.taiwania': 'سيف السماء في نهر دا آن',
    'brand.graphics.genes.typhoon': 'الأعاصير',
    'brand.graphics.genes.nightMarket': 'ثقافة السوق الليلي',
    'brand.graphics.genes.soySauce': 'صلصة الصويا التايوانية',
    'brand.graphics.genes.breakfast': 'ثقافة الفطور التايوانية',

    // ── 08 Topic Tiles ───────────────────────────────────────────
    'brand.categories.lede':
      'لكل واحد من المواضيع الرئيسية الثلاثة عشر بلاطة خاصة به. يحمل مركزها العنصر الزخرفي لذلك الموضوع، وزواياها وحوافها مثل بلاطات الجدار، فإذا رُصفت البلاطات الثلاث عشرة معًا تفتحت أزهار الزوايا كاملة كذلك.',
    'brand.categories.set.title': 'البلاطات الثلاث عشرة',
    'brand.categories.set.redrawn':
      'أُعيد رسم هذه البلاطات على طريقة بلاط المايوليكا الحقيقي: {names}. وسيُعاد رسم البلاطات الموسومة «الجولة الأولى»، وعددها {n}، بالطريقة نفسها.',
    'brand.categories.set.all':
      'رُسمت البلاطات الثلاث عشرة كلها على طريقة بلاط المايوليكا الحقيقي: العناصر كبيرة ومتراكبة، وكل مساحة لونية تحيط بها خطوط بارزة.',
    'brand.categories.firstRound': 'الجولة الأولى',
    'brand.categories.tile.alt': 'بلاطة موضوع {name}: {motif}، بطلاء {glaze}',
    'brand.categories.tile.meta': '{motif} · {glaze}',
    'brand.categories.method.title': 'طريقة الرسم',
    'brand.categories.method.desc':
      'تُرسم على غرار بلاط المايوليكا الذي كان يُباع في أسواق تايوان في فترة الحكم الاستعماري الياباني، ويُنظر إلى البلاط الحقيقي قبل الرسم.',
    'brand.categories.method.rule.1':
      'ابحث أولًا عن مثال حقيقي: في الموضوعات التي رُسمت على البلاط الحقيقي يُتّبع تكوينه وضربات ريشته؛ أما الموضوعات التي لم يعرفها البلاط الحقيقي (كالتكنولوجيا أو السياسة مثلًا)، فيُحتفظ بموضوع الجولة الأولى ويُرسم بالطريقة نفسها.',
    'brand.categories.method.rule.2':
      'تُرسم العناصر كبيرة ومتراكبة، لا طافيةً كلٌّ على حدة فوق الأرضية.',
    'brand.categories.method.rule.3':
      'في الأشكال تدرّج وملمس: يتدرّج الخوخ من لون أحمر الخدود إلى الأخضر الباهت، وتنال كل خلية من خلايا الأناناس ضربة واحدة من طلاء لامع.',
    'brand.categories.method.rule.4':
      'الأوراق نصفها داكن ونصفها فاتح، يفصل بينهما عِرق أوسط.',
    'brand.categories.method.rule.5':
      'كل مساحة لونية تحيط بها خطوط بارزة. وللخطوط البارزة سماكتان فقط: المحيط الخارجي بسماكة أزهار الزوايا، والفواصل الداخلية أرقّ بدرجة واحدة؛ والعناصر الأمامية تغطي الخطوط البارزة للعناصر التي خلفها.',
    'brand.categories.method.rule.6':
      'التفاصيل مساحات لونية لا خطوط رفيعة: علامات البتلات، والأصباغ، والخرز، والعُقد، كلها مساحات منفصلة من الطلاء.',
    'brand.categories.method.center.term': 'مركز البلاطة',
    'brand.categories.method.center.desc':
      'موضوع واحد لكل بلاطة. يُرسم العنصر الزخرفي داخل حيّز على شكل صليب (تُترك الزوايا لأزهار الزوايا، ومنتصفات الحواف للبراعم)، ويقع مركز ثقله ضمن 2% من مركز البلاطة في كل اتجاه',
    'brand.categories.method.glaze.term': 'الطلاء',
    'brand.categories.method.glaze.desc':
      'ستة ألوان طلاء مؤقتًا: الأكاسيا للجغرافيا والطبيعة، والطوب الأحمر للتاريخ والسياسة، والعقعق الأزرق للمجتمع والأشخاص، والأصفر الكريمي للمأكولات ونمط الحياة، والجهنمية للفن والموسيقى والثقافة، والزنزلخت للاقتصاد والتكنولوجيا. ولم يُحسم هذا التقسيم بعد',
    'brand.categories.method.useIn':
      'المواضيع الرئيسية الثلاثة عشر في الصفحة الرئيسية (التخطيط ما زال قيد التجريب)',
    'brand.categories.method.details.term': 'التفاصيل',
    'brand.categories.method.details.desc':
      ': مبادئ الرسم والخبرات المستفادة، ومنها أداة لفحص مركز الثقل',

    // ── 09 Layout and Voice ──────────────────────────────────────
    'brand.layout.lede':
      'زوايا قائمة، وخطوط رفيعة، ومساحات بيضاء؛ ونتحدث كمن يعرّف صديقًا بتايوان.',
    'brand.layout.measure.title': 'عرض المحتوى',
    'brand.layout.measure.desc': 'القيم مدوّنة في',
    'brand.layout.measure.descEnd': '.',
    'brand.layout.measure.prose': 'الصفحة الرئيسية، وصفحة «حول»، واليوميات',
    'brand.layout.measure.article': 'المقالات بعمودين',
    'brand.layout.measure.wide': 'القوائم، والبيانات، والخط الزمني',
    'brand.layout.spacing.term': 'التباعد',
    'brand.layout.spacing.desc': 'خمس درجات: 1.5 / 2 / 2.5 / 3 / 4 rem',
    'brand.layout.radius.term': 'استدارة الزوايا',
    'brand.layout.radius.desc':
      'زوايا قائمة للشعار والصفوف؛ البطاقات 8 px؛ الوسوم 16 px؛ ولا استدارة للصور',
    'brand.layout.shadow.term': 'الظل',
    'brand.layout.shadow.desc':
      'للقوائم والنوافذ المنبثقة التي تطفو فوق المحتوى فقط؛ والبطاقات تستخدم خطًا بسماكة 1 px',
    'brand.layout.voice.title': 'النبرة',
    'brand.layout.voice.desc':
      'لا بأس بأن يكون لنا موقف، بشرط الدليل. وضوابط الاقتصاد في الكتابة مدوّنة في MANIFESTO §11.',
    'brand.layout.voice.yes': 'قل هذا',
    'brand.layout.voice.no': 'لا تقل هذا',
    'brand.layout.voice.yes.1':
      'في عام 1988، حمل مصوّر معدّاته ودخل ملّاحات يونلين.',
    'brand.layout.voice.no.1':
      'مرحبًا بكم في تايوان، جزيرة الكنز الجميلة، هيا نستكشف معًا…',
    'brand.layout.voice.yes.2':
      'يحتاج زوج واحد من بوم السمك البني إلى ستة كيلومترات من مجرى الماء كي يعيش.',
    'brand.layout.voice.no.2': 'نواصل التحسين من أجل بناء منظومة معرفية أفضل.',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      'يحصل كل استشهاد على مستوى، ويحصل كل مقال على مؤشر للمصادر. يُعلَّم المستوى باللون والرمز والنص معًا، ليبقى مقروءًا إذا غاب أحدها.',
    'brand.sources.grades.title': 'أربعة مستويات',
    'brand.sources.grades.desc':
      'عائلة خضراء واحدة من الداكن إلى الفاتح، ليميّز المصابون بعمى الألوان المستويات بدرجة السطوع. النص دائمًا بلون الحبر ويستوفي WCAG AA. التعريفات تتبع جدول SOURCES.md.',
    'brand.sources.col.sample': 'نموذج',
    'brand.sources.col.glyph': 'الرمز',
    'brand.sources.col.color': 'اللون (فاتح / داكن)',
    'brand.sources.col.def': 'التعريف',
    'brand.sources.glyph.h': 'ثلاثة أشرطة ممتلئة',
    'brand.sources.glyph.m': 'شريطان ممتلئان',
    'brand.sources.glyph.l': 'شريط واحد ممتلئ',
    'brand.sources.glyph.u': 'ثلاثة أشرطة فارغة وإطار متقطع',
    'brand.sources.unrated.title': 'الفرق بين غير مصنف ومنخفض',
    'brand.sources.unrated.desc':
      'منخفض حكم صدر بالفعل: المدونات الشخصية وإعادة النشر والمواقع التي لا يُعرف المسؤول عنها. أما غير مصنف فيعني أن الجدول لم يشمل الموقع بعد. يُحتسب مؤقتًا بوزن منخفض، لكن لا يجوز أن تصفه الصفحة بأنه منخفض، لذلك يستخدم أشرطة فارغة وإطارًا متقطعًا بدل شريط ممتلئ.',
    'brand.sources.score.title': 'مؤشر المصادر',
    'brand.sources.score.desc':
      'يبرز مربع الملخص المؤشرَ في المقدمة، ويعرض الشريط المجاور تركيبة المصادر، وتنفتح «كيف تُصنَّف المصادر» على سطر لكل مستوى. قواعد الحساب والتحفظات في النهاية بخط صغير.',
    'brand.sources.score.color':
      'المؤشر دائمًا بلون الحبر ولا يتغير لونه حسب النطاق. فهو يلخص تركيبة، والأحمر والأصفر والأخضر ستُقرأ كحكم. لمعرفة مصدر الرقم، انظر إلى الشريط.',
    'brand.sources.use.title': 'الاستخدام',
    'brand.sources.use.1': 'قائمة المراجع: وسم بإطار في بداية كل حاشية.',
    'brand.sources.use.2':
      'مربع الملخص: أرقام بلا إطار بجانب الشريط، ووسوم بإطار في المفتاح.',
    'brand.sources.use.3':
      'بطاقة الحاشية عند التمرير: ينتقل الوسم إلى السطر العلوي من البطاقة ويبقى عنوان المصدر كاملًا.',
    'brand.sources.use.code.before': 'تستدعي المواضع الثلاثة المكوّن نفسه، ',
    'brand.sources.use.code.after': '؛ لا يُكتب الوسم يدويًا أبدًا.',
    'brand.sources.dont.title': 'تجنّب هذا',
    'brand.sources.dont.color.title': 'اللون وحده',
    'brand.sources.dont.color.desc':
      'من دون الرمز والنص لا يميّز المصابون بعمى الألوان بين المستويات.',
    'brand.sources.dont.traffic.title': 'تلوين المؤشر بألوان الإشارة',
    'brand.sources.dont.traffic.desc':
      'المؤشر يلخص تركيبة، وتلوينه يُقرأ كحكم.',
    'brand.sources.dont.bare.title': 'نص مجرد ملتصق بالعنوان',
    'brand.sources.dont.bare.desc':
      'اعرض المستوى بالمكوّن كي تستطيع بطاقة التمرير نقله.',
    'brand.sources.dont.alarm.title': 'منخفض أو غير مصنف كتحذير',
    'brand.sources.dont.alarm.desc':
      'منخفض نوع من المصادر، وغير مصنف لم يُقيَّم بعد؛ ولا يعني أيٌّ منهما أن المقال خاطئ.',

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      'دون 64 px تُستخدم البلاطة المسطحة؛ والمساحات الكبيرة لجدار البلاط؛ والشعار والنصوص دائمًا على خلفية سادة.',
    'brand.apps.web.title': 'الموقع الإلكتروني',
    'brand.apps.web.desc':
      'البلاطة في ترويسة الموقع لا يتجاوز حجمها 22 px، فتُستخدم النسخة المسطحة. وتُترك المساحات الكبيرة في الصفحة الرئيسية لجدار البلاط، ويأتي العنوان على الورق أسفل الجدار، لا فوقه.',
    'brand.apps.web.home.label': 'الصفحة الرئيسية',
    'brand.apps.web.home.text':
      'جدار بلاط بعرض الصفحة كاملًا، ارتفاعه نحو ثلث الشاشة الأولى؛ والعنوان والزر على الورق أسفل الجدار',
    'brand.apps.web.header.label': 'الترويسة، بالحجم الفعلي',
    'brand.apps.web.header.text':
      'ارتفاع الحرف الكبير في التركيبة 13 px، والبلاطة 22 px بالنسخة المسطحة؛ وفي الوضع الداكن تُستخدم النسخة المسطحة الداكنة',
    'brand.apps.web.card.label': 'بطاقة المقالة',
    'brand.apps.web.card.text':
      'صورة الغلاف وشريط الجينات، بلا بلاط مايوليكا: ألوان المقالة نفسها أولًا',
    'brand.apps.share.title': 'المشاركة',
    'brand.apps.share.desc':
      'تحتاج صور المشاركة إلى بلاطة كبيرة بما يكفي لتظهر الأزهار: ارتفاع الحرف الكبير في التركيبة 38 px على الأقل، والبلاطة 64 px فأكبر، بالنسخة المُصيَّرة.',
    'brand.apps.share.og.label': 'صورة المشاركة OG',
    'brand.apps.share.og.text': '1200 × 630، والجدار يمتد خارج الحافة اليمنى',
    'brand.apps.share.spore.label': 'منشور اجتماعي (بوغ)، مربع',
    'brand.apps.share.spore.text':
      '1080 × 1080، الجدار في الأعلى والنص في الأسفل',
    'brand.apps.devices.title': 'التطبيق وعلامات تبويب المتصفح',
    'brand.apps.devices.desc':
      'أيقونة التطبيق هي البلاطة كاملة، بلا لون خلفية إضافي؛ وتستخدم علامات تبويب المتصفح النسخة المثبّتة بحجم 16 px.',
    'brand.apps.devices.appLight.alt': 'أيقونة التطبيق، فاتحة',
    'brand.apps.devices.appDark.alt': 'أيقونة التطبيق، داكنة',
    'brand.apps.devices.homeLight': 'الشاشة الرئيسية، فاتحة',
    'brand.apps.devices.homeDark': 'الشاشة الرئيسية، داكنة',
    'brand.apps.devices.tabs.label':
      'علامات التبويب وأحجام الأيقونات، بالحجم الفعلي',
    'brand.apps.devices.tabs.text':
      '192 · 128 · 64 مُصيَّرة، و32 مسطحة، و16 مثبّتة',
    'brand.apps.print.title': 'العروض التقديمية والطباعة',
    'brand.apps.print.desc':
      'تستخدم أغلفة العروض التقديمية الجدار خلفيةً، والمحتوى على بطاقة ورقية؛ وتُقص الملصقات على امتداد الحافة الخارجية للبلاطة مع ترك إطار أبيض.',
    'brand.apps.print.slide.label': 'غلاف العرض التقديمي',
    'brand.apps.print.stickerLight.alt': 'ملصق، فاتح',
    'brand.apps.print.stickerDark.alt': 'ملصق، داكن',
    'brand.apps.print.sticker.label': 'ملصق',
    'brand.apps.print.sticker.text':
      'قصّ بالقالب على امتداد حافة البلاطة، وإطار أبيض بعرض 3 mm',

    // ── 11 Usage Guidelines ──────────────────────────────────────
    'brand.use.lede':
      'المحتوى بترخيص CC BY-SA 4.0 والشيفرة بترخيص MIT، وأصول الهوية البصرية مفتوحة كذلك؛ أما اسم Taiwan.md فيستلزم الاستئذان أولًا.',
    'brand.use.rights.title': 'من يستخدم ماذا، وكيف',
    'brand.use.free.title': 'لا حاجة إلى الاستئذان',
    'brand.use.free.1':
      'ذكر Taiwan.md في التقارير الصحفية أو المراجعات أو التعليم أو البحث',
    'brand.use.free.2':
      'الأزرار والشارات وشرائح العروض التي ترتبط بموقع taiwan.md',
    'brand.use.free.3': 'استخدام ملفات قسم التنزيلات كما هي دون تعديل',
    'brand.use.free.4': 'الأيقونات الخطية (MIT)',
    'brand.use.credit.title': 'مع ذكر المصدر',
    'brand.use.credit.1':
      'المواقع المتفرعة التي تعيد استخدام التخطيط أو الأيقونات أو طريقة توليد صفوف التضاريس',
    'brand.use.credit.2':
      'اكتب «Built on Taiwan.md» في التذييل أو في ملف README مع رابط إلى الموقع',
    'brand.use.ask.title': 'الاستئذان أولًا',
    'brand.use.ask.1': 'الإيحاء بصفة رسمية أو بتأييد أو شراكة',
    'brand.use.ask.2': 'السلع، وجمع التبرعات، والحملات الانتخابية أو السياسية',
    'brand.use.ask.3': 'النسخ المعدّلة التي تبقي على اسم Taiwan.md',
    'brand.use.ask.4':
      'استخدام مولّد البلاط أو صور البلاط خارج Taiwan.md، بما في ذلك المواقع المتفرعة والمنتجات التجارية',
    'brand.use.ask.tile.before':
      'مولّد البلاط وصور البلاط: تواصل أولًا مع المؤلف Che-Yu Wu عبر',
    'brand.use.ask.tile.after': '(الترخيص: docs/brand/tile/NOTICE.md).',
    'brand.use.ask.name': 'اسم Taiwan.md وسائر استخدامات العلامة:',
    'brand.use.forkbar.title': 'شريط الإسناد للمواقع المتفرعة',
    'brand.use.forkbar.desc':
      'للمواقع المتفرعة، يوضع في أعلى الصفحة أو في التذييل. ومن يريد صنع شعاره الخاص بمولّد البلاط فعليه أن يحصل أولًا على موافقة المؤلف Che-Yu Wu (cheyuwu.com).',
    'brand.use.forkbar.before': 'Japan.md مبنيّ على بنية',
    'brand.use.forkbar.after': 'المفتوحة المصدر لقواعد المعرفة',
    'brand.use.misuse.title': 'الاستخدامات الخاطئة',
    'brand.use.misuse.glaze.title': 'ألوان طلاء من خارج القائمة',
    'brand.use.misuse.glaze.desc':
      'لا تُختار ألوان الطلاء إلا من الإعدادين المسبقين ومن ألوان الطلاء الثمانية في القواعد.',
    'brand.use.misuse.stretch.title': 'المطّ أو الضغط',
    'brand.use.misuse.stretch.desc': 'بلاطة المايوليكا مربعة.',
    'brand.use.misuse.rotate.title': 'التدوير',
    'brand.use.misuse.rotate.desc': 'الشمال دائمًا إلى الأعلى في الجزيرة.',
    'brand.use.misuse.dark.title': 'الإعداد المسبق الفاتح على خلفية داكنة',
    'brand.use.misuse.dark.desc':
      'تضيع حافة أرضية البلاطة بلون أخضر القوارير على الخلفية الداكنة؛ فاستخدم هناك الإعداد المسبق الداكن.',
    'brand.use.misuse.flat.title': 'النسخة المسطحة في الأحجام الكبيرة',
    'brand.use.misuse.flat.desc':
      'النسخة المسطحة لحجم 32 px فما دون فقط؛ ومن 64 px فما فوق تُستخدم النسخة المُصيَّرة.',
    'brand.use.misuse.crop.title': 'قصّ أزهار الزوايا',
    'brand.use.misuse.crop.desc':
      'كل زاوية ربع زهرة؛ وإذا قُصّت لم تعد البلاطات تلتئم في جدار.',
    'brand.use.misuse.flag.title': 'علم وطني بدلًا من الشعار',
    'brand.use.misuse.flag.desc': 'ليس Taiwan.md حكومة ولا حزبًا سياسيًا.',
    'brand.use.misuse.photo.title': 'الوضع مباشرة فوق صورة',
    'brand.use.misuse.photo.desc':
      'ضع بلاطة المايوليكا على خلفية سادة، مع مساحة خالية حولها.',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      'الملفان الافتراضيان للتسليم هما صورتا PNG: «الشعار، فاتح» و«الشعار، داكن». أما الملفات المتجهية فبلا ملمس الطلاء، وهي للطباعة والقص.',
    'brand.downloads.render.title': 'الشعار، النسخة المُصيَّرة',
    'brand.downloads.render.note':
      'تُستخدم هذه المجموعة من 64 px فما فوق. صور PNG بخلفية شفافة.',
    'brand.downloads.render.light': 'الشعار، فاتح {n}',
    'brand.downloads.render.dark': 'الشعار، داكن {n}',
    'brand.downloads.vector.title': 'الشعار، متجهي',
    'brand.downloads.vector.note': 'للطباعة والقص بالليزر؛ بلا ملمس الطلاء.',
    'brand.downloads.vector.light': 'متجهي، فاتح',
    'brand.downloads.vector.dark': 'متجهي، داكن',
    'brand.downloads.vector.mono': 'متجهي، أحادي اللون',
    'brand.downloads.vector.wordmark': 'الشعار النصي',
    'brand.downloads.small.title': 'الأحجام الصغيرة',
    'brand.downloads.small.note': '32 px مسطحة، و16 px مثبّتة.',
    'brand.downloads.small.light': '{n} px، فاتح',
    'brand.downloads.small.dark': '{n} px، داكن',
    'brand.downloads.wall.title': 'جدار البلاط والألوان',
    'brand.downloads.wall.wall': 'جدار البلاط 4800 × 1920',
    'brand.downloads.wall.glazeTokens': 'رموز ألوان الطلاء',
    'brand.downloads.wall.uiTokens': 'رموز ألوان الواجهة',
    'brand.downloads.ridge.title': 'صفوف التضاريس',
    'brand.downloads.ridge.note':
      'عنصر جرافيكي لصفحات البيانات والخرائط. وقد سُحب شعار «جزيرة الصفوف» من الإصدار v2.',
    'brand.downloads.ridge.light': 'صفوف التضاريس، خلفية فاتحة',
    'brand.downloads.ridge.dark': 'صفوف التضاريس، خلفية داكنة',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      'صار الشعار بلاطة مايوليكا: جزيرة تايوان الرئيسية مرصَّعة في الوسط، ونقش تشقق بثلاثة ألوان، وربع وردة في كل زاوية. وأُضيف الإعدادان المسبقان للطلاء، والصورة الرئيسية المتغيرة، وجدار البلاط؛ وتُحرق الصور المُصيَّرة مسبقًا قبل وضعها في الصفحة. وسُحب شعار «جزيرة الصفوف» وأُبقي عليه عنصرًا جرافيكيًا (صفوف التضاريس).',
    'brand.colophon.v2_2':
      'تغيّر الشعار النصي إلى عائلة Newsreader وحدها، والعنوان الفرعي الصيني إلى Source Han Sans، والشعار إلى صفوف عددها {n}.',
    'brand.colophon.v2_0':
      'شعار «جزيرة الصفوف»، ورموز الألوان بوضعين، والأيقونات الخطية، وهذا الدليل.',
    'brand.colophon.v1_0':
      'استُخرج شعار الترويسة لأول مرة أصلًا قابلًا للتسليم.',
    'brand.colophon.credits.before':
      'استندت المنهجية إلى نظام الهوية في قاعدة معارف ICID بجامعة NCKU وإلى دليل CHEYUWU 2023 للهوية البصرية. البحث التصميمي: ',
    'brand.colophon.credits.mid': '؛ الشيفرة المصدرية وتراخيص الخطوط: ',
    'brand.colophon.credits.end': '.',

    // ── Terms from data files ────────────────────────────────────
    'brand.data.role.tile-ground': 'أرضية الطلاء',
    'brand.data.role.tile-island': 'جسم الجزيرة',
    'brand.data.role.tile-island2': 'اللون الثاني للجزيرة',
    'brand.data.role.tile-petal': 'البتلات',
    'brand.data.role.tile-petal2': 'الحلقة الخارجية لقلب الزهرة',
    'brand.data.role.tile-core': 'قلب الزهرة',
    'brand.data.role.tile-leaf': 'الأوراق',
    'brand.data.role.tile-line': 'الخطوط البارزة',
    'brand.data.corner.rose': 'وردة',
    'brand.data.corner.fan': 'مروحة مستديرة',
    'brand.data.corner.round-petal': 'بتلة مستديرة',
    'brand.data.corner.cross-leaf': 'أوراق متصالبة',
    'brand.data.fill.two-tone': 'ثنائي اللون',
    'brand.data.fill.scale': 'حراشف',
    'brand.data.fill.vein': 'عروق',
    'brand.data.fill.crackle': 'تشقق',
    'brand.data.glaze.mark-light': 'الشعار، فاتح',
    'brand.data.glaze.mark-dark': 'الشعار، داكن',
    'brand.data.glaze.magpie': 'العقعق الأزرق',
    'brand.data.glaze.brick': 'الطوب الأحمر',
    'brand.data.glaze.bougainvillea': 'الجهنمية',
    'brand.data.glaze.acacia': 'الأكاسيا',
    'brand.data.glaze.cream': 'الأصفر الكريمي',
    'brand.data.glaze.chinaberry': 'الزنزلخت',
    'brand.data.motif.history': 'لفافة',
    'brand.data.motif.geography': 'خطوط الكنتور (جبل)',
    'brand.data.motif.culture': 'معبد',
    'brand.data.motif.food': 'أناناس، خوخ، موز',
    'brand.data.motif.art': 'لوحة الألوان',
    'brand.data.motif.music': 'يويتشين (عود القمر)',
    'brand.data.motif.technology': 'رقاقة إلكترونية، أوركيد الفراشة',
    'brand.data.motif.nature': 'زنبق فورموزا',
    'brand.data.motif.people': 'وجه جانبي بنقش بارز',
    'brand.data.motif.society': 'أشخاص في دائرة',
    'brand.data.motif.economy': 'عملات قديمة',
    'brand.data.motif.lifestyle': 'دراجة نارية صغيرة (سكوتر)',
    'brand.data.motif.politics': 'صندوق الاقتراع',
    'brand.data.datacolor.formosan-green': 'أخضر فورموزا',
    'brand.data.datacolor.magpie-blue': 'أزرق العقعق',
    'brand.data.datacolor.bougainvillea': 'الجهنمية',
    'brand.data.datacolor.acacia-green': 'أخضر الأكاسيا',
    'brand.data.datacolor.chinaberry-purple': 'بنفسجي الزنزلخت',
    'brand.data.datacolor.brick-orange': 'برتقالي الطوب',
  },
} as const;
