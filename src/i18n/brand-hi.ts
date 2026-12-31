/**
 * brand-hi.ts — /hi/brand पहचान पुस्तिका के स्ट्रिंग। keys brand-zh-TW.ts (canonical)
 * जैसी ही हैं; src/i18n/brand.ts से लोड होती हैं।
 *
 * Glossary: 花磚 मायोलिका टाइलें · 識別手冊 पहचान पुस्तिका · 標誌 चिह्न ·
 * 標準字 वर्डमार्क · 主題磚 विषय-टाइलें · 角花 कोने के फूल · 冰裂 दरार-पैटर्न ·
 * 開片 महीन दरारें · 釉 ग्लेज़ · 凸線 उभरी रेखाएँ · 行島 पंक्ति-द्वीप ·
 * 地形行 भू-आकृति पंक्तियाँ · 圖版 प्लेट · 燒製 पकाई · 瑕疵 खामियाँ ·
 * 日治時期 जापानी औपनिवेशिक काल ·
 * 《萬花磚》<i>Myriad Tiles</i> · 《島嶼釉記》<i>Glazed Island Chronicles</i>
 * (both working titles, see docs/brand/tile/NOTICE.md).
 * Values that go into alt / aria-label must not contain double quotes.
 */
export const brandHi = {
  hi: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': 'पहचान पुस्तिका',
    'brand.meta.description':
      'Taiwan.md पहचान पुस्तिका: ताइवान का मुख्य द्वीप एक मायोलिका टाइल के बीच में जड़ा है, और हर कोने में एक चौथाई फूल है, जो टाइलों के जुड़कर दीवार बनने पर ही पूरा खिलता है। चिह्न, वर्डमार्क, रंग, टाइपफ़ेस, आइकन, ग्राफ़िक तत्वों और विषय-टाइलों के विनिर्देश और डाउनलोड।',
    'brand.manualName': 'Taiwan.md पहचान पुस्तिका',
    'brand.list.sep': ', ',
    'brand.plate': 'प्लेट {n}',
    'brand.lockup.aria': 'Taiwan.md चिह्न और वर्डमार्क का संयोजन',
    'brand.spec.useIn': 'उपयोग करें',
    'brand.spec.notIn': 'उपयोग न करें',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      'ताइवान का मुख्य द्वीप एक मायोलिका टाइल के बीच में जड़ा है, और हर कोने में एक चौथाई फूल है। टाइलें एक-एक कर जुड़ती हैं, तभी फूल पूरा खिलता है।',
    'brand.cover.wall.alt':
      'मायोलिका टाइलों की दीवार: {cols} × {rows}, कुल {tiles} टाइलें',
    'brand.cover.plate.caption':
      'मायोलिका टाइलों की दीवार, {cols} × {rows}, {tiles} टाइलें, {kinds} नमूने',
    'brand.cover.nav.aria': 'पुस्तिका के अध्याय',
    'brand.ch.origin': 'उद्गम और अवधारणा',
    'brand.ch.mark': 'चिह्न',
    'brand.ch.wordmark': 'वर्डमार्क',
    'brand.ch.color': 'रंग',
    'brand.ch.type': 'टाइपफ़ेस',
    'brand.ch.icons': 'आइकन',
    'brand.ch.graphics': 'ग्राफ़िक तत्व',
    'brand.ch.categories': 'विषय-टाइलें',
    'brand.ch.layout': 'लेआउट और लहजा',
    'brand.ch.sources': 'स्रोत स्तर और स्रोत अंक',
    'brand.ch.apps': 'अनुप्रयोग',
    'brand.ch.use': 'उपयोग के दिशानिर्देश',
    'brand.ch.downloads': 'डाउनलोड',

    // ── 01 Origin and Concept ────────────────────────────────────
    'brand.origin.lede.html':
      'Taiwan.md की पहचान जनरेटिव कलाकृति <i>Myriad Tiles</i> से आती है, जिसे कलाकार Che-Yu Wu और Taiwan.md ने सहजीवी रूप से मिलकर रचा है।',
    'brand.origin.panel.alt':
      'Myriad Tiles: चार-गुणा-चार ग्रिड में सोलह मायोलिका टाइलें, आठ ग्लेज़ में। एक टाइल का केंद्र ताइवान का मुख्य द्वीप है',
    'brand.origin.panel.caption.html':
      '<i>Myriad Tiles</i>, 4 × 4। <i>Glazed Island Chronicles</i> की {cols} × {rows} दीवार से लिया गया एक हिस्सा। जहाँ टाइलें मिलती हैं, वहाँ कोने के फूल जुड़कर पूरे फूल बनते हैं।',
    'brand.origin.quote.source': 'Che-Yu Wu, साक्षात्कार, 4 दिसंबर 2026',
    'brand.origin.quote.note': 'Che-Yu Wu के उद्धरण चीनी से अनूदित हैं।',
    'brand.origin.source':
      'उद्धरण का स्रोत: Che-Yu Wu, साक्षात्कार, 4 दिसंबर 2026',

    'brand.origin.work.title': 'कृति',
    'brand.origin.work.desc': 'शीर्षक, कलाकार, संस्करण और उपयोग का दायरा।',
    'brand.origin.work.algorithm.term': 'एल्गोरिदम',
    'brand.origin.work.algorithm.name.html':
      '<i>Myriad Tiles</i> (अंग्रेज़ी शीर्षक अस्थायी)',
    'brand.origin.work.algorithm.desc':
      'ताइवानी मायोलिका टाइलें बनाने वाला एक एल्गोरिदम',
    'brand.origin.work.wall.term': 'दीवार',
    'brand.origin.work.wall.name.html':
      '<i>Glazed Island Chronicles</i> (अंग्रेज़ी शीर्षक अस्थायी)',
    'brand.origin.work.wall.desc.html':
      '<i>Myriad Tiles</i> से Taiwan.md के लिए पकाई गई मायोलिका टाइलों की दीवार',
    'brand.origin.work.artist.term': 'कलाकार',
    'brand.origin.work.artist.name': 'Che-Yu Wu',
    'brand.origin.work.artist.rest': ', Taiwan.md के साथ सहजीवी सह-सृजन',
    'brand.origin.work.version.term': 'संस्करण',
    'brand.origin.work.version.desc':
      'v1.0, पहला अवधारणा संस्करण, 4 दिसंबर 2026',
    'brand.origin.work.scope.term': 'उपयोग का दायरा',
    'brand.origin.work.scope.desc':
      'Taiwan.md परियोजना के भीतर स्वतंत्र रूप से उपयोग किया जा सकता है। परियोजना के बाहर किसी भी उपयोग के लिए कृपया पहले लेखक से संपर्क करें। पूरी सूचना: ',
    'brand.origin.work.quote':
      'मुझे लगता है कि यह सहजीवन है, यानी यह वह कलाकृति है जिसे मैंने और Taiwan.md ने मिलकर रचा है। लेकिन क्योंकि यह मेरी कलात्मक परंपरा से पूरी तरह जुड़ी हुई है, मैं चाहता हूँ कि लोग साथ ही इस पूरी दृश्य पहचान के पीछे के विचार और कहानी को भी जानें।',

    'brand.origin.question.title': 'एक सवाल से शुरुआत',
    'brand.origin.question.desc': '10 नवंबर से 4 दिसंबर 2026 तक।',
    'brand.origin.question.p1.html':
      '<i>Myriad Tiles</i> की शुरुआत 10 नवंबर 2026 को एक सवाल से हुई: क्या Taiwan.md का मुख्य दृश्य मायोलिका टाइलों से बनाया जा सकता है? Che-Yu Wu चाहते थे कि यह पहचान ज़्यादा विशिष्ट हो, ताइवान का प्रतिनिधित्व कर सके, और पूरी वेबसाइट के हर तरह के उपयोग तक फैल सके। नमूनों के पहले समूह में चिह्न को एक मायोलिका टाइल बनाया गया, जिसके केंद्र का मुख्य फूल ताइवान का मुख्य द्वीप था।',
    'brand.origin.question.p2':
      'अगले एक महीने से भी कम समय में, कृति कुछ निर्णयों के बीच आकार लेती गई। मुख्य दृश्य एक परिवर्तनशील प्रणाली बना, जो मायोलिका टाइलों के उत्पादन की तरह नियमों से उत्पन्न होती है। स्रोत केवल ताइवान और जापानी औपनिवेशिक काल की मायोलिका टाइलों तक सीमित रखे गए। टाइल की सतह सपाट रंग से ग्लेज़ में बदली, जिससे बनावट, उभार और रंगों का हल्का फैलाव उभरा, और रंगों की संतृप्ति उसी हिसाब से कम की गई। सामान्य पकाई में होने वाली स्वाभाविक खामियाँ रखी गईं। पहले संस्करण में खामियाँ बहुत अधिक थीं; उन्हें घटाने के बाद ही आज का संतुलन तय हुआ।',

    'brand.origin.home.title': 'पुराने घरों की मायोलिका टाइलें',
    'brand.origin.home.desc': 'कलाकार की यादें और उनका अध्यापन।',
    'brand.origin.home.p1':
      'बचपन में Che-Yu Wu ने दादी और नानी के पुराने घरों में मायोलिका टाइलें देखी थीं, पर तब उन पर ख़ास ध्यान नहीं दिया। बरसों बाद, जब समर्पित लोगों ने इन टाइलों को एक-एक कर बचाया, सहेजा और प्रदर्शित किया, तब उन्होंने इनकी सुंदरता फिर से देखी: “जब किसी ने ख़ास तौर पर जाकर इसे क्यूरेट किया, उसके बाद ही मुझे इस चीज़ की सुंदरता का पता चला।”',
    'brand.origin.home.oblique.alt':
      'वही 4 × 4 टाइलें सामने से तिरछे कोण पर, उभरी रेखाएँ उठी हुई और ग्लेज़ पर रोशनी की चमक',
    'brand.origin.home.oblique.caption':
      'वही 4 × 4, सामने से तिरछे कोण पर: उभरी रेखाओं की मोटाई और ग्लेज़ पर पड़ती चमक।',
    'brand.origin.home.p2':
      'मायोलिका टाइलें उनके अध्यापन में भी लगातार आती रही हैं। p5.js पढ़ाते समय वे दोहराव से पैदा होने वाली लय की बात करते हैं, और इस बात की कि स्क्रीन पर रंग दृश्य कविता की पंक्तियों की तरह सजते हैं। Hahow के ऑनलाइन पाठ्यक्रम “इंटरैक्टिव कला के लिए क्रिएटिव कोडिंग का परिचय” में “दोहराव” वाली इकाई में उनका पहला उदाहरण ताइवानी मायोलिका टाइलें ही हैं।',
    'brand.origin.home.source':
      'उद्धरण का स्रोत: Che-Yu Wu, साक्षात्कार, 4 दिसंबर 2026। पाठ्यक्रम: Hahow, “इंटरैक्टिव कला के लिए क्रिएटिव कोडिंग का परिचय”, 5-1 “बुनियादी लूप”',

    'brand.origin.algorithm.title': 'टाइल में छिपा एल्गोरिदम',
    'brand.origin.algorithm.desc.html':
      '<i>Myriad Tiles</i> एक टाइल कैसे पकाता है।',
    'brand.origin.algorithm.p1':
      'Che-Yu Wu की नज़र में मायोलिका टाइलें मानव सौंदर्यशास्त्र में बहुत पहले से मौजूद एक एल्गोरिदम हैं। नियम पहले आते हैं, और हर टाइल के कोने आपस में जुड़ सकते हैं: “इन चीज़ों को चाहे जैसे भी जोड़ें, ये हमेशा एक पूरी आकृति बना सकती हैं।” इसलिए मायोलिका टाइलें मानविकी और कोड कला के संगम पर खड़ी हैं, और उनके बरसों के जनरेटिव कला-कार्य से भी एक ही धारा में जुड़ती हैं।',
    'brand.origin.algorithm.p2.html':
      '<i>Myriad Tiles</i> इस शिल्प को एक प्रोग्राम के रूप में लिखता है। हर टाइल के चारों कोनों में एक-एक चौथाई फूल होता है, और टाइलों के जुड़ने पर ही मिलन-बिंदु पर फूल पूरा खिलता है। ताइवान के मुख्य द्वीप की रूपरेखा और मध्य पर्वत शृंखला ऊँचाई के आँकड़ों से गणना करके बनाई गई हैं, और फूल-पत्तियाँ नियमों से उत्पन्न होती हैं; कुछ भी हाथ से नहीं बनाया गया, न असली टाइलों से नक़ल किया गया। टाइल के केंद्र का नमूना, कोने के फूल, ग्लेज़ के रंग, और पकाई से आने वाले धब्बे और ग्लेज़ का जमाव, सब नियमों और सीड से तय होते हैं। एक ही साँचे में दूसरा ग्लेज़ लगाने से दूसरी टाइल बनती है।',
    'brand.origin.algorithm.junction.alt':
      'चार टाइलों के मिलन-बिंदु पर चार चौथाई फूल जुड़कर एक गुलाबी फूल बनाते हैं',
    'brand.origin.algorithm.junction.caption':
      'वह कोना जहाँ चार टाइलें मिलती हैं। हर टाइल के कोने पर एक चौथाई फूल है, और जुड़ने पर वे एक पूरा फूल बनाते हैं।',

    'brand.origin.steps.title': 'टाइल कैसे पकती है',
    'brand.origin.steps.desc':
      'एक ही 2 × 2 हिस्सा, रेखाचित्र से पकाई तक छह चरणों में।',
    'brand.origin.steps.intro.html':
      '<i>Myriad Tiles</i> की हर टाइल एक ही उत्पादन-लाइन से पककर निकलती है। नीचे की छह तस्वीरें दीवार के एक ही 2 × 2 हिस्से की हैं: पहले तीन चरण सपाट टेक्सचर हैं, और आख़िरी तीन चरणों में three.js उभरी रेखाओं, ग्लेज़ और पकाई के निशानों की गणना करता है।',
    'brand.origin.steps.1.title': 'रेखाचित्र',
    'brand.origin.steps.1.text':
      'प्रोग्राम दीवार पर हर टाइल के निर्देशांकों के आधार पर उसका नमूना चुनता है, और जहाँ चार टाइलें मिलती हैं वहाँ कोने के फूल जोड़ता है। सफ़ेद रेखाएँ आगे चलकर उभरी रेखाएँ बनती हैं।',
    'brand.origin.steps.1.alt':
      'गहरे स्लेटी आधार पर सफ़ेद रेखाचित्र: चार टाइलों के नमूने और ताइवान द्वीप की रूपरेखा',
    'brand.origin.steps.2.title': 'मूल रंग',
    'brand.origin.steps.2.text':
      'हर रंग-क्षेत्र में उसके ग्लेज़-समूह का मूल रंग भरा जाता है। उभरी रेखाएँ हमेशा क्रीम-सफ़ेद होती हैं।',
    'brand.origin.steps.2.alt':
      'चार टाइलें संतृप्त मूल रंगों से भरी हुई: वाइन-लाल, क्रीम-सफ़ेद और घास-हरा',
    'brand.origin.steps.3.title': 'रंग मद्धम करना',
    'brand.origin.steps.3.text':
      'हर रंग OKLab रंग-स्पेस में अपने मद्धम किए गए रंग-नमूने की ओर आधी दूरी खिसकता है (DULL = 0.5); हल्कापन, क्रोमा और ह्यू एक साथ इंटरपोलेट होते हैं।',
    'brand.origin.steps.3.alt': 'वही चार टाइलें, रंग आधे मद्धम किए हुए',
    'brand.origin.steps.4.title': 'उभरी रेखाएँ',
    'brand.origin.steps.4.text':
      'three.js रेखाचित्र के अनुसार रेखाओं को ऊपर उठाता है, नॉर्मल की गणना करता है और टाइलों के बीच जोड़ की जगह छोड़ता है। इस चरण में हर रंग अब भी एक समान सपाट क्षेत्र है।',
    'brand.origin.steps.4.alt':
      'उभार वाली चार टाइलें, उठी हुई रेखाएँ और सपाट, एकसमान रंग-क्षेत्र',
    'brand.origin.steps.5.title': 'ग्लेज़ चढ़ाना',
    'brand.origin.steps.5.text':
      'उभरी रेखाओं के किनारों पर ग्लेज़ पतला होता है और निचले हिस्सों में जमा होकर मोटा हो जाता है; उसमें बहाव की दिशा, ग्लेज़ के महीन कण, हल्की महीन दरारें और संतरे के छिलके जैसी लहरदार सतह होती है।',
    'brand.origin.steps.5.alt':
      'ग्लेज़ चढ़ी चार टाइलें, रंगों की गहराई और चमक में अंतर के साथ',
    'brand.origin.steps.6.title': 'पकी हुई',
    'brand.origin.steps.6.text':
      'आख़िर में सामान्य पकाई की खामियाँ जोड़ी जाती हैं: उभरी रेखाओं की असमान मोटाई, रंगीन ग्लेज़ का रेखाओं से थोड़ा बाहर फैलना, इक्का-दुक्का लोहे के धब्बे, और टाइल की सतह में हल्का टेढ़ापन।',
    'brand.origin.steps.6.alt':
      'पकी हुई चार टाइलें, उभरी रेखाएँ थोड़ी टेढ़ी और ग्लेज़ में छोटी खामियाँ',

    'brand.origin.society.title': 'अलग-अलग टाइलें, एक दीवार',
    'brand.origin.society.desc': 'मायोलिका टाइलें और ताइवानी समाज।',
    'brand.origin.society.p1':
      'मायोलिका टाइलें ताइवान की सांस्कृतिक स्मृति का एक महत्वपूर्ण हिस्सा हैं। Che-Yu Wu को इनके जुड़ने का तरीक़ा पसंद है: हर टाइल का रंग और रूप अलग होता है, फिर भी वे मिलकर एक पूरी और सुंदर दीवार बनाती हैं।',
    'brand.origin.society.field.alt':
      'Glazed Island Chronicles दीवार की अड़तालीस मायोलिका टाइलें, आठ ग्लेज़ और तरह-तरह के नमूनों में, सामने से तिरछे कोण पर',
    'brand.origin.society.field.caption.html':
      '<i>Glazed Island Chronicles</i> दीवार का 8 × 6 हिस्सा, सामने से तिरछे कोण पर।',
    'brand.origin.society.p2':
      'उन्हें इसमें ताइवानी समाज की छवि दिखती है। लोगों के रुख़ और विचार अलग-अलग हैं, कभी-कभी वे झगड़ते भी हैं, पर आख़िर में जो तस्वीर जुड़कर बनती है, वह दुनिया की नज़र में भी और ताइवानी लोगों की अपनी स्मृति में भी, एक दयालु और आत्मीय चेहरा है।',

    'brand.origin.flaws.title': 'ग्लेज़ की खामियाँ',
    'brand.origin.flaws.desc': 'स्मृति की विषमताएँ, और सुधार के ज़रिए बढ़ना।',
    'brand.origin.flaws.p1':
      'हर टाइल पर पकाई से बचे धब्बे और ग्लेज़ का जमाव होता है, जिसकी मात्रा सीड तय करता है। ये खामियाँ एक ज्ञानकोश की स्थिति से मेल खाती हैं: अलग-अलग समुदाय एक ही घटना को अपने-अपने नज़रिए से देखते हैं, उनके विचार और भावनाएँ हमेशा एक जैसे नहीं होते, और जानकारी के स्रोतों के बीच भी दूरियाँ होती हैं। Che-Yu Wu मानते हैं कि स्मृति के छोटे-छोटे अंतर वास्तविक दुनिया की स्वाभाविक अवस्था हैं, और खामियाँ और अस्पष्टताएँ चीज़ों को अधिक बहुआयामी बनाती हैं: “इसलिए हमें इन बहुआयामी दृष्टिकोणों और पहलुओं को और भी ज़्यादा बचाए रखना चाहिए”।',
    'brand.origin.flaws.closeup.alt':
      'ग्लेज़ का नज़दीकी दृश्य: क्रीम-सफ़ेद ग्लेज़ में महीन दरारें, एक भूरा लोहे का धब्बा, और उभरी रेखा के साथ गहरा जमा नीला ग्लेज़',
    'brand.origin.flaws.closeup.caption':
      'ग्लेज़ का नज़दीकी दृश्य। क्रीम-सफ़ेद ग्लेज़ में महीन दरारें, एक भूरा लोहे का धब्बा, और उभरी रेखाओं के साथ गहरा जमता नीला ग्लेज़।',
    'brand.origin.flaws.p2':
      'ये खामियाँ Taiwan.md के काम करने के तरीक़े को भी दर्ज करती हैं। यह परियोजना कोशिश, ग़लती और सुधार के चक्र में बार-बार आगे बढ़ती है, और इसकी सटीकता धीरे-धीरे बढ़ती है। पूर्णता की अवस्था कभी हासिल नहीं होगी; फिर भी यह परियोजना अपनी व्यवस्थाओं को पूरी तरह गढ़ने की भरसक कोशिश करती है, ताकि और लोग इसमें भाग ले सकें।',

    'brand.origin.concept.title': 'पहला अवधारणा संस्करण',
    'brand.origin.concept.desc':
      'बढ़ने और उत्परिवर्तित होने वाली कृति, और उसके संस्करणों का अभिलेख।',
    'brand.origin.concept.p1.html':
      'अभी ऑनलाइन जो है, वह <i>Myriad Tiles</i> का पहला अवधारणा संस्करण है। Che-Yu Wu ने कृति का दायरा उन सभी संयोजनों तक तय किया है जिन्हें एल्गोरिदम बना सकता है: “संभावनाओं के इस दायरे के भीतर जो कुछ है, वह सब इस कृति की परिभाषा है”। उन्होंने इसके लिए जीन और विकास की भी कल्पना की है, ताकि मायोलिका टाइलें, एक सांस्कृतिक शिल्प के रूप में, नया जीवन पाएँ और लगातार बढ़ती और उत्परिवर्तित होती रहें।',
    'brand.origin.concept.p2':
      'कुछ सवाल अगले संस्करण के लिए छोड़े गए हैं: किसी लेख की श्रेणी, उसके मुख्य शब्द, और संस्कृति व समय के बदलाव किसी टाइल से कैसे जुड़ें, और ग्लेज़ चढ़ाने की प्रक्रिया ज्ञानकोश के किस तरह के विकास से मेल खाए।',
    'brand.origin.concept.log.1.date': '10 नवंबर',
    'brand.origin.concept.log.1.text':
      'R1–R5 नमूने। चिह्न एक मायोलिका टाइल है, और द्वीप इस टाइल का मुख्य फूल है।',
    'brand.origin.concept.log.2.date': '3 दिसंबर',
    'brand.origin.concept.log.2.text':
      'R6। परिवर्तनशील मुख्य दृश्य, हल्का और गहरा दो प्रीसेट, 20 × 8 टाइल-दीवार, three.js में ग्लेज़ रेंडरिंग।',
    'brand.origin.concept.log.3.date': '4 दिसंबर',
    'brand.origin.concept.log.3.text.html':
      'v1.0। स्रोत केवल ताइवान और जापानी औपनिवेशिक काल की मायोलिका टाइलें, ग्लेज़ और कम संतृप्ति, सामान्य पकाई की खामियाँ, पहले से रेंडरिंग, पहचान पुस्तिका v3। कृतियों के शीर्षक <i>Myriad Tiles</i> और <i>Glazed Island Chronicles</i> तय हुए।',

    'brand.origin.memory.title': 'एक टाइल, एक स्मृति',
    'brand.origin.memory.desc.html':
      '<i>Glazed Island Chronicles</i> की दीवार कैसे बढ़ती है।',
    'brand.origin.memory.p1.html':
      '<i>Glazed Island Chronicles</i> Taiwan.md के साथ-साथ बढ़ती है। जितने ज़्यादा लोग ज्ञान और साझा स्मृतियाँ लाएँगे, एल्गोरिदम के पास उतनी ज़्यादा सामग्री होगी, और वह उतनी ही विविध टाइलें पकाएगा। अलग-अलग रंगों के टुकड़ों को जोड़कर एक पूरी छवि बनाने की प्रक्रिया अपने आप में क्यूरेशन जैसी है।',
    'brand.origin.memory.quote':
      'इनमें से हर एक किसी न किसी स्मृति का प्रतिनिधित्व करती है। जब सबकी स्मृतियाँ जुड़ती हैं, तो हमारी सामूहिक स्मृति की मायोलिका टाइल-दीवार बनती है।',

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      'एक मायोलिका टाइल: बीच में ताइवान का मुख्य द्वीप, हर कोने में एक चौथाई फूल।',
    'brand.mark.hero.light.alt':
      'Taiwan.md का मायोलिका टाइल चिह्न, तिरछे कोण से',
    'brand.mark.hero.dark.alt':
      'Taiwan.md का मायोलिका टाइल चिह्न, गहरा प्रीसेट, तिरछे कोण से',
    'brand.mark.hero.caption':
      'चिह्न, हल्का प्रीसेट (डार्क मोड में गहरा प्रीसेट)',
    'brand.mark.structure.title': 'संरचना',
    'brand.mark.structure.desc':
      'यह रूप जापानी औपनिवेशिक काल में ताइवानी घरों की दीवारों पर लगी रंगीन मायोलिका टाइलों से लिया गया है।',
    'brand.mark.light.alt': 'Taiwan.md का मायोलिका टाइल चिह्न, हल्का प्रीसेट',
    'brand.mark.dark.alt': 'Taiwan.md का मायोलिका टाइल चिह्न, गहरा प्रीसेट',
    'brand.mark.structure.shape.term': 'आकार',
    'brand.mark.structure.shape.desc':
      'वर्गाकार। चारों कोने सममित हैं, और उभरी रेखाएँ रंग-क्षेत्रों को घेरती हैं। चार टाइलें साथ रखने पर कोनों के फूल जुड़कर एक फूल बनाते हैं।',
    'brand.mark.structure.island.term': 'द्वीप',
    'brand.mark.structure.island.desc':
      'ताइवान के मुख्य द्वीप की रूपरेखा, जिसे दरार-पैटर्न से छोटे खानों में बाँटा गया है; तीन रंग बारी-बारी से आते हैं: ऑफ़-व्हाइट, क्रीम पीला और गुलाबी।',
    'brand.mark.structure.corners.term': 'कोने',
    'brand.mark.structure.corners.desc':
      'हर कोने में एक चौथाई गुलाब: पंखुड़ियों की दो परतें, फूल का केंद्र और दो पत्तियाँ।',
    'brand.mark.structure.lines.term': 'उभरी रेखाएँ',
    'brand.mark.structure.lines.desc':
      'हर रंग-क्षेत्र के बीच उभरी रेखाएँ हैं, और ग्लेज़ इन रेखाओं से घिरे खानों में भरा जाता है।',
    'brand.mark.structure.glaze.term': 'ग्लेज़',
    'brand.mark.structure.glaze.desc':
      'उभरी रेखाओं के किनारों पर ग्लेज़ मोटा जमता है, सपाट हिस्सों में हल्की लहर है, और सामान्य पकाई की थोड़ी खामियाँ हैं। लहर और खामियाँ निर्देशांकों से तय होती हैं, इसलिए एक ही टाइल हर बार एक जैसी रेंडर होती है।',
    'brand.mark.structure.source.term': 'स्रोत कोड',
    'brand.mark.sizes.title': 'तीन आकार',
    'brand.mark.sizes.desc':
      'जब टाइल इतनी छोटी हो जाए कि ग्लेज़ और कोनों के फूल न दिखें, तो सपाट संस्करण पर जाएँ। 16 px के लिए एक अलग स्थिर संस्करण है।',
    'brand.mark.sizes.render.label': 'रेंडर संस्करण',
    'brand.mark.sizes.render.text':
      '64 px और उससे बड़ा, पारदर्शी पृष्ठभूमि वाला PNG',
    'brand.mark.sizes.flat.label': 'सपाट',
    'brand.mark.sizes.flat.text':
      '20–63 px: केवल टाइल-आधार और द्वीप; द्वीप बड़ा और गुलाबी किनारे से घिरा',
    'brand.mark.sizes.px16.text':
      '19 px और उससे छोटा: टाइल-आधार और द्वीप, बिना किनारे के',
    'brand.mark.sizes.actual': 'वास्तविक आकार 16 · 32 · 64 · 128',
    'brand.mark.versions.title': 'रंग संस्करण',
    'brand.mark.versions.desc':
      'हल्की पृष्ठभूमि पर बोतल-हरी टाइल; गहरी पृष्ठभूमि पर आधार और द्वीप के रंग आपस में बदल जाते हैं।',
    'brand.mark.versions.light': 'हल्का प्रीसेट, हल्की पृष्ठभूमि पर',
    'brand.mark.versions.dark': 'गहरा प्रीसेट, गहरी पृष्ठभूमि पर',
    'brand.mark.versions.mono': 'एकरंगी (वेक्टर, छपाई और एकरंगी उपयोग के लिए)',
    'brand.mark.variable.title': 'परिवर्तनशील मुख्य दृश्य',
    'brand.mark.variable.desc':
      'चिह्न नियमों का एक समूह है। वेबसाइट और ऐप हमेशा दो प्रीसेट इस्तेमाल करते हैं; कार्यक्रम और प्रस्तुतियाँ उन्हीं नियमों से अपनी टाइलें बना सकती हैं।',
    'brand.mark.variable.alt': 'एक ही नियमों से बनी बारह मायोलिका टाइलें',
    'brand.mark.variable.fixed.term': 'स्थिर',
    'brand.mark.variable.fixed.desc':
      'वर्गाकार, बीच में द्वीप, हर कोने में एक चौथाई फूल, उभरी रेखाएँ',
    'brand.mark.variable.vary.term': 'परिवर्तनशील',
    'brand.mark.variable.vary.desc':
      '{glazes} ग्लेज़ × {corners} तरह के कोने के फूल ({cornerNames}) × द्वीप को भरने के {fills} तरीक़े ({fillNames}) × पत्तियों के साथ या बिना, कुल {combos} संयोजन',
    'brand.mark.variable.mark.term': 'चिह्न',
    'brand.mark.variable.mark.desc':
      'गुलाब वाले कोने के फूल, दरार-पैटर्न वाला द्वीप, पत्तियों के साथ; ग्लेज़ दो प्रीसेट से',

    'brand.preset.light': 'हल्का प्रीसेट',
    'brand.preset.dark': 'गहरा प्रीसेट',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede':
      'नौ अक्षर एक ही टाइपफ़ेस में; केवल .md का रंग बदलता है।',
    'brand.wordmark.guide.aria':
      'वर्डमार्क की आधार-रेखा, x-ऊँचाई और कैपिटल ऊँचाई',
    'brand.wordmark.guide.cap': 'कैपिटल ऊँचाई {n}',
    'brand.wordmark.guide.xh': 'x-ऊँचाई {n}',
    'brand.wordmark.guide.base': 'आधार-रेखा 0',
    'brand.wordmark.glyphs.title': 'अक्षर-रूप',
    'brand.wordmark.glyphs.font.term': 'टाइपफ़ेस',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader, ऑप्टिकल आकार 72, भार 500 (OFL)',
    'brand.wordmark.glyphs.spacing.term': 'अक्षर-अंतराल',
    'brand.wordmark.glyphs.spacing.desc':
      'पूरे शब्द में {n}/1000 em कसा गया, फ़ॉन्ट के अपने कर्निंग जोड़ों के साथ',
    'brand.wordmark.glyphs.delivery.term': 'सुपुर्दगी',
    'brand.wordmark.glyphs.delivery.desc':
      'सब कुछ वेक्टर आउटलाइन में बदला गया है, इसलिए फ़ॉन्ट इंस्टॉल करने की ज़रूरत नहीं',
    'brand.wordmark.glyphs.note':
      'Newsreader समाचार पढ़ने के लिए बना एक सेरिफ़ टाइपफ़ेस है, जिसे Production Type ने Google Fonts के लिए बनाया है, और इसमें ऑप्टिकल आकार का अक्ष है। वर्डमार्क सबसे बड़ा आकार, 72, इस्तेमाल करता है, जहाँ स्ट्रोक का कंट्रास्ट पाठ वाले आकारों से अधिक तीखा है। टाइपफ़ेस ओपन-सोर्स है, इसलिए फ़ोर्क की गई साइटें क़ानूनी रूप से अपना वर्डमार्क दोबारा बना सकती हैं।',
    'brand.wordmark.ratio.title': 'अनुपात',
    'brand.wordmark.ratio.desc':
      'कैपिटल ऊँचाई X (T की ऊँचाई) को इकाई मानकर, ताकि बड़ा-छोटा करने पर भी अनुपात न बिगड़े।',
    'brand.wordmark.ratio.markHeight.term': 'चिह्न की ऊँचाई',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X, कैपिटल ऊँचाई पर लंबवत केंद्रित',
    'brand.wordmark.ratio.gap.term': 'चिह्न से पाठ तक',
    'brand.wordmark.ratio.clear.term': 'ख़ाली जगह',
    'brand.wordmark.ratio.clear.desc':
      'चारों ओर {n} X, जिसके भीतर कुछ भी न रखें',
    'brand.wordmark.ratio.zh.term': 'चीनी उपशीर्षक',
    'brand.wordmark.ratio.zh.desc':
      'Source Han Sans TC 500, आकार {size} X, अक्षर-अंतराल 0.14 em, आधार-रेखा Taiwan की आधार-रेखा से {base} X नीचे, बायाँ किनारा T के स्याही-किनारे से संरेखित',
    'brand.wordmark.ratio.min.term': 'न्यूनतम',
    'brand.wordmark.ratio.min.desc':
      'संयोजन की कैपिटल ऊँचाई {cap} px (पूरा संयोजन लगभग {px} px ऊँचा); इससे छोटे में केवल चिह्न',
    'brand.wordmark.lockups.title': 'संयोजन',
    'brand.wordmark.lockups.desc':
      'जहाँ पाठक Taiwan.md को शायद न जानते हों, वहाँ चीनी उपशीर्षक का उपयोग करें।',

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      'इंटरफ़ेस स्याही और काग़ज़ से बनता है, और फ़ॉर्मोसा हरा केवल ज़ोर देने के लिए; मायोलिका टाइलों के अपने ग्लेज़ रंग हैं।',
    'brand.color.primary.title': 'मुख्य रंग',
    'brand.color.darkValue': 'गहरा',
    'brand.color.token.paper.name': 'काग़ज़',
    'brand.color.token.paper.use': 'पृष्ठ की पृष्ठभूमि',
    'brand.color.token.ink-1.name': 'कुरोशियो स्याही',
    'brand.color.token.ink-1.use': 'शीर्षक, मुख्य पाठ, वर्डमार्क',
    'brand.color.token.brand.name': 'फ़ॉर्मोसा हरा',
    'brand.color.token.brand.use':
      '.md, लिंक, फ़ोकस फ़्रेम, भू-आकृति पंक्तियों में कर्क रेखा वाली पंक्ति',
    'brand.color.token.signal.name': 'बोगनविलिया',
    'brand.color.token.signal.use':
      'हर पृष्ठ पर एक जगह: सुधार, सबसे महत्वपूर्ण संख्या',
    'brand.color.token.paper-2.name': 'काग़ज़ 2',
    'brand.color.token.paper-2.use': 'कार्ड, बारी-बारी वाले खंड',
    'brand.color.token.ink-2.name': 'स्याही 2',
    'brand.color.token.ink-2.use': 'गौण पाठ, विवरण',
    'brand.color.token.ink-3.name': 'स्याही 3',
    'brand.color.token.ink-3.use': 'चित्र-शीर्षक, समय-मुहर',
    'brand.color.token.line.name': 'रेखा',
    'brand.color.token.line.use': 'बॉर्डर, विभाजक',
    'brand.color.token.ok.name': 'ठीक',
    'brand.color.token.ok.use': 'पास, सत्यापित',
    'brand.color.token.warn.name': 'सावधानी',
    'brand.color.token.warn.use': 'पुष्टि बाक़ी, पुराना',
    'brand.color.token.bad.name': 'गंभीर',
    'brand.color.token.bad.use': 'विफल, टूटे लिंक',
    'brand.color.glaze.title': 'ग्लेज़ रंग',
    'brand.color.glaze.desc':
      'केवल मायोलिका टाइलों पर। हल्की पृष्ठभूमि पर हल्का प्रीसेट, गहरी पृष्ठभूमि पर गहरा प्रीसेट; इंटरफ़ेस के पाठ, बटन और लिंक ग्लेज़ रंगों का उपयोग नहीं करते।',
    'brand.color.glaze.note':
      'ग्लेज़ रंग फ़ॉर्मोसा हरे और बोगनविलिया के हल्के-गहरे शेड से, साथ में ऑफ़-व्हाइट और क्रीम पीले से लिए गए हैं; इनका क्रोमा इंटरफ़ेस के रंगों से कम है, ताकि ये पकी हुई ग्लेज़ जैसे लगें। हर रंग का उपयोग',
    'brand.color.glaze.noteEnd': ' में दर्ज है।',
    'brand.color.glaze.contrast': 'टाइल-आधार बनाम पृष्ठ-पृष्ठभूमि {n}:1',
    'brand.color.area.title': 'क्षेत्रफल',
    'brand.color.area.desc':
      'हरे को किसी राजनीतिक दल का रंग समझा जा सकता है, और इसकी वजह क्षेत्रफल है। इंटरफ़ेस में फ़ॉर्मोसा हरा लेआउट के 10% से ज़्यादा नहीं होता; मायोलिका टाइल को एक चित्र की तरह इस्तेमाल किया जाता है, और उसके ग्लेज़ रंगों से इंटरफ़ेस की पृष्ठभूमि नहीं भरी जाती।',
    'brand.color.area.paper': 'काग़ज़ {n}%',
    'brand.color.area.paper-2': 'काग़ज़ 2 {n}%',
    'brand.color.area.ink-1': 'स्याही {n}%',
    'brand.color.area.brand': 'हरा {n}%',
    'brand.color.area.note':
      'फ़ॉर्मोसा हरा संस्कृति मंत्रालय के “ताइवान के तीन रंग” में से Formosan Green (Pantone 3295 C) है, जिसे 2007 में राष्ट्रीय संस्कृति संघ ने जारी किया था; यही वह .md रंग भी है जिसका Taiwan.md हमेशा से उपयोग करता आया है। बोगनविलिया उन्हीं तीन रंगों में ताइवान लाल की श्रेणी का एक मैजेंटा है, ऐसा रंग जिसे आम राजनीतिक दलों के रंगों में कोई इस्तेमाल नहीं करता।',
    'brand.color.secondary.title': 'सहायक रंग',
    'brand.color.secondary.desc':
      'स्थिति-रंग हमेशा आइकन और पाठ के साथ आते हैं, केवल रंग के भरोसे नहीं।',
    'brand.color.contrast.title': 'कंट्रास्ट',
    'brand.color.contrast.desc':
      'सीमा मुख्य पाठ के लिए WCAG 4.5:1 है। पूरी जाँच के लिए',
    'brand.color.contrast.descEnd': ' चलाएँ; दोनों मोड पास होते हैं।',
    'brand.color.data.title': 'डेटा रंग',
    'brand.color.data.desc':
      'श्रेणी-रंगों का क्रम तय है और वे दोहराए नहीं जाते। स्कैटर प्लॉट और मानचित्रों पर हमेशा सीधे लेबल लगाएँ, क्योंकि लाल-हरी रंग-अंधता में मैगपाई नीला और बकायन बैंगनी अलग नहीं पहचाने जा सकते।',
    'brand.color.data.sequential': 'क्रमिक, 5 चरण',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      'मूल टाइपफ़ेस सभी ओपन-सोर्स हैं; taiwan.md वेबसाइट पर justfont द्वारा प्रायोजित टाइपफ़ेस भी इस्तेमाल होते हैं।',
    'brand.type.base.title': 'मूल टाइपफ़ेस',
    'brand.type.base.desc':
      'SIL Open Font License, इसलिए फ़ोर्क की गई साइटों को ये बिना किसी सेटअप के मिल जाते हैं। चीनी अक्षर शिक्षा मंत्रालय के मानक अक्षर-रूपों का पालन करते हैं।',
    'brand.type.base.latin': 'लैटिन शीर्षक, वर्डमार्क',
    'brand.type.base.zhTitle': 'चीनी शीर्षक',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC / Source Han Serif TC · 600–900',
    'brand.type.base.sans': 'इंटरफ़ेस, मुख्य पाठ, चीनी उपशीर्षक',
    'brand.type.base.sans.font': 'Noto Sans TC / Source Han Sans TC · 400–700',
    'brand.type.base.mono': 'संख्याएँ, फ़ुटनोट, कोड',
    'brand.type.web.title': 'वेबसाइट के टाइपफ़ेस',
    'brand.type.web.desc':
      'justfont, Taiwan.md का टाइपफ़ेस प्रायोजक है, और वेब लाइसेंस केवल taiwan.md डोमेन पर लागू है। इनमें से हर टाइपफ़ेस के पीछे एक मूल टाइपफ़ेस विकल्प के रूप में मौजूद है।',
    'brand.type.web.body': 'मुख्य पाठ · jf Jinxuan Latte',
    'brand.type.web.subhead': 'उपशीर्षक · jf Lanyang Hei',
    'brand.type.web.quote': 'उद्धरण · jf Lanyang Ming',
    'brand.type.web.headline': 'लेख शीर्षक · Rixing Song No. 2',

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      '{n} रेखा-आइकन: स्ट्रोक-चौड़ाई 1.75, सपाट सिरे, नुकीले कोने; क्षेत्रों को भरा नहीं जाता, पंक्ति-रेखाओं से बनाया जाता है।',
    'brand.icons.grammar.title': 'व्याकरण',
    'brand.icons.grammar.aria': 'आइकन ग्रिड का आरेख',
    'brand.icons.grammar.grid.term': 'ग्रिड',
    'brand.icons.grammar.grid.desc':
      '24 इकाइयाँ, आकृति बीच की 20 इकाइयों के भीतर; निर्देशांक पूर्णांक और .5 में।',
    'brand.icons.grammar.rows.term': 'पंक्ति-रेखाएँ',
    'brand.icons.grammar.rows.desc':
      'अधिकतम दो, कम से कम 4 इकाइयों के अंतर पर; समानांतर स्ट्रोक कम से कम 3 इकाइयों के अंतर पर।',
    'brand.icons.grammar.taiwan.term': 'ताइवान',
    'brand.icons.grammar.taiwan.desc':
      'island तटरेखा से गणना करके बनता है, उसी कोड से जिससे चिह्न बनता है।',
    'brand.icons.grammar.color.term': 'रंग',
    'brand.icons.grammar.color.desc': 'हमेशा currentColor, पाठ के रंग के साथ।',
    'brand.icons.grammar.a11y.term': 'सुगम्यता',
    'brand.icons.grammar.a11y.desc':
      'सजावटी हो तो aria-hidden लगाएँ; aria-label केवल उन बटनों पर जिनमें सिर्फ़ आइकन हो।',
    'brand.icons.grammar.names.term': 'नाम',
    'brand.icons.grammar.names.desc':
      'अंग्रेज़ी का एक छोटे अक्षरों वाला शब्द; जारी होने के बाद नाम नहीं बदलता।',
    'brand.icons.group.category': 'श्रेणियाँ',
    'brand.icons.group.interface': 'इंटरफ़ेस',
    'brand.icons.group.content': 'सामग्री',
    'brand.icons.group.count': '{n} आइकन',
    'brand.icons.sizes.title': 'आकार',
    'brand.icons.sizes.desc':
      'साइट पर इमोजी बिल्ड के समय आइकनों से बदल दिए जाते हैं, कुल {n} मिलान; पाठकों की टिप्पणियाँ और राष्ट्रीय ध्वज जैसे हैं वैसे रहते हैं।',
    'brand.icons.size.16': 'नेविगेशन बार, तालिकाएँ, टैग',
    'brand.icons.size.20': 'पाठ के भीतर, बटन',
    'brand.icons.size.24': 'कार्ड, चरण',
    'brand.icons.size.32': 'श्रेणी-ग्रिड, शीर्षक के पास',
    'brand.icons.size.48': 'बड़े शीर्षक, ख़ाली अवस्थाएँ',
    'brand.icons.label.island': 'मुख्य द्वीप',
    'brand.icons.label.scroll': 'इतिहास',
    'brand.icons.label.contour': 'भूगोल',
    'brand.icons.label.temple': 'संस्कृति',
    'brand.icons.label.bowl': 'खानपान',
    'brand.icons.label.brush': 'कला',
    'brand.icons.label.music': 'संगीत',
    'brand.icons.label.chip': 'प्रौद्योगिकी',
    'brand.icons.label.leaf': 'प्रकृति',
    'brand.icons.label.person': 'व्यक्तित्व',
    'brand.icons.label.community': 'समाज',
    'brand.icons.label.coins': 'अर्थव्यवस्था',
    'brand.icons.label.scooter': 'जीवनशैली',
    'brand.icons.label.ballot': 'राजनीति',
    'brand.icons.label.search': 'खोज',
    'brand.icons.label.arrow': 'आगे जाएँ',
    'brand.icons.label.arrow-up': 'ऊपर',
    'brand.icons.label.arrow-down': 'नीचे',
    'brand.icons.label.chevron': 'अगला',
    'brand.icons.label.chevron-left': 'पिछला',
    'brand.icons.label.chevron-down': 'फैलाएँ',
    'brand.icons.label.chevron-up': 'समेटें',
    'brand.icons.label.external': 'बाहरी लिंक',
    'brand.icons.label.menu': 'मेनू',
    'brand.icons.label.check': 'पूर्ण',
    'brand.icons.label.close': 'बंद करें',
    'brand.icons.label.alert': 'सावधानी',
    'brand.icons.label.info': 'जानकारी',
    'brand.icons.label.question': 'प्रश्न',
    'brand.icons.label.ban': 'निषिद्ध',
    'brand.icons.label.clock': 'समय',
    'brand.icons.label.calendar': 'तारीख़',
    'brand.icons.label.id': 'पहचान-पत्र',
    'brand.icons.label.link': 'लिंक',
    'brand.icons.label.refresh': 'ताज़ा करें',
    'brand.icons.label.copy': 'कॉपी',
    'brand.icons.label.share': 'साझा करें',
    'brand.icons.label.download': 'डाउनलोड',
    'brand.icons.label.eye': 'देखें',
    'brand.icons.label.pin': 'स्थान',
    'brand.icons.label.flag': 'निशान',
    'brand.icons.label.mail': 'पत्र',
    'brand.icons.label.comment': 'टिप्पणी',
    'brand.icons.label.language': 'भाषा',
    'brand.icons.label.globe': 'विश्व',
    'brand.icons.label.home': 'मुखपृष्ठ',
    'brand.icons.label.pen': 'लेखन',
    'brand.icons.label.clip': 'संलग्नक',
    'brand.icons.label.save': 'सहेजें',
    'brand.icons.label.code': 'कोड',
    'brand.icons.label.branch': 'शाखा',
    'brand.icons.label.commit': 'कमिट',
    'brand.icons.label.play': 'चलाएँ',
    'brand.icons.label.pause': 'विराम',
    'brand.icons.label.stop': 'रोकें',
    'brand.icons.label.volume': 'पढ़कर सुनाएँ',
    'brand.icons.label.type': 'अक्षर का आकार',
    'brand.icons.label.sun': 'हल्का',
    'brand.icons.label.moon': 'गहरा',
    'brand.icons.label.book': 'पुस्तक',
    'brand.icons.label.archive': 'दस्तावेज़',
    'brand.icons.label.news': 'रिपोर्टिंग',
    'brand.icons.label.chart': 'डेटा',
    'brand.icons.label.map': 'मानचित्र',
    'brand.icons.label.mountain': 'पर्वत',
    'brand.icons.label.wave': 'समुद्र',
    'brand.icons.label.seed': 'अंकुर',
    'brand.icons.label.city': 'शहर',
    'brand.icons.label.civic': 'सार्वजनिक संस्था',
    'brand.icons.label.train': 'परिवहन',
    'brand.icons.label.lantern': 'कंदील',
    'brand.icons.label.camera': 'छवि',
    'brand.icons.label.screen': 'स्क्रीन',
    'brand.icons.label.mic': 'माइक्रोफ़ोन',
    'brand.icons.label.headphones': 'ध्वनि',
    'brand.icons.label.art': 'रंग-पट्टिका',
    'brand.icons.label.cap': 'सीखना',
    'brand.icons.label.briefcase': 'काम',
    'brand.icons.label.medical': 'चिकित्सा',
    'brand.icons.label.balance': 'तुलना',
    'brand.icons.label.heart': 'पसंद',
    'brand.icons.label.trophy': 'उपलब्धि',
    'brand.icons.label.spark': 'मुख्य बात',
    'brand.icons.label.shield': 'सुरक्षा',
    'brand.icons.label.tool': 'औज़ार',
    'brand.icons.label.network': 'नेटवर्क',
    'brand.icons.label.dna': 'जीव',
    'brand.icons.label.bug': 'त्रुटि रिपोर्ट',
    'brand.icons.label.door': 'प्रवेश',
    'brand.icons.label.dice': 'रैंडम',
    'brand.icons.label.plug': 'जोड़ें',
    'brand.icons.label.antenna': 'सिग्नल',
    'brand.icons.label.flame': 'लोकप्रिय',
    'brand.icons.label.brain': 'चेतना',
    'brand.icons.label.bone': 'कंकाल',
    'brand.icons.label.lungs': 'श्वसन',
    'brand.icons.label.petri': 'संवर्धन',

    // ── 07 Graphic Elements ──────────────────────────────────────
    'brand.graphics.lede':
      'मायोलिका टाइलें एक-एक कर जुड़कर दीवार बनती हैं; मुख्य द्वीप की भू-आकृति पंक्तियाँ और लेखों की जीन-पट्टी बाक़ी दो ग्राफ़िक हैं।',
    'brand.graphics.wall.title': 'टाइल-दीवार',
    'brand.graphics.wall.desc':
      'चार टाइलों के कोने मिलन-बिंदु पर जुड़कर एक फूल बनाते हैं। चिह्न वाली टाइल दीवार में घुली-मिली है और बाक़ी टाइलों जैसे ही नियमों का पालन करती है।',
    'brand.graphics.wall.alt': 'मायोलिका टाइलों की दीवार {cols} × {rows}',
    'brand.graphics.wall.spec.term': 'विनिर्देश',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}, {tiles} टाइलें, {kinds} नमूने',
    'brand.graphics.wall.useIn':
      'मुखपृष्ठ और श्रेणी-पृष्ठों के बड़े हिस्से, प्रस्तुतियों के आवरण, कार्यक्रमों की पृष्ठभूमि',
    'brand.graphics.wall.notIn':
      'लेख का मुख्य पाठ; इतना छोटा भी नहीं कि अलग-अलग टाइलें पहचानी न जा सकें',
    'brand.graphics.close.alt': 'मायोलिका टाइल-दीवार, नज़दीक से',
    'brand.graphics.close.caption':
      'टाइल-दीवार नज़दीक से: चार टाइलों के कोने मिलन-बिंदु पर जुड़कर एक फूल बनाते हैं',
    'brand.graphics.mold.title': 'एक साँचा, अलग ग्लेज़',
    'brand.graphics.mold.desc':
      'एक ही साँचे में दूसरा ग्लेज़, यानी दूसरी टाइल।',
    'brand.graphics.mold.alt': 'एक ही साँचा, आठ ग्लेज़ में',
    'brand.graphics.macro.alt': 'मायोलिका टाइल का ग्लेज़, नज़दीक से',
    'brand.graphics.macro.caption':
      'पकी हुई: उभरी रेखाओं के किनारों पर ग्लेज़ मोटा जमता है, सपाट हिस्सों में लहर है, और सामान्य पकाई की थोड़ी खामियाँ हैं',
    'brand.graphics.ridge.title': 'भू-आकृति पंक्तियाँ',
    'brand.graphics.ridge.desc':
      'ताइवान के मुख्य द्वीप को {n} पंक्तियों में काटकर वास्तविक ऊँचाई के अनुसार उठाया गया है; कर्क रेखा वाली पंक्ति फ़ॉर्मोसा हरे में है।',
    'brand.graphics.ridge.history':
      'v2 का चिह्न “पंक्ति-द्वीप” यही ग्राफ़िक है, सपाट रखा हुआ। v3 से चिह्न हमेशा मायोलिका टाइल है, और पंक्ति-द्वीप केवल ग्राफ़िक के रूप में इस्तेमाल होता है।',
    'brand.graphics.ridge.flat.aria': 'Taiwan.md चिह्न: पंक्ति-द्वीप',
    'brand.graphics.ridge.raised.aria':
      'भू-आकृति पंक्तियाँ: ताइवान का मुख्य द्वीप {n} पंक्तियों में, वास्तविक ऊँचाई के अनुसार उठा हुआ',
    'brand.graphics.ridge.flat.label': 'सपाट',
    'brand.graphics.ridge.flat.text': 'पंक्ति-द्वीप, {n} पंक्तियाँ',
    'brand.graphics.ridge.raised.label': 'उठा हुआ',
    'brand.graphics.ridge.raised.text':
      'भू-आकृति पंक्तियाँ, {n} पंक्तियाँ, हर बिंदु की ऊँचाई वास्तविक ऊँचाई-आँकड़ों से',
    'brand.graphics.ridge.useIn':
      'डेटा पृष्ठ, मानचित्र पृष्ठ, जहाँ भी ताइवान की भू-आकृति की बात हो',
    'brand.graphics.ridge.notIn':
      'लेख का मुख्य पाठ; पूरी सतह पर पृष्ठभूमि-पैटर्न की तरह भी नहीं',
    'brand.graphics.ridge.lift.term': 'उठान',
    'brand.graphics.ridge.lift.desc':
      'सबसे ऊँचा बिंदु लेआउट की ऊँचाई के 15% से अधिक नहीं',
    'brand.graphics.genes.title': 'जीन-पट्टी',
    'brand.graphics.genes.desc':
      'लेख-कार्ड की आवरण-छवि से पिक्सेल की एक पंक्ति लेकर उसे रंग की पट्टी में खींचा जाता है; हर रंग लेख से ही आता है। यह अवधारणा CHEYUWU 2023 ब्रांड दिशानिर्देशों की जीन-पट्टी से ली गई है।',
    'brand.graphics.genes.owl': 'पीला मछलीमार उल्लू',
    'brand.graphics.genes.taiwania': 'दाआन नदी की आकाश-तलवार',
    'brand.graphics.genes.typhoon': 'टाइफ़ून',
    'brand.graphics.genes.nightMarket': 'रात्रि बाज़ार संस्कृति',
    'brand.graphics.genes.soySauce': 'ताइवान की सोया सॉस',
    'brand.graphics.genes.breakfast': 'ताइवान की नाश्ता संस्कृति',

    // ── 08 Topic Tiles ───────────────────────────────────────────
    'brand.categories.lede':
      'तेरह मुख्य विषयों में से हर एक के लिए एक टाइल पकाई गई है। टाइल के केंद्र में उस विषय का मोटिफ़ है, और कोने व किनारे दीवार की टाइलों जैसे ही हैं, इसलिए तेरहों टाइलें साथ रखने पर भी कोने के फूल पूरे खिलते हैं।',
    'brand.categories.set.title': 'तेरह टाइलें',
    'brand.categories.set.redrawn':
      'ये टाइलें असली मायोलिका टाइलों की शैली में दोबारा बनाई जा चुकी हैं: {names}। “पहला दौर” चिह्न वाली {n} टाइलें भी इसी शैली में दोबारा बनाई जाएँगी।',
    'brand.categories.set.all':
      'तेरहों टाइलें असली मायोलिका टाइलों की शैली में बनी हैं: विषय बड़े और एक-दूसरे पर चढ़े हुए, और हर रंग-क्षेत्र उभरी रेखाओं से घिरा।',
    'brand.categories.firstRound': 'पहला दौर',
    'brand.categories.tile.alt': '{name} विषय-टाइल: {motif}, {glaze} ग्लेज़',
    'brand.categories.tile.meta': '{motif} · {glaze}',
    'brand.categories.method.title': 'चित्रण-विधि',
    'brand.categories.method.desc':
      'जापानी औपनिवेशिक काल में ताइवान के बाज़ार में बिकने वाली मायोलिका टाइलों के अनुसार; बनाने से पहले असली टाइलें देखें।',
    'brand.categories.method.rule.1':
      'पहले असली उदाहरण खोजें: जिन विषयों को असली टाइलों पर बनाया गया था, उनकी संरचना और रेखांकन का पालन करें; जो विषय असली टाइलों पर कभी नहीं थे (जैसे प्रौद्योगिकी या राजनीति), उनके लिए विषय पहले दौर वाला रखें और चित्रण इसी विधि से करें।',
    'brand.categories.method.rule.2':
      'मुख्य आकृतियाँ बड़ी और एक-दूसरे पर चढ़ी हुई बनाएँ, आधार पर अलग-अलग तैरती हुई नहीं।',
    'brand.categories.method.rule.3':
      'आकृतियों में रंगों का ढाल और बनावट हो: आड़ू गहरे गुलाबी से हल्के हरे तक घुलता है, और अनानास के हर खाने में चमकीले ग्लेज़ का एक स्ट्रोक।',
    'brand.categories.method.rule.4':
      'पत्तियाँ आधी गहरी और आधी हल्की, बीच की एक नस से बँटी हुई।',
    'brand.categories.method.rule.5':
      'हर रंग-क्षेत्र उभरी रेखाओं से घिरा होता है। उभरी रेखाओं की केवल दो मोटाइयाँ हैं: बाहरी रूपरेखा कोने के फूलों जितनी मोटी, भीतरी विभाजन एक स्तर पतले; आगे की चीज़ें पीछे की चीज़ों की उभरी रेखाओं को ढक देती हैं।',
    'brand.categories.method.rule.6':
      'बारीकियाँ रंग-क्षेत्रों से, पतली रेखाओं से नहीं: पंखुड़ियों की धारियाँ, पेंट, मोती और गाँठें, सब ग्लेज़ के अलग-अलग टुकड़े हैं।',
    'brand.categories.method.center.term': 'टाइल का केंद्र',
    'brand.categories.method.center.desc':
      'हर टाइल पर एक विषय। मोटिफ़ एक क्रॉस-आकार के दायरे में बनता है (कोने, कोने के फूलों के लिए और किनारों के मध्य-बिंदु कलियों के लिए छोड़े जाते हैं), और उसका गुरुत्व-केंद्र टाइल के केंद्र से हर दिशा में 2% के भीतर रहता है',
    'brand.categories.method.glaze.term': 'ग्लेज़',
    'brand.categories.method.glaze.desc':
      'फ़िलहाल छह ग्लेज़: भूगोल और प्रकृति के लिए अकेशिया, इतिहास और राजनीति के लिए लाल ईंट, समाज और व्यक्तित्व के लिए नीला मैगपाई, खानपान और जीवनशैली के लिए क्रीम पीला, कला, संगीत और संस्कृति के लिए बोगनविलिया, अर्थव्यवस्था और प्रौद्योगिकी के लिए बकायन। यह बँटवारा अभी तय नहीं है',
    'brand.categories.method.useIn':
      'मुखपृष्ठ पर तेरह मुख्य विषय (लेआउट अभी परखा जा रहा है)',
    'brand.categories.method.details.term': 'विवरण',
    'brand.categories.method.details.desc':
      ': चित्रण के सिद्धांत और अनुभव, जिसमें गुरुत्व-केंद्र जाँचने का टूल भी है',

    // ── 09 Layout and Voice ──────────────────────────────────────
    'brand.layout.lede':
      'समकोण, पतली रेखाएँ, ख़ाली जगह; बात ऐसे करें जैसे किसी दोस्त को ताइवान से मिलवा रहे हों।',
    'brand.layout.measure.title': 'सामग्री की चौड़ाई',
    'brand.layout.measure.desc': 'मान',
    'brand.layout.measure.descEnd': ' में दिए गए हैं।',
    'brand.layout.measure.prose': 'मुखपृष्ठ, परिचय, डायरी',
    'brand.layout.measure.article': 'दो कॉलम वाले लेख',
    'brand.layout.measure.wide': 'सूचियाँ, डेटा, समयरेखा',
    'brand.layout.spacing.term': 'अंतराल',
    'brand.layout.spacing.desc': 'पाँच चरण: 1.5 / 2 / 2.5 / 3 / 4 rem',
    'brand.layout.radius.term': 'कोनों की गोलाई',
    'brand.layout.radius.desc':
      'चिह्न और पंक्तियाँ समकोण; कार्ड 8 px; टैग 16 px; तस्वीरों पर नहीं',
    'brand.layout.shadow.term': 'छाया',
    'brand.layout.shadow.desc':
      'केवल सामग्री के ऊपर तैरते मेनू और पॉप-अप के लिए; कार्ड 1 px रेखा इस्तेमाल करते हैं',
    'brand.layout.voice.title': 'लहजा',
    'brand.layout.voice.desc':
      'रुख़ रखा जा सकता है, पर उसके लिए प्रमाण चाहिए। लेखन का संयम MANIFESTO §11 में दर्ज है।',
    'brand.layout.voice.yes': 'ऐसे कहें',
    'brand.layout.voice.no': 'ऐसे नहीं',
    'brand.layout.voice.yes.1':
      '1988 में, एक फ़ोटोग्राफ़र अपने उपकरण कंधे पर उठाए युनलिन के नमक के खेतों में गया।',
    'brand.layout.voice.no.1':
      'सुंदर रत्न-द्वीप ताइवान में आपका स्वागत है, आइए साथ मिलकर खोजें…',
    'brand.layout.voice.yes.2':
      'पीले मछलीमार उल्लुओं के एक जोड़े को जीने के लिए छह किलोमीटर लंबी जलधारा चाहिए।',
    'brand.layout.voice.no.2':
      'बेहतर ज्ञान-पारिस्थितिकी बनाने के लिए निरंतर सुधार जारी है।',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      'हर उद्धरण को एक स्तर और हर लेख को स्रोत अंक मिलता है। स्तर को रंग, चिह्न और शब्द तीनों से एक साथ दिखाया जाता है, ताकि इनमें से एक न हो तब भी पहचाना जा सके।',
    'brand.sources.grades.title': 'चार स्तर',
    'brand.sources.grades.desc':
      'हरे रंग का एक ही परिवार, गहरे से हल्के तक, ताकि रंग-दृष्टि की कमी वाले पाठक भी चमक से स्तर पहचान सकें। शब्द हमेशा स्याही रंग में होते हैं और WCAG AA पर खरे उतरते हैं। परिभाषाएँ SOURCES.md की तालिका के अनुसार हैं।',
    'brand.sources.col.sample': 'नमूना',
    'brand.sources.col.glyph': 'चिह्न',
    'brand.sources.col.color': 'रंग (हल्का / गहरा)',
    'brand.sources.col.def': 'परिभाषा',
    'brand.sources.glyph.h': 'तीनों पट्टियाँ भरी',
    'brand.sources.glyph.m': 'दो पट्टियाँ भरी',
    'brand.sources.glyph.l': 'एक पट्टी भरी',
    'brand.sources.glyph.u': 'तीनों पट्टियाँ खाली, बाहरी रेखा टूटी हुई',
    'brand.sources.unrated.title': 'अवर्गीकृत और निम्न में अंतर',
    'brand.sources.unrated.desc':
      'निम्न पहले से तय किया गया स्तर है: निजी ब्लॉग, दोबारा पोस्ट की गई सामग्री और ऐसी साइटें जिनका ज़िम्मेदार स्पष्ट नहीं। अवर्गीकृत का मतलब है कि तालिका में अभी वह साइट नहीं है। फ़िलहाल इसे निम्न के बराबर गिना जाता है, पर पेज पर इसे निम्न नहीं लिखा जा सकता, इसलिए एक भरी पट्टी की जगह खाली पट्टियाँ और टूटी रेखा इस्तेमाल होती है।',
    'brand.sources.score.title': 'स्रोत अंक',
    'brand.sources.score.desc':
      'सारांश बॉक्स में अंक सबसे प्रमुख है; पास की पट्टी बनावट दिखाती है, और "स्रोतों का वर्गीकरण कैसे होता है" खोलने पर हर स्तर की एक पंक्ति आती है। गिनती के नियम और सावधानियाँ अंत में छोटे अक्षरों में हैं।',
    'brand.sources.score.color':
      'अंक हमेशा स्याही रंग में रहता है और दायरे के हिसाब से रंग नहीं बदलता। यह बनावट का सार है; लाल, पीला और हरा रंग इसे फ़ैसले जैसा दिखाएगा। अंक कहाँ से आया, यह पट्टी से देखें।',
    'brand.sources.use.title': 'उपयोग',
    'brand.sources.use.1':
      'संदर्भ सूची: हर फ़ुटनोट की शुरुआत में एक किनारेदार टैग।',
    'brand.sources.use.2':
      'सारांश बॉक्स: पट्टी के पास बिना किनारे की गिनती, व्याख्या में किनारेदार टैग।',
    'brand.sources.use.3':
      'फ़ुटनोट होवर कार्ड: टैग कार्ड की सबसे ऊपरी पंक्ति में जाता है, ताकि स्रोत का शीर्षक पूरा रहे।',
    'brand.sources.use.code.before':
      'तीनों जगह एक ही कंपोनेंट बुलाया जाता है, ',
    'brand.sources.use.code.after': '; टैग कभी हाथ से न लिखें।',
    'brand.sources.dont.title': 'ऐसा न करें',
    'brand.sources.dont.color.title': 'सिर्फ़ रंग',
    'brand.sources.dont.color.desc':
      'चिह्न और शब्द हटाने पर रंग-दृष्टि की कमी वाले पाठक स्तर नहीं पहचान पाते।',
    'brand.sources.dont.traffic.title': 'अंक को ट्रैफ़िक-लाइट रंग',
    'brand.sources.dont.traffic.desc':
      'अंक बनावट का सार है; उसे रंगने से वह फ़ैसले जैसा लगता है।',
    'brand.sources.dont.bare.title': 'शीर्षक से चिपका खाली शब्द',
    'brand.sources.dont.bare.desc':
      'स्तर को कंपोनेंट से बनाएँ, तभी होवर कार्ड उसे हटा सकता है।',
    'brand.sources.dont.alarm.title': 'निम्न या अवर्गीकृत को चेतावनी की तरह',
    'brand.sources.dont.alarm.desc':
      'निम्न स्रोत का एक प्रकार है और अवर्गीकृत अभी जाँचा नहीं गया; दोनों का मतलब यह नहीं कि लेख गलत है।',

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      '64 px से छोटी टाइल के लिए सपाट संस्करण; बड़े हिस्से टाइल-दीवार को; चिह्न और पाठ हमेशा सादी पृष्ठभूमि पर।',
    'brand.apps.web.title': 'वेबसाइट',
    'brand.apps.web.desc':
      'हेडर की टाइल केवल 22 px की है, इसलिए सपाट संस्करण। मुखपृष्ठ के बड़े हिस्से टाइल-दीवार को दिए जाते हैं; शीर्षक दीवार के नीचे काग़ज़ पर रहता है, दीवार के ऊपर नहीं।',
    'brand.apps.web.home.label': 'मुखपृष्ठ',
    'brand.apps.web.home.text':
      'पूरी चौड़ाई की टाइल-दीवार, ऊँचाई पहली स्क्रीन की लगभग एक-तिहाई; शीर्षक और बटन दीवार के नीचे काग़ज़ पर',
    'brand.apps.web.header.label': 'हेडर, वास्तविक आकार',
    'brand.apps.web.header.text':
      'संयोजन की कैपिटल ऊँचाई 13 px, टाइल 22 px सपाट संस्करण में; डार्क मोड में गहरा सपाट संस्करण',
    'brand.apps.web.card.label': 'लेख-कार्ड',
    'brand.apps.web.card.text':
      'आवरण-छवि और जीन-पट्टी, मायोलिका टाइल नहीं: लेख के अपने रंग पहले',
    'brand.apps.share.title': 'साझा करना',
    'brand.apps.share.desc':
      'साझा की जाने वाली छवियों में टाइल इतनी बड़ी हो कि फूल दिखें: संयोजन की कैपिटल ऊँचाई कम से कम 38 px, टाइल 64 px या उससे बड़ी, रेंडर संस्करण में।',
    'brand.apps.share.og.label': 'OG साझा-छवि',
    'brand.apps.share.og.text':
      '1200 × 630, दीवार दाएँ किनारे से बाहर निकलती हुई',
    'brand.apps.share.spore.label': 'सोशल पोस्ट (बीजाणु), वर्गाकार',
    'brand.apps.share.spore.text': '1080 × 1080, ऊपर दीवार, नीचे पाठ',
    'brand.apps.devices.title': 'ऐप और ब्राउज़र टैब',
    'brand.apps.devices.desc':
      'ऐप आइकन पूरी तरह टाइल ही है, अलग पृष्ठभूमि-रंग नहीं; ब्राउज़र टैब 16 px स्थिर संस्करण इस्तेमाल करते हैं।',
    'brand.apps.devices.appLight.alt': 'ऐप आइकन, हल्का',
    'brand.apps.devices.appDark.alt': 'ऐप आइकन, गहरा',
    'brand.apps.devices.homeLight': 'होम स्क्रीन, हल्का',
    'brand.apps.devices.homeDark': 'होम स्क्रीन, गहरा',
    'brand.apps.devices.tabs.label': 'टैब और आइकन के आकार, वास्तविक आकार',
    'brand.apps.devices.tabs.text': '192 · 128 · 64 रेंडर, 32 सपाट, 16 स्थिर',
    'brand.apps.print.title': 'प्रस्तुतियाँ और छपाई',
    'brand.apps.print.desc':
      'प्रस्तुति के आवरण में दीवार पृष्ठभूमि बनती है और सामग्री काग़ज़ के कार्ड पर रहती है; स्टिकर टाइल के बाहरी किनारे के साथ काटे जाते हैं, चारों ओर सफ़ेद किनारी छोड़कर।',
    'brand.apps.print.slide.label': 'प्रस्तुति आवरण',
    'brand.apps.print.stickerLight.alt': 'स्टिकर, हल्का',
    'brand.apps.print.stickerDark.alt': 'स्टिकर, गहरा',
    'brand.apps.print.sticker.label': 'स्टिकर',
    'brand.apps.print.sticker.text':
      'टाइल के किनारे के साथ डाई-कट, 3 mm सफ़ेद किनारी',

    // ── 11 Usage Guidelines ──────────────────────────────────────
    'brand.use.lede':
      'सामग्री CC BY-SA 4.0 और कोड MIT के तहत है, और पहचान-सामग्री भी उतनी ही खुली है; Taiwan.md नाम के उपयोग के लिए पहले पूछना होगा।',
    'brand.use.rights.title': 'कौन क्या और कैसे इस्तेमाल कर सकता है',
    'brand.use.free.title': 'पूछने की ज़रूरत नहीं',
    'brand.use.free.1':
      'रिपोर्टिंग, समीक्षा, अध्यापन या शोध में Taiwan.md का उल्लेख',
    'brand.use.free.2':
      'taiwan.md से लिंक करने वाले बटन, बैज और प्रस्तुति स्लाइड',
    'brand.use.free.3': 'डाउनलोड खंड की फ़ाइलों का बिना बदलाव उपयोग',
    'brand.use.free.4': 'रेखा-आइकन (MIT)',
    'brand.use.credit.title': 'श्रेय दें',
    'brand.use.credit.1':
      'फ़ोर्क की गई साइटें जो लेआउट, आइकन या भू-आकृति पंक्तियाँ बनाने की विधि अपनाती हैं',
    'brand.use.credit.2':
      'फ़ुटर या README में “Built on Taiwan.md” लिखें और वापस लिंक दें',
    'brand.use.ask.title': 'पहले पूछें',
    'brand.use.ask.1': 'आधिकारिक दर्जे, समर्थन या साझेदारी का संकेत',
    'brand.use.ask.2': 'व्यापारिक सामान, धन-संग्रह, चुनाव या राजनीतिक प्रचार',
    'brand.use.ask.3': 'बदलाव के बाद भी Taiwan.md नाम रखना',
    'brand.use.ask.4':
      'Taiwan.md के बाहर मायोलिका टाइल जनरेटर या टाइल-चित्रों का उपयोग, जिसमें फ़ोर्क की गई साइटें और व्यावसायिक उत्पाद शामिल हैं',
    'brand.use.ask.tile.before': 'मायोलिका टाइल जनरेटर और टाइल-चित्र: पहले',
    'brand.use.ask.tile.after':
      'पर लेखक Che-Yu Wu से संपर्क करें (लाइसेंस: docs/brand/tile/NOTICE.md)।',
    'brand.use.ask.name': 'Taiwan.md नाम और अन्य ब्रांड उपयोग:',
    'brand.use.forkbar.title': 'फ़ोर्क श्रेय-पट्टी',
    'brand.use.forkbar.desc':
      'फ़ोर्क की गई साइटों के लिए, पृष्ठ के सबसे ऊपर या फ़ुटर में। टाइल जनरेटर से अपना चिह्न बनाना हो तो पहले लेखक Che-Yu Wu (cheyuwu.com) से अनुमति लें।',
    'brand.use.forkbar.before': 'Japan.md का आधार',
    'brand.use.forkbar.after': 'का ओपन-सोर्स ज्ञानकोश ढाँचा है',
    'brand.use.misuse.title': 'ग़लत उपयोग',
    'brand.use.misuse.glaze.title': 'सूची से बाहर के ग्लेज़',
    'brand.use.misuse.glaze.desc':
      'ग्लेज़ केवल दो प्रीसेट और व्याकरण के आठ ग्लेज़ में से चुने जाते हैं।',
    'brand.use.misuse.stretch.title': 'खींचना या दबाना',
    'brand.use.misuse.stretch.desc': 'मायोलिका टाइल वर्गाकार है।',
    'brand.use.misuse.rotate.title': 'घुमाना',
    'brand.use.misuse.rotate.desc': 'द्वीप में उत्तर हमेशा ऊपर रहता है।',
    'brand.use.misuse.dark.title': 'गहरी पृष्ठभूमि पर हल्का प्रीसेट',
    'brand.use.misuse.dark.desc':
      'बोतल-हरा टाइल-आधार गहरी पृष्ठभूमि पर अपना किनारा खो देता है; वहाँ गहरा प्रीसेट इस्तेमाल करें।',
    'brand.use.misuse.flat.title': 'बड़े आकार में सपाट संस्करण',
    'brand.use.misuse.flat.desc':
      'सपाट संस्करण केवल 32 px और उससे छोटे के लिए है; 64 px और उससे बड़े में रेंडर संस्करण इस्तेमाल करें।',
    'brand.use.misuse.crop.title': 'कोनों के फूल काट देना',
    'brand.use.misuse.crop.desc':
      'हर कोना एक चौथाई फूल है; उन्हें काट दें तो टाइलें जुड़कर दीवार नहीं बना पातीं।',
    'brand.use.misuse.flag.title': 'चिह्न की जगह राष्ट्रीय ध्वज',
    'brand.use.misuse.flag.desc': 'Taiwan.md न सरकार है, न कोई राजनीतिक दल।',
    'brand.use.misuse.photo.title': 'सीधे तस्वीर पर रखना',
    'brand.use.misuse.photo.desc':
      'मायोलिका टाइल को सादी पृष्ठभूमि पर रखें, चारों ओर ख़ाली जगह छोड़कर।',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      'बाहर देने के लिए डिफ़ॉल्ट फ़ाइलें दो PNG हैं: “चिह्न, हल्का” और “चिह्न, गहरा”। वेक्टर फ़ाइलों में ग्लेज़ की बनावट नहीं होती; वे छपाई और कटाई के लिए हैं।',
    'brand.downloads.render.title': 'चिह्न, रेंडर संस्करण',
    'brand.downloads.render.note':
      '64 px और उससे बड़े आकार के लिए यह सेट; पारदर्शी पृष्ठभूमि वाले PNG।',
    'brand.downloads.render.light': 'चिह्न, हल्का {n}',
    'brand.downloads.render.dark': 'चिह्न, गहरा {n}',
    'brand.downloads.vector.title': 'चिह्न, वेक्टर',
    'brand.downloads.vector.note':
      'छपाई और लेज़र कटिंग के लिए; ग्लेज़ की बनावट नहीं।',
    'brand.downloads.vector.light': 'वेक्टर, हल्का',
    'brand.downloads.vector.dark': 'वेक्टर, गहरा',
    'brand.downloads.vector.mono': 'वेक्टर, एकरंगी',
    'brand.downloads.vector.wordmark': 'वर्डमार्क',
    'brand.downloads.small.title': 'छोटे आकार',
    'brand.downloads.small.note': '32 px सपाट, 16 px स्थिर संस्करण।',
    'brand.downloads.small.light': '{n} px, हल्का',
    'brand.downloads.small.dark': '{n} px, गहरा',
    'brand.downloads.wall.title': 'टाइल-दीवार और रंग',
    'brand.downloads.wall.wall': 'टाइल-दीवार 4800 × 1920',
    'brand.downloads.wall.glazeTokens': 'ग्लेज़ टोकन',
    'brand.downloads.wall.uiTokens': 'इंटरफ़ेस रंग टोकन',
    'brand.downloads.ridge.title': 'भू-आकृति पंक्तियाँ',
    'brand.downloads.ridge.note':
      'ग्राफ़िक तत्व, डेटा और मानचित्र पृष्ठों के लिए। v2 का पंक्ति-द्वीप चिह्न हटा दिया गया है।',
    'brand.downloads.ridge.light': 'भू-आकृति पंक्तियाँ, हल्की पृष्ठभूमि',
    'brand.downloads.ridge.dark': 'भू-आकृति पंक्तियाँ, गहरी पृष्ठभूमि',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      'चिह्न मायोलिका टाइल बना: बीच में ताइवान का मुख्य द्वीप, तीन रंगों का दरार-पैटर्न, हर कोने में एक चौथाई गुलाब। ग्लेज़ के दो प्रीसेट, परिवर्तनशील मुख्य दृश्य और टाइल-दीवार जोड़े गए; रेंडर पहले से पकाकर पृष्ठ पर लगाए जाते हैं। पंक्ति-द्वीप चिह्न हटाया गया और ग्राफ़िक तत्व (भू-आकृति पंक्तियाँ) के रूप में रखा गया।',
    'brand.colophon.v2_2':
      'वर्डमार्क एकल Newsreader परिवार में, चीनी उपशीर्षक Source Han Sans में, और चिह्न {n} पंक्तियों में बदला गया।',
    'brand.colophon.v2_0':
      'पंक्ति-द्वीप चिह्न, दो मोड में रंग टोकन, रेखा-आइकन, यह पुस्तिका।',
    'brand.colophon.v1_0':
      'हेडर का लोगो पहली बार सुपुर्द करने योग्य संपत्ति के रूप में अलग किया गया।',
    'brand.colophon.credits.before':
      'पद्धति NCKU ICID ज्ञानकोश की पहचान-प्रणाली और CHEYUWU 2023 ब्रांड दिशानिर्देशों पर आधारित है। डिज़ाइन शोध: ',
    'brand.colophon.credits.mid': '। स्रोत कोड और फ़ॉन्ट लाइसेंस: ',
    'brand.colophon.credits.end': '।',

    // ── Terms from data files ────────────────────────────────────
    'brand.data.role.tile-ground': 'ग्लेज़ का आधार',
    'brand.data.role.tile-island': 'द्वीप का मुख्य भाग',
    'brand.data.role.tile-island2': 'द्वीप का दूसरा रंग',
    'brand.data.role.tile-petal': 'पंखुड़ियाँ',
    'brand.data.role.tile-petal2': 'फूल के केंद्र का बाहरी घेरा',
    'brand.data.role.tile-core': 'फूल का केंद्र',
    'brand.data.role.tile-leaf': 'पत्तियाँ',
    'brand.data.role.tile-line': 'उभरी रेखाएँ',
    'brand.data.corner.rose': 'गुलाब',
    'brand.data.corner.fan': 'गोल पंखा',
    'brand.data.corner.round-petal': 'गोल पंखुड़ी',
    'brand.data.corner.cross-leaf': 'क्रॉस-पत्ती',
    'brand.data.fill.two-tone': 'दो-रंगी',
    'brand.data.fill.scale': 'शल्क',
    'brand.data.fill.vein': 'नसें',
    'brand.data.fill.crackle': 'दरारें',
    'brand.data.glaze.mark-light': 'चिह्न, हल्का',
    'brand.data.glaze.mark-dark': 'चिह्न, गहरा',
    'brand.data.glaze.magpie': 'नीला मैगपाई',
    'brand.data.glaze.brick': 'लाल ईंट',
    'brand.data.glaze.bougainvillea': 'बोगनविलिया',
    'brand.data.glaze.acacia': 'अकेशिया',
    'brand.data.glaze.cream': 'क्रीम पीला',
    'brand.data.glaze.chinaberry': 'बकायन',
    'brand.data.motif.history': 'खर्रा',
    'brand.data.motif.geography': 'समोच्च रेखाएँ (पर्वत)',
    'brand.data.motif.culture': 'मंदिर',
    'brand.data.motif.food': 'अनानास, आड़ू, केला',
    'brand.data.motif.art': 'रंग-पट्टिका',
    'brand.data.motif.music': 'युएचिन (चंद्र-वीणा)',
    'brand.data.motif.technology': 'चिप, मॉथ ऑर्किड',
    'brand.data.motif.nature': 'फ़ॉर्मोसा लिली',
    'brand.data.motif.people': 'उभरा हुआ पार्श्व चेहरा',
    'brand.data.motif.society': 'घेरे में खड़े लोग',
    'brand.data.motif.economy': 'पुराने सिक्के',
    'brand.data.motif.lifestyle': 'स्कूटर',
    'brand.data.motif.politics': 'मतपेटी',
    'brand.data.datacolor.formosan-green': 'फ़ॉर्मोसा हरा',
    'brand.data.datacolor.magpie-blue': 'मैगपाई नीला',
    'brand.data.datacolor.bougainvillea': 'बोगनविलिया',
    'brand.data.datacolor.acacia-green': 'अकेशिया हरा',
    'brand.data.datacolor.chinaberry-purple': 'बकायन बैंगनी',
    'brand.data.datacolor.brick-orange': 'ईंट नारंगी',
  },
} as const;
