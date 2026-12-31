---
title: 'Corte e reparo de cabos submarinos em Matsu: a redundância funciona, mas o conserto depende de navios estrangeiros'
description: 'Em fevereiro de 2023, dois cabos em Matsu cortaram simultaneamente; uma mensagem de LINE levava 15 minutos para ser enviada. Em 2025, a situação se repetiu, mas a redundância via micro-ondas e satélite manteve serviços essenciais. Contudo, o reparo físico dos cabos continua dependente de navios estrangeiros e condições marítimas, levando em média 108 dias.'
date: 2026-12-30
category: 'Society'
tags:
  [
    'cabos submarinos',
    'Matsu',
    'resiliência de comunicações',
    'resiliência de defesa social',
    'Chunghwa Telecom',
    'Ministério do Desenvolvimento Digital',
    'zona cinzenta',
  ]
subcategory: '社會韌性'
author: 'Taiwan.md'
featured: false
lastVerified: 2026-12-30
lastHumanReview: false
readingTime: 14
researchReport: 'reports/research/2026-12/馬祖海纜斷線與修復.md'
image: '/article-images/society/dongyin-harbor-village-2017.webp'
imageCredit: '大頭家族'
imageLicense: 'CC BY-SA 2.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg'
curation: 'incubating'
rationale:
  why_this_hook: '從 2023 年一則等了十五分鐘的 LINE 訊息開場，再接 2025 年同樣兩條全斷卻能刷卡，讓讀者先感覺到備援投資的效果，才看見沒被補起來的修復排隊。'
  whats_excluded: '不列登陸站、機房、微波站位置與斷點距離，不整理目前仍在故障的纜線清單（敏感設施，需要時連回數發部頁面）；國際海纜與地緣政治全景留給〈海底電纜〉；兵推與演練推論不在範圍；2023 年修復延誤的「韓國公司棄標」只有單一來源的「據聞」，不寫。'
  where_it_hedges: '2023 年台馬二號修了「4 個月 23 天」只出自前數發部次長闕河鳴受訪；2023 年雙斷的肇事船只有 NCC 的「初判疑似」；宏泰 58 只寫到法院認定的不確定故意，不延伸到誰在背後指使；中華電信與數發部對同一條纜的狀態用詞不同，兩邊並列。'
  whos_pushing_back: '認為核心問題是中國蓄意破壞、文章把歸因寫得太保守的讀者；認為官方「不受影響」就是實情、文章放大地方抱怨的讀者；認為修纜船應由政府自建、或認為那是浪費的讀者。'
translatedFrom: 'Society/馬祖海纜斷線與修復.md'
sourceCommitSha: '73287583ad'
sourceContentHash: 'sha256:193baf00deb45d7b'
sourceBodyHash: 'sha256:a2f1c0d5acc83d39'
translatedAt: '2026-12-30T19:26:50+08:00'
translatedBy: 'ollama:gemma4:26b'
---

# Corte e reparo de cabos submarinos em Matsu: a redundância funciona, mas o conserto depende de navios estrangeiros

![O porto da ilha de Dongyin e o assentamento na encosta da montanha; em primeiro plano, um rebocador laranja passa pelo porto sob um céu limpo e mar azul](/article-images/society/dongyin-harbor-village-2017.webp)
_Dongyin, no extremo norte do arquipélago de Matsu, verão de 2017. Na primavera de 2026, quando o cabo submarino foi danificado, o local sobreviveu por mais de vinte dias graças à micro-ondas. Foto: Da Tou Jia Zu, CC BY-SA 2.0 via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg)._

Em fevereiro de 2023, Li Wen (李問), presidente do comitê do Partido Progressista Democrático no condado de Lienchiang, em Matsu, relembrou a experiência de enviar mensagens na época: "Uma simples mensagem de texto no LINE levava de 15 a 20 minutos para ser enviada."[^1]

Naquele inverno, os dois cabos submarinos que conectam a ilha principal de Taiwan a Matsu foram cortados sucessivamente em um intervalo de seis dias. O internet banking parou, os pagamentos eletrônicos falharam, sites de reserva não carregavam e os residentes se reuniam em frente aos centros de serviço da Chunghwa Telecom, agasalhados, apenas para tentar usar um Wi-Fi um pouco mais rápido.[^1]

Dois anos depois, em fevereiro de 2025, esses mesmos dois cabos foram cortados novamente, um após o outro. Desta vez, o comunicado de imprensa do Ministério do Desenvolvimento Digital (Digital Development Ministry) informou que os moradores locais "puderam continuar utilizando serviços essenciais do dia a dia, como saques em caixas eletrônicos (ATM), cartões de crédito e transações online" durante o período de reparo.[^2]

> **Resumo em 30 segundos:** Matsu comunica-se com a ilha principal de Taiwan através de dois cabos submarinos (Tai-Ma No. 2 e Tai-Ma No. 3); a partir de setembro de 2026, um terceiro cabo foi adicionado. Quando os dois cabos cortaram em 2023, a redundância por micro-ondas era de apenas 2,2 Gbps — cerca de um quarto do uso normal em horários de pico —, fazendo Matsu passar quase 50 dias com o "atraso na digitação". Posteriormente, o governo financiou a expansão da micro-ondas e a implementação de satélites. Quando os dois cabos cortaram novamente em 2025, a micro-ondas de 12,6 Gbps já superava o pico normal de 9,5 Gbps, permitindo que as autoridades mantivessem os serviços. Embora a camada de redundância tenha sido reforçada, o tempo para o reparo dos cabos físicos ainda depende da disponibilidade de navios de reparo estrangeiros e das condições do mar. Taiwan não possui navios próprios de reparo de cabos; a prioridade de manutenção dos cabos nacionais fica atrás dos cabos internacionais, levando em média 108 dias para o conserto.

## O mesmo cabo: empresas falam em "obstáculo em fibras", ministérios falam em "cabo cortado"

A primeira dificuldade ao ler notícias sobre cabos submarinos é que o mesmo evento possui várias versões.

Um cabo submarino não contém apenas uma fibra óptica. Se uma rede de arrasto ou uma âncora danificar algumas fibras, as demais ainda podem transmitir dados; isso é chamado de "obstáculo em fibras" (芯線障礙). Em outubro de 2025, a rede de arrasto de um barco de pesca chinês enroscou-se em um gancho de âncora deixado por um naufrágio, danificando "duas fibras" do cabo Tai-Ma No. 2; foi esse o termo usado na sentença judicial.[^3] Somente quando todas as fibras param de transmitir é que se fala em "cabo cortado" ou "corte total". Após o corte total, a comunicação passa para micro-ondas ou satélite; o serviço continua, mas com largura de banda insuficiente, resultando em páginas lentas e vídeos travando — isso é "redução de velocidade". Quando o usuário não consegue receber nem enviar nada, aí sim temos o "apagão de rede" (斷網) comum nos títulos das notícias.

O problema é que esses quatro termos não são usados pelas mesmas pessoas. Na madrugada de 22 de janeiro de 2025, quando surgiu um obstáculo no Tai-Ma No. 2, o Ministério do Desenvolvimento Digital realizou uma coletiva de imprensa naquela manhã afirmando que, preliminarmente, ambos os cabos Tai-Ma apresentavam "degradação natural",[^4] e em comunicados posteriores especificou que o Tai-Ma No. 2 já havia sofrido múltiplas "rupturas de fibras" desde outubro de 2024, mas as fibras restantes mantinham a comunicação.[^2] A Chunghwa Telecom, para o mesmo cabo, apresentou uma cronologia diferente: rupturas parciais de fibras em 22 de setembro de 2024 e 22 de janeiro de 2025, com o corte total ocorrendo apenas em 16 de fevereiro, afirmando que, após o corte total, "a comunicação entre Taiwan e Matsu não foi afetada".[^5] Em 6 de outubro de 2026, quando o Tai-Ma No. 2 falhou novamente, o anúncio da Chunghwa Telecom mencionou um "obstáculo em fibras",[^14] enquanto na tabela de status do Ministério do Desenvolvimento Digital, para o mesmo cabo e no mesmo dia, constava "cabo cortado".[^26]

> 📝 **Nota do Curador**
> Ao ler "o cabo submarino cortou", pergunte três coisas: foram algumas fibras ou o cabo inteiro? Existe um segundo cabo no mesmo trajeto? A largura de banda da redundância suporta quantas pessoas? As respostas a essas perguntas determinam se os residentes das ilhas estão vivendo dias de "internet lenta" ou de "esperar 15 minutos para enviar uma mensagem". Os anúncios das empresas, os comunicados dos ministérios, os repórteres locais e os moradores costumam responder a perguntas diferentes; por isso, cada termo técnico deve ser lido conforme quem o profere.

## Micro-ondas expandidas de 2,2 para 12,6 Gbps

Na ocorrência de 2023, o Tai-Ma No. 2 falhou primeiro na noite de 2 de fevereiro, mas Matsu ainda tinha o Tai-Ma No. 3 disponível. Em 12 de fevereiro ao meio-dia, o Tai-Ma No. 3 também falhou,[^6] deixando Matsu apenas com a micro-ondas.

A micro-ondas transmite o sinal de uma antena para outra sem passar pelo fundo do mar, mas a largura de banda é muito menor. Na época, a micro-ondas entre Taiwan e Matsu era de apenas 2,2 Gbps; em março, a Chunghwa Telecom expandiu emergencialmente para 3,8 Gbps, o que ainda era muito inferior ao uso de pico normal de Matsu, que é de 8 Gbps. Isso reduziu o tempo de espera de uma mensagem de texto de 15 minutos para um ou dois minutos.[^1] O Tai-Ma No. 3 só foi reparado em 31 de março, totalizando cerca de 50 dias nesse período de "redução de velocidade".[^1]

Após esse evento, a redundância tornou-se uma obra financiada pelo governo. A Chunghwa Telecom construiu novas estações de micro-ondas e, em dezembro de 2023, elevou a largura de banda de micro-ondas entre Taiwan e Matsu para 10,6 Gbps, o que, segundo a empresa, já era suficiente para redundância total dos serviços de comunicação.[^7] O Ministério do Desenvolvimento Digital passou então a subsidiar as operadoras para construir mais quatro sistemas de micro-ondas desde 2023;[^8] assim, quando o Tai-Ma No. 2 cortou totalmente em fevereiro de 2025, a micro-ondas já contava com 12,6 Gbps, superando o pico de tráfego diário de Matsu (9,5 Gbps), sendo priorizada para órgãos governamentais, bancos e hospitais.[^2]

```tw-bars
Redundância por micro-ondas entre Taiwan e Matsu: expandida mais de cinco vezes em três anos
Fevereiro de 2023 (Corte duplo) | 2,2 Gbps
Março de 2023 (Expansão emergencial) | 3,8 Gbps
Dezembro de 2023 (Nova estação de micro-ondas) | 10,6 Gbps
*Fevereiro de 2025 (Novo corte duplo) | 12,6 Gbps | Superior ao pico diário de 9,5 Gbps
Fonte: PTS News Lab, iThome (citando Chunghwa Telecom), comunicados do Ministério do Desenvolvimento Digital
```

O satélite é a terceira camada. Até setembro de 2026, o Ministério do Desenvolvimento Digital implementou 9 terminais de satélites de órbita baixa OneWeb e 1 terminal de satélite de órbita média SES em Matsu, com planos para iniciar serviços com os satélites Amazon Leo (órbita baixa) no segundo trimestre de 2027.[^8] Huang Sheng-hsiung (黃勝雄), presidente e CEO do TWNIC, considera que a redundância entre os dois cabos submarinos em Matsu é suficiente em condições normais: "Se um corta, o outro suporta 100% da carga; mas se ambos cortarem, a diferença é enorme, o tráfego de dados torna-se zero". Ele é cauteloso quanto ao satélite: "Existe algum caso no mundo onde o serviço de comunicação mude do cabo para o satélite? Comercialmente, isso nunca aconteceu."[^9] Os números da FCC (EUA) servem como referência: os satélites representam apenas 0,37% da capacidade de comunicações internacionais dos EUA.[^10] A utilidade do satélite é garantir que o governo e unidades críticas permaneçam conectados no pior cenário, embora não suporte o volume de internet diário de uma ilha inteira.

Em setembro de 2026, a Ministra do Desenvolvimento Digital, Lin Yi-ching (林宜敬), relembrou este percurso, afirmando que Matsu enfrentou "duas situações de falha total dos cabos" em 2023 e 2025, mas que na segunda vez, devido à expansão antecipada da micro-ondas e ao despliegue de satélites, "não houve apagão de rede".[^11]

## O governo diz que não há impacto; a prefeitura de Beigan aguarda documentos

"Sem impacto" depende do ponto de vista.

Na manhã de 22 de janeiro de 2025, o prefeito de Beigan, Wu Chin-ping (吳金平), disse ao repórter da PTS: "Após o corte do cabo, nosso sistema de documentos oficiais ficou lento na rede; se houver um documento importante, não conseguiremos vê-lo ou processá-lo imediatamente, e isso é preocupante." No mesmo relatório, o morador de Matsu, Chou Hsiao-ma (周小馬), disse que a internet caiu por um momento, mas agora sobrevive com a micro-ondas, "mas se todos usarem a rede no horário de pico, pode haver algum impacto".[^4] A versão oficial daquele dia era de redundância total via micro-ondas. Ambos os lados diziam a verdade: saques e pagamentos com cartão foram mantidos (a rede básica foi preservada), mas o sistema de documentos oficiais e o uso em horários de pico ficaram lentos.

![Mapa das divisões administrativas do arquipélago de Matsu; as quatro vilas de Nangan, Beigan, Juguang e Dongyin são marcadas com cores diferentes; Dongyin está no canto superior direito, separada das outras três por uma extensão de mar](/article-images/society/lienchiang-county-map-2019.webp)
_As quatro vilas e cinco ilhas do condado de Lienchiang. Dongyin fica no extremo norte, separada de Nangan e Beigan por uma faixa de mar. O local onde o cabo é cortado determina qual vila será afetada primeiro. Mapa: Momocalbee, CC BY-SA 4.0 via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lienchiang_County_Map.svg)._

A discrepância de 2026 recaiu sobre Dongyin. O Tai-Ma No. 2 cortou totalmente em 7 de março,[^12] e o trecho do Tai-Ma No. 3 que conecta Dongyin a Beigan também foi danificado. A rede e as comunicações de Dongyin dependeram "totalmente do sistema de redundância por micro-ondas" por mais de vinte dias; a TV a cabo só pôde ser normalizada após o reparo de ambos os cabos. Em 21 de maio, Chen Tzu-lin (陳子驎), presidente da Assembleia de Representantes de Dongyin, levou representantes para visitar o Centro de Serviço da Chunghwa Telecom em Dongyin para questionar o progresso do reparo.[^13] O Tai-Ma No. 2 só foi restabelecido em 25 de maio, totalizando 79 dias desde o corte total.[^12] Naquele mesmo ano, os anúncios de falha da Chunghwa Telecom para o Tai-Ma No. 3 e o Tai-Ma No. 2 afirmavam que "os serviços foram redirecionados imediatamente e o atendimento ao cliente não foi afetado".[^14]

Lendo essas declarações em conjunto, o objetivo do design de redundância é preservar serviços críticos e o acesso básico à internet — e ele cumpriu isso. Sinais de TV, alto volume de tráfego e fluidez em horários de pico não são garantidos pela redundância. O "sem impacto" oficial refere-se ao primeiro caso; a preocupação da Assembleia de Dongyin é com o segundo. Este artigo não encontrou registros sistemáticos de testes de velocidade durante os períodos de corte, portanto, o quanto os usuários sofreram com a lentidão só pode ser inferido através de relatos locais e falas de prefeitos e moradores.

## Navios de reparo vêm do exterior; cabos nacionais ficam no fim da fila

Por melhor que seja a redundância, ela é apenas um paliativo. O que realmente devolve a internet a Matsu é o momento em que o cabo é içado para o navio, conectado e colocado de volta no fundo do mar — e quão rápido esse momento ocorre não depende de Taiwan.

Taiwan não possui navios próprios de manutenção de cabos submarinos. A Chunghwa Telecom participa de duas organizações de reparo: a região de Yokohama e as regiões do Sudeste Asiático e Oceano Índico, "totalizando 6 navios de reparo que podem vir a Taiwan", pertencentes a países como Japão, Coreia do Sul e Singapura. Se vários cabos falharem simultaneamente na mesma região, eles devem seguir uma fila de manutenção.[^9] Em janeiro de 2025, o cabo internacional TPE, ao largo do nordeste de Taiwan, cortou; o navio japonês KDDI Ocean Link chegou em 13 de janeiro e reparou o cabo na noite de 20 de janeiro. Ao mesmo tempo, os dois cabos de Matsu solicitaram o navio de Singapura, _Cable Retriever_, cujo progresso dependia das condições do mar.[^9]

Cabos internacionais são reparados mais rápido porque são consórcios de várias operadoras de telecomunicações que também cofinanciam as frotas de reparo. Segundo o ex-vice-ministro do Ministério do Desenvolvimento Digital, Chue He-ming (闕河鳴): "A estrutura de acionistas dos cabos e dos navios de reparo é quase a mesma; portanto, na programação de reparos, eles têm uma prioridade mais alta." Os cabos nacionais pertencem inteiramente à Chunghwa Telecom, o que os coloca no fim da fila.[^9] Na falha total de Matsu em maio de 2022, o reparo foi interrompido porque outros cabos passaram à frente na fila e parte da tripulação do navio de reparo entrou em quarentena por COVID-19, atrasando ainda mais o serviço.[^9] Na ocorrência de 2023, Chue afirmou que o Tai-Ma No. 2 "levou 4 meses e 23 dias para ser reparado";[^9] este número é apenas uma fonte citada em entrevista, e não foram encontrados comunicados da Chunghwa Telecom ou do Ministério com a data exata de conclusão naquele ano.

```tw-bars
Dias de Tai-Ma desde o corte total até o reparo
2022 Tai-Ma No. 2 | 6 dias | O outro já estava cortado e o navio já estava reservado
2023 Tai-Ma No. 3 | 51 dias
2025 Tai-Ma No. 3 | 46 dias
2025 Tai-Ma No. 2 | 26 dias
*2026 Tai-Ma No. 2 | 79 dias | Dongyin dependeu de micro-ondas por mais de 20 dias
Fonte: CNA, PTS, comunicados do Ministério do Desenvolvimento Digital, CNA citando Chunghwa Telecom, United Daily News. Dias calculados como (data de reparo - data do corte)
```

Os dias nesta tabela não têm relação com a expansão da redundância. Em 2025, embora a micro-ondas fosse suficiente, o Tai-Ma No. 3 ainda levou 46 dias para ser reparado. Em 2026, mesmo com o Tai-Ma No. 4 quase concluído, o Tai-Ma No. 2 levou 79 dias. O Ministério do Desenvolvimento Digital lançou em 2026 o plano "Aceleração de Reparo de Cabos Submarinos", subsidiando cerca de NT$27,94 milhões, com o objetivo de reduzir o tempo de reparo para 64 a 86 dias, comparado à média nacional de 108 dias.[^8] O valor de referência global vem de outro contexto: a publicação do setor _SubTel Forum_ estatística que a média global de reparo em 2023 foi de 40 dias, e que esse tempo tem aumentado anualmente, pois o crescimento da frota de navios não acompanha o aumento de cabos instalados.[^10]

## Um reparo custa NT$18 milhões; 70% vai para o navio

Quanto custa um reparo? No passado, havia apenas estimativas de repórteres: cerca de NT$10 a 20 milhões por reparo de cabo nacional.[^9] Em março de 2026, uma sentença civil do Tribunal Distrital de Tainan detalhou os custos de um único reparo.

Trata-se do caso Hongtai 58: em 25 de fevereiro de 2025, às 3h03 da manhã, a central da Chunghwa Telecom recebeu o aviso de que o cabo Tai-Peng No. 3 havia cortado; às 3h24, a Guarda Costeira foi notificada.[^15] Posteriormente, a Chunghwa Telecom buscou indenização do capitão, e o tribunal detalhou os custos de reparo em sete itens:[^15]

```tw-bars
Composição dos custos de um reparo de cabo submarino (Caso Hongtai 58, em NT$)
*Navio de reparo de cabos | 13.276.256
Navio de escolta | 1.845.333
Reboque, rebocador e agência marítima | 1.822.089
Transporte de materiais | 610.000
Pessoal técnico para testes na central | 373.696
Pessoal embarcado no navio de cabos | 186.848
Materiais do cabo e conexões (após depreciação) | 108.176
Fonte: Sentença Civil nº 233 do Tribunal Distrital de Tainan, ano 114 (2026-03-24)
```

A soma dos sete itens é de NT$18.222.398. Apenas o aluguel do navio de reparo representa 73% do custo, enquanto o navio de escolta e a agência marítima ocupam cerca de 10% cada. Os materiais são, paradoxalmente, a parte mais barata: este cabo foi concluído em 2014 e, quando cortou, já havia ultrapassado dez anos de vida útil; os materiais de NT$1,18 milhão foram contabilizados como apenas NT$108 mil após a depreciação.[^15] Em outras palavras, a maior parte do dinheiro para consertar cabos é paga para "fazer o navio vir", o que explica por que a fila de espera é tão crítica.

Sobre quem deve pagar, as posições variam. O presidente da Chunghwa Telecom, Chien Chih-cheng (簡志誠), afirmou que construir uma equipe própria de reparo "provavelmente não seria economicamente viável" e que a empresa espera subsídios governamentais para os custos de manutenção dos cabos nacionais. A resposta de Chue He-ming foi: "Atualmente, tanto a micro-ondas quanto o satélite de redundância são 100% custeados pelo governo. Como os cabos submarinos são negócios lucrativos, se o governo também financiar o reparo, isso pode ir contra a lógica da privatização da Chunghwa Telecom."[^9] Existem dois exemplos de indenizações por responsáveis: no caso Hongtai 58, a indenização foi determinada judicialmente,[^15] e no caso Min-Lian Yu 60138, o capitão fez um acordo de compensação com a Chunghwa Telecom durante a investigação.[^3]

## O tribunal determinou dolo, mas não quem ordenou

Quando um cabo corta, todos querem saber quem o causou. O quanto os registros públicos podem responder varia em cada caso.

O Hongtai 58 era um cargueiro de bandeira de Togo, com capitão e tripulação de nacionalidade chinesa. O Tribunal Distrital de Tainan determinou que aquela área era uma zona de alerta de proibição de ancoragem e que as cartas náuticas eletrônicas a bordo indicavam a posição do cabo; mesmo assim, o capitão ordenou o lançamento da âncora, que não se fixou, fazendo com que o navio "oscilasse em zigue-zague", rompendo o Tai-Peng No. 3 durante o processo de expulsão pela Guarda Costeira e levantamento da âncora. O tribunal determinou que ele agiu com "dolo eventual para causar danos ao cabo" e, em junho de 2025, o condenou a três anos de prisão; o recurso foi rejeitado na segunda instância.[^16][^15] O capitão declarou no tribunal: "Houve negligência, mas não tive a intenção de danificar o cabo".[^16]

O promotor Xu Shu-han (徐書翰), do Ministério Público de Tainan responsável pelo caso, realizou perícia nos celulares da tripulação e não encontrou diálogos envolvendo segurança nacional ou política. Sobre quem seriam os acionistas por trás do proprietário do navio, ele disse: "Isso não apareceria em dados de Taiwan".[^9] Portanto, o tribunal confirmou que o capitão agiu com negligência ao permitir o risco de danos; quanto a uma possível ordem superior, o processo judicial não chegou a esse ponto.

![A placa 'Fronteira Norte da Nação' no topo de um penhasco em Dongyin, situada em uma plataforma de observação com coordenadas de latitude e longitude marcadas no chão; ao longe, vê-se o mar cinzento](/article-images/society/dongyin-northernmost-frontier-2019.webp)
_A placa 'Fronteira Norte da Nação' em Dongyin. O ponto mais ao norte sob jurisdição efetiva de Taiwan, muito próximo à costa da China; a atribuição de incidentes com cabos submarinos é frequentemente debatida nestas águas. Foto: Viy4092, CC BY-SA 4.0 via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Northernmost_Frontier_20190425.jpg)._

O caso do barco de pesca chinês Min-Lian Yu 60138, que danificou duas fibras do Tai-Ma No. 2 em 7 de outubro de 2025, teve um desfecho diferente. O Tribunal Distrital de Lienchiang determinou que o sistema de navegação a bordo indicava o cabo, mas o capitão "não prestou a devida atenção" durante a pesca; ele foi condenado por crime de dano culposo a cabo submarino com pena de três meses (conversível em multa). O capitão confessou durante a investigação e fez um acordo de compensação com a Chunghwa Telecom.[^3] Em janeiro de 2026, o capitão foi deportado, e a Guarda Costeira usou ambos os casos para explicar que o princípio judicial é "dolo é dolo, acidente é acidente".[^17]

Muitos outros casos param em estágios anteriores. No caso do cargueiro camaronês _Shun Xing 39_, que cortou o cabo internacional TPE em 3 de janeiro de 2025, o vice-presidente da Comissão de Assuntos Continentais (MAC), Liang Wen-chieh (梁文傑), disse: "Há indícios de que possa ter sido este navio, mas pela sua trajetória, ainda não é possível confirmar a sua verdadeira intenção".[^18] No corte duplo em Matsu em 2023, a NCC (Comissão Nacional de Comunicações) baseou-se em dados da Chunghwa Telecom para suspeitar que o Tai-Ma No. 2 foi danificado por um barco de pesca chinês e o Tai-Ma No. 3 por um cargueiro de nacionalidade chinesa; a Chunghwa Telecom registrou queixa na Guarda Costeira,[^6][^19] mas não foram encontrados registros de indiciamento ou sentença nos dados públicos. Para determinar se houve interferência externa, o Ministério do Desenvolvimento Digital analisa o formato da seção cortada recuperada, imagens do local e se a trajetória do navio coincide com o ponto de ruptura.[^20]

A disputa sobre atribuição estende-se à política: após o incidente do _Shun Xing 39_, o legislador do DPP, Chen Kuan-ting (陳冠廷), afirmou que poderia ser uma "tática de coerção cinzenta de forças externas", enquanto a legisladora do KMT, Chen Yu-zhen (陳玉珍), defendeu que não se deve fazer acusações precipitadas antes dos resultados da investigação para não causar pânico na população.[^21] O Escritório de Assuntos de Taiwan (TAO) da China afirmou que danos em cabos são "acidentes marítimos comuns" que ocorrem centenas de vezes por ano no mundo, criticando o DPP por "imaginação infundada".[^18] Após a sentença do Hongtai 58, a segurança pública chinesa e o TAO alegaram que o incidente foi manipulado por dois taiwaneses para contrabando e emitiram uma recompensa; a Guarda Costeira respondeu que o capitão e a tripulação eram todos de nacionalidade chinesa e que o caso já havia sido julgado e condenado.[^22] As alegações da China não apresentaram evidências nos processos judiciais de Taiwan, e a sentença não discutiu contrabando.

## Após a conexão do terceiro cabo

Em 18 de setembro de 2026, o Tai-Ma No. 4 foi inaugurado. Com cerca de 294 km de extensão, sua rota evita zonas de pesca; utiliza um cabo de 24 fibras com dupla armadura e foi instalado por meio de aragem, com profundidade alvo de 2,5 metros. Foi a primeira vez que uma obra de engenharia marítima de longa distância foi executada por uma equipe local, a Dongfang Wind Power.[^23] O custo total de construção foi de aproximadamente NT$1,442 bilhões, sendo NT$165 milhões subsidiados pelo Ministério do Desenvolvimento Digital.[^11] A conexão entre Taiwan e Matsu passou de dois para três cabos, elevando a capacidade para cerca de 1,9 Tbps.[^23]

A legislação também avançou: em dezembro de 2025, o Legislativo aprovou as "Sete Leis dos Cabos Submarinos", que permitem a apreensão imediata de ferramentas e navios que atentem contra equipamentos de cabos submarinos.[^24] Em janeiro de 2026, os relatórios de investigação dos comissários Ye Yi-chin (葉宜津) e Lai Ting-ming (賴鼎銘) elogiaram as reformas, mas alertaram que o mecanismo atual "foca excessivamente no tratamento pós-corte", sem ter institucionalizado totalmente as condições de alerta para navios de alta ameaça "antes do corte", além de apontarem a dificuldade de monitoramento devido a navios que desligam ou falsificam o AIS (Sistema de Identificação Automática) para operar como "frotas sombra".[^25] Segundo dados da Agência de Segurança Nacional, os cabos ao redor de Taiwan sofrem cortes em média 7 a 8 vezes por ano, devido à degradação de fibras, dragagem, redes de arrasto e âncoras.[^9] Estatísticas do Ministério do Desenvolvimento Digital mostram o mesmo número de incidentes anuais, atribuindo a maioria a fatores humanos como danos por âncoras ou pesca de fundo.[^11]

Três cabos, dois níveis de redundância e um novo conjunto de leis tornam menos provável que o próximo corte seja como o de 2023. No entanto, a programação dos navios de reparo ainda pertence às frotas estrangeiras. Menos de três semanas após a inauguração do Tai-Ma No. 4, em 6 de outubro de 2026, o Tai-Ma No. 2 falhou novamente; a Chunghwa Telecom anunciou um "obstáculo em fibras" sem impacto no serviço,[^14] mas a tabela de incidentes do Ministério registrou desta vez como "cabo cortado".[^26]

Na tabela de status de cabos atualizada pelo Ministério em 24 de dezembro, ainda há itens pendentes entre Taiwan e Matsu, cada um com uma data estimada de reparo. No rodapé da tabela, uma nota diz: "Os tempos estimados de reparo acima ainda dependem da disponibilidade dos navios de reparo e das condições marítimas."[^26]

Aquela mensagem de LINE que levava 15 minutos em 2023 provavelmente seria enviada em poucos segundos hoje. Mas para o navio que trará o cabo de volta, Matsu ainda terá que esperar.

---

**Leituras Complementares**:

- [Cabos submarinos: visíveis no escudo de silício, invisíveis como artérias vitais](/pt/technology/submarine-cables-taiwan-lifeline) — Uma visão da rede externa de Taiwan através de cabos internacionais, desembarque e geopolítica; este artigo foca na parte dos serviços nas ilhas remotas.
- [Resiliência de Defesa Social: um manual que chega a 9,8 milhões de lares](/pt/society/whole-of-society-defense-resilience) — Cabos e comunicações são partes do cotidiano do eixo "Redes de Informação e Finanças" da resiliência social.
- [Resiliência da Rede Elétrica](/pt/society/taiwan-grid-resilience) — Outra linha invisível essencial: como se dividem a redundância e o reparo durante apagões.
- [Condado de Lienchiang](/pt/geography/lienchiang-county) — Geografia, assentamentos e história militar das quatro vilas e cinco ilhas de Matsu; para entender por que esta área sofre primeiro com cortes de cabos.
- [Empresa de Taiwan: Chunghwa Telecom](/pt/economy/taiwan-companies-chunghwa-telecom) — A empresa que detém todos os cabos nacionais, desde sua origem estatal até a privatização.

## Fontes das Imagens

Este artigo utiliza 3 imagens com licença Creative Commons, todas armazenadas em `public/article-images/society/` para evitar sobrecarga nos servidores de origem.

- [Porto e assentamento de Dongyin](https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg) — Foto: Da Tou Jia Zu, 2017-07-21, CC BY-SA 2.0 (hero)
- [Mapa das divisões administrativas de Lienchiang](https://commons.wikimedia.org/wiki/File:Lienchiang_County_Map.svg) — Mapa: Momocalbee, 2019-12-22, CC BY-SA 4.0
- [Placa 'Fronteira Norte da Nação' em Dongyin](https://commons.wikimedia.org/wiki/File:Northernmost_Frontier_20190425.jpg) — Foto: Viy4092, 2019-04-25, CC BY-SA 4.0

## Referências

[^1]: [Crise no Estreito de Taiwan sob as águas? Cabos submarinos: um novo capítulo na estratégia de zona cinzenta da China (PTS News Lab, 2023-07-30)](https://news.pts.org.tw/projects/taiwan-submarine-cable/) — Especial digital da PTS registrando os 50 dias de isolamento em Matsu após o corte dos cabos Tai-Ma No. 2 e 3 em fevereiro de 2023, incluindo falas de Li Wen e cenas de moradores buscando sinal nos centros da Chunghwa Telecom, além do contraste entre a micro-ondas de 2,2 Gbps (expandida para 3,8 Gbps) e o pico normal de 8 Gbps.

[^2]: [Corte total do cabo Tai-Ma No. 2: Ministério do Desenvolvimento Digital ativa redundância por micro-ondas e acelera reparos (Ministério do Desenvolvimento Digital, 2025-02-17)](https://moda.gov.tw/press/press-releases/15210) — Comunicado de imprensa detalhando o corte total do Tai-Ma No. 2 em 16 de fevereiro de 2025, as rupturas de fibras relatadas anteriormente e o uso da micro-ondas de 12,6 Gbps (superior ao pico de 9,5 Gbps) para priorizar governo, bancos e hospitais, garantindo saques e transações.

[^3]: [Sentença Criminal do Tribunal Distrital de Lienchiang, Fujian, ano 114, nº 20 (2025-12-04)](https://data.judicial.gov.tw/opendl/JDocFile/LCDM/114%2c%e8%a8%b4%2c20%2c20251204%2c1.pdf) — Texto integral da sentença do caso Min-Lian Yu 60138, determinando que a rede de arrasto enroscou em um gancho de âncora de um naufrágio, danificando duas fibras do Tai-Ma No. 2 por negligência do capitão; condenação de três meses de prisão (conversível em multa) e registro do acordo de compensação.

[^4]: [Corte no cabo Tai-Ma: Ministério avalia como degradação; reparo pode ocorrer até fevereiro (PTS News, 2025-01-22)](https://news.pts.org.tw/article/735009) — Reportagem da PTS sobre a coletiva do Ministério informando que os cabos apresentavam degradação natural e ativando redundância total por micro-ondas, com entrevistas aos moradores Chou Hsiao-ma e ao prefeito de Beigan, Wu Chin-ping.

[^5]: [Chunghwa Telecom: Reparo do Tai-Ma No. 2 restaura comunicação entre os dois cabos (CNA via Yahoo Finance, 2025-03-14)](https://tw.stock.yahoo.com/news/%E4%B8%AD%E8%8F%AF%E9%9B%BB-%E5%8F%B0%E9%A6%AC%E7%AC%AC2%E6%B5%B7%E7%BA%9C%E4%BF%AE%E5%BE%A9-%E6%81%A2%E5%BE%A9%E9%9B%99%E6%B5%B7%E7%BA%9C%E9%80%9A%E4%BF%A1-110514829.html) — CNA citando comunicado da Chunghwa Telecom: rupturas parciais em 22/09/2024 e 22/01/2025, corte total em 16/02; navio internacional reparou o Tai-Ma No. 3 em 02/03 e o Tai-Ma No. 2 em 14/03.

[^6]: [Interrupção no cabo Tai-Ma: NCC suspeita de danos por embarcação chinesa (TechNews, 2023-02-17)](https://technews.tw/2023/02/17/the-submarine-cable-was-damaged-suspected-to-be-caused-by-chinese-ship/) — Reportagem sobre o corte dos cabos em 02/02 e 08/02 de 2023, impacto severo em Matsu e a consulta da Chunghwa Telecom ao navio internacional que só chegaria em 20 de abril.

[^7]: [Para evitar repetição do apagão em Matsu, Chunghwa Telecom usa micro-ondas para reforçar resiliência (iThome, 2023-12-26)](https://www.ithome.com.tw/news/160550) — iThome detalha a construção de duas novas estações de micro-ondas após o corte duplo de 2023, elevando a banda para 10,6 Gbps em dezembro de 2023.

[^8]: [Tai-Peng No. 4 e Pengjin No. 4 visam conclusão até o fim do ano; Ministério cria redundância terra-mar-ar (Economic Daily News, 2026-09-18)](https://money.udn.com/money/story/7307/9762604) — Resumo dos planos de redundância: subsídio de NT$27,94 milhões para acelerar reparos (meta de 64-86 dias vs média de 108), e implementação de terminais OneWeb e SES em Matsu.

[^9]: [Sob a crise de rompimento de cabos submarinos, o desafio de Taiwan em manter sua "linha de vida digital" (The Reporter, 2025-02-12)](https://www.twreporter.org/a/damaged-undersea-cables-raises-alarm-in-taiwan) — Reportagem profunda com entrevistas ao TWNIC, ex-vice-ministro Chue He-ming e promotor Xu Shu-han, detalhando frotas de reparo, prioridades de manutenção, custos e estatísticas da Agência de Segurança Nacional.

[^10]: [Submarine Cables Face Increasing Threats Amid Geopolitical Tensions and Limited Repair Capacity (Recorded Future Insikt Group, 2025-07)](https://www.recordedfuture.com/research/submarine-cables-face-increasing-threats) — Relatório de inteligência sobre ameaças globais a cabos, citando dados da FCC sobre satélites e estatísticas do SubTel Forum.

[^11]: [Conclusão do Tai-Ma No. 4 eleva nível de redundância (Commercial Times, 2026-09-19)](https://www.ctee.com.tw/news/20260919700063-439901) — Reportagem sobre a cerimônia do Tai-Ma No. 4, citando a Ministra Lin Yi-ching sobre os incidentes de 2023 e 2025 e o custo de construção de NT$1,442 bilhões.

[^12]: [Corte total do Tai-Ma No. 2 em março; Chunghwa Telecom conclui reparo em 25 de maio (United Daily News, 2026-05-26)](https://udn.com/news/story/7238/9527075) — Reportagem sobre o corte do Tai-Ma No. 2 em 07/03/2026 e sua restauração em 25/05/2026, além dos danos ao Tai-Ma No. 3.

[^13]: [Comunicação em Dongyin depende de micro-ondas por mais de 20 dias; reparo do Tai-Ma No. 2 previsto para fim de maio (Liberty Times, 2026-05-22)](https://news.ltn.com.tw/news/life/breakingnews/5445567) — Reportagem local sobre a dependência de Dongyin e a visita dos representantes da Assembleia ao centro da Chunghwa Telecom.

[^14]: [Explicação de obstáculo no cabo Tai-Ma No. 2 (Chunghwa Telecom, 2026-10-06)](https://www.cht.com.tw/home/cht/messages/2026/msg-261006-025211) — Comunicado oficial sobre o obstáculo em fibras e a manutenção dos serviços. O mesmo termo foi usado para o Tai-Ma No. 3 em junho do mesmo ano (https://www.cht.com.tw/home/cht/messages/2026/msg-260605-085608).

[^15]: [Sentença Civil nº 233 do Tribunal Distrital de Tainan, ano 114 (2026-03-24)](https://data.judicial.gov.tw/opendl/JDocFile/TNDV/114%2c%e9%87%8d%e8%a8%b4%2c233%2c20260324%2c1.pdf) — Detalhamento dos custos de reparo reivindicados contra o capitão do Hongtai 58, incluindo aluguel de navios e depreciação de materiais.

[^16]: [Sentença Criminal nº 235 do Tribunal Distrital de Tainan, ano 114 (2025-06-12)](https://data.judicial.gov.tw/opendl/JDocFile/TNDM/114%2c%e8%a8%b4%2c235%2c20250612%2c1.pdf) — Sentença do caso Hongtai 58, condenando o capitão por dolo eventual ao ancorar em zona proibida.

[^17]: [Barco chinês danifica cabo Tai-Ma No. 2; tribunal decide que "não foi intencional"! Capitão deportado (Ettoday, 2026-01-09)](https://news.nextapple.com/local/20260109/34684A3CBB994492C868FBCBD5E46CD0) — Reportagem sobre a deportação do capitão e o princípio de distinguir dolo de acidente.

[^18]: [Cabo submarino de Taiwan danificado por cargueiro; TAO chama de "acidente marítimo comum" (PTS News, 2025-01-09)](https://news.pts.org.tw/article/732998) — Reações ao incidente do _Shun Xing 39_, incluindo a posição do TAO e do MAC.

[^19]: [Corte nos dois cabos Tai-Ma; NCC suspeita de danos por embarcação chinesa (PTS News, 2023-02-17)](https://news.pts.org.tw/article/623476) — Reportagem sobre a suspeita inicial da NCC baseada em dados da Chunghwa Telecom.

[^20]: [Preenchendo o vácuo legal dos cabos submarinos! Ministério estabelece padrões de perícia para combater ataques na zona cinzenta (Liberty Business, 2026-04-03)](https://ec.ltn.com.tw/article/breakingnews/5392164) — Entrevista sobre os critérios técnicos para identificar danos causados por terceiros.

[^21]: [Cargueiro Shun Xing 39 corta cabo submarino; DPP vê guerra cinzenta da China, KMT pede cautela (Xin Chuan Media, 2025-01-06)](https://www.cmmedia.com.tw/home/articles/51701) — Divergências políticas sobre o incidente do _Shun Xing 39_.

[^22]: [Cargueiro chinês Hongtai 58 corta cabo Tai-Peng; TAO alega que dois taiwaneses controlavam contrabando (PTS News, 2025-12-24)](https://news.pts.org.tw/article/787318) — Reportagem sobre as alegações da China e a resposta da Guarda Costeira.

[^23]: [Conclusão do Tai-Ma No. 4 evita riscos de pesca (PTS News, 2026-09-18)](https://news.pts.org.tw/article/827628) — Detalhes técnicos sobre o novo cabo de 294 km e sua instalação por aragem.

[^24]: [Legislativo aprova as "Sete Leis dos Cabos Submarinos"; apreensão de equipamentos é permitida (Newtalk, 2025-12-16)](https://newtalk.tw/news/view/2025-12-16/1009964) — Reportagem sobre a aprovação das reformas legislativas para proteção de infraestrutura.

[^25]: [Comissários: elogiam avanços legais, mas sugerem reforço em alertas pré-corte (CNA via United Daily News, 2026-01-23)](https://udn.com/news/story/6656/9283970) — Relatório sobre a necessidade de monitorar navios de alta ameaça antes que o dano ocorra.

[^26]: [Status de obstáculos em cabos submarinos (Ministério do Desenvolvimento Digital, data: 2026-12-24)](https://moda.gov.tw/major-policies/subseacable/fault/1749) — Tabela pública de incidentes e estimativas de reparo.
