---
title: '대만의 인공지능 발전과 미래 전략: 하드웨어 입장권은 확보했다, 다음 격전지는 어디인가'
description: '2024년 10월 8일 노벨 물리학상이 Hopfield와 Hinton에게 수여되었고, 이튿날 화학상은 AlphaFold 연구팀 세 명에게 돌아갔다. 같은 해 5월 29일, 젠슨 황은 타이베이 닝샤 야시장에서 모리스 창과 함께 굴전(蚵仔煎)을 먹었다. 대만은 전 세계 AI 서버의 90%, 첨단 웨이퍼의 72%를 생산하지만, 42년간 이어진 신경망 문제와 50년간 풀리지 않았던 단백질 구조 예측 문제의 해답에서는 부재했다. PTT 창립자 두이진(杜奕瑾)의 Taiwan AI Labs부터 국가과학기술위원회(NSTC)가 투자하는 번체 중국어 LLM 모델 TAIDE에 이르기까지, 이 섬이 단순히 위탁 생산 공장 역할만 하는 것으로 충분할까?'
date: 2026-03-19
category: 'Technology'
tags:
  [
    '인공지능',
    'AI',
    '반도체',
    '기술 정책',
    '디지털 전환',
    '노벨상',
    'AlphaFold',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md'
difficulty: 'advanced'
readingTime: 18
featured: true
lastVerified: 2026-05-19
lastHumanReview: true
image: '/article-images/technology/alphafold-cbln1-structure-2025.webp'
imageCredit: 'BQUB25-UPoch (own work, AlphaFold + PyMOL)'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Estructura_tridimensional_de_la_prote%C3%AFna_CBLN1_per_AlphaFold_amb_codificaci%C3%B3_rainbow.png'
translatedFrom: 'Technology/台灣人工智慧發展與未來策略.md'
sourceCommitSha: 'ad004df091'
sourceContentHash: 'sha256:7fd5cd0f429011a8'
sourceBodyHash: 'sha256:281cd71fd1a0becd'
translatedAt: '2026-12-24T20:14:27.108914+00:00'
---

# 타이완 인공지능 발전과 미래 전략: 하드웨어 입장권은 확보했다, 다음 전장은 어디인가

> **30초 요약:** 2024년 10월 8일, 노벨 물리학상은 홉필드 네트워크(Hopfield Network)를 고안한 물리학자와 역전파(backpropagation) 알고리즘을 정립한 인지과학자에게 수여되었다[^N1]. 이튿날인 10월 9일, 노벨 화학상은 AI를 이용해 50년 된 단백질 구조 예측 난제를 해결한 세 명의 연구자에게 돌아갔다[^N2]. 같은 해 5월 29일, 엔비디아(NVIDIA) CEO 젠슨 황은 타이베이 닝샤 야시장에서 모리스 창(장충모), 리파리(임백리), 차이리싱(채력행)과 함께 굴전(蚵仔煎)을 먹었다. TSMC는 전 세계 파운드리 시장 매출의 72%를 점유하고 있으며, 폭스콘, 콴타, 위스트론은 전 세계 AI 서버의 90%를 합산 생산한다. 그러나 이틀 연속 이어지며 42년에 걸친 신경망 역사의 정당성을 부여한 과학적 의식 속에서, 타이완 출신의 이름은 단 하나도 없었다. PTT 창립자 두이진이 설립한 타이완 인공지능 실험실(Taiwan AI Labs)부터 정부가 주력하는 번체 중국어 거대언어모델 TAIDE에 이르기까지, 'AI 제조'를 넘어 'AI 그 자체가 되기 위한' 도박이 진행 중이다.

---

## 42년의 확증: 2024 노벨상 이틀 연속 발표

2024년 10월 8일 오전, 스톡홀름. 스웨덴 왕립 과학원은 올해 노벨 물리학상을 두 명의 AI 과학자에게 수여한다고 발표했다. 수상자는 91세의 프린스턴 명예교수 존 J. 홉필드(John J. Hopfield)와 5개월 전 구글을 퇴사한 76세의 제프리 힌튼(Geoffrey Hinton)이다. 상금은 1,100만 스웨덴 크로나이며, 두 사람이 절반씩 나누어 갖는다[^N1].

심사위원회는 수상 이유로 「인공 신경망을 이용한 머신러닝을 가능하게 한 기초적 발견과 발명」(for foundational discoveries and inventions that enable machine learning with artificial neural networks)을 꼽았다[^N1]. 이는 노벨 물리학상 역사상 처음으로 신경망이라는 분야에 직접 상을 수여한 사례이다.

다음 날인 10월 9일에는 화학상이 발표되었다. 수상자는 워싱턴 대학교의 데이비드 베이커(David Baker)와 딥마인드(DeepMind)의 데미스 허사비스(Demis Hassabis), 존 점퍼(John Jumper) 등 세 명이다. 베이커가 상금의 절반을 받고, 허사비스와 점퍼가 나머지 절반을 나누어 갖는다[^N2]. 수상 이유는 두 부분으로 나뉘는데, 앞부분은 베이커의 「단백질 설계 계산」에, 뒷부분은 허사비스와 점퍼의 「단백질 구조 예측」에 수여되었다.

이틀 동안 발표된 두 개의 노벨상이 모두 AI와 관련되어 있다는 점은 노벨상 역사상 전례가 없는 일이다.

타임라인을 대조해 보면 다음과 같다. 홉필드가 1982년 《미국 국립과학원 회보》(PNAS)에 〈창발적 집단 계산 능력을 갖춘 신경망과 물리계〉(Neural networks and physical systems with emergent collective computational abilities)라는 논문을 발표했을 당시, 그는 응집물질 물리학에서 신경과학으로 막 넘어온 상태였다[^N3]. 1982년부터 2024년까지 무려 42년이 걸린 것이다. 힌튼과 루멜하트(Rumelhart)가 역전파(backpropagation) 알고리즘을 사용 가능한 도구로 기술한 1986년 논문[^N4]이 발표된 후 상을 받기까지는 38년이 걸렸다. 반면 알파폴드(AlphaFold)는 2018년 CASP13에서 처음 등장한 이후 2024년 노벨상을 받기까지 단 6년밖에 걸리지 않았다.

결국 이 이틀간의 노벨상이 향한 대상은 ChatGPT가 아니라, 30~40년 전 아무도 이해하지 못했던 그 논문들이었다. 기초 연구와 산업 응용 사이의 시차는 언제나 이와 같다.

![2024년 12월 8일 스톡홀름 노벨 주간 인터뷰를 위해 촬영된 제프리 E. 힌튼의 공식 인물 사진, 짙은 색 정장과 백발, 카메라를 향한 평온한 표정](/article-images/technology/hinton-nobel-2024.webp)
_제프리 힌튼, 2024 노벨 물리학상 수상자, 스톡홀름 노벨 주간. Photo: Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>)._

## 닝샤 야시장의 수조 원대 만찬

2024년 5월 29일 저녁, Computex 개최 직전의 타이베이 닝샤 야시장에 범상치 않은 식객 무리가 나타났다. 엔비디아(NVIDIA) CEO 젠슨 황(黃仁勳)이 TSMC 창립자 모리스 창(張忠謀), 콴타 컴퓨터(廣達) 회장 린바이리(林百里), 미디어텍(聯發科) CEO 蔡力行과 함께 노점 앞에 끼어 앉아 굴전[^1]을 먹고 있었던 것이다. 지나가던 행인이 젠슨 황을 알아보고는 순식간에 팬들과 기자들에게 둘러싸였는데, 그 광경은 마치 연예인을 쫓는 듯했다.

이 식사 자리에 모인 인물들의 기업 가치를 합치면 수조 달러를 상회한다. 하지만 진짜 이야기는 식탁 위가 아니라 식탁 뒤편의 산업 체인에 있다. 이들이 대표하는 기업들은 전 세계 AI 연산의 물리적 기초를 지탱하고 있기 때문이다. 젠슨 황은 이번 타이완 방문 중 "타이완은 세계에서 가장 중요한 국가 중 하나이다"라고 공개적으로 말했다.[^2] 이는 단순한 의례적인 말이 아니다. 타이완이 없다면 AI 혁명의 하드웨어 근간은 존재할 수 없다.

1963년 타이베이에서 태어난 젠슨 황은 타이난에서 어린 시절을 보낸 뒤 9세에 미국으로 이민을 갔다[^3]. 그가 1993년 공동 창립한 엔비디아는 오늘날 AI 칩의 대명사가 되었다. 엔비디아가 설계한 모든 첨단 GPU는 ChatGPT 학습에 쓰인 A100, H100부터 최신 블랙웰(Blackwell) 시리즈에 이르기까지 전부 TSMC를 통해 제조된다[^4].

4개월 후 스톡홀름에서 발표된 두 개의 노벨상 명단에는 이 식사 자리와 관련된 이름이 단 하나도 없었다. 이러한 격차는 우연이 아니라 구조적인 사실이다.

## 하드웨어: 섬 하나가 지탱하는 AI 혁명 전체

AI 하드웨어 공급망 내 타이완의 위상을 '핵심적'이라고 표현하는 것은 오히려 과소평가하는 것이다.

칩 제조 단계에서 2025년 TSMC는 전 세계 파운드리 시장 매출 점유율 72%를 차지했다[^5]. 가장 앞선 7nm 미만 공정에서 TSMC의 시장 점유율은 90%를 상회한다. NVIDIA가 AI GPU 시장에서 차지하는 점유율은 약 86%이며, 이 GPU들은 거의 전량 TSMC가 위탁 생산한다[^6]. 전 세계에서 AI 모델을 훈련하고 구동하는 데 사용되는 연산 능력의 대다수는 타이완의 클린룸에서 탄생한다.

칩이 제조된 후에는 데이터 센터에 입고되기 위해 서버로 조립되어야 한다. 이 단계 역시 타이완이 주도하고 있다. 폭스콘(鴻海), 콴타(廣達), 위스트론(緯創) 등 3대 ODM 업체가 전 세계 AI 서버의 약 90%를 생산한다[^7]. 2025년, 이 세 기업의 연간 매출은 각각 NT$1조(약 320억 달러)를 돌파했으며, 그중 AI 서버 매출은 2분기에 처음으로 가전 제품 매출을 넘어섰다[^8].

AI 칩의 성능은 공정 미세화뿐만 아니라 패키징 기술에도 달려 있다. TSMC의 CoWoS(Chip on Wafer on Substrate) 첨단 패키징 기술은 NVIDIA 고성능 GPU가 목표 성능에 도달하기 위한 핵심 요소다. 2026년에는 NVIDIA 한 기업이 요구하는 CoWoS 웨이퍼 수요만 약 59.5만 장에 달할 것으로 예상되며, 이는 전 세계 총수요의 60%를 차지한다[^9].

폭스콘은 한 걸음 더 나아가 NVIDIA 및 타이완 정부와 협력하여 가오슝에 최신 NVIDIA Blackwell 아키텍처를 채택한 100MW(메가와트)급 AI 슈퍼컴퓨터 공장을 건설하고 있다[^10]. 타이완은 이제 'AI 칩을 만드는 곳'에서 'AI를 구동하는 곳'으로 격상되고 있다.

![TSMC 신주 과학단지 Fab 5 공장 외관, 2010년대 모습, 반도체 웨이퍼 파운드리 제조의 물리적 현장](/article-images/technology/tsmc-fab5-hsinchu-2010.webp)
_TSMC 신주 Fab 5 공장, AI 칩 위탁 생산의 물리적 현장. Photo: Wikimedia Commons via [TSMC Fab 5 file](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg)._

문제는 하드웨어가 입장권을 거머쥔 지금, 다음 전쟁터가 어디가 될 것인가 하는 점이다.

> 📝 **큐레이터 노트**
>
> 흔히들 "타이완의 국보급 기업(護國神山)이 AI 혁명을 지탱한다"라고 말한다. 이 표현은 서사적으로 매끄럽지만, 인과관계를 절반 정도 거꾸로 설명하고 있다. AI 혁명이 GPU를 필요로 했기에 TSMC가 선택된 것이지, TSMC가 AI 혁명 덕분에 성장한 것이 아니다. 진정한 긴장감은 여기서 발생한다. GPU가 상품화된다면, 다음 단계의 가치는 어디로 흘러갈 것인가? 2024년 두 개의 노벨상이 제시한 답은 모델 그 자체다. 홉필드(Hopfield)가 써 내려간 12페이지의 논문, 힌튼(Hinton)과 그의 제자 크리제프스키(Krizhevsky)가 2012년 AlexNet을 통해 ImageNet 이미지 인식 오류율을 26.2%에서 15.3%로 떨어뜨렸던 그 밤[^N5], 그리고 허사비스(Hassabis) 일행이 AlphaFold를 통해 CASP14에서 중앙값 GDT 92.4를 기록했던 그 오후가 바로 그것이다.

## Hopfield 1982: 물리학자가 작성한 기억 모델

1982년, 프린스턴의 응집물질 물리학자 존 홉필드(John Hopfield)는 《Neural networks and physical systems with emergent collective computational abilities》라는 긴 제목의 논문을 단 12페이지 분량으로 작성하여 《미국 국립과학원 회보(PNAS)》[^N3]에 발표했다.

그가 수행한 작업은 본질적으로 '기억'을 물리학의 언어로 번역한 것이었다.

물리학에는 스핀 글래스(spin glass, 자성 유리)라고 불리는 개념이 있다. 이는 수많은 자기 원자들이 각자 스핀 방향을 가지며 서로 상호작용하여, 전체 시스템이 자발적으로 가장 낮은 에너지 지점을 찾아가는 현상을 말한다. 홉필드는 이 개념을 뉴런에 적용했다. 뉴런을 스핀으로, 연결 강도를 상호작용으로 간주하면, 전체 네트워크는 자발적으로 특정 '에너지 최솟값(energy minimum)'의 안정적인 상태로 수렴하게 된다[^N3]. 각각의 에너지 최솟값이 곧 저장된 하나의 기억이 되는 것이다.

이 모델의 우아함은 기억을 물리학적 언어로 기술할 수 있게 만들었다는 점에 있다. 불완전한 단서가 주어지더라도 네트워크는 스스로 가장 가까운 에너지 최저점을 찾아내어 전체 기억을 완성한다. 이것이 바로 훗날 생성형 AI가 수행하는 작업의 수학적 조상이다.

1982년 당시 타이완은 전자 산업이 막 태동하던 시기였으며, TSMC는 아직 설립되지 않았다. 장중머우(張忠謀)가 42년 후 '국보급 기업(護國神山)'으로 성장할 그 회사를 창립하기까지는 1987년까지 기다려야 했다. 홉필드의 논문은 Google Scholar 인용 횟수가 2026년 기준 이미 2만 7천 회 이상을 기록했다[^N6].

더욱 흥미로운 점은 홉필드가 나중에 남긴 말이다. 그는 프린스턴에서 평생 응집물질 물리학을 연구했기에, 신경과학 분야로 발을 들였을 때 당시 동료들로부터 '취미 생활'을 하는 것으로 치부되기도 했다. 2024년 노벨상 명단이 발표되었을 때 그의 나이는 91세였다. 스웨덴 왕립 과학원이 전화 인터뷰를 통해 수상 소감을 묻자, 그는 "아무도 AI의 방향을 이해하거나 통제하지 못하고 있다는 사실"에 불안함을 느낀다고 답했다[^N7].

현대 AI 수학적 기초를 정립한 인물이, 수상의 영광을 안은 날 모두에게 주의를 당부한 것이다.

![2024년 12월 8일 스톡홀름 노벨 주간 인터뷰 중인 존 J. 홉필드, 어두운 색 양복, 백발, 침착한 표정](/article-images/technology/hopfield-nobel-2024.webp)
_존 J. 홉필드(John J. Hopfield), 2024년 노벨 물리학상 수상자, 스톡홀름 노벨 주간. Photo: Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg).\_

## 힌튼: 1986년의 논문, 그리고 2023년 구글을 떠나며 남긴 경고

1947년 런던 윔블던에서 태어난 제프리 힌튼(Geoffrey Hinton)은 역사가 38년이나 지나서야 비로소 인정받게 된 또 다른 인물이다[^N8].

1986년, 힌튼은 데이비드 루멜하트(David Rumelhart), 로널드 윌리엄스(Ronald Williams)와 함께 《Nature》에 역전파(backpropagation)에 관한 논문을 발표했다[^N4]. 이 알고리즘의 의미는 다음과 같다. 신경망이 오류를 범했을 때, 그 오류 신호를 각 층으로 역방향으로 전달하여 층마다 연결 가중치를 조정하는 것이다. 이것이 바로 오늘날 모든 딥러닝 모델이 스스로를 학습시키는 방식이다.

이 알고리즘은 1986년에 작성되었지만, 세 가지 조건이 갖춰질 때까지 폭발하지 못했다. 충분히 저렴한 연산 능력, 충분히 방대한 데이터, 그리고 이 길을 믿어줄 사람들이 그것이다. 앞의 두 가지 조건은 2010년대 초반에 준비되었고, 세 번째 조건을 상징하는 인물이 바로 힌튼과 그의 두 제자인 알렉스 크리제브스키(Alex Krizhevsky), 일리야 수츠케버(Ilya Sutskever)였다. 2012년, 이들이 GPU로 학습시킨 합성곱 신경망 AlexNet이 ImageNet 이미지 인식 대회에서 top-5 오차율 15.3%를 기록하며 2위의 26.2%를 멀찌감치 따돌렸다[^N5]. 그 순간 산업계 전체는 역전파가 실제로 작동한다는 것을 믿게 되었다.

2013년 3월, 구글은 NT$44 million을 들여 힌튼의 작은 회사인 DNNresearch를 인수하며 65세의 그를 품에 안았다[^N8]. 이후 10년 동안 그는 실리콘밸리에서 가장 권위 있는 AI 학자로 활동했다.

그러던 2023년 5월 1일, 《뉴욕 타임스》에 한 인터뷰 기사가 실렸다. 힌튼이 구글을 떠났다는 소식이었다.

그가 퇴사한 이유는 은퇴가 아니었다. 그는 인터뷰에서 "구글에 미칠 영향을 고려하지 않고 AI의 위험성에 대해 자유롭게 이야기하고 싶다"라고 말했다[^N9]. 그가 경고한 내용에는 AI 시스템이 곧 인간보다 똑똑해질 수 있다는 점, 나쁜 의도를 가진 사람들에게 이용당할 수 있다는 점, 그리고 이를 막을 방법을 "찾기가 매우 어렵다"는 점 등이 포함되었다[^N9]. 그는 심지어 평생 해온 자신의 연구에 대해 "일부분 후회된다"라고 말하기도 했다[^N9].

2024년 노벨 물리학상을 수상했을 때, 그는 전화 인터뷰를 통해 다시 한번 경고를 반복했다. AI가 통제 불능 상태에 빠질 가능성을 조심해야 한다는 것이다[^N10].

딥러닝 학습 알고리즘을 만든 사람과 기억 모델을 만든 사람이 2024년 10월의 어느 날, 스웨덴 왕립 과학 아카데미의 강단에 동시에 서서 이 기술이 상상보다 훨씬 위험할 수 있음을 모두에게 경고했다. 이 장면은 1945년 뉴멕시코 사막에서 오펜하이머가 버섯구름이 피어오르는 것을 바라보던 표정과 묘하게 맞닿아 있다.

두 달 후인 2024년 12월 8일, 힌튼은 스톡홀름 대학교 Aula Magna 강당에서 노벨상 수상 연설을 했다. 주제는 〈Boltzmann Machines〉였다. 이는 그가 홉필드(Hopfield)로부터 이어받아 열역학적 확률 분포를 신경망에 도입했던 초기 연구다. 연설을 듣고 나서야 알 수 있었다. 1986년의 역전파 논문은 고립된 통찰이 아니라, 80년대 물리학과 인지 과학이 교차하는 지점에서 탄생한 일련의 사고 체계였다는 것을 말이다.

<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;">
  <iframe src="https://www.youtube.com/embed/iCS1ds0UDP8" title="Boltzmann Machines — Nobel Prize lecture by Geoffrey Hinton, Nobel Prize in Physics 2024" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

_Royal Swedish Academy of Sciences 공식 채널: 제프리 힌튼의 2024년 12월 8일 노벨 물리학상 수상 연설 〈Boltzmann Machines〉. 1980년대 세이노프스키(Sejnowski)와 함께 볼츠만 머신을 연구하던 시절부터 역전파, 그리고 오늘날의 LLM에 이르기까지 무려 40년의 여정. 마지막 5분 동안 그는 노벨상 강단에 서서 AI 위험성에 대한 우려를 다시 한번 전했다._

---

## PTT에서 AI 실험실까지: 두이진의 두 차례 창업

타이완이라는 섬으로 돌아가 보자. 홉필드(Hopfield)가 기억 모델을 써 내려갔던 바로 그 시기, 타이완에는 막 컴퓨터공학과가 생겨나고 있었다.

1995년, 국립 타이완 대학교 컴퓨터공학과 2학년 학생이었던 두이진(杜奕瑾)은 486 컴퓨터 한 대와 오픈 소스 소프트웨어를 이용해 기숙사에서 [PTT](/ko/technology/ptt-bulletin-board-system/)를 구축했다. 이는 이후 타이완 최대의 전자 게시판으로 성장했다. 30년이 지난 지금도 PTT에는 매일 수십만 명이 접속하며, 타이완 인터넷 문화의 살아있는 화석 역할을 하고 있다.

두이진은 이후 마이크로소프트에 입사하여 코타나(Cortana) 음성 비서 개발에 참여했다. 2017년 4월, 그는 실리콘밸리의 고액 연봉을 포기하고 타이완으로 돌아와 '타이완 인공지능 실험실(Taiwan AI Labs)'을 설립했다. 이는 아시아 최초의 비영리 개방형 AI 연구 기관이다[^11].

그의 동기는 매우 솔직했다. 타이완에는 세계적인 수준의 소프트웨어 인재들이 있지만, 이들이 모두 실리콘밸리로 떠나고 있다는 점이었다. 그는 돌아오고 싶어 하거나 남고자 하는 사람들이 AI 연구를 할 수 있는 플랫폼을 만들고 싶었다.

Taiwan AI Labs의 가장 유명한 제품은 번체 중국어와 타이완 억양에 최적화된 음성 인식 시스템인 '야팅(雅婷) 전사 서비스'이다. COVID-19 팬데믹 기간 동안 실험실은 가짜 뉴스 탐지 도구와 연합 학습 기반 의료 AI[^12]도 개발했다. 이러한 프로젝트들의 공통점은 미국의 모델을 단순히 번역해서 사용하는 것이 아니라, 타이완 현지의 문제를 해결하기 위해 타이완 현지의 데이터를 사용한다는 점이다.

PTT에서 AI Labs로 이어지는 두이진의 이야기는 어떤 면에서 타이완 소프트웨어 발전의 축소판이라 할 수 있다. 기술적 능력은 부족하지 않으나, 인재들이 머물 수 있게 하는 생태계가 부족했던 것이다.

> 💡 **알고 계셨나요?**
>
> 힌튼(Hinton)이 역전파(backpropagation)를 발표한 1986년, 타이완의 GDP는 약 779억 달러, 1인당 GDP는 약 4,007달러였으며 신주 과학단지는 가동된 지 겨우 6년째였다[^N11]. 이 세 가지 사건은 같은 지구상에서 동시에 일어났지만, 26년이 지난 후에야 ImageNet 데이터셋 위에서 이 역사적 선들이 교차하게 되었다. 기초 연구의 시간적 척도는 산업계의 서사보다 언제나 더 길게 느껴지기 마련이다.

## AlphaFold: 50년 단백질 구조 예측 난제의 또 다른 노벨상

2024년 노벨 화학상의 이야기는 1972년의 한 문제로부터 시작된다.

그해, 미국의 생화학자 크리스티안 안핀센(Christian Anfinsen)은 노벨 화학상 수상 연설에서 하나의 가설을 제시했다. 단백질의 3차원 접힘 구조는 전적으로 아미노산 서열에 의해 결정된다는 것이다[^N12]. 만약 이 가설이 성립한다면, 이론적으로 아미노산 서열만 보고도 그에 대응하는 3D 구조를 계산해낼 수 있어야 한다. 하지만 이 '할 수 있어야 한다'는 기대는 반세기 동안 실현되지 않았다. 단백질 접힘은 '그랜드 챌린지(grand challenge)'로 불렸다. 학계에서는 2년마다 CASP 대회를 개최하여 모든 참가자가 제출한 예측 결과와 실험 구조를 비교해 왔는데, 1994년부터 13회째 이어지는 동안 그 누구도 이를 돌파하지 못했다[^N13].

그러다 2018년 CASP13에서 딥마인드(DeepMind)가 1세대 AlphaFold를 출전시켜 우승을 차지했으나, 정밀도는 아직 실용적인 수준에 미치지 못했다. 진정한 전환점은 2020년 11월 30일의 CASP14였다. AlphaFold 2는 중앙값 GDT 92.4라는 성적을 기록했다[^N13]. GDT 92.4란 예측 결과의 절반 이상에서 원자 위치와 실험값 사이의 오차가 1옹스트롬(Å) 미만으로, 실험 해상도 수준에 도달했음을 의미한다. CASP 주최자인 존 몰트(John Moult)는 당일 "이 문제는 상당 부분 해결되었다"라고 말했다[^N13].

50년 동안 풀리지 않았던 문제가 6년 만에 런던의 한 연구팀에 의해 해결된 것이다.

이후 진행 속도는 더욱 빨라졌다. 2021년 7월, AlphaFold 2의 소스 코드가 오픈 소스로 공개되었다. 같은 해 딥마인드는 유럽 분자생물학 연구소(EMBL-EBI)와 협력하여 AlphaFold가 예측한 단백질 구조를 공개 데이터베이스로 구축했다. 2022년 7월, 이 데이터베이스는 100만 종의 생물체, 약 2억 개의 단백질 구조를 포괄하게 되었으며, 이는 지구상의 거의 모든 알려진 단백질의 3D 모델을 무료로 공개한 것과 다름없었다[^N14].

2024년 5월 8일, 딥마인드는 《Nature》에 AlphaFold 3를 발표하며 예측 능력을 단일 단백질에서 단백질과 DNA, RNA, 리간드(ligand) 및 이온 간의 상호작용으로 확장했다[^N15]. 신약 개발, 백신 설계부터 효소 공학에 이르기까지, 분자가 어떻게 결합하는지 알아야 하는 모든 분야의 근간이 이 도구에 의해 재편되었다.

AlphaFold를 만든 데미스 허사비스(Demis Hassabis)는 전통적인 생화학자가 아니다. 그는 4살 때부터 체스를 시작해 13살에 마스터 타이틀을 획득했으며, 17살에는 피터 몰리뉴(Peter Molyneux)와 함께 시뮬레이션 게임 《Theme Park》를 공동 개발하여 수백만 장을 판매했다[^N16]. 2010년 그는 셰인 레그(Shane Legg), 무스타파 술레이만(Mustafa Suleyman)과 함께 런던에서 딥마인드를 창업했고, 2014년 구글에 4억 파운드에 인수되었다[^N16]. 2016년 딥마인드의 AlphaGo가 이세돌을 격파했고, 2020년에는 AlphaFold 2가 등장했으며, 2024년에는 노벨상을 받았다. 이 세 사건 사이의 간격은 10년이 채 되지 않는다.

그 중심을 관통하는 선은 동일한 도박이었다. 바로 신경망을 이용해 인류가 과거에 인간의 두뇌로 풀지 못했던 문제를 해결하는 것이다. 바둑은 규칙이 폐쇄적이지만, 단백질 접힘은 규칙은 개방적이되 물리적 제약이 매우 강력하다. 허사비스는 이 두 분야 모두에서 올바른 전장을 선택했다.

타이완의 경우, 중앙연구원 옹치후이(翁啟惠) 원장 재임 기간(2006-2016) 동안 구축된 당 분자 단백질 연구가 이 최전선에 가장 근접한 학술적 투자였다[^N17]. 중앙연구원 생물 의학 연구소와 생화학 연구소의 팀들도 AlphaFold의 오픈 소스 가중치를 활용해 후속 연구를 진행하고 있다. 다만, AlphaFold 급의 핵심 모델 개발을 위한 체계적인 조직은 현재 타이완에 존재하지 않는다.

> ⚠️ **논쟁적 관점**
>
> AlphaFold의 노벨 화학상 수상은 학계에서 논쟁의 대상이 되었다. 일부 구조 생물학자들은 이 상이 계산 도구를 화학의 전당으로 올릴 것이 아니라, 최초의 핵심 실험을 수행한 X선 결정 회절이나 핵자기공명(NMR) 연구자들에게 돌아갔어야 한다고 주장한다[^N18]. 반면 다른 쪽에서는 이러한 논쟁 자체가 시대착오적이라고 본다. 알고리즘이 5년 안에 지구상의 거의 모든 단백질 3D 구조를 완성할 수 있다면, 그것이 바로 화학이라는 것이다. 두 입장의 논쟁은 2024년 10월 이후 점차 후자로 기울었으나, 그 속에 담긴 긴장감은 사라지지 않았다. AI가 할 수 있는 일이 확장될 때, 전통 학문의 경계를 다시 그려야 하는가?

## TAIDE: 타이완은 왜 자체 언어 모델이 필요한가

2023년 4월, ChatGPT가 전 세계를 휩쓴 지 반년 만에 타이완 국가과학기술위원회(NSTC)는 'TAIDE' 프로젝트를 시작했다. 전체 명칭은 Trustworthy AI Dialogue Engine(신뢰할 수 있는 생성형 AI 대화 엔진)이다[^13].

왜 2,300만 명의 인구가 사는 섬나라가 직접 거대언어모델을 만들어야 하는가?

이유는 단순히 기술적 자립 때문만이 아니다. 전 세계 AI 학습 데이터 중 번체 중국어가 차지하는 비중은 극히 낮으며, 대부분의 중국어 데이터는 간체 중국어 웹사이트에서 유래한다. 타이완 사람들이 ChatGPT나 다른 모델을 사용할 때 얻게 되는 답변에는 흔히 중국 대륙의 용어 습관과 관점의 전제가 포함되어 있다. '영상(影片)' 대신 '시핀(視頻)', '품질(品質)' 대신 '즈량(質量)'이라고 표현하는 것과 같은 미세해 보이는 차이 이면에는 문화적 주체성 문제가 자리 잡고 있다. 《天下雜誌》는 TAIDE를 보도하며 「중국의 AI 문화 침략 방지」라는 제목을 직접 사용하기도 했다[^14].

2024년 4월, TAIDE 팀은 상용 버전인 TAIDE-LX-7B와 학술·연구용 버전인 TAIDE-LX-13B 모델을 출시했으며, 작문, 번역, 요약 등의 작업에서 양호한 성능을 보여주었다[^15]. 같은 달 19일 Meta가 Llama 3를 공개하자, TAIDE 팀은 단 4일 만에 Llama 3-TAIDE-LX-8B-Chat-Alpha1을 만들어냈고 이를 4월 29일에 공개했다[^16].

더욱 흥미로운 점은 응용 분야에서의 활성화다. 중싱 대학교는 TAIDE를 활용해 농업 지식 검색 시스템인 「신농(神農) TAIDE」를 구축하였고, 타이난 대학교는 타이완어 교육을 위한 타이완어-영어 대화 로봇을 개발했다. 양밍교통대학교는 타이완어와 객가어 버전의 TAIDE 모델을 훈련시켰다[^17]. 이러한 응용 사례들은 언어 모델이 기술적 제품인 동시에 문화적 매개체라는 사실을 입증한다. '천천일(天穿日, 하늘에 구멍이 난 듯한 날씨)'이나 '마조 순행(媽祖遶境)'을 이해하지 못하는 AI는 진정으로 타이완 사람들에게 서비스를 제공할 수 없다.

다만 TAIDE의 규모는 여전히 작다. 상용 8B 및 학술·연구용 13B의 파라미터 수는 OpenAI의 GPT-4급(1조 개 이상의 파라미터로 추정)과 비교했을 때 두 단계 이상의 차이가 난다. 이러한 격차 이면에는 기술적 능력의 문제보다는 GPU 예산의 문제가 있다. 최첨단 수준의 LLM을 훈련하는 데 필요한 연산 능력 비용은 수억 달러에 달하며, 이는 국가급 연구 기관의 연간 예산과 맞먹는 규모이다.

---

## 해킹을 통해 탄생한 AI 보안

타이완은 전 세계에서 사이버 공격을 가장 빈번하게 받는 국가 중 하나이다. 이러한 불행한 현실은 역설적으로 강력한 AI 보안 산업을 탄생시키는 계기가 되었다.

2017년 말 설립된 오의지혜과기(CyCraft)는 타이완 최초로 AI와 엔드포인트 모니터링을 결합한 보안 기업이다. 이 회사의 기술은 글로벌 조사 기관인 가트너(Gartner)의 보고서에 일곱 차례나 수록되었으며, 타이완 기업 중 유일하게 미국의 MITRE ATT&CK 권위 있는 평가를 세 차례 통과한 업체이다[^18]. 2026년 2월, 오의지혜과기는 타이완 증권거래소 혁신판(Innovation Board)에 상장하며, 타이완 자본 시장에서 국제적 수준의 독자적인 연구 개발 능력을 갖춘 첫 번째 AI 보안 소프트웨어 원천 기술 기업이 되었다[^19].

오의지혜과기의 고객은 타이완 정부 기관, 국방 부처, 은행 및 반도체 기업을 아우르며, 이들은 바로 국가급 해커들이 가장 자주 노리는 목표들이다. 이 회사는 일본과 싱가포르에 자회사를 두고 있으며, '해킹을 통해 얻은 실전 경험'을 아시아 태평양 지역 전체로 수출하고 있다.

이 사례는 한 가지 사실을 설명해 준다. 타이완의 AI 우위는 반도체에서만 오는 것이 아니라, 특수한 지정학적 상황 속에서 연마된 실전 능력에서도 비롯된다는 점이다.

## 정책: 「AI 원년」에서 디지털발전부까지

타이완의 AI 정책 발전은 세 가지 분기점으로 이해할 수 있다(연도별 계획, 예산 및 5대 영역을 [〈AI 섬나라의 부상: 타이완 인공지능의 정책 구조〉](/ko/technology/ai-development-in-taiwan)에 정리함).

2017년부터 2018년은 시작 단계였다. 천량지(陳良基) 과기부 장관은 2017년을 「AI 원년」으로 선포하며 「AI 소국 대전략」[^21]을 제시했다. 타이완 시장이 작다는 점은 인정하면서도, 반도체 제조, ICT 공급망, 이공계 인재라는 세 가지 카드를 강조했다. 2018년에는 제1기 「타이완 AI 행동 계획」이 가동되었으며, 4년간 NT$400억 이상을 투입하여 AI 연산 인프라인 「타이완 AI 클라우드」(TWCC)[^20]를 중점적으로 건설했다.

2022년에는 제도화 단계로 접어들었다. 디지털발전부(moda)가 설립되어 기존에 과기부, 경제부, 교통부에 흩어져 있던 디지털 업무를 통합했다. 이 단계의 의의는 AI 정책이 「과기부의 프로젝트」에서 「범부처 국가 전략」으로 격상되었다는 점에 있다. 같은 해 정부는 「인공지능 과학연구 발전 지침」을 발표하며 인간 중심, 투명성 및 설명 가능성, 공정성 및 차별 금지 등의 원칙을 강조했다.

2023년부터 현재까지는 생성형 AI로의 전환기이다. ChatGPT의 충격으로 정책 방향이 급선회했다. TAIDE 계획이 시작되고 공공 부문의 AI 도입이 가속화되었으며, 《인공지능기본법》 또한 2025년 12월 23일 삼독을 통과하여 국가과학기술위원회(NSTC)가 주무 기관을 맡게 되었다[^22]. 타이완의 전략은 매우 실용적이다. 미국이나 중국과 기초 연구 논문 수로 경쟁하는 대신, AI를 기존 제조업의 우위와 결합하는 방식이다. 스마트 제조, 의료 영상, 반도체 수율 예측 등은 타이완이 데이터와 시나리오, 그리고 경쟁력을 모두 갖춘 분야들이다.

문제는 2024년 10월 이틀간 발표된 노벨상 수상자 명단 중 「스마트 제조」라는 경로에서 나온 인물이 단 한 명도 없다는 점이다.

## 불안: 하드웨어 제국의 소프트웨어 공백

화려한 숫자 이면에는 타이완 AI 발전의 구조적인 문제, 즉 하드웨어와 소프트웨어의 심각한 불균형이 존재한다.

타이완은 전 세계 AI 서버의 90%와 대부분의 AI 칩을 생산하고 있지만, AI 모델 개발, 데이터 생태계, 플랫폼 소프트웨어와 같은 '소프트' 영역에서의 존재감은 매우 낮다. GPT, Claude, Gemini, LLaMA를 포함한 전 세계 20대 AI 모델 중 타이완에서 나온 것은 단 하나도 없다. 2024년 두 차례의 노벨상 수상 연구를 대조해 보면, Hopfield Network부터 역전파(backpropagation), AlphaFold에 이르기까지 이 세 가지 흐름은 타이완 산업과 거리가 매우 멀다.

그 원인은 오래된 문제의 새로운 버전이다. TSMC 엔지니어의 연봉이 NT$2,000,000를 상회할 수 있는 상황에서 소프트웨어 스타트업이 최정상급 인재를 영입하기란 매우 어렵다. Google, Microsoft, NVIDIA가 타이완에 연구 개발 센터를 설립하면서 급여와 복지가 강력한 흡입 효과를 일으키고 있다. 타이베이 대학교 컴퓨터공학과 졸업생의 최우선 선택지는 현지 AI 스타트업이 아니라 외자 기업이나 TSMC의 IT 부문인 경우가 많다.

더 근본적인 도전 과제는 데이터다. AI 모델의 가치는 학습 데이터에서 나오는데, 번체 중국어의 고품질 데이터 양은 영어이나 중국어 간체자와 비교하면 미미한 수준이다. 타이완의 2,300만 인구가 생산하는 텍스트 양은 태생적으로 영어권이나 중국 대륙에 비할 바가 못 된다. TAIDE 프로젝트가 이 문제를 해결하려 시도하고 있지만, 데이터 규모의 열세는 구조적이다.

타이완 AI의 진정한 승부수는 기초 모델이 아닌 수직적 응용 분야(vertical application)에 달려 있다. 범용 모델을 두고 OpenAI나 Google과 정면 대결하는 대신, 타이완은 반도체 공정 AI, 의료 영상 AI, 사이버 보안 AI, 번체 중국어 NLP 분야에서 대체 불가능한 위치를 찾는 쪽을 택했다. 이 영역들은 타이완이 독특한 데이터와 시나리오 우위를 점하고 있어 타국이 복제하기 어렵다.

## 한 섬의 AI 선택

2026년 타이완은 독특한 위치에 서 있다. AI 하드웨어 공급망에서는 그 어느 때보다 필수적인 존재가 되었지만, AI 소프트웨어 생태계에서는 여전히 주변부에 머물러 있다.

이것이 반드시 나쁜 것만은 아니다. 역사적으로 타이완의 성공 모델은 언제나 ‘브랜드가 되는 대신, 브랜드 뒤의 브랜드가 되는 것’이었다. 장충모(張忠謀)가 1987년 TSMC를 설립하며 채택한 순수 파운드리 모델은 TSMC를 세계 시가총액 상위 10대 기업으로 만들었다. 오늘날 AI 서버 산업에서도 동일한 논리가 반복되고 있다. 폭스콘은 AI 모델을 만들지 않지만, 전 세계의 AI 모델은 폭스콘이 조립한 서버 위에서 구동된다.

하지만 AI 시대의 게임의 규칙은 다를 수 있다. 가치의 중심이 하드웨어에서 소프트웨어와 데이터로 이동함에 따라, 단순 파운드리만으로는 이윤 공간이 압축될 것이다. 2024년 이틀간 발표된 노벨상 수상자들은 모두 소프트웨어 계층의 인물들이었다. 홉필드(Hopfield)는 수학 모델을 썼고, 힌튼(Hinton)은 학습 알고리즘을 썼으며, 허사비스(Hassabis)는 생물학적 해법을 제시했다. 이 모든 작업은 타이완이 제조한 하드웨어 위에서 돌아가지만, 상은 하드웨어에 주어지지 않는다.

타이완은 하드웨어 패권을 기반으로 소프트웨어와 데이터 역량을 키워내야 한다. 하드웨어가 여전히 토대라면, 새로운 가치는 그 위에 쌓이는 층이다. TAIDE는 하나의 시도이며, CyCraft도 하나의 시도이고, Taiwan AI Labs 또한 하나의 시도다. 이들의 공통점은 ‘세계에서 가장 큰 AI’를 추구하는 것이 아니라, ‘타이완을 가장 잘 아는 AI’를 만드는 것이다.

42년 전, 홉필드가 프린스턴에서 그 12페이지의 논문을 써 내려갔을 때, 그것이 오늘날 인류 기억 모델의 수학적 기초가 될 줄은 아무도 몰랐다. 50년 전, 안핀센(Anfinsen)이 노벨상 강연에서 단백질 접힘 가설을 제기했을 때, 2020년의 그 오후에 이르러서야 런던의 연구진들에 의해 해답이 풀릴 것이라고는 누구도 예상하지 못했다. 기초 연구의 시간 단위는 매년 열리는 Computex보다 길다.

닝샤 야시장에서 먹은 한 끼 식사는 타이완이 지난 42년간 쌓아온 위치를 상징한다. 다음 전쟁터가 어디인가—그곳은 굴전(蚵仔煎) 노점 앞이 아니다. 타이완에 지금 국립 타이완 대학교 기숙사에서 코딩을 하고 있는 어떤 학생이, 20~30년 뒤 이 섬의 이름으로 노벨상을 받을 수 있게 할 용기가 있느냐에 달려 있다.

---

**연관 읽기**:

- [AI 섬나라의 부상: 타이완 인공지능 정책 프레임워크](/ko/technology/ai-development-in-taiwan) — 정책 프레임워크 개요: AI 행동 계획 2단계, 5대 전략 분야 및 2025년 말 삼독(三讀) 예정인 인공지능 기본법.
- [AI 인공지능 산업](/ko/technology/artificial-intelligence-industry) — 기업 측면: 의료, 제조, 금융 등 산업 현장에서 AI를 활용하는 방법.
- [Taiwan AI Labs](/ko/technology/taiwan-ai-labs) — 두이진(杜奕瑾)의 PTT에서 AI Labs까지의 여정과 기업용 번체 중국어 모델 FedGPT.
- [TAIDE: 70억 파라미터 대 1,750억 파라미터, 타이완은 왜 직접 언어 모델을 만드는가](/ko/technology/taide) — 본문 TAIDE 섹션의 전체 버전: 계획의 시작, 모델의 버전별 발전 과정, 그리고 연산 능력과 데이터라는 두 가지 장벽.
- [타이완 인공지능 학교](/ko/technology/taiwan-ai-academy) — 미처 다 마치지 못한 전화 한 통, 그리고 천성웨이(陳昇瑋)가 NT$180 million의 민간 모금을 통해 설립한 AI 사관학교: 8년 만에 동문이 1만 명을 넘어선 인재 양성의 역사.
- [타이완 AI 일상](/ko/technology/taiwan-ai-in-daily-life) — 생성형 AI가 타이완의 일상에 스며드는 기록: 편의점 주문부터 건강보험국(健保署)의 배치 심사에 이르기까지의 현장 관찰.
- [타이완 기업: TSMC](/ko/economy/tsmc) — 글로벌 파운드리 선두주자이자 AI 칩 제조의 핵심, 장충모의 순수 파운드리 모델부터 첨단 패키징에 이르는 이야기.
- [반도체 산업](/ko/technology/taiwan-semiconductor-industry) — IC 설계부터 후공정(OSAT)까지, 타이완 반도체 생태계의 전모.
- [타이완 보안 산업 발전](/ko/technology/taiwan-cybersecurity-industry-development) — 지정학적 압력이 어떻게 아시아 태평양급 AI 보안 산업을 탄생시켰는가.

---

## 이미지 출처

본문은 소스 서버의 트래픽 부하를 방지하기 위해 4장의 퍼블릭 도메인 / CC 라이선스 이미지를 사용하며, 모두 `public/article-images/technology/`에 캐시되어 있다:

- [Estructura tridimensional de la proteïna CBLN1 per AlphaFold amb codificació rainbow](https://commons.wikimedia.org/wiki/File:Estructura_tridimensional_de_la_prote%C3%AFna_CBLN1_per_AlphaFold_amb_codificaci%C3%B3_rainbow.png) — 히어로 이미지, CBLN1 단백질의 AlphaFold 예측 구조, 무지개 색상으로 N→C 말단 코딩. Photo: BQUB25-UPoch (자작, AlphaFold + PyMOL), 2025-11-15, CC BY 4.0.
- [Geoffrey E. Hinton, 2024 Nobel Prize Laureate in Physics (3x4 cropped)](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>) — 인라인 이미지, 2024 노벨 주간 힌튼(Hinton) 공식 인물 사진. Photo: Arthur Petron, 2024-12-08, CC BY-SA 4.0.
- [John J. Hopfield, 2024 Nobel Prize Laureate in Physics 1 (cropped)](<https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg>) — 인라인 이미지, 2024 노벨 주간 홉필드(Hopfield) 공식 인물 사진. Photo: Arthur Petron, 2024-12-08, CC BY-SA 4.0.
- [TSMC Fab 5](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg) — 인라인 이미지, TSMC 신주 Fab 5 공장, AI 칩 파운드리 현장. Photo: Wikimedia Commons (기존 캐시).

---

## 참고 자료

[^1]: [Tom's Hardware: 반도체 전설들이 대만 야시장을 거닐다](https://www.tomshardware.com/tech-industry/semiconductor-legends-take-a-stroll-in-a-taiwanese-night-market-nvidia-tsmc-mediatek-and-quanta-heads-seen-eating-dinner) — 2024년 5월 29일 닝샤 야시장 풍경 보도로, 젠슨 황, 모리스 창, 린보리, 차이리싱이 한 테이블에서 식사하는 모습을 기록함.

[^2]: [Taiwan News: 엔비디아 CEO, 대만을 '세계에서 가장 중요한 국가 중 하나'라고 지칭](https://www.taiwannews.com.tw/news/5880054) — 2024-05-30 젠슨 황의 대만 방문 공개 발언.

[^3]: [Wikipedia: 젠슨 황](https://en.wikipedia.org/wiki/Jensen_Huang) — 1963년 타이베이 출생, 타이난에서 유년 시절을 보낸 후 9세에 미국으로 이민한 젠슨 황의 전기 자료.

[^4]: [Klover.ai: TSMC AI Fabricating Dominance](https://www.klover.ai/tsmc-ai-fabricating-dominance-chip-manufacturing-leadership-ai-era/) — NVIDIA의 모든 첨단 GPU(A100, H100, Blackwell 시리즈)는 TSMC가 위탁 생산한다참조 — NVIDIA AI GPU 전 시리즈의 위탁 생산 관계를 다룬 산업 분석.

[^5]: [SQ Magazine: 2025 AI 칩 통계](https://sqmagazine.co.uk/ai-chip-statistics/) — 2025년 TSMC 파운드리 매출 점유율 72% 데이터 출처; Motley Fool의 동기 보도 참조.

[^6]: [PatentPC: AI 칩 시장의 폭발적 성장](https://patentpc.com/blog/the-ai-chip-market-explosion-key-stats-on-nvidia-amd-and-intels-ai-dominance) — NVIDIA AI GPU 시장 점유율 86% 데이터 출처.

[^7]: [Tech-Now: 대만, 2025년 아이폰을 제치고 글로벌 AI 서버 전환 주도](https://tech-now.io/en/blogs/taiwans-ai-server-revolution-how-foxconn-and-odms-redefined-global-tech-leadership-in-2025) — 폭스콘, 광다(Quanta), 위창(Wistron)의 글로벌 AI 서버 출하량 90% 데이터.

[^8]: [DigiTimes: 폭스콘, 위창, 광다는 2026년 AI 서버로 조 단위 매출 유지 전망](https://www.digitimes.com/news/a20260109PD249/revenue-ai-server-foxconn-wistron-quanta.html) — 3개 ODM 기업의 연간 매출이 조 달러를 돌파하며 AI 서버가 가전제품을 넘어선다는 데이터 보도.

[^9]: [36Kr: 2026년 CoWoS 생산 능력을 누가 나누어 가질 것인가?](https://eu.36kr.com/en/p/3580962946874242) — NVIDIA의 CoWoS 웨이퍼 수요 59.5만 장, 전 세계 점유율 60% 데이터.

[^10]: [NVIDIA Newsroom: 폭스콘, 대만 및 NVIDIA와 협력하여 AI 공장 건설](https://nvidianews.nvidia.com/news/foxconn-builds-ai-factory-in-partnership-with-taiwan-and-nvidia) — 가오슝 100MW AI 공장 협력 건; CNBC의 100MW 전력 용량 보도 참조.

[^11]: [대만 인공지능 실험실(Taiwan AI Labs) 공식 홈페이지: 회사 소개](https://ailabs.tw/zh/關於我們/) — 두이진이 1995년 국립 타이완 대학에서 PTT를 창립하고, 2017년 4월 대만으로 돌아와 Taiwan AI Labs를 설립한 것에 대한 공식 소개.

[^12]: [TechNews: AI 인재는 대만에 남아야 하는가, 떠나야 하는가? 대만 인공지능 실험실 창립자 두이진 인터뷰](https://finance.technews.tw/2025/08/18/taiwan-ai-labs-ethan/) — 아팅(Arting) 녹취록, 연합 학습 의료 AI 등 핵심 프로젝트 소개.

[^13]: [행정원: 대만 AI 인프라 완비 — 신뢰할 수 있는 AI 대화 엔진 TAIDE 구축](https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/582206fe-26fc-4184-b911-aa6e4569ff3e) — 2023년 4월 TAIDE 프로젝트 시작에 대한 공식 설명.

[^14]: [天下雜誌(CommonWealth Magazine): 「중국의 AI 문화 침략 방지」 대만 최초의 번체 중국어 거대언어모델 TAIDE, 무엇을 할 수 있는가?](https://www.cw.com.tw/article/5129076) — TAIDE 주제 보도, 번체 중국어 LLM의 문화적 주체성 논설 출처.

[^15]: [국가과학기술위원회(NSTC) 보도자료: TAIDE 1년 만의 성과, 민관 협력을 통해 대만 특색을 갖춘 거대언어모델 공동 추진](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — 2024년 4월 TAIDE-LX-7B 상용 버전 및 13B 학술·연구 버전 출시.

[^16]: [국과회: TAIDE 1년의 성과, 민관 협력을 통해 대만 특색을 갖춘 거대언어모델 공동 추진](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — 2024년 5월 3일 성과 발표, Llama 3 출시 4일 만에 Llama 3-TAIDE-LX-8B-Chat-Alpha1 완성 및 4월 29일 공개.

[^17]: [국과회: TAIDE 1년의 성과, 민관 협력을 통해 대만 특색을 갖춘 거대언어모델 공동 추진](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — 2024년 5월 3일 성과 발표회에서 열거된 응용 사례: 중흥대학교 농업 지식 검색 시스템 '신농(神農) TAIDE', 타이난대학교 '타이위(台語)' 대화형 로봇의 초중등 학생 대만어 교육 도입, 양명교통대 타이커어(台客語) TAIDE 거대언어모델 및 음성 AI 인터페이스.

[^18]: [CIO Taiwan: 대만 보안 기업 탐방 — 오의지혜과기(Aurelia Intelligence)](https://www.cio.com.tw/taiwanese-ahn-an-smart-technology/) — 오의지혜과기가 7차례 Gartner에 이름을 올리고, 3차례 MITRE ATT&CK 평가를 통과한 것에 대한 상세 설명.

[^19]: [오의지혜과기 공식 홈페이지: 혁신판 첫 상장, AI 보안의 제왕! 오의 사이버 오늘 상장](https://www.cycraft.com/news/taiwans-first-ai-cybersecurity-stock-20260205) — 2026년 2월 5일 혁신판 상장 보도자료.

[^20]: [국과회: AI 연구 전략](https://www.nstc.gov.tw/folksonomy/detail/dbf8da09-22be-4ef1-8294-8832fc6e8a26?l=ch) — 제1기 대만 AI 행동 계획 예산 NT$400억, TWCC 구축 등 정책 구조.

[^21]: [반도체 사월(射月), 기술 대격돌 천량기: 160억으로 대만 AI에 승부수 — 원견잡지, 2017](https://www.gvm.com.tw/article/39819) — 천량기 과기부 장관이 2017년을 AI 원년이라 선포하고, 8월 중순 AI 소국 전략을 제시함.

[^22]: [입법원 인공지능 기본법 삼독 통과, 국과회가 주무 기관 — 과기신보, 2025-12-23](https://technews.tw/2025/12/23/artificial-intelligence-basic-law/) — 《인공지능 기본법》이 2025년 12월 23일 입법원 삼독을 통과하였으며, 중앙 주무 기관은 국과회임.

[^N1]: [2024년 노벨 물리학상 보도자료](https://www.nobelprize.org/prizes/physics/2024/press-release/) — 2024년 10월 8일 스웨덴 왕립 과학원 공식 발표. 원문: 'The Royal Swedish Academy of Sciences has decided to award the Nobel Prize in Physics 2024 to John J. Hopfield and Geoffrey Hinton "for foundational discoveries and inventions that enable machine learning with artificial neural networks."' 상금은 1,100만 스웨덴 크로나이며 두 사람이 균등하게 배분함.

[^N2]: [2024년 노벨 화학상 보도자료](https://www.nobelprize.org/prizes/chemistry/2024/press-release/) — 2024년 10월 9일 발표. 상금은 1,100만 스웨덴 크로나이며, David Baker가 'computational protein design' 부문으로 절반을 받고, Demis Hassabis와 John Jumper가 'protein structure prediction' 부문으로 나머지 절반을 공유함.

[^N3]: [PNAS, 79(8), 2554-2558](https://www.pnas.org/doi/10.1073/pnas.79.8.2554) — Hopfield, J. J. (1982). "Neural networks and physical systems with emergent collective computational abilities."

[^N4]: [Nature, 323, 533-536](https://www.nature.com/articles/323533a0) — Rumelhart, D. E., Hinton, G. E., & Williams, R. J. (1986). "Learning representations by back-propagating errors."

[^N5]: [NeurIPS 2012 / NIPS Proceedings](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) — Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). "ImageNet Classification with Deep Convolutional Neural Networks."

[^N6]: [PanSci 범과학: 2024 노벨 물리학상 — Hopfield와 Hinton이 연 인공 신경망 머신러닝 시대](https://pansci.asia/archives/378242) — Content Curation Partner per MOU 2026-05-05. Hopfield Network의 제안 배경, 스핀 글라스 비유, 논문 인용 횟수 누적, 현대 딥러닝과의 수학적 연결을 포함함.

[^N7]: [The Guardian: 2024년 노벨 물리학상 수상자 존 홉필드, AI의 위험성 경고](https://www.theguardian.com/science/2024/oct/08/nobel-prize-physics-2024-john-hopfield-geoffrey-hinton-ai-machine-learning) — 2024-10-08 노벨 물리학상 전화 인터뷰 보도, 홉필드와 힌튼은 같은 날 AI 위험에 대한 경고를 제기함.

[^N8]: [Wikipedia: 제프리 힌튼](https://en.wikipedia.org/wiki/Geoffrey_Hinton) — 힌튼은 1947년 12월 6일 런던 윔블던에서 태어났으며, 2013년 3월 Google이 DNNresearch를 4,400만 달러에 인수한 후 Google에 합류함.

[^N9]: [BBC News: AI '대부' 제프리 힌튼, Google 퇴사하며 위험성 경고](https://www.bbc.com/news/world-us-canada-65452940) — 2023-05-01 힌튼은 Google을 떠난 후 BBC와의 인터뷰에서 AI 위험에 대한 우려를 표명함. 원문에는 "Google에 미칠 영향을 고려하지 않고 AI의 위험성에 대해 말하기 위해 떠났다", "내 삶의 업적 중 일부는 이제 후회된다"라는 내용이 포함됨. 동기 NYT 인터뷰의 세부 사항 또한 이 보도에서 인용됨.

[^N10]: [Nature: AI 과학자 제프리 힌튼, 노벨 물리학상 수상](https://www.nature.com/articles/d41586-024-03213-8) — 2024년 노벨 물리학상 시상 현장과 힌튼과의 전화 인터뷰에 대한 Nature의 상세 보도.

[^N11]: [Wikipedia: 대만의 경제사](https://en.wikipedia.org/wiki/Economic_history_of_Taiwan) — 1986년 대만 GDP 데이터; 신주 과학단지는 1980년 12월에 설립됨.

[^N12]: [Science, 181(4096), 223-230](https://www.science.org/doi/10.1126/science.181.4096.223) — Anfinsen, C. B. (1973). "Principles that govern the folding of protein chains."

[^N13]: [Nature: '모든 것을 바꿀 것이다': DeepMind의 AI, 단백질 구조 해결에서 거대한 도약](https://www.nature.com/articles/d41586-020-03348-4) — 2020년 11월 30일 CASP14 결과 발표 보도, AlphaFold 2의 중앙값 GDT는 92.4이며, CASP 주최자인 존 몰트(John Moult)는 "어떤 의미에서 이 문제는 해결되었다"라고 논평함.

[^N14]: [DeepMind: AlphaFold, 단백질 우주의 구조를 밝히다](https://www.deepmind.com/blog/alphafold-reveals-the-structure-of-the-protein-universe) — 2022년 7월 28일 발표, AlphaFold 단백질 구조 데이터베이스가 100만 종의 생물종과 약 2억 개의 단백질 구조를 포괄함을 선언함.

[^N15]: [Abramson, J., Adler, J., Dunger, J. et al. (2024). Accurate structure prediction of biomolecular interactions with AlphaFold 3. Nature 630, 493-500](https://www.nature.com/articles/s41586-024-07487-w) — 2024년 5월 8일 AlphaFold 3 발표, 단백질과 DNA / RNA / 리간드(ligand) / 이온 복합체 예측으로 범위를 확장함.

[^N16]: [Wikipedia: 데미스 허사비스](https://en.wikipedia.org/wiki/Demis_Hassabis) — 허사비스는 4세 때 체스를 시작했고, 17세(1994년)에 피터 몰리뉴와 함께 《Theme Park》를 공동 개발했으며, 2010년 런던에서 DeepMind를 설립하였고, 2014년 Google이 약 4억 파운드에 인수함.

[^N17]: [중앙연구원 유전체연구센터](https://www.genomics.sinica.edu.tw/) — 옹치후(翁啟惠) 원장 재임 기간(2006-2016) 동안 설립된 당분 분자 단백질 구조 연구 센터.

[^N18]: [PanSci 범과학: 2024 노벨 화학상 — 데이비드 베이커, 데미스 허사비스, 존 점퍼, 단백질 접힘의 난제를 풀다](https://pansci.asia/archives/378388) — MOU에 따른 콘텐츠 큐레이션 파트너 (2026-05-05). AlphaFold 노벨 화학상 논란, 구조 생물학 vs 계산 화학의 학문적 경계 토론을 포함함.

[^N19]: [PanSci 범과학: AlphaFold 3, 단백질과 타 분자 간 상호작용 예측으로 신약 개발 한 단계 업그레이드](https://pansci.asia/archives/377917) — MOU에 따른 콘텐츠 큐레이션 파트너 (2026-05-05). AlphaFold 3가 신약 개발 및 효소 공학의 다운스트림에 미치는 영향 분석.

[^N20]: [PanSci 泛과학: 「인공 뇌」 OI의 AI 도전 —— 배양 접시 속의 뇌 조직이 실리콘 칩을 대체할 수 있을까?](https://pansci.asia/archives/366027) — MOU에 따른 콘텐츠 큐레이션 파트너 (2026-05-05). Thomas Hartung 팀의 존스 홉킨스 인공 뇌 연구로, AI 경로 이외의 대안적 연산 방향을 제시함.
