/**
 * brand-ko.ts — /ko/brand Identity Manual strings (Korean). Same keys as
 * brand-zh-TW.ts (canonical); loaded by src/i18n/brand.ts.
 *
 * Follows docs/editorial/per-language/TRANSLATION-ko.md.
 * Register: formal written style (-다 / -한다) for prose, short labels;
 * quotations of the artist in spoken -요 style.
 * Names: Pinyin-based Hangul with the original characters at first mention
 * (guide section 2 and 7): 우저위 (Che-Yu Wu). Taiwan is 타이완 (guide TL;DR 1).
 * Original characters appear only as first-mention glosses: the artist's
 * name, the two work titles and the term for majolica tiles.
 * Glossary (en → ko): majolica tiles 마졸리카 타일 · Identity Manual 아이덴티티 매뉴얼 ·
 * mark 심벌마크 · wordmark 로고타입 · lockup 시그니처 · topic tiles 주제 타일 ·
 * corner flower 모서리 꽃 · crackle 빙렬 무늬 · crazing 빙렬 · raised lines 양각선 ·
 * glazing 시유 · Row Island 행 섬 · terrain rows 지형 행 · row lines 행 선 ·
 * gene strip 유전자 띠 · Japanese colonial period 일제강점기 ·
 * Chinese (typesetting) 중문 · <i>Myriad Tiles</i> · <i>Glazed Island Chronicles</i>
 * (working titles, see docs/brand/tile/NOTICE.md).
 * Values that go into alt / aria-label must not contain double quotes.
 */
export const brandKo = {
  ko: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': '아이덴티티 매뉴얼',
    'brand.meta.description':
      'Taiwan.md 아이덴티티 매뉴얼. 타이완 본섬이 마졸리카 타일 한 장의 중앙에 박혀 있고, 네 모서리에는 각각 4분의 1 송이의 꽃이 있다. 타일을 이어 붙여 벽을 이룰 때 비로소 꽃이 한 송이로 핀다. 심벌마크, 로고타입, 색채, 서체, 아이콘, 그래픽 요소, 주제 타일의 사양과 다운로드.',
    'brand.manualName': 'Taiwan.md 아이덴티티 매뉴얼',
    'brand.list.sep': ', ',
    'brand.plate': '도판 {n}',
    'brand.lockup.aria': 'Taiwan.md 심벌마크와 로고타입 시그니처',
    'brand.spec.useIn': '사용처',
    'brand.spec.notIn': '사용하지 않는 곳',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      '타이완 본섬이 마졸리카 타일 한 장의 중앙에 박혀 있고, 네 모서리에는 각각 4분의 1 송이의 꽃이 있다. 타일을 한 장 한 장 이어 붙여야 꽃이 비로소 한 송이로 핀다.',
    'brand.cover.wall.alt': '마졸리카 타일 벽: {cols} × {rows}, 모두 {tiles}장',
    'brand.cover.plate.caption':
      '마졸리카 타일 벽 {cols} × {rows}, {tiles}장, 문양 {kinds}종',
    'brand.cover.nav.aria': '매뉴얼 장',
    'brand.ch.origin': '유래와 개념',
    'brand.ch.mark': '심벌마크',
    'brand.ch.wordmark': '로고타입',
    'brand.ch.color': '색채',
    'brand.ch.type': '서체',
    'brand.ch.icons': '아이콘',
    'brand.ch.graphics': '그래픽 요소',
    'brand.ch.categories': '주제 타일',
    'brand.ch.layout': '레이아웃과 어조',
    'brand.ch.sources': '출처 등급과 출처 점수',
    'brand.ch.apps': '활용',
    'brand.ch.use': '사용 규정',
    'brand.ch.downloads': '다운로드',

    // ── 01 Origin and Concept ────────────────────────────────────
    'brand.origin.lede.html':
      'Taiwan.md의 아이덴티티는 생성 예술 작품 <i>Myriad Tiles</i>(萬花磚)에서 나왔다. 이 작품은 아티스트 우저위(吳哲宇)와 Taiwan.md가 공생하며 함께 창작했다.',
    'brand.origin.panel.alt':
      'Myriad Tiles. 4 × 4로 배열된 마졸리카 타일 16장, 유약 색 8종. 그중 한 장의 중심은 타이완 본섬',
    'brand.origin.panel.caption.html':
      '<i>Myriad Tiles</i>, 4 × 4. <i>Glazed Island Chronicles</i>(島嶼釉記)의 {cols} × {rows} 벽에서 잘라 낸 일부. 타일과 타일이 만나는 곳에서 모서리 꽃이 합쳐져 한 송이가 된다.',
    'brand.origin.quote.source': '우저위, 2026년 12월 4일 인터뷰',
    'brand.origin.quote.note':
      '우저위의 발언은 중국어(타이완 표준) 원문을 번역한 것이다.',
    'brand.origin.source': '인용 출처: 우저위, 2026년 12월 4일 인터뷰',

    'brand.origin.work.title': '작품',
    'brand.origin.work.desc': '작품명, 아티스트, 버전, 사용 범위.',
    'brand.origin.work.algorithm.term': '알고리즘',
    'brand.origin.work.algorithm.name.html': '<i>Myriad Tiles</i>(가제)',
    'brand.origin.work.algorithm.desc':
      '타이완 마졸리카 타일을 생성하는 알고리즘',
    'brand.origin.work.wall.term': '벽',
    'brand.origin.work.wall.name.html': '<i>Glazed Island Chronicles</i>(가제)',
    'brand.origin.work.wall.desc.html':
      '<i>Myriad Tiles</i>로 Taiwan.md를 위해 구워 낸 마졸리카 타일 벽',
    'brand.origin.work.artist.term': '아티스트',
    'brand.origin.work.artist.name': '우저위',
    'brand.origin.work.artist.rest': '(Che-Yu Wu), Taiwan.md와 공생하며 창작',
    'brand.origin.work.version.term': '버전',
    'brand.origin.work.version.desc':
      'v1.0, 첫 번째 콘셉트 버전, 2026년 12월 4일',
    'brand.origin.work.scope.term': '사용 범위',
    'brand.origin.work.scope.desc':
      'Taiwan.md 프로젝트 범위 안에서는 자유롭게 사용할 수 있다. 범위 밖에서 사용하려면 먼저 작가에게 연락해야 한다. 전문: ',
    'brand.origin.work.quote':
      '공생이라고 생각해요. 그러니까 저와 Taiwan.md가 함께 만든 예술 작품이라는 거죠. 그런데 이 작품은 제 예술의 맥락과 온전히 이어져 있기 때문에, 사람들이 이 비주얼 전체 뒤에 있는 이념과 이야기도 함께 알아 주었으면 해요.',

    'brand.origin.question.title': '한 가지 질문에서 시작되었다',
    'brand.origin.question.desc': '2026년 11월 10일부터 12월 4일까지.',
    'brand.origin.question.p1.html':
      '<i>Myriad Tiles</i>는 2026년 11월 10일의 한 가지 질문에서 시작되었다. Taiwan.md의 키 비주얼을 마졸리카 타일(花磚)로 짜 맞출 수 있을까? 우저위는 이 아이덴티티가 더 개성 있고, 타이완을 대표하며, 웹사이트 전체의 다양한 쓰임으로 확장될 수 있기를 바랐다. 첫 샘플은 심벌마크를 타일 한 장으로 만들고, 타이완 본섬을 타일 중심의 주된 꽃으로 삼았다.',
    'brand.origin.question.p2':
      '그 뒤 한 달이 채 되지 않는 사이에 작품은 몇 가지 선택을 거쳐 모양을 갖추었다. 키 비주얼은 가변적인 시스템이 되었고, 마졸리카 타일의 생산처럼 규칙에 따라 생성된다. 참고 대상은 타이완과 일제강점기의 마졸리카 타일로 한정했다. 타일 면은 평면 채색에서 시유로 바뀌면서 질감과 요철, 번짐이 생겼고, 이에 맞추어 채도를 낮추었다. 정상적인 소성에서 생기는 유기적인 흠도 남겼다. 첫 버전은 흠이 지나치게 많았고, 이를 줄인 뒤에야 지금의 정도가 정해졌다.',

    'brand.origin.home.title': '옛집의 마졸리카 타일',
    'brand.origin.home.desc': '아티스트의 기억과 교육.',
    'brand.origin.home.p1':
      '우저위는 어린 시절 친할머니 댁과 외할머니 댁의 옛집에서 마졸리카 타일을 보았지만, 그때는 특별히 눈여겨보지 않았다. 여러 해가 지나 뜻있는 사람들이 타일을 한 장씩 보존하고 정리해 전시한 뒤에야, 그는 그 아름다움을 다시 보게 되었다. “누군가 일부러 큐레이션을 하고 나서야 이 일의 아름다움을 발견했어요.”',
    'brand.origin.home.oblique.alt':
      '같은 4 × 4 타일을 비스듬히 앞에서 본 모습. 양각선이 도드라지고 유약 면이 빛을 반사한다',
    'brand.origin.home.oblique.caption':
      '같은 4 × 4를 비스듬히 앞에서 본 모습. 양각선의 두께와 유약 면의 반사.',
    'brand.origin.home.p2':
      '마졸리카 타일은 그의 수업에도 꾸준히 등장했다. p5.js를 가르칠 때 그는 반복이 만들어 내는 리듬을, 그리고 색이 화면 위에 늘어서 시각의 시구가 되는 일을 이야기한다. Hahow 온라인 강좌 〈인터랙티브 아트를 위한 크리에이티브 코딩 입문〉에서 “반복”을 다루는 단원의 첫 번째 예시는 타이완 마졸리카 타일이다.',
    'brand.origin.home.source':
      '인용 출처: 우저위, 2026년 12월 4일 인터뷰. 강좌: Hahow 〈인터랙티브 아트를 위한 크리에이티브 코딩 입문〉 5-1 〈기초 반복문〉',

    'brand.origin.algorithm.title': '마졸리카 타일 속의 알고리즘',
    'brand.origin.algorithm.desc.html':
      '<i>Myriad Tiles</i>는 타일 한 장을 어떻게 굽는가.',
    'brand.origin.algorithm.p1':
      '우저위가 보기에 마졸리카 타일은 인류의 미학 속에 오래전부터 존재해 온 알고리즘이다. 규칙이 먼저 있고, 모든 타일의 모서리는 서로 맞물릴 수 있다. “이것들은 어떻게 이어 붙여도 하나의 완전한 문양을 이룰 수 있어요.” 그래서 마졸리카 타일은 인문과 프로그래밍 아트가 만나는 자리에 놓이며, 그가 오랫동안 이어 온 생성 예술 작업과도 같은 맥락으로 이어진다.',
    'brand.origin.algorithm.p2.html':
      '<i>Myriad Tiles</i>는 이 공예를 프로그램으로 옮겨 쓴다. 타일마다 네 모서리에 4분의 1 송이의 꽃이 있고, 타일과 타일을 맞붙여야 만나는 곳에서 꽃이 비로소 한 송이로 핀다. 타이완 본섬의 윤곽과 중앙산맥은 고도 데이터로 계산했고, 꽃과 잎은 규칙으로 생성했다. 어느 것도 손으로 그리거나 실물 타일을 본뜨지 않았다. 중심 문양, 모서리 꽃, 유약 색, 그리고 소성에서 생기는 얼룩과 유약 고임은 규칙과 시드가 결정한다. 같은 틀에 다른 유약을 입히면 또 다른 타일이 된다.',
    'brand.origin.algorithm.junction.alt':
      '타일 네 장이 만나는 곳에서 4분의 1 송이 꽃 네 개가 분홍색 꽃 한 송이가 된다',
    'brand.origin.algorithm.junction.caption':
      '타일 네 장이 만나는 모서리. 타일마다 모서리에 있는 4분의 1 송이의 꽃이 합쳐져 한 송이로 핀다.',

    'brand.origin.steps.title': '마졸리카 타일을 굽는 과정',
    'brand.origin.steps.desc':
      '같은 2 × 2 구역으로 본, 선화에서 소성까지의 여섯 단계.',
    'brand.origin.steps.intro.html':
      '<i>Myriad Tiles</i>의 모든 타일은 같은 생산 라인에서 구워진다. 아래 여섯 장은 벽의 같은 2 × 2 구역을 찍은 것이다. 앞의 세 단계는 평면 텍스처이고, 뒤의 세 단계는 three.js에서 양각선, 유약 면, 소성의 흔적을 계산한다.',
    'brand.origin.steps.1.title': '선화',
    'brand.origin.steps.1.text':
      '프로그램이 벽 위의 좌표에 따라 타일마다 문양을 고르고, 네 장이 만나는 곳에 모서리 꽃을 더한다. 흰 선은 나중에 솟아올라 양각선이 된다.',
    'brand.origin.steps.1.alt':
      '짙은 회색 바탕 위의 흰 선화. 타일 네 장의 문양과 타이완섬의 윤곽',
    'brand.origin.steps.2.title': '기본색',
    'brand.origin.steps.2.text':
      '각 색면을 유약 세트의 기본색으로 채운다. 양각선은 모두 유백색이다.',
    'brand.origin.steps.2.alt':
      '채도 높은 기본색으로 채운 타일 네 장: 와인레드, 유백색, 풀색',
    'brand.origin.steps.3.title': '채도 낮추기',
    'brand.origin.steps.3.text':
      '각 색을 OKLab 색 공간에서 어둡게 조정한 색 견본 쪽으로 절반만큼 옮긴다(DULL = 0.5). 명도, 채도, 색상을 함께 보간한다.',
    'brand.origin.steps.3.alt': '같은 타일 네 장. 색이 절반쯤 어두워졌다',
    'brand.origin.steps.4.title': '양각선',
    'brand.origin.steps.4.text':
      'three.js가 선화를 따라 양각선을 높이고 법선을 계산하며, 타일 사이에 줄눈을 남긴다. 이 단계에서 각 색면은 아직 균일한 한 가지 색이다.',
    'brand.origin.steps.4.alt':
      '입체가 된 타일 네 장. 양각선이 솟아 있고 색면은 평평하고 균일하다',
    'brand.origin.steps.5.title': '시유',
    'brand.origin.steps.5.text':
      '유약은 양각선 가장자리에서 얇아지고 낮은 곳에 두껍게 고인다. 흐름의 방향, 고운 유약 입자, 옅은 빙렬, 귤껍질 같은 기복이 함께 나타난다.',
    'brand.origin.steps.5.alt': '시유한 타일 네 장. 색면에 농담과 광택이 있다',
    'brand.origin.steps.6.title': '소성',
    'brand.origin.steps.6.text':
      '마지막으로 정상적인 소성에서 생기는 흠을 더한다. 굵기가 고르지 않은 양각선, 선 밖으로 살짝 번진 색유, 드문드문 박힌 철분 반점, 그리고 살짝 휜 타일 면.',
    'brand.origin.steps.6.alt':
      '구워 낸 타일 네 장. 양각선이 조금 비뚤고 유약 면에 작은 흠이 있다',

    'brand.origin.society.title': '서로 다른 타일이 벽 하나를 이룬다',
    'brand.origin.society.desc': '마졸리카 타일과 타이완 사회.',
    'brand.origin.society.p1':
      '마졸리카 타일은 타이완의 중요한 문화적 기억이다. 우저위는 마졸리카 타일이 조합되는 방식을 좋아한다. 타일마다 색과 모양이 모두 다르지만, 이어 붙이면 완전하고 아름다운 벽 하나가 된다.',
    'brand.origin.society.field.alt':
      'Glazed Island Chronicles 벽의 마졸리카 타일 48장. 유약 색 8종과 여러 문양이 함께 놓여 있다. 비스듬히 앞에서 본 모습',
    'brand.origin.society.field.caption.html':
      '<i>Glazed Island Chronicles</i> 벽의 8 × 6장을 비스듬히 앞에서 본 모습.',
    'brand.origin.society.p2':
      '그는 그 안에서 타이완 사회의 모습을 본다. 사람들의 입장과 생각은 저마다 다르고 때로는 다투기도 하지만, 마지막에 맞추어지는 것은 세계가 보는, 그리고 타이완 사람들 스스로의 기억 속에 있는 선량하고 인정 많은 얼굴이다.',

    'brand.origin.flaws.title': '유약 면의 흠',
    'brand.origin.flaws.desc': '기억의 어긋남, 그리고 수정 속의 성장.',
    'brand.origin.flaws.p1':
      '타일마다 소성이 남긴 얼룩과 유약 고임이 있고, 그 양은 시드가 정한다. 이 흠들은 지식 베이스가 처한 상황과 대응한다. 서로 다른 집단은 같은 일을 각자의 관점에서 보며, 생각과 느낌이 반드시 같지 않고, 정보 사이에도 간극이 있다. 우저위는 기억 속의 미세한 어긋남이 본래 현실 세계의 상태이며, 흠과 모호함이 사물을 더 입체적으로 만든다고 본다. “그러니까 우리는 더더욱 입체적인 시각과 측면을 남겨 두어야 해요.”',
    'brand.origin.flaws.closeup.alt':
      '유약 면 클로즈업: 유백색 유약의 잔 빙렬, 갈색 철분 반점 하나, 양각선을 따라 깊게 고인 푸른 유약',
    'brand.origin.flaws.closeup.caption':
      '유약 면 클로즈업. 유백색 유약의 잔 빙렬, 갈색 철분 반점 하나, 그리고 양각선을 따라 깊게 고인 푸른 유약.',
    'brand.origin.flaws.p2':
      '흠은 Taiwan.md가 일하는 방식의 기록이기도 하다. 이 프로젝트는 시도하고, 틀리고, 고치는 순환 속에서 거듭 반복하며 정확성을 조금씩 높여 왔다. 완벽한 상태에는 영원히 이르지 못한다. 그래도 이 프로젝트는 더 많은 사람이 참여할 수 있도록 구조를 최대한 온전하게 설계하려 한다.',

    'brand.origin.concept.title': '첫 번째 콘셉트 버전',
    'brand.origin.concept.desc': '자라고 변이하는 작품, 그리고 그 버전 기록.',
    'brand.origin.concept.p1.html':
      '지금 공개된 것은 <i>Myriad Tiles</i>의 첫 번째 콘셉트 버전이다. 우저위는 작품의 범위를 알고리즘이 만들어 낼 수 있는 모든 조합으로 정했다. “이 가능성의 영역 안에 있는 것은 모두 이 작품의 정의예요.” 그는 작품을 위해 유전자와 진화도 구상했다. 마졸리카 타일이라는 문화 공예가 새로운 생명을 얻어 계속 자라고 변이하도록 하기 위해서다.',
    'brand.origin.concept.p2':
      '몇 가지 질문은 다음 버전에서 답하기로 남겨 두었다. 글의 분류, 키워드, 문화와 시간의 갱신을 어떻게 타일 한 장에 대응시킬 것인가. 시유 공정은 지식 베이스의 어떤 성장에 대응하는가.',
    'brand.origin.concept.log.1.date': '11월 10일',
    'brand.origin.concept.log.1.text':
      'R1–R5 샘플. 심벌마크는 마졸리카 타일 한 장이고, 섬은 이 타일의 주된 꽃이다.',
    'brand.origin.concept.log.2.date': '12월 3일',
    'brand.origin.concept.log.2.text':
      'R6. 가변 키 비주얼, 라이트와 다크 두 가지 프리셋, 20 × 8 타일 벽, three.js 유약 면 렌더링.',
    'brand.origin.concept.log.3.date': '12월 4일',
    'brand.origin.concept.log.3.text.html':
      'v1.0. 타이완과 일제강점기의 마졸리카 타일로 참고 대상 한정, 유약 면과 채도 낮추기, 정상적인 소성의 흠, 사전 렌더링, 아이덴티티 매뉴얼 v3. 작품명을 <i>Myriad Tiles</i>와 <i>Glazed Island Chronicles</i>로 정했다.',

    'brand.origin.memory.title': '타일 한 장, 기억 하나',
    'brand.origin.memory.desc.html':
      '<i>Glazed Island Chronicles</i>의 벽은 어떻게 자라는가.',
    'brand.origin.memory.p1.html':
      '<i>Glazed Island Chronicles</i>는 Taiwan.md와 함께 자란다. 더 많은 사람이 지식과 공동의 기억을 가져올수록 알고리즘의 재료가 늘어나고, 더 다양한 타일이 구워진다. 색이 다른 조각들을 맞추어 하나의 완전한 그림을 이루는 과정 자체가 큐레이션의 성격을 띤다.',
    'brand.origin.memory.quote':
      '그것들은 각각 어떤 기억을 나타내요. 모두의 기억이 모여 맞추어지면, 우리의 집단 기억으로 이루어진 마졸리카 타일 벽이 되는 거죠.',

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      '마졸리카 타일 한 장. 중앙에 타이완 본섬, 네 모서리에 각각 4분의 1 송이의 꽃.',
    'brand.mark.hero.light.alt':
      'Taiwan.md 마졸리카 타일 심벌마크, 비스듬히 본 모습',
    'brand.mark.hero.dark.alt':
      'Taiwan.md 마졸리카 타일 심벌마크, 다크 프리셋, 비스듬히 본 모습',
    'brand.mark.hero.caption':
      '심벌마크, 라이트 프리셋(다크 모드에서는 다크 프리셋으로 바뀐다)',
    'brand.mark.structure.title': '구조',
    'brand.mark.structure.desc':
      '형태는 일제강점기 타이완 민가의 벽을 장식한 채색 마졸리카 타일에서 왔다.',
    'brand.mark.light.alt': 'Taiwan.md 마졸리카 타일 심벌마크, 라이트 프리셋',
    'brand.mark.dark.alt': 'Taiwan.md 마졸리카 타일 심벌마크, 다크 프리셋',
    'brand.mark.structure.shape.term': '형태',
    'brand.mark.structure.shape.desc':
      '정사각형. 네 모서리는 대칭이고, 양각선이 색면을 둘러싼다. 네 장을 맞붙이면 모서리의 꽃이 이어져 한 송이가 된다.',
    'brand.mark.structure.island.term': '섬',
    'brand.mark.structure.island.desc':
      '타이완 본섬의 윤곽을 빙렬 무늬로 잘게 나누고, 오프화이트, 크림 옐로, 로즈의 세 가지 색을 번갈아 배치한다.',
    'brand.mark.structure.corners.term': '네 모서리',
    'brand.mark.structure.corners.desc':
      '모서리마다 4분의 1 송이의 장미. 두 단의 꽃잎, 꽃 중심, 잎 두 장.',
    'brand.mark.structure.lines.term': '양각선',
    'brand.mark.structure.lines.desc':
      '모든 색면 사이에는 솟아오른 선이 있고, 유약은 선이 둘러싼 칸을 채운다.',
    'brand.mark.structure.glaze.term': '유약 면',
    'brand.mark.structure.glaze.desc':
      '유약은 양각선 가장자리에 두껍게 고이고, 평평한 면에는 약간의 기복이 있으며, 정상적인 소성에서 생기는 흠이 조금 있다. 기복과 흠은 좌표로 정해지므로, 같은 타일은 몇 번을 렌더링해도 똑같다.',
    'brand.mark.structure.source.term': '소스 코드',
    'brand.mark.sizes.title': '세 가지 크기',
    'brand.mark.sizes.desc':
      '유약 면과 네 모서리의 꽃이 보이지 않을 만큼 작아지면 플랫 버전으로 바꾼다. 16 px에는 따로 고정한 버전이 있다.',
    'brand.mark.sizes.render.label': '렌더링 버전',
    'brand.mark.sizes.render.text': '64 px 이상, 투명 배경 PNG',
    'brand.mark.sizes.flat.label': '플랫',
    'brand.mark.sizes.flat.text':
      '20–63 px: 타일 바탕과 섬만 남기고, 섬을 키워 로즈색 테두리를 두른다',
    'brand.mark.sizes.px16.text': '19 px 이하: 타일 바탕과 섬, 테두리 없음',
    'brand.mark.sizes.actual': '실제 크기 16 · 32 · 64 · 128',
    'brand.mark.versions.title': '색상 버전',
    'brand.mark.versions.desc':
      '밝은 바탕에는 보틀 그린 타일을 쓰고, 어두운 바탕에서는 바탕과 섬의 색을 맞바꾼다.',
    'brand.mark.versions.light': '라이트 프리셋 · 밝은 바탕',
    'brand.mark.versions.dark': '다크 프리셋 · 어두운 바탕',
    'brand.mark.versions.mono': '단색(벡터, 인쇄와 단색 용도)',
    'brand.mark.variable.title': '가변 키 비주얼',
    'brand.mark.variable.desc':
      '심벌마크는 하나의 규칙 체계다. 웹사이트와 앱에서는 늘 두 가지 프리셋을 쓴다. 행사와 프레젠테이션에서는 같은 규칙으로 저마다의 타일을 생성할 수 있다.',
    'brand.mark.variable.alt': '같은 규칙으로 생성한 마졸리카 타일 12장',
    'brand.mark.variable.fixed.term': '고정',
    'brand.mark.variable.fixed.desc':
      '정사각형, 중앙의 섬, 네 모서리의 4분의 1 송이 꽃, 양각선',
    'brand.mark.variable.vary.term': '가변',
    'brand.mark.variable.vary.desc':
      '유약 {glazes}종 × 모서리 꽃 {corners}종({cornerNames}) × 섬 분할 방식 {fills}종({fillNames}) × 잎 유무, 모두 {combos}가지',
    'brand.mark.variable.mark.term': '심벌마크',
    'brand.mark.variable.mark.desc':
      '장미 모서리 꽃, 빙렬 무늬 섬, 잎 있음. 유약은 두 가지 프리셋을 쓴다',

    'brand.preset.light': '라이트 프리셋',
    'brand.preset.dark': '다크 프리셋',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede':
      '아홉 글자 모두 같은 서체로 짜고, .md만 색을 바꾼다.',
    'brand.wordmark.guide.aria': '로고타입의 기준선, x높이, 대문자 높이',
    'brand.wordmark.guide.cap': '대문자 높이 {n}',
    'brand.wordmark.guide.xh': 'x높이 {n}',
    'brand.wordmark.guide.base': '기준선 0',
    'brand.wordmark.glyphs.title': '글자꼴',
    'brand.wordmark.glyphs.font.term': '서체',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader, 옵티컬 사이즈 72, 굵기 500(OFL)',
    'brand.wordmark.glyphs.spacing.term': '자간',
    'brand.wordmark.glyphs.spacing.desc':
      '전체를 {n}/1000 em 좁히고, 커닝은 서체에 내장된 쌍을 따른다',
    'brand.wordmark.glyphs.delivery.term': '납품 형식',
    'brand.wordmark.glyphs.delivery.desc':
      '모두 벡터 윤곽선으로 변환해, 받는 쪽에서 서체를 설치할 필요가 없다',
    'brand.wordmark.glyphs.note':
      'Newsreader는 Production Type이 Google Fonts를 위해 만든 뉴스 읽기용 세리프 서체로, 옵티컬 사이즈 축을 갖추고 있다. 로고타입에는 가장 큰 72를 써서 본문용 크기보다 획의 대비가 뚜렷하다. 오픈소스 서체를 쓰기 때문에 포크한 사이트도 자기 로고타입을 합법적으로 다시 만들 수 있다.',
    'brand.wordmark.ratio.title': '시그니처 비율',
    'brand.wordmark.ratio.desc':
      '대문자 높이 X(T의 높이)를 단위로 삼으므로, 키우거나 줄여도 비율이 무너지지 않는다.',
    'brand.wordmark.ratio.markHeight.term': '심벌마크 높이',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X, 대문자 높이에 맞추어 세로 가운데 정렬',
    'brand.wordmark.ratio.gap.term': '심벌마크와 글자 사이',
    'brand.wordmark.ratio.clear.term': '여백',
    'brand.wordmark.ratio.clear.desc':
      '사방 {n} X, 그 안에는 아무것도 두지 않는다',
    'brand.wordmark.ratio.zh.term': '중문 부제',
    'brand.wordmark.ratio.zh.desc':
      'Source Han Sans TC 500, 크기 {size} X, 자간 0.14 em, 기준선은 Taiwan 기준선에서 {base} X 아래, 왼쪽 끝은 T의 잉크 가장자리에 맞춘다',
    'brand.wordmark.ratio.min.term': '최소 크기',
    'brand.wordmark.ratio.min.desc':
      '시그니처 대문자 높이 {cap} px(전체 높이 약 {px} px). 이보다 작으면 심벌마크만 쓴다',
    'brand.wordmark.lockups.title': '시그니처',
    'brand.wordmark.lockups.desc':
      '중문 부제는 독자가 Taiwan.md를 모를 수 있는 자리에서 쓴다.',

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      '인터페이스는 먹과 종이로 구성하고, 포모사 그린은 강조에만 쓴다. 마졸리카 타일에는 별도의 유약 색 세트가 있다.',
    'brand.color.primary.title': '주 색상',
    'brand.color.darkValue': '다크',
    'brand.color.token.paper.name': '종이',
    'brand.color.token.paper.use': '페이지 바탕색',
    'brand.color.token.ink-1.name': '구로시오 먹',
    'brand.color.token.ink-1.use': '제목, 본문, 로고타입',
    'brand.color.token.brand.name': '포모사 그린',
    'brand.color.token.brand.use':
      '.md, 링크, 포커스 테두리, 지형 행 가운데 북회귀선 행',
    'brand.color.token.signal.name': '부겐빌레아',
    'brand.color.token.signal.use': '한 페이지에 한 곳: 정정, 가장 중요한 숫자',
    'brand.color.token.paper-2.name': '보조 종이',
    'brand.color.token.paper-2.use': '카드, 구역 교대 배색',
    'brand.color.token.ink-2.name': '보조 먹',
    'brand.color.token.ink-2.use': '보조 텍스트, 설명',
    'brand.color.token.ink-3.name': '주석 먹',
    'brand.color.token.ink-3.use': '캡션, 타임스탬프',
    'brand.color.token.line.name': '선',
    'brand.color.token.line.use': '테두리, 구분선',
    'brand.color.token.ok.name': '양호',
    'brand.color.token.ok.use': '통과, 검증됨',
    'brand.color.token.warn.name': '주의',
    'brand.color.token.warn.use': '확인 대기, 기한 지남',
    'brand.color.token.bad.name': '심각',
    'brand.color.token.bad.use': '실패, 깨진 링크',
    'brand.color.glaze.title': '유약 색',
    'brand.color.glaze.desc':
      '마졸리카 타일에만 쓴다. 밝은 바탕에는 라이트 프리셋, 어두운 바탕에는 다크 프리셋을 쓴다. 인터페이스의 글자, 버튼, 링크에는 유약 색을 쓰지 않는다.',
    'brand.color.glaze.note':
      '유약 색은 포모사 그린과 부겐빌레아의 짙고 옅은 색에 오프화이트와 크림 옐로를 더한 것이다. 인터페이스 색상표보다 채도를 낮추어 구운 유약처럼 보이게 했다. 각 색의 용도는',
    'brand.color.glaze.noteEnd': '에 적혀 있다.',
    'brand.color.glaze.contrast': '타일 바탕 대 페이지 바탕 {n}:1',
    'brand.color.area.title': '면적',
    'brand.color.area.desc':
      '초록이 정당의 색으로 읽히는 원인은 면적에 있다. 인터페이스에서 포모사 그린은 레이아웃의 10%를 넘지 않는다. 마졸리카 타일은 하나의 이미지로 다루며, 유약 색을 인터페이스 바탕에 깔지 않는다.',
    'brand.color.area.paper': '종이 {n}%',
    'brand.color.area.paper-2': '보조 종이 {n}%',
    'brand.color.area.ink-1': '먹 {n}%',
    'brand.color.area.brand': '그린 {n}%',
    'brand.color.area.note':
      '포모사 그린은 타이완 문화부의 “타이완 3색” 가운데 하나인 Formosan Green(Pantone 3295 C)으로, 2007년 국가문화총회가 발표했다. Taiwan.md가 줄곧 .md에 써 온 색이기도 하다. 부겐빌레아는 같은 3색 중 타이완 레드 계열에서 가져온 마젠타로, 흔히 쓰이는 정당 색 어디에도 쓰이지 않는 색상이다.',
    'brand.color.secondary.title': '보조 색상',
    'brand.color.secondary.desc':
      '상태 색에는 반드시 아이콘과 글자를 함께 쓰고, 색에만 의존하지 않는다.',
    'brand.color.contrast.title': '대비',
    'brand.color.contrast.desc': '기준은 WCAG 본문 4.5:1이다. 전체 검증에는',
    'brand.color.contrast.descEnd': '를 실행한다. 두 모드 모두 통과했다.',
    'brand.color.data.title': '데이터 색상',
    'brand.color.data.desc':
      '범주 색은 순서를 고정하며 반복해서 돌려 쓰지 않는다. 산점도와 지도에는 반드시 직접 레이블을 붙인다. 적록 색각 이상이 있으면 청색까치 블루와 멀구슬 퍼플을 구별할 수 없기 때문이다.',
    'brand.color.data.sequential': '순차 5단계',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      '기본 서체는 모두 오픈소스다. taiwan.md 웹사이트에서는 justfont가 후원하는 서체도 쓴다.',
    'brand.type.base.title': '기본 서체',
    'brand.type.base.desc':
      'SIL 오픈 폰트 라이선스이므로 포크한 사이트도 별도 설정 없이 쓸 수 있다. 중문 글자꼴은 타이완 교육부의 표준 자형을 따른다.',
    'brand.type.base.latin': '라틴 문자 제목, 로고타입',
    'brand.type.base.zhTitle': '중문 제목',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC / Source Han Serif TC · 600–900',
    'brand.type.base.sans': '인터페이스, 본문, 중문 부제',
    'brand.type.base.sans.font': 'Noto Sans TC / Source Han Sans TC · 400–700',
    'brand.type.base.mono': '숫자, 각주, 코드',
    'brand.type.web.title': '웹사이트 서체',
    'brand.type.web.desc':
      'justfont는 Taiwan.md의 서체 후원사이며, 웹 라이선스는 taiwan.md 도메인에만 적용된다. 모든 서체에 기본 서체가 대체 글꼴로 지정되어 있다.',
    'brand.type.web.body': '본문 · jf Jinxuan Latte',
    'brand.type.web.subhead': '소제목 · jf Lanyang Hei',
    'brand.type.web.quote': '인용 · jf Lanyang Ming',
    'brand.type.web.headline': '글 제목 · Rixing Song No. 2',

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      '라인 아이콘 {n}개. 선 굵기 1.75, 버트 선 끝, 마이터 모서리. 면은 채우지 않고 행 선으로 그린다.',
    'brand.icons.grammar.title': '문법',
    'brand.icons.grammar.aria': '아이콘 격자 도식',
    'brand.icons.grammar.grid.term': '격자',
    'brand.icons.grammar.grid.desc':
      '24칸. 도형은 가운데 20칸 안에 두고, 좌표는 정수와 .5를 쓴다.',
    'brand.icons.grammar.rows.term': '행 선',
    'brand.icons.grammar.rows.desc':
      '최대 두 줄, 행 간격은 4칸 이상. 평행한 획끼리는 3칸 이상 띄운다.',
    'brand.icons.grammar.taiwan.term': '타이완',
    'brand.icons.grammar.taiwan.desc':
      'island는 해안선으로 계산하며, 심벌마크와 같은 프로그램을 쓴다.',
    'brand.icons.grammar.color.term': '색',
    'brand.icons.grammar.color.desc': '항상 currentColor로, 글자 색을 따른다.',
    'brand.icons.grammar.a11y.term': '접근성',
    'brand.icons.grammar.a11y.desc':
      '장식용이면 aria-hidden을 붙인다. aria-label은 아이콘만 있는 버튼에만 붙인다.',
    'brand.icons.grammar.names.term': '이름',
    'brand.icons.grammar.names.desc':
      '영어 소문자 한 단어. 공개한 뒤에는 이름을 바꾸지 않는다.',
    'brand.icons.group.category': '분류',
    'brand.icons.group.interface': '인터페이스',
    'brand.icons.group.content': '콘텐츠',
    'brand.icons.group.count': '{n}개',
    'brand.icons.sizes.title': '크기',
    'brand.icons.sizes.desc':
      '사이트의 이모지는 빌드할 때 아이콘으로 바꾸며, 대응 항목은 {n}개다. 독자 댓글과 국기는 그대로 둔다.',
    'brand.icons.size.16': '내비게이션 바, 표, 태그',
    'brand.icons.size.20': '본문 줄 안, 버튼',
    'brand.icons.size.24': '카드, 단계',
    'brand.icons.size.32': '분류 격자, 제목 옆',
    'brand.icons.size.48': '큰 제목, 빈 상태',
    'brand.icons.label.island': '타이완 본섬',
    'brand.icons.label.scroll': '역사',
    'brand.icons.label.contour': '지리',
    'brand.icons.label.temple': '문화',
    'brand.icons.label.bowl': '음식',
    'brand.icons.label.brush': '예술',
    'brand.icons.label.music': '음악',
    'brand.icons.label.chip': '기술',
    'brand.icons.label.leaf': '자연',
    'brand.icons.label.person': '인물',
    'brand.icons.label.community': '사회',
    'brand.icons.label.coins': '경제',
    'brand.icons.label.scooter': '라이프스타일',
    'brand.icons.label.ballot': '정치',
    'brand.icons.label.search': '검색',
    'brand.icons.label.arrow': '이동',
    'brand.icons.label.arrow-up': '위로',
    'brand.icons.label.arrow-down': '아래로',
    'brand.icons.label.chevron': '다음',
    'brand.icons.label.chevron-left': '이전',
    'brand.icons.label.chevron-down': '펼치기',
    'brand.icons.label.chevron-up': '접기',
    'brand.icons.label.external': '외부 링크',
    'brand.icons.label.menu': '메뉴',
    'brand.icons.label.check': '완료',
    'brand.icons.label.close': '닫기',
    'brand.icons.label.alert': '주의',
    'brand.icons.label.info': '설명',
    'brand.icons.label.question': '질문',
    'brand.icons.label.ban': '금지',
    'brand.icons.label.clock': '시간',
    'brand.icons.label.calendar': '날짜',
    'brand.icons.label.id': '신분증',
    'brand.icons.label.link': '링크',
    'brand.icons.label.refresh': '새로 고침',
    'brand.icons.label.copy': '복사',
    'brand.icons.label.share': '공유',
    'brand.icons.label.download': '다운로드',
    'brand.icons.label.eye': '보기',
    'brand.icons.label.pin': '장소',
    'brand.icons.label.flag': '표시',
    'brand.icons.label.mail': '메일',
    'brand.icons.label.comment': '댓글',
    'brand.icons.label.language': '언어',
    'brand.icons.label.globe': '세계',
    'brand.icons.label.home': '홈',
    'brand.icons.label.pen': '쓰기',
    'brand.icons.label.clip': '첨부',
    'brand.icons.label.save': '저장',
    'brand.icons.label.code': '코드',
    'brand.icons.label.branch': '브랜치',
    'brand.icons.label.commit': '커밋',
    'brand.icons.label.play': '재생',
    'brand.icons.label.pause': '일시 정지',
    'brand.icons.label.stop': '정지',
    'brand.icons.label.volume': '읽어 주기',
    'brand.icons.label.type': '글자 크기',
    'brand.icons.label.sun': '라이트',
    'brand.icons.label.moon': '다크',
    'brand.icons.label.book': '책',
    'brand.icons.label.archive': '문서',
    'brand.icons.label.news': '보도',
    'brand.icons.label.chart': '데이터',
    'brand.icons.label.map': '지도',
    'brand.icons.label.mountain': '산',
    'brand.icons.label.wave': '바다',
    'brand.icons.label.seed': '새싹',
    'brand.icons.label.city': '도시',
    'brand.icons.label.civic': '공공 기관',
    'brand.icons.label.train': '교통',
    'brand.icons.label.lantern': '등롱',
    'brand.icons.label.camera': '영상',
    'brand.icons.label.screen': '화면',
    'brand.icons.label.mic': '마이크',
    'brand.icons.label.headphones': '소리',
    'brand.icons.label.art': '팔레트',
    'brand.icons.label.cap': '배움',
    'brand.icons.label.briefcase': '일',
    'brand.icons.label.medical': '의료',
    'brand.icons.label.balance': '비교',
    'brand.icons.label.heart': '좋아요',
    'brand.icons.label.trophy': '성취',
    'brand.icons.label.spark': '하이라이트',
    'brand.icons.label.shield': '보호',
    'brand.icons.label.tool': '도구',
    'brand.icons.label.network': '네트워크',
    'brand.icons.label.dna': '생명체',
    'brand.icons.label.bug': '오류 신고',
    'brand.icons.label.door': '입구',
    'brand.icons.label.dice': '무작위',
    'brand.icons.label.plug': '연결',
    'brand.icons.label.antenna': '신호',
    'brand.icons.label.flame': '인기',
    'brand.icons.label.brain': '의식',
    'brand.icons.label.bone': '골격',
    'brand.icons.label.lungs': '호흡',
    'brand.icons.label.petri': '배양',

    // ── 07 Graphic Elements ──────────────────────────────────────
    'brand.graphics.lede':
      '마졸리카 타일은 한 장씩 이어져 벽이 된다. 본섬의 지형 행과 글의 유전자 띠가 나머지 두 가지 그래픽이다.',
    'brand.graphics.wall.title': '타일 벽',
    'brand.graphics.wall.desc':
      '타일 네 장의 모서리가 만나는 곳에서 꽃 한 송이로 합쳐진다. 심벌마크 타일도 벽 속에 섞여 다른 타일과 같은 규칙을 따른다.',
    'brand.graphics.wall.alt': '마졸리카 타일 벽 {cols} × {rows}',
    'brand.graphics.wall.spec.term': '사양',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}, {tiles}장, 문양 {kinds}종',
    'brand.graphics.wall.useIn':
      '홈과 분류 페이지의 넓은 면, 프레젠테이션 표지, 행사 배경막',
    'brand.graphics.wall.notIn':
      '글 본문. 또한 타일 한 장 한 장을 알아볼 수 없을 만큼 줄이지 않는다',
    'brand.graphics.close.alt': '마졸리카 타일 벽 근경',
    'brand.graphics.close.caption':
      '가까이서 본 타일 벽. 타일 네 장의 모서리가 만나는 곳에서 꽃 한 송이로 합쳐진다',
    'brand.graphics.mold.title': '같은 틀, 다른 유약',
    'brand.graphics.mold.desc': '같은 틀에 유약을 바꾸면 또 다른 타일이 된다.',
    'brand.graphics.mold.alt': '같은 틀을 유약 8종으로 구운 모습',
    'brand.graphics.macro.alt': '마졸리카 타일 유약 면 근경',
    'brand.graphics.macro.caption':
      '소성: 유약은 양각선 가장자리에 두껍게 고이고, 평평한 면에는 기복이 있으며, 정상적인 소성에서 생기는 흠이 조금 있다',
    'brand.graphics.ridge.title': '지형 행',
    'brand.graphics.ridge.desc':
      '타이완 본섬을 {n}개 행으로 자르고 실제 고도에 따라 들어 올린다. 북회귀선이 지나는 행은 포모사 그린으로 칠한다.',
    'brand.graphics.ridge.history':
      'v2의 심벌마크 “행 섬”은 이것을 평평하게 눕힌 것이다. v3부터 심벌마크는 모두 마졸리카 타일을 쓰고, “행 섬”은 그래픽으로만 쓴다.',
    'brand.graphics.ridge.flat.aria': 'Taiwan.md 심벌마크: 행 섬',
    'brand.graphics.ridge.raised.aria':
      '지형 행: 타이완 본섬을 {n}개 행으로 나누어 실제 고도에 따라 들어 올린 모습',
    'brand.graphics.ridge.flat.label': '눕힘',
    'brand.graphics.ridge.flat.text': '행 섬, {n}개 행',
    'brand.graphics.ridge.raised.label': '들어 올림',
    'brand.graphics.ridge.raised.text':
      '지형 행, {n}개 행, 각 점의 높이는 실제 고도에서 가져온다',
    'brand.graphics.ridge.useIn':
      '데이터 페이지, 지도 페이지, 타이완의 지형을 다루는 곳',
    'brand.graphics.ridge.notIn':
      '글 본문. 또한 바탕 무늬로 면 전체에 깔지 않는다',
    'brand.graphics.ridge.lift.term': '들어 올리는 높이',
    'brand.graphics.ridge.lift.desc':
      '가장 높은 점도 레이아웃 높이의 15%를 넘지 않는다',
    'brand.graphics.genes.title': '유전자 띠',
    'brand.graphics.genes.desc':
      '글 카드의 표지 이미지에서 픽셀 한 줄을 뽑아 색 띠로 늘인다. 색은 모두 글 자체에서 온다. 개념은 CHEYUWU 2023 가이드라인의 유전자 띠에서 왔다.',
    'brand.graphics.genes.owl': '황갈색물고기올빼미',
    'brand.graphics.genes.taiwania': '다안강 의천검',
    'brand.graphics.genes.typhoon': '태풍',
    'brand.graphics.genes.nightMarket': '야시장 문화',
    'brand.graphics.genes.soySauce': '타이완 간장',
    'brand.graphics.genes.breakfast': '타이완 아침 식사 문화',

    // ── 08 Topic Tiles ───────────────────────────────────────────
    'brand.categories.lede':
      '13개 주요 주제마다 타일을 한 장씩 굽는다. 타일 중심에는 그 주제의 모티프를 그리고, 네 모서리와 네 변은 벽의 타일과 같게 했다. 그래서 13장을 이어 붙여도 모서리 꽃은 그대로 한 송이로 핀다.',
    'brand.categories.set.title': '13장',
    'brand.categories.set.redrawn':
      '다음 타일은 실물 마졸리카 타일의 화법에 따라 다시 그렸다: {names}. “1차”로 표시된 타일 {n}장도 같은 화법으로 다시 그린다.',
    'brand.categories.set.all':
      '13장 모두 실물 마졸리카 타일의 화법으로 그린다. 주체는 크게 그려 서로 겹치게 하고, 모든 색면을 양각선으로 둘러싼다.',
    'brand.categories.firstRound': '1차',
    'brand.categories.tile.alt': '{name} 주제 타일: {motif}, {glaze} 유약',
    'brand.categories.tile.meta': '{motif} · {glaze}',
    'brand.categories.method.title': '화법',
    'brand.categories.method.desc':
      '일제강점기 타이완 시장에서 유통된 마졸리카 타일을 따라 그린다. 붓을 들기 전에 먼저 실물을 본다.',
    'brand.categories.method.rule.1':
      '먼저 실물을 찾는다. 실제 마졸리카 타일에 그려진 적이 있는 소재는 그 구도와 필치를 따른다. 실물에 없는 소재(예를 들어 기술, 정치)는 1차의 소재를 그대로 쓰되, 같은 화법으로 그린다.',
    'brand.categories.method.rule.2':
      '주체는 크게 그려 서로 겹치게 하고, 바탕 위에 따로따로 떠 있게 하지 않는다.',
    'brand.categories.method.rule.3':
      '형태 안에 그러데이션과 질감을 둔다. 복숭아는 연지색에서 연한 초록으로 번지게 하고, 파인애플은 칸마다 밝은 유약을 한 획씩 얹는다.',
    'brand.categories.method.rule.4':
      '잎은 절반은 짙게, 절반은 옅게 칠하고, 가운데 잎맥 하나로 나눈다.',
    'brand.categories.method.rule.5':
      '모든 색면은 양각선으로 둘러싼다. 양각선의 굵기는 두 가지뿐이다. 바깥 윤곽은 모서리 꽃과 같은 굵기로, 안쪽 경계는 그보다 한 단계 가늘게 한다. 앞에 있는 것이 뒤에 있는 것의 양각선을 덮는다.',
    'brand.categories.method.rule.6':
      '세부는 가는 선이 아니라 색면으로 그린다. 꽃잎의 무늬, 물감, 구슬, 매듭은 모두 한 덩어리씩의 유약이다.',
    'brand.categories.method.center.term': '타일 중심',
    'brand.categories.method.center.desc':
      '타일 한 장에 주제 하나. 모티프는 십자형 범위 안에 그리고(네 모서리는 모서리 꽃에, 네 변의 가운데는 꽃봉오리에 남겨 둔다), 무게중심은 타일 중심에서 상하좌우 2% 이내에 둔다',
    'brand.categories.method.glaze.term': '유약 색',
    'brand.categories.method.glaze.desc':
      '임시로 유약 여섯 가지를 쓴다. 지리와 자연은 아카시아, 역사와 정치는 붉은 벽돌, 사회와 인물은 청색까치, 음식과 라이프스타일은 크림 옐로, 예술·음악·문화는 부겐빌레아, 경제와 기술은 멀구슬. 분류 방식은 아직 정해지지 않았다',
    'brand.categories.method.useIn':
      '홈의 13개 주요 주제(레이아웃은 아직 시험 중)',
    'brand.categories.method.details.term': '세칙',
    'brand.categories.method.details.desc':
      ': 그리기 원칙과 경험, 무게중심 점검 도구 포함',

    // ── 09 Layout and Voice ──────────────────────────────────────
    'brand.layout.lede':
      '직각, 가는 선, 여백. 친구에게 타이완을 소개하듯 말한다.',
    'brand.layout.measure.title': '콘텐츠 너비',
    'brand.layout.measure.desc': '수치는',
    'brand.layout.measure.descEnd': '에 있다.',
    'brand.layout.measure.prose': '홈, 소개, 일기',
    'brand.layout.measure.article': '글 2단',
    'brand.layout.measure.wide': '목록, 데이터, 연표',
    'brand.layout.spacing.term': '간격',
    'brand.layout.spacing.desc': '1.5 / 2 / 2.5 / 3 / 4 rem의 5단계',
    'brand.layout.radius.term': '모서리 둥글기',
    'brand.layout.radius.desc':
      '심벌마크와 행은 직각. 카드 8 px, 태그 16 px, 사진에는 쓰지 않는다',
    'brand.layout.shadow.term': '그림자',
    'brand.layout.shadow.desc':
      '콘텐츠 위에 뜨는 메뉴와 팝업에만 쓴다. 카드는 1 px 선을 쓴다',
    'brand.layout.voice.title': '어조',
    'brand.layout.voice.desc':
      '입장을 가져도 되지만 근거가 있어야 한다. 글쓰기의 절제는 MANIFESTO §11에 정해 두었다.',
    'brand.layout.voice.yes': '이렇게 말한다',
    'brand.layout.voice.no': '이렇게 말하지 않는다',
    'brand.layout.voice.yes.1':
      '1988년, 사진가가 장비를 짊어지고 윈린의 염전으로 들어갔다.',
    'brand.layout.voice.no.1':
      '아름다운 보물섬 타이완에 오신 것을 환영합니다. 함께 탐험해 볼까요……',
    'brand.layout.voice.yes.2':
      '황갈색물고기올빼미 한 쌍이 살아가려면 6킬로미터의 계류가 필요하다.',
    'brand.layout.voice.no.2':
      '더 나은 지식 생태계를 만들기 위해 끊임없이 발전하고 있습니다.',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      '인용마다 등급을, 기사마다 출처 점수를 매깁니다. 등급은 색·기호·글자 세 가지로 함께 표시해 하나가 빠져도 알아볼 수 있게 합니다.',
    'brand.sources.grades.title': '네 가지 등급',
    'brand.sources.grades.desc':
      '같은 초록 계열을 진한 순서로 써서 색각 이상이 있어도 명암으로 구분할 수 있습니다. 글자는 항상 먹색이며 WCAG AA 대비를 통과합니다. 정의는 SOURCES.md 등급표를 따릅니다.',
    'brand.sources.col.sample': '견본',
    'brand.sources.col.glyph': '기호',
    'brand.sources.col.color': '색상(라이트 / 다크)',
    'brand.sources.col.def': '정의',
    'brand.sources.glyph.h': '막대 3개 모두 채움',
    'brand.sources.glyph.m': '막대 2개 채움',
    'brand.sources.glyph.l': '막대 1개 채움',
    'brand.sources.glyph.u': '막대 3개 모두 빈 테두리, 바깥 테두리는 점선',
    'brand.sources.unrated.title': '미분류와 낮음의 차이',
    'brand.sources.unrated.desc':
      '낮음은 이미 판정된 등급으로 개인 블로그, 퍼온 글, 책임 주체를 알 수 없는 사이트가 해당합니다. 미분류는 등급표에 아직 그 사이트가 없다는 뜻입니다. 당분간 낮음과 같은 가중치로 계산하지만 화면에서 낮음으로 표시하면 안 되므로, 빈 막대와 점선으로 막대 1개를 채운 낮음과 구분합니다.',
    'brand.sources.score.title': '출처 점수',
    'brand.sources.score.desc':
      "요약 상자는 점수를 가장 크게 보여 주고, 옆의 비율 막대로 구성을 보여 줍니다. '등급 보는 법'을 펼치면 등급마다 한 줄씩 나옵니다. 계산 규칙과 단서는 마지막에 작은 글자로 둡니다.",
    'brand.sources.score.color':
      '점수는 항상 먹색이며 구간에 따라 색을 바꾸지 않습니다. 점수는 구성의 요약이라 빨강·노랑·초록으로 칠하면 좋고 나쁨의 판정처럼 읽힙니다. 점수의 근거는 비율 막대로 보여 줍니다.',
    'brand.sources.use.title': '사용법',
    'brand.sources.use.1':
      '참고 자료 목록: 각 각주 맨 앞에 테두리 있는 태그 하나.',
    'brand.sources.use.2':
      '요약 상자: 비율 막대 옆에는 테두리 없는 건수, 등급 설명에는 테두리 있는 태그.',
    'brand.sources.use.3':
      '각주 호버 카드: 태그를 카드 맨 윗줄로 옮겨 출처 제목이 잘리지 않게 합니다.',
    'brand.sources.use.code.before': '세 곳 모두 같은 컴포넌트 ',
    'brand.sources.use.code.after': '를 호출하며 태그를 손으로 쓰지 않습니다.',
    'brand.sources.dont.title': '이렇게 쓰지 마세요',
    'brand.sources.dont.color.title': '색으로만 표시',
    'brand.sources.dont.color.desc':
      '기호와 글자를 빼면 색각 이상이 있는 독자는 등급을 구분하지 못합니다.',
    'brand.sources.dont.traffic.title': '점수를 신호등 색으로',
    'brand.sources.dont.traffic.desc':
      '점수는 구성의 요약이라, 색을 칠하면 판정처럼 읽힙니다.',
    'brand.sources.dont.bare.title': '제목 앞에 맨 글자',
    'brand.sources.dont.bare.desc':
      '등급은 컴포넌트로 렌더링해야 호버 카드가 옮길 수 있습니다.',
    'brand.sources.dont.alarm.title': '낮음이나 미분류를 경고로 표시',
    'brand.sources.dont.alarm.desc':
      '낮음은 출처의 종류이고 미분류는 아직 판정 전이라, 둘 다 기사가 틀렸다는 뜻이 아닙니다.',

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      '64 px보다 작은 타일에는 플랫 버전을 쓴다. 넓은 면은 타일 벽에 맡긴다. 심벌마크와 글자는 언제나 단색 바탕 위에 둔다.',
    'brand.apps.web.title': '웹사이트',
    'brand.apps.web.desc':
      '헤더의 타일은 22 px밖에 되지 않으므로 플랫 버전을 쓴다. 홈의 넓은 면은 타일 벽에 맡기고, 제목은 벽 위에 겹치지 않고 벽 아래의 종이 위에 둔다.',
    'brand.apps.web.home.label': '홈',
    'brand.apps.web.home.text':
      '전체 폭 타일 벽, 높이는 첫 화면의 약 3분의 1. 제목과 버튼은 벽 아래의 종이 위에 둔다',
    'brand.apps.web.header.label': '헤더 · 실제 크기',
    'brand.apps.web.header.text':
      '시그니처 대문자 높이 13 px, 타일 22 px는 플랫 버전. 다크 모드에서는 다크 플랫 버전으로 바꾼다',
    'brand.apps.web.card.label': '글 카드',
    'brand.apps.web.card.text':
      '표지 이미지와 유전자 띠. 마졸리카 타일은 넣지 않으며, 글 자신의 색이 우선이다',
    'brand.apps.share.title': '공유',
    'brand.apps.share.desc':
      '공유 이미지는 꽃을 알아볼 수 있을 만큼 타일을 크게 보여야 한다. 시그니처 대문자 높이는 38 px 이상, 타일은 64 px 이상으로 하고 렌더링 버전을 쓴다.',
    'brand.apps.share.og.label': 'OG 공유 이미지',
    'brand.apps.share.og.text':
      '1200 × 630, 벽을 오른쪽 가장자리에 블리드로 배치',
    'brand.apps.share.spore.label': 'SNS 게시물(포자) 정사각 이미지',
    'brand.apps.share.spore.text': '1080 × 1080, 위에 벽, 아래에 글자',
    'brand.apps.devices.title': '앱과 브라우저 탭',
    'brand.apps.devices.desc':
      '앱 아이콘은 타일 전체를 그대로 쓰고 바탕색을 따로 더하지 않는다. 브라우저 탭에는 16 px 고정 버전을 쓴다.',
    'brand.apps.devices.appLight.alt': '앱 아이콘 · 라이트',
    'brand.apps.devices.appDark.alt': '앱 아이콘 · 다크',
    'brand.apps.devices.homeLight': '홈 화면 · 라이트',
    'brand.apps.devices.homeDark': '홈 화면 · 다크',
    'brand.apps.devices.tabs.label': '탭과 아이콘 크기 단계 · 실제 크기',
    'brand.apps.devices.tabs.text':
      '192 · 128 · 64 렌더링 버전, 32 플랫, 16 고정',
    'brand.apps.print.title': '프레젠테이션과 인쇄',
    'brand.apps.print.desc':
      '프레젠테이션 표지는 벽을 바탕으로 하고, 내용은 종이 카드 위에 둔다. 스티커는 타일의 바깥 가장자리를 따라 자르고 흰 테두리를 한 바퀴 남긴다.',
    'brand.apps.print.slide.label': '프레젠테이션 표지',
    'brand.apps.print.stickerLight.alt': '스티커 · 라이트',
    'brand.apps.print.stickerDark.alt': '스티커 · 다크',
    'brand.apps.print.sticker.label': '스티커',
    'brand.apps.print.sticker.text':
      '타일 바깥 가장자리를 따라 칼선 재단, 흰 테두리 3 mm',

    // ── 11 Usage Guidelines ──────────────────────────────────────
    'brand.use.lede':
      '콘텐츠는 CC BY-SA 4.0, 코드는 MIT이며, 아이덴티티 소재도 똑같이 공개한다. Taiwan.md라는 이름은 먼저 문의해야 한다.',
    'brand.use.rights.title': '누가 어떻게 쓸 수 있는가',
    'brand.use.free.title': '문의 없이 사용',
    'brand.use.free.1': '보도, 논평, 교육, 연구에서 Taiwan.md를 언급하는 것',
    'brand.use.free.2':
      'taiwan.md로 연결되는 버튼, 배지, 프레젠테이션 슬라이드',
    'brand.use.free.3': '다운로드 구역의 파일을 그대로 쓰는 것',
    'brand.use.free.4': '라인 아이콘(MIT)',
    'brand.use.credit.title': '출처 표기',
    'brand.use.credit.1':
      '포크한 사이트가 레이아웃, 아이콘, 지형 행의 생성 방식을 이어 쓰는 경우',
    'brand.use.credit.2':
      '푸터나 README에 “Built on Taiwan.md”라고 쓰고 링크를 건다',
    'brand.use.ask.title': '먼저 문의',
    'brand.use.ask.1': '공식 관계, 승인, 제휴를 암시하는 사용',
    'brand.use.ask.2': '상품, 모금, 선거 또는 정치 선전',
    'brand.use.ask.3': '수정한 뒤에도 Taiwan.md라는 이름을 쓰는 경우',
    'brand.use.ask.4':
      'Taiwan.md 밖에서 타일 생성기나 타일 이미지를 쓰는 경우. 포크한 사이트와 상업 제품 포함',
    'brand.use.ask.tile.before':
      '타일 생성기와 타일 이미지: 먼저 작가 우저위에게 연락한다. 연락처:',
    'brand.use.ask.tile.after': '(라이선스: docs/brand/tile/NOTICE.md 참조).',
    'brand.use.ask.name': 'Taiwan.md 이름 및 기타 브랜드 사용:',
    'brand.use.forkbar.title': '포크 표기 바',
    'brand.use.forkbar.desc':
      '포크한 사이트가 페이지 맨 위나 푸터에 둔다. 타일 생성기로 자기 심벌마크를 만들려면 먼저 작가 우저위의 동의를 얻어야 한다(cheyuwu.com).',
    'brand.use.forkbar.before': 'Japan.md는',
    'brand.use.forkbar.after': '오픈소스 지식 베이스 아키텍처를 기반으로 한다',
    'brand.use.misuse.title': '잘못된 사용',
    'brand.use.misuse.glaze.title': '규정 밖의 유약 색으로 바꾸기',
    'brand.use.misuse.glaze.desc':
      '유약 색은 두 가지 프리셋과 문법이 정한 유약 8종에서만 고른다.',
    'brand.use.misuse.stretch.title': '가로로 늘이거나 세로로 누르기',
    'brand.use.misuse.stretch.desc': '마졸리카 타일은 정사각형이다.',
    'brand.use.misuse.rotate.title': '회전',
    'brand.use.misuse.rotate.desc': '섬은 언제나 북쪽이 위를 향한다.',
    'brand.use.misuse.dark.title': '라이트 프리셋을 어두운 바탕에 쓰기',
    'brand.use.misuse.dark.desc':
      '보틀 그린 타일 바탕은 어두운 바탕에서 윤곽이 보이지 않는다. 어두운 바탕에는 다크 프리셋을 쓴다.',
    'brand.use.misuse.flat.title': '큰 크기에 플랫 버전 쓰기',
    'brand.use.misuse.flat.desc':
      '플랫 버전은 32 px 이하에만 쓴다. 64 px 이상에서는 렌더링 버전을 쓴다.',
    'brand.use.misuse.crop.title': '네 모서리의 꽃 잘라 내기',
    'brand.use.misuse.crop.desc':
      '네 모서리는 각각 4분의 1 송이의 꽃이며, 잘라 내면 벽으로 이어 붙일 수 없다.',
    'brand.use.misuse.flag.title': '심벌마크 대신 국기 쓰기',
    'brand.use.misuse.flag.desc': 'Taiwan.md는 정부도 정당도 아니다.',
    'brand.use.misuse.photo.title': '사진 위에 바로 얹기',
    'brand.use.misuse.photo.desc':
      '마졸리카 타일은 단색 바탕 위에 두고, 주위에 여백을 둔다.',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      '외부에는 기본적으로 “심벌마크 · 라이트”와 “심벌마크 · 다크” 두 장의 PNG를 준다. 벡터 파일에는 유약 면의 질감이 없으며, 인쇄와 커팅용이다.',
    'brand.downloads.render.title': '심벌마크 · 렌더링 버전',
    'brand.downloads.render.note':
      '64 px 이상에서는 이 세트를 쓴다. 투명 배경 PNG.',
    'brand.downloads.render.light': '심벌마크 · 라이트 {n}',
    'brand.downloads.render.dark': '심벌마크 · 다크 {n}',
    'brand.downloads.vector.title': '심벌마크 · 벡터',
    'brand.downloads.vector.note':
      '인쇄와 레이저 커팅용. 유약 면의 질감은 없다.',
    'brand.downloads.vector.light': '벡터 · 라이트',
    'brand.downloads.vector.dark': '벡터 · 다크',
    'brand.downloads.vector.mono': '벡터 · 단색',
    'brand.downloads.vector.wordmark': '로고타입',
    'brand.downloads.small.title': '작은 크기',
    'brand.downloads.small.note': '32 px 플랫 버전, 16 px 고정 버전.',
    'brand.downloads.small.light': '{n} px · 라이트',
    'brand.downloads.small.dark': '{n} px · 다크',
    'brand.downloads.wall.title': '타일 벽과 색채',
    'brand.downloads.wall.wall': '타일 벽 4800 × 1920',
    'brand.downloads.wall.glazeTokens': '유약 색 토큰',
    'brand.downloads.wall.uiTokens': '인터페이스 색 토큰',
    'brand.downloads.ridge.title': '지형 행',
    'brand.downloads.ridge.note':
      '그래픽 요소로, 데이터 페이지와 지도 페이지에서 쓴다. v2의 “행 섬” 심벌마크는 사용을 중단했다.',
    'brand.downloads.ridge.light': '지형 행 · 밝은 바탕',
    'brand.downloads.ridge.dark': '지형 행 · 어두운 바탕',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      '심벌마크를 마졸리카 타일로 바꾸었다. 타이완 본섬을 중앙에 박고, 세 가지 색의 빙렬 무늬, 네 모서리에 4분의 1 송이의 장미를 두었다. 유약 색의 두 가지 프리셋, 가변 키 비주얼, 타일 벽을 더했다. 렌더링 이미지는 미리 구워 둔 뒤 페이지에 올린다. “행 섬” 심벌마크는 사용을 중단하고 그래픽 요소(지형 행)로 남겼다.',
    'brand.colophon.v2_2':
      '로고타입을 Newsreader 단일 패밀리로, 중문 부제를 Source Han Sans로, 심벌마크를 {n}개 행으로 바꾸었다.',
    'brand.colophon.v2_0':
      '“행 섬” 심벌마크, 두 모드의 색 토큰, 라인 아이콘, 이 매뉴얼.',
    'brand.colophon.v1_0':
      '헤더 로고를 처음으로 납품 가능한 자산으로 분리했다.',
    'brand.colophon.credits.before':
      '방법은 국립성공대학교 ICID 지식 베이스의 아이덴티티 시스템과 CHEYUWU 2023 가이드라인을 참고했다. 디자인 연구: ',
    'brand.colophon.credits.mid': '. 소스 코드와 서체 라이선스: ',
    'brand.colophon.credits.end': '.',

    // ── Terms from data files ────────────────────────────────────
    'brand.data.role.tile-ground': '유약 바탕',
    'brand.data.role.tile-island': '섬 몸체',
    'brand.data.role.tile-island2': '섬의 두 번째 색',
    'brand.data.role.tile-petal': '꽃잎',
    'brand.data.role.tile-petal2': '꽃 중심 바깥 고리',
    'brand.data.role.tile-core': '꽃 중심',
    'brand.data.role.tile-leaf': '잎',
    'brand.data.role.tile-line': '양각선',
    'brand.data.corner.rose': '장미',
    'brand.data.corner.fan': '둥근 부채',
    'brand.data.corner.round-petal': '둥근 꽃잎',
    'brand.data.corner.cross-leaf': '십자 잎',
    'brand.data.fill.two-tone': '두 색',
    'brand.data.fill.scale': '비늘',
    'brand.data.fill.vein': '잎맥',
    'brand.data.fill.crackle': '빙렬',
    'brand.data.glaze.mark-light': '심벌마크 · 라이트',
    'brand.data.glaze.mark-dark': '심벌마크 · 다크',
    'brand.data.glaze.magpie': '청색까치',
    'brand.data.glaze.brick': '붉은 벽돌',
    'brand.data.glaze.bougainvillea': '부겐빌레아',
    'brand.data.glaze.acacia': '아카시아',
    'brand.data.glaze.cream': '크림 옐로',
    'brand.data.glaze.chinaberry': '멀구슬',
    'brand.data.motif.history': '두루마리',
    'brand.data.motif.geography': '등고선(산)',
    'brand.data.motif.culture': '사원',
    'brand.data.motif.food': '파인애플, 복숭아, 바나나',
    'brand.data.motif.art': '팔레트',
    'brand.data.motif.music': '월금',
    'brand.data.motif.technology': '칩, 호접란',
    'brand.data.motif.nature': '타이완 백합',
    'brand.data.motif.people': '옆얼굴 부조',
    'brand.data.motif.society': '둥글게 둘러선 사람들',
    'brand.data.motif.economy': '옛 동전',
    'brand.data.motif.lifestyle': '스쿠터',
    'brand.data.motif.politics': '투표함',
    'brand.data.datacolor.formosan-green': '포모사 그린',
    'brand.data.datacolor.magpie-blue': '청색까치 블루',
    'brand.data.datacolor.bougainvillea': '부겐빌레아',
    'brand.data.datacolor.acacia-green': '아카시아 그린',
    'brand.data.datacolor.chinaberry-purple': '멀구슬 퍼플',
    'brand.data.datacolor.brick-orange': '벽돌 오렌지',
  },
} as const;
