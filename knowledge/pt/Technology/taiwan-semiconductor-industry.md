---
title: 'Indústria de Semicondutores: Uma Revolução de Materiais de 50 Anos, da Transferência de Tecnologia da RCA ao Nitreto de Gálio e Empacotamento Quântico'
description: 'Em 1973, o ITRI gastou US$ 4,5 milhões para adquirir a tecnologia de circuitos integrados da RCA dos Estados Unidos e enviou 19 engenheiros para treinamento nos EUA; esse investimento tornou-se a primeira pedra fundamental do reino dos semicondutores de Taiwan. Em 1987, Morris Chang fundou a TSMC, criando o modelo de fundição pura sem precedentes. Quarenta anos depois, a produção em massa de 2 nanômetros em Kaohsiung lidera o mundo, o nitreto de gálio reduz o tamanho dos seus carregadores rápidos e o empacotamento CoWoS sustenta os chips de IA da NVIDIA. O próximo campo de batalha estendeu-se para chips quânticos e ciência dos materiais, mas Taiwan ainda não conquistou sua posição na fundição da era quântica.'
date: 2026-03-17
category: 'Technology'
tags:
  [
    'semicondutores',
    'TSMC',
    'Taiwan Semiconductor Manufacturing Company',
    'nitreto de gálio',
    'empacotamento 3D',
    'CoWoS',
    'computação quântica',
    'processos avançados',
    'Escudo de Silício',
    'ciência dos materiais',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md'
featured: true
lastVerified: 2026-12-18
lastHumanReview: true
difficulty: 'intermediate'
readingTime: 22
image: '/article-images/technology/silicon-vs-gan-charger-2025.webp'
imageCredit: '4300streetcar'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg'
sporeLinks:
  - id: 87
    platform: 'threads'
    date: '2026-05-25'
    url: 'https://www.threads.com/@taiwandotmd/post/DYvqEURgXm-'
  - id: 88
    platform: 'x'
    date: '2026-05-25'
    url: 'https://x.com/taiwandotmd/status/2058735515021783190'
translatedFrom: 'Technology/半導體產業.md'
sourceCommitSha: '0b0ee0b91d'
sourceContentHash: 'sha256:5026a7e88c3ceea1'
sourceBodyHash: 'sha256:213dadb06eb54e37'
translatedAt: '2027-01-02T08:08:16.282270+00:00'
patchedBy: 'ollama:gemma4:26b'
---

# Indústria de Semicondutores: Uma revolução de materiais de 50 anos, da transferência de tecnologia da RCA ao Nitreto de Gálio e empacotamento quântico

![Comparação lado a lado de dois carregadores USB-C de 30W com a mesma potência; o produto de silício à esquerda é visivelmente maior, enquanto o de nitreto de gálio à direita é quase metade do tamanho, refletindo como a ciência dos materiais consegue comprimir a densidade de energia na palma da mão](/article-images/technology/silicon-vs-gan-charger-2025.webp)
_Comparação de volume entre carregadores USB-C de Si vs GaN com a mesma potência. Foto: 4300streetcar, 25/12/2025. [Licença via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg)._

> **Resumo em 30 segundos:** No quarto trimestre de 2025, a TSMC iniciará a produção em massa de 2 nm na Fab 22, em Kaohsiung, liderando o mundo em 2 a 3 gerações[^2]. Mas a história não se resume apenas ao encolhimento dos transistores: o carregador rápido na sua mochila contém Nitreto de Gálio (GaN), a GlobalWafers fabrica wafers de Carbeto de Silício (SiC) de 8 polegadas em Zhongli, e as GPUs Blackwell da NVIDIA dependem inteiramente do empacotamento CoWoS da TSMC para chegar aos centros de dados. Desde 1973, quando o ITRI gastou US$ 4,5 milhões para comprar tecnologia da RCA[^5], até meados de 2026, quando o chip quântico supercondutor de 20 qubits do Academia Sinica estiver conectado à rede[^6], Taiwan percorreu um longo rio da ciência dos materiais — da física de bandgap à deposição de camada atômica e aos qubits topológicos. A "Montanha Sagrada da Proteção Nacional" baseia-se em 50 anos de experiência em fundição, mas a posição de liderança na era quântica ainda não foi conquistada por Taiwan.

Em 1985, duas semanas após Morris Chang retornar a Taiwan para assumir a presidência do ITRI, o comissário governamental Li Kwo-ting procurou-o para uma conversa. Morris Chang recorda que Li disse que o governo desejava estabelecer uma empresa de fabricação de circuitos integrados de escala ultra-grande por meio de uma joint venture, e queria que ele liderasse o projeto[^5].

Morris Chang pensou inicialmente que viria apenas para ser presidente do instituto, mas, duas semanas depois, foi convidado a fundar uma empresa com um modelo de negócios que ninguém jamais havia tentado.

Esse diálogo mudou o mundo, mas, ao olhar para trás 40 anos depois, o "mundo" revelou-se muito mais denso do que se imaginava naquela tarde. Ele inclui o carregador rápido de 65 W ao lado do seu telemóvel, que tem apenas o tamanho de dois dedos; inclui cada GPU Blackwell consumida pela NVIDIA nos centros de dados; e inclui os qubits nos laboratórios da Academia Sinica, que precisam ser resfriados até quase o zero absoluto para "despertar".

## A aposta na fundição de 1987

![Exterior da Fab 5 da TSMC no Parque Científico de Hsinchu, um edifício industrial de vários andares conectado à estrada Guangfu, sendo uma das instalações representativas do período de expansão da TSMC na década de 1990](/article-images/technology/tsmc-fab5-hsinchu-2010.webp)
_Instalação da Fab 5 da TSMC no Parque Científico de Hsinchu, 2010. Photo: Peellden. [License via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:TSMC_Fab5.JPG)._

A história começa ainda mais cedo: em 1973, o ITRI investiu US$ 4,5 milhões para adquirir a tecnologia de circuitos integrados da empresa americana RCA e enviou 19 engenheiros para treinamento nos Estados Unidos[^5]. Na época, ninguém imaginava que esse "valor de matrícula" se tornaria a primeira pedra fundamental do reino de semicondutores de Taiwan. Em 1980, através da transferência de tecnologia do ITRI, foi fundada a UMC (United Microelectronics Corporation), tornando-se a primeira empresa de semicondutores de Taiwan. Mas Li Kwo-ting não estava satisfeito: a escala da UMC era muito pequena e a tecnologia não acompanhava o padrão internacional; Taiwan precisava de um avanço maior.

Em 21 de fevereiro de 1987, Morris Chang fundou a Taiwan Semiconductor Manufacturing Company (TSMC)[^29] no Parque Científico de Hsinchu, inaugurando um modelo de negócios sem precedentes: a **fundição pura** (_pure-play foundry_).

Essa ideia parecia loucura na época: todas as empresas de semicondutores do mundo eram verticalmente integradas, cobrindo desde o design até a fabricação; como seria possível apenas fabricar e não projetar? Os clientes entregariam seus projetos mais sigilosos a você?

A lógica de Morris Chang era simples: a indústria de semicondutores estava se tornando cada vez mais complexa, e o design e a fabricação eram duas especialidades completamente diferentes. Em vez de fazer tudo sem ser excelente em nada, era melhor focar em uma única coisa: tornar a fabricação de chips a melhor do mundo.

A estrutura acionária inicial da TSMC foi muito astuta: o governo detinha 48,3%, o setor privado 24,2% e a holandesa Philips detinha 27,6%[^1]. A participação da Philips foi fundamental. Naquele momento, a indústria de semicondutores era monopolizada pelos EUA e pelo Japão, e a Europa precisava urgentemente de fornecedores alternativos. A Philips não apenas investiu, mas também entregou seus pedidos de chips para a TSMC, tornando-se seu primeiro cliente importante.

O modelo de fundição provocou uma grande divisão de tarefas na indústria de semicondutores: empresas de design de IC focam no projeto de chips (Qualcomm, NVIDIA, MediaTek), as fundições focam na fabricação (TSMC, UMC, GlobalFoundries) e as empresas de encapsulamento e teste cuidam do processo posterior (ASE Group, Siliconware). No passado, apenas gigantes como Intel e IBM podiam arcar com os investimentos astronômicos em fábricas de wafers; agora, qualquer startup com uma boa ideia pode projetar um chip e entregá-lo para a TSMC fabricar.

O cerne do modelo de fundição é a confiança: o cliente deve acreditar que a TSMC não roubará seu design, não vazará segredos comerciais e não competirá com ele. A TSMC estabeleceu um conjunto de "regras de confiança" baseadas em quatro princípios: neutralidade tecnológica (nunca projetar seus próprios chips), igualdade de clientes (todos os clientes desfrutam da mesma tecnologia e serviço), acordos de confidencialidade de nível máximo e distribuição justa de capacidade de produção. Esse conjunto de regras foi executado por quase 40 anos, sem nunca sofrer exceções.

> 📝 **Nota do Curador**: Em 1987, os 19 engenheiros enviados pelo ITRI para a RCA tinham pouco mais de 40 anos. Eles estavam aprendendo o processo de silício dos americanos da década de 1960; ninguém poderia prever que, 30 anos depois, eles se tornariam os principais contratantes da tecnologia de encapsulamento do mundo. E a cláusula de "castração voluntária" — a decisão da TSMC de não projetar seus próprios chips — acabou se tornando o vínculo do qual Jensen Huang, Tim Cook e Lisa Su não conseguem se desvencilhar. A grandeza do modelo de fundição não está no que ele faz, mas no que ele **escolhe não fazer**. Recuando ainda mais na origem: a invenção do transistor nos Laboratórios Bell em 1947; a criação dos circuitos integrados pela Texas Instruments e pela Fairchild em 1958; e a migração de técnicos com formação em engenharia para Taiwan após a mudança do governo nacional em 1949 (que formariam a espinha dorsal do ITRI) — os US$ 4,5 milhões da RCA foram o bastão de revezamento, não o ponto de partida.

## Burn J. Lin e a ASML: A Aposta de Dois "Novatos" na Exposição por Imersão

A fabricação por fundição não é um assunto exclusivo da TSMC. O leitor [@malathrone_21k_running](https://www.threads.com/@malathrone_21k_running) complementou esta linha histórica crucial nos comentários: a TSMC compartilha a mesma linhagem da Philips, assim como a ASML — uma empresa de máquinas de exposição que se separou da Philips Holanda em 1984 e hoje é a única fornecedora mundial de máquinas EUV (_extreme ultraviolet_). Há 30 anos, ambas as empresas eram apenas "novatas" desprezadas pelos gigantes da indústria[^asml-philips].

A chave da história é um engenheiro taiwanês chamado Burn J. Lin. Em 1992, ele trabalhou com tecnologia de exposição no IBM Watson Research Center e, em 2000, retornou a Taiwan para se juntar à TSMC como diretor de P&D[^lin-bio]. Naquela época, a disputa sobre o próximo passo na evolução das máquinas de exposição era o ultravioleta profundo de 157 nm. A Nikon e a Intel apostaram nessa rota, mas os 157 nm enfrentaram problemas constantes: lentes de fluoreto de cálcio apresentavam problemas de birrefringência, filmes finos absorviam demais esse comprimento de onda e a integração do processo era extremamente difícil[^157nm-fail].

Em 2002, durante uma conferência óptica da SPIE, Burn J. Lin propôs uma ideia louca: "Manter a fonte de luz de 193 nm, mas injetar água entre a lente e o wafer". O índice de refração da água é de 1,44, o que torna a luz de 193 nm equivalente a uma resolução de aproximadamente 134 nm na água — mais fina do que os 157 nm, e sem a necessidade de trocar a fonte de luz ou as lentes[^immersion-litho].

A Nikon não acreditou e continuou apostando nos 157 nm. A ASML aceitou o risco — ela também era uma "novata" que, assim como a TSMC, buscava uma alavanca física para virar o jogo. Em 2003, a ASML começou a desenvolver máquinas de exposição por imersão de 193 nm (193i) e foi a primeira a iniciar a produção em massa em 2007, sustentando o setor por **seis gerações** de processos, desde os 65 nm até a atual sucessora, a EUV[^immersion-litho][^cw-lin-interview].

"A Nikon não ousou fazer imersão por medo do calor; a ASML e nós tivemos que dar um jeito sozinhos", afirmou Lin. Essa rota tecnológica derrubou a Nikon do trono das máquinas de exposição[^cw-lin-interview]. Há 30 anos, dois novatos fizeram suas apostas; hoje, um é o único fabricante mundial de máquinas EUV, e o outro é a única fundição de 2 nm do mundo. As duas sementes plantadas pela Philips Holanda encontram-se no mesmo palco no século XXI.

## Uma linhagem de materiais de 50 anos: do Silício ao Nitreto de Gálio e aos Supercondutores Topológicos

Para entender o campo de batalha dos semicondutores em 2025, é preciso primeiro compreender uma linha física que nunca foi explicada com clareza.

O silício (Si) é o ponto de partida desta linha: seu "bandgap" (hiato de energia) é de 1,1 elétron-volts (eV), que é o preço mínimo em energia que um elétron deve pagar para saltar da banda de condução para a banda de valência. Um bandgap pequeno torna os chips fáceis de fabricar, mas impõe dois limites: colapso sob alta voltagem e geração de calor em altas frequências. A PanSci explica esse limite de forma direta: "O limite da frequência de operação de semicondutores baseados em silício é de apenas menos de 100 kHz; se ultrapassar 100 kHz, a eficiência de conversão cairá drasticamente, além de haver problemas graves de desperdício de energia".[^7]

O bandgap do nitreto de gálio (GaN) é de 3,4 eV, o triplo do silício. Seu limite de tensão de ruptura é 10 vezes maior que o do silício. A frequência de operação pode chegar a 1000 kHz, uma ordem de magnitude inteira acima do silício[^7]. Traduzindo esses números físicos para a vida cotidiana: com a mesma potência, as bobinas indutoras de um transformador de GaN podem ser muito menores e os requisitos de dissipação térmica também são bem mais baixos; é assim que surgiram os carregadores rápidos que cabem na palma da mão.

O carbeto de silício (SiC) segue outro caminho: ele também possui um bandgap largo (3,26 eV), mas é mais resistente a altas temperaturas e pressões. A PanSci aponta diretamente seu campo de batalha: "O carbeto de silício possui excelente estabilidade sob altas temperaturas e altas voltagens; especialmente com o aumento da demanda por carregamento rápido em veículos elétricos no futuro, as necessidades de carregamento acima de 1000 volts tornarão os semicondutores de silício — que suportam apenas até 600 volts — incapazes de lidar com a carga, prevendo-se que o SiC assumirá componentes críticos nos veículos elétricos".[^7]

> 💡 **Você sabia?**: O "bandgap" de um semicondutor determina quanta voltagem ele pode suportar, qual frequência pode atingir e quanto calor gera. Os 1,1 eV do silício foram a base da eletrônica de consumo nos últimos 50 anos; os 3,4 eV do nitreto de gálio sustentam o carregamento rápido de 240W para celulares; os 3,26 eV do carbeto de silício impulsionam inversores de 800 volts em veículos elétricos. A próxima parada pode ser o semicondutor de diamante com 5,5 eV. Toda essa linhagem de materiais é uma escada onde a "densidade de energia sobe degrau por degrau", e Taiwan precisa negociar com os limites físicos da ciência dos materiais a cada novo passo.

A próxima etapa ainda não tem nome: pode ser o diamante (C, bandgap de 5,5 eV), o óxido de gálio (Ga₂O₃, 4,8 eV) ou a entrada em um mecanismo físico completamente diferente, como os supercondutores topológicos (_topological superconductors_), que é o caminho seguido pelo processador quântico Majorana 1 anunciado pela Microsoft em fevereiro de 2025[^15]. Quando a física muda, toda a cadeia industrial é reescrita junto com ela.

## O Nitreto de Gálio no seu carregador de carregamento rápido

Volte o olhar para a sua mochila.

O carregador do Nokia 3310 tinha uma potência de 4,56 W; um carregador de carregamento rápido em 2025 chega aos 240 W. Uma diferença de 52 vezes. A PanSci organizou esta linha do tempo: "Os carregadores de nitreto de gálio (GaN) mais populares atualmente têm potências de até 65 W, uma diferença de 13 vezes; idealmente, o tempo de carregamento também seria reduzido para um treze avos".[^7] Ainda mais impressionante é a marca chinesa realme que, no início de 2023, lançou o GT Neo5 com carregamento ultra-rápido de 240 W, elevando esse multiplicador para mais de 50.

Esta curva de crescimento baseia-se fisicamente na transição para o nitreto de gálio, o que permite que a espessura dos fios de cobre e o volume da bateria diminuam. Para aumentar a potência e reduzir o volume simultaneamente, o método mais direto é elevar a frequência de operação, mas "o limite da frequência de operação de semicondutores baseados em silício está apenas abaixo de 100 kHz"[^7], que é o que a PanSci chama de "o limite do silício". O nitreto de gálio eleva a frequência de operação para acima de 1 MHz, permitindo que o transformador e o indutor encolham em sincronia, possibilitando que todo o carregador caiba no bolso.

A questão é: quando o mercado de carregamento rápido em Taiwan estava prestes a explodir, a TSMC anunciou uma coisa: **em julho de 2027, deixará a fundição de GaN**[^8].

Por trás desta decisão existem duas pressões: primeiro, as fábricas de GaN na China continental (como Hua Rune Micro, Silan Micro, Ruineng, etc.) expandiram massivamente a produção, pressionando os preços da fundição para um nível que a TSMC não deseja aceitar. Segundo, os lucros dos chips de IA são extremamente atrativos, e a TSMC quer converter as instalações de GaN em linhas de empacotamento avançado (CoWoS). Com o licenciamento tecnológico concedido à VIS (Vanguard International Semiconductor) e à GlobalFoundries, o fardo da fundição de GaN em Taiwan foi entregue a empresas como a Winbond (3163) e a Macronix (8086), que começaram a apostar neste setor há dez anos[^8].

> ⚠️ **Ponto de vista controverso**: Existem duas interpretações externas sobre a saída da TSMC da fundição de GaN. Um grupo acredita que esta é uma escolha racional para "reservar a capacidade de produção para a IA", já que o lucro por wafer de 3 nm é mais de 20 vezes superior ao do GaN de 6 polegadas, e a alocação de capacidade será naturalmente direcionada para onde o retorno é maior. Outro grupo questiona: Taiwan abrir mão do GaN equivale a entregar a base da próxima geração da eletrónica de consumo (telemóveis / portáteis / carregadores) às fábricas da China continental; será que o "escudo" do Escudo de Silício ficará restrito apenas ao setor da IA? A diferença entre as duas visões reside em: você considera que o valor do "Campeão Nacional" é o "processo mais avançado e insubstituível" ou um "ecossistema completo de toda a cadeia de suprimentos".

Seja a TSMC, a gigante de wafers GlobalWafers ou outras grandes empresas de semicondutores nacionais e internacionais, todas já subiram a bordo deste comboio[^7]. Mas em qual vagão se vai viajar é uma questão diferente.

## Wafers de SiC de 8 polegadas da GlobalWafers

Se o nitreto de gálio é a história do carregamento rápido para celulares, o carbeto de silício (SiC) é a história dos veículos elétricos.

O fornecedor central desta linha de SiC em Taiwan é a GlobalWafers, não a TSMC. Em 2024, a capacidade mensal de produção de wafers de SiC de 6 polegadas da GlobalWafers foi elevada para cerca de 20.000 unidades; o número de seus fornos de crescimento de cristal próprios expandiu de 3 para 20, e a taxa de rendimento ultrapassou os 50%[^9]. Em 2025, a produção em massa de wafers de SiC de 8 polegadas começará, tornando-a a primeira empresa em Taiwan a fazê-lo.

A CEO da GlobalWafers, Hsu Hsiu-lan, é sempre direta: 「O grupo中美晶 formou um 'grupo IDM virtual', visando a demanda de carbeto de silício nos próximos 5 anos! Estamos acompanhando muito rápido.」[^9] A estratégia consiste em integrar as subsidiárias da empresa controladora 中美晶 — o crescimento de cristal (GlobalWafers), o epitaxia (Peng Cheng) e os módulos (Hung Yang Semiconductor) — em uma única cadeia produtiva.

No entanto, a trajetória do SiC não é uma linha reta ascendente: na segunda metade de 2025, as fábricas de SiC da China continental (como Sanan Optoelectronics e SkyMoon) expandiram sua produção freneticamente, gerando um excesso de oferta global; a taxa de utilização da capacidade de SiC de 6 e 8 polegadas da GlobalWafers chegou a cair abaixo de 50%[^10]. Isso adiciona um período de baixa ao cenário previsto de forma otimista por um artigo da PanSci em 2023, que antecipava que a "demanda de veículos elétricos assumiria o controle".

Os sinais de recuperação vêm da NVIDIA: há rumores de que a próxima plataforma de GPU Rubin da NVIDIA utilizará SiC em sua camada intermediária, combinada com uma arquitetura de data center de alta tensão de 800V CC, com produção em massa total prevista para 2027[^10]. Se esse rumor for verdadeiro, a capacidade de produção de SiC de 8 polegadas da GlobalWafers migrará dos veículos elétricos para os data centers de IA, reacendendo toda a narrativa.

> 📝 **Nota do Curador**: O nitreto de gálio e o carbeto de silício são frequentemente chamados conjuntamente de "semicondutores de terceira geração", mas essa classificação tem um significado industrial em Taiwan que vai além do rótulo de "materiais de próxima geração" — ela representa o primeiro setor onde Taiwan pode ter uma cadeia de suprimentos completa **contornando a TSMC**. Crescimento de cristal pela GlobalWafers, fabricação pela Hansemi, empacotamento pela Winbond e design pela Macronix: além da "Montanha Protetora da Nação" (TSMC), há um "pico de terceira geração" muito mais discreto, porém independente, em pleno crescimento.

## A ligação entre Jensen Huang e o CoWoS+

Voltando ao campo de batalha da IA.

A GPU H100 da NVIDIA utiliza o processo de 4 nm da TSMC, integrando a memória de alta largura de banda HBM3 através do empacotamento CoWoS-S. A Blackwell B200 faz o upgrade para o CoWoS-L, integrando duas GPUs Blackwell e uma CPU Grace, com uma velocidade de treinamento de IA quatro vezes superior à da H100[^11]. A próxima geração, Vera Rubin, iniciou a produção em massa e o envio em agosto de 2026, mas o aumento no volume dos racks VR200 foi adiado por cerca de um a dois trimestres, com as remessas reais ocorrendo no início de 2027; os motivos do adiamento incluem o HBM4 e a dissipação térmica[^28].

O núcleo de cada geração de GPU é o motor duplo composto por "processo avançado + empacotamento avançado". O processo torna os transistores cada vez menores, enquanto o empacotamento aproxima cada vez mais os diferentes chips (dies). A PanSci explicou este conceito comparando a Rodovia Provincial 9 com o Túnel de Xueshan: "O empacotamento tradicional precisa percorrer as curvas sinuosas da Rodovia 9, enquanto o empacotamento avançado corta caminho, abrindo o Túnel de Xueshan que conecta as duas regiões, tornando o trânsito de dados muito mais conveniente e rápido."[^12]

O núcleo do CoWoS (Chip-on-Wafer-on-Substrate) é o "via de silício" (through-silicon via, TSV): empilham-se diferentes chips e utilizam-se minúsculos canais verticais que atravessam o substrato de silício, permitindo que dois circuitos originalmente separados se conectem de forma tridimensional. A PanSci descreve isso de forma direta: "O empilhamento 3D permite colocar o chip C sobre o chip A, atravessando o substrato de silício afinado através da tecnologia TSV para conectar os dois circuitos com fios de condução vertical de ultra-alta densidade; a distância entre ambos deixa de ser um horizonte distante para se tornar uma vizinhança imediata."[^12]

Os números da capacidade de produção são ainda mais impressionantes: a capacidade mensal de CoWoS da TSMC era de cerca de 35.000 wafers no final de 2024, com o objetivo de atingir 75.000 no final de 2025. Analistas estimam que até o final de 2026 esse número será revisado para cerca de 120.000 a 140.000 wafers, e até o final de 2027 chegará a cerca de 180.000 a 200.000 wafers[^13][^24]. A TSMC não divulga oficialmente o número de wafers; estes são valores estimados pela cadeia de suprimentos. A NVIDIA reservou diretamente a capacidade de CoWoS da TSMC até 2027 e, além disso, **todos os chips, independentemente de em qual fábrica da TSMC sejam produzidos (incluindo o Arizona), devem ser enviados de volta para Taiwan para o empacotamento CoWoS**[^13].

Esta é a duopolia entre Jensen Huang e a TSMC. A NVIDIA atua no design, enquanto a TSMC atua na fabricação e no empacotamento; as duas empresas juntas controlam os nós críticos dos centros de dados de IA.

Em 2 de junho de 2024, durante o discurso principal da Computex no Ginásio da Universidade Nacional de Taiwan (NTU), Jensen Huang revelou publicamente essa ligação para o mundo — os slides mostravam o roteiro das Blackwell e Rubin, mas por trás de cada um deles estavam as linhas de produção CoWoS da TSMC.

<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;">
  <iframe src="https://www.youtube.com/embed/pKXDVsWZmUU" title="NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2024" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

_Canal oficial da NVIDIA: Jensen Huang no discurso principal "The Era of AI" na Computex, em 2 de junho de 2024, no Ginásio da NTU. Durante as duas horas de apresentação, ele detalhou uma a uma as GPUs Blackwell, o NVLink e o Spectrum-X — mas o local físico de cada slide estava em Baoshan, Hsinchu. Ele não disse explicitamente "sem TSMC, não há NVIDIA", mas cada gráfico de capacidade dizia exatamente isso._

O custo físico do empacotamento 3D também é considerável. A PanSci apontou os desafios: "O empacotamento avançado exige uma alta precisão na planicidade dos chips nus e no alinhamento dos mesmos; se, durante o empilhamento, um ponto de conexão não for estabelecido corretamente, haverá perda de rendimento (yield). Além disso, os circuitos integrados geram calor durante o processamento; como o empacotamento avançado aproxima a distância entre os chips nus, a condução térmica passa a ter efeitos interconectados — eles acabam 'se aquecendo mutuamente', tornando a dissipação de calor ainda mais difícil."[^12]

A próxima fase são o SoIC (System on Integrated Chips) e o SoW-X (System on Wafer). O SoIC é o "verdadeiro 3D", com empilhamento direto wafer-sobre-wafer, sem a necessidade de bumps (bumping-free). O SoW-X está previsto para produção em massa em 2027, com um tamanho de máscara 9,5 vezes maior que o CoWoS atual, integrando mais de 16 grandes chips de computação e oferecendo uma capacidade de processamento 40 vezes superior ao CoWoS existente[^13]. À medida que os chips de IA se tornam maiores e mais complexos, as linhas de produção de empacotamento da TSMC assemelham-se cada vez mais a pequenas fábricas independentes.

## ALD: Crescendo átomo por átomo

![Várias amostras de wafers de silício de diferentes tamanhos exibidas lado a lado em uma vitrine de museu; a maior tem cerca de 12 polegadas de diâmetro, com um brilho espelhado que demonstra a matéria-prima central da fabricação de semicondutores](/article-images/technology/silicon-wafers-museum-2017.webp)
_Exibição de amostras de wafers de silício, 2017. Foto: ArticCynda. [Licença via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silicon_wafers.jpg)._

3 nanômetros, 2 nanômetros, 1,6 nanômetro. Por trás desses números existe uma tecnologia de fabricação discreta, mas crucial: a Deposição de Camada Atômica (Atomic Layer Deposition, ALD).

Embora inventada por um finlandês, a ALD tornou-se uma etapa essencial da qual nenhum wafer de processo avançado em Taiwan pode prescindir.

A história começa na Finlândia. Em 1974, o cientista de materiais Tuomo Suntola começou a desenvolver a ALD na empresa finlandesa Instrumentarium Oy. A tecnologia foi consolidada em 1977 e apareceu pela primeira vez em demonstrações industriais[^14]. Na época, essa técnica servia apenas para fabricar displays eletroluminescentes; o próprio Suntola não imaginava que, 30 anos depois, ela se tornaria a força vital dos processos nanométricos. Em 1999, ele vendeu a tecnologia ALD para a empresa holandesa de equipamentos de semicondutores ASM. Hoje, a ASM detém mais de 55% da participação no mercado de ALD[^14].

O PanSci explica o princípio da ALD de forma muito clara: "A Deposição de Camada Atômica é uma técnica de deposição química de vapor aprimorada que divide o processo de deposição em duas etapas. Primeiro, injeta-se o primeiro precursor para reagir com a superfície do substrato... quando a superfície está saturada, injeta-se o segundo precursor para reagir com o precursor já aderido, formando o material desejado e completando o processo da película fina."[^14] Os dois precursores são injetados alternadamente, um de cada vez, e cada ciclo faz crescer uma camada de filme com a espessura de apenas um átomo.

Por que isso é importante? Porque a espessura do portão (gate) de um transistor em um processo de 2 nanômetros é de apenas alguns átomos, e a camada isolante do portão deve ter uma planicidade e um controle de espessura em nível atômico. A Deposição Química de Vapor (CVD) tradicional não consegue fazer isso, a Deposição Física de Vapor (PVD) também não; apenas a ALD pode "crescer camada por camada". Cada fábrica de processos avançados da TSMC está equipada com máquinas de ALD da ASM. Esta cadeia, composta por equipamentos holandeses, tecnologia finlandesa e processos taiwaneses, é a base física que permite a produção em massa de 2 nanômetros.

> 💡 **Você sabia?**: A dimensão característica mínima de um processo de 2 nanômetros é aproximadamente a largura de 20 átomos de silício lado a lado. Se ampliássemos um átomo de silício ao tamanho de uma bola de pingue-pongue, um transistor de 2 nanômetros teria o comprimento aproximado de uma mesa de pingue-pongue. O trabalho da ALD é cobrir essa mesa com material isolante, "bola por bola".

A ASM não está listada na bolsa de Taiwan, mas quase todos os seus maiores clientes de máquinas de ALD de 12 polegadas estão em Taiwan. **Esta cadeia de suprimentos é invisível, mas insubstituível**: se a produção em massa de 2 nanômetros da TSMC enfrentar problemas, não haverá uma segunda fábrica de ALD no mundo capaz de ocupar o seu lugar.

## Depois dos 2nm, vem o quântico

A história que segue a escala de Angstrom (1 nm = 10 Å) ainda não foi totalmente escrita pela TSMC.

No quarto trimestre de 2025, a TSMC iniciará a produção em massa de 2nm na Fab 22, em Kaohsiung, sendo seguida pela Fab 20, em Baoshan, Hsinchu[^2]. O processo de 2nm adotará pela primeira vez a arquitetura de transistores de nanosheets GAA (Gate-All-Around), abandonando a tecnologia FinFET (Fin Field-Effect Transistor) que foi utilizada desde os 22nm até os 3nm[^16]. Os 2nm equivalem à largura de 20 átomos de silício, aproximando-se do limite teórico da física. Os primeiros clientes incluem os chips da série A da Apple e os chips de IA da NVIDIA, e a capacidade de produção do processo de 2nm será expandida trimestralmente[^3].

A próxima etapa é o 1,6nm (A16), com testes e preparação para produção em massa em 2026, e um aumento real no volume de produção em 2027[^25]. Este processo introduzirá pela primeira vez a "Rede de Distribuição de Energia Traseira" (Backside Power Delivery Network), denominada pela própria TSMC como Super Power Rail[^16]. Com o mesmo consumo de energia, será 10% mais rápido que o N2P; com o mesmo desempenho, economizará entre 15% e 20% de energia.

Mas o que vem depois do 1,6nm? Quanto mais se avança nos nós de processo, mais caro fica. O custo de pesquisa e desenvolvimento (P&D) para o processo de 28nm foi de aproximadamente US$ 1 bilhão; saltou para US$ 3 bilhões em 7nm, disparou para US$ 10 bilhões em 3nm, e estima-se que ultrapasse os US$ 20 bilhões em 2nm[^4]. A curva exponencial da Lei de Moore transforma os custos de P&D das etapas finais em números astronômicos, o que corrobora o que a PanSci afirmou: "a complexidade e o investimento financeiro no desenvolvimento de processos avançados aumentam exponencialmente, e o retorno sobre o investimento muitas vezes não é proporcional"[^12].

Assim, a indústria de semicondutores está mudando de estratégia: a expansão horizontal está se tornando empilhamento vertical (encapsulamento 3D), o silício está se tornando um novo material (GaN/SiC) e, por fim, pode haver uma mudança para uma física computacional completamente diferente, como a computação quântica.

O cronograma do Academia Sinica segue este caminho: em outubro de 2023, foi concluído o desenvolvimento de um computador quântico supercondutor de 5 qubits. Em 29 de janeiro de 2024, durante uma inspeção da presidente Tsai Ing-wen, o computador quântico foi oficialmente conectado à internet[^6]. Conforme relatado pela PanSci: "Em janeiro de 2024, o primeiro computador quântico desenvolvido de forma independente por Taiwan nasceu oficialmente no Academia Sinica. Embora possua apenas 5 qubits, ele marca o início da presença de Taiwan na arena global da computação quântica."[^17]

Em dezembro de 2025, um chip quântico supercondutor de 20 qubits será concluído. Em janeiro de 2026, o anúncio para uso conectado será feito[^6]. O tempo de coerência (coherence time T1) saltou de 15-30 microssegundos na era dos 5 qubits para 530 microssegundos nos 20 qubits. O tempo de coerência é a duração durante a qual um qubit pode manter seu estado de superposição; quanto maior, "menos ruído e capacidade de realizar cálculos mais complexos".

A "Equipe Nacional Quântica" interministerial foi oficialmente formada em março de 2022, com um orçamento de cinco anos de NT$ 8 bilhões e 17 equipes de pesquisa[^18]. O Ministério da Economia estabelecerá, em abril de 2026, o "Escritório de Promoção de Tecnologia da Indústria Quântica" para servir de ponte entre a P&D acadêmica e a indústria.

O que o ITRI está fazendo é particularmente interessante: utilizar o processo de 28nm da TSMC para fabricar "chips de controle de qubits". Em março de 2024, a CNA citou informações do ITRI: "Utilizando o design de IC de micro-ondas no qual Taiwan é especialista e o processo de 28nm da TSMC, estamos criando chips e módulos de controle para baixas temperaturas (4K, ou seja, -269°C)... reduzindo o tamanho dos instrumentos de controle para que possam ser colocados em refrigeradores criogênicos, diminuindo o volume total do equipamento em 40%, simplificando a fiação e obtendo vantagens comerciais... o consumo de energia deste módulo é mais de 50% inferior aos dados divulgados por grandes empresas internacionais."[^19]

> 📝 **Nota do Curador**: A estratégia quântica de Taiwan não consiste em fabricar os próprios qubits (esse é o domínio da IBM, Google e Academia Sinica), mas sim em miniaturizar os circuitos de controle para que possam ser inseridos em refrigeradores de diluição. De 5 para 20 qubits, os chips de controle do ITRI evoluíram do suporte a 1 qubit, passando por 2 e 8 qubits, com previsão de atingir 20 qubits entre 2026 e 2027. **O próximo passo da "Montanha Protetora da Nação" é ser a fundição da era quântica, em vez de disputar diretamente a supremacia quântica**. No entanto, para esse posto de fundição, ainda ninguém cravou o prego de que "será entregue a Taiwan".

## Três rotas quânticas: supercondutores, íons aprisionados e topológicos

A computação quântica não possui apenas um caminho.

**Qubits supercondutores** (_superconducting qubits_) são a rota seguida pela IBM, Google e pela Academia Sinica. A vantagem é que o processo de fabricação é compatível com as fábricas (_fabs_) de semicondutores existentes (esta é a posição onde Taiwan tem grandes oportunidades) e a velocidade de controle é rápida. A desvantagem é a necessidade de refrigeradores de diluição que operem próximos ao zero absoluto (15 mK, cerca de -273°C), além do alto nível de ruído. Em 2019, o Google utilizou o processador de 53 qubits "Sycamore" para declarar a supremacia quântica, completando em 200 segundos uma tarefa que um supercomputador tradicional levaria 10 mil anos para calcular[^20].

**Qubits de íons aprisionados** (_trapped ion qubits_) seguem o caminho do controle de átomos individuais por laser. A PanSci resumiu as diferenças desta rota: "A tecnologia de íons aprisionados utiliza lasers para controlar átomos individuais para realizar cálculos; esta tecnologia possui altíssima precisão e estabilidade, mas também enfrenta problemas de complexidade técnica e custo."[^17] As empresas representativas são a IonQ e a Quantinuum. As vantagens são a alta precisão, boa estabilidade e a não necessidade de temperaturas extremamente baixas. A desvantagem é a velocidade de controle lenta e a dificuldade de expansão para um grande número de qubits.

**Qubits topológicos** (_topological qubits_) são a próxima geração na qual a Microsoft está apostando. Em fevereiro de 2025, a Microsoft apresentou o processador quântico topológico Majorana 1, alegando que ele pode ser expandido para um milhão de qubits[^15]. Teoricamente, os qubits topológicos possuem uma resistência extrema a interferências, mas este é o caminho menos maduro; a própria existência das partículas de Majorana ainda está em fase de verificação na física.

Essas três rotas apresentam riscos distintos. A estratégia de Taiwan é "**garantir que, independentemente de qual rota vença, Taiwan possua nós na cadeia de suprimentos**", em vez de apostar em uma única trajetória. A rota dos supercondutores depende do controle de chips em 28 nm da TSMC. A rota dos íons aprisionados exige óptica de precisão, que está conectada à indústria optoeletrônica de Taiwan. Se a rota topológica tiver sucesso, ela ainda exigirá filmes finos de pureza extrema, retornando ao domínio da Deposição de Camada Atômica (ALD).

## Fábricas no exterior: expansão ou exportação?

A globalização da TSMC acelerou a partir da década de 2020.

**Fab 21 no Arizona, EUA**: A primeira fase, com o processo de 4 nm, entrará em produção em massa no primeiro semestre de 2025; a segunda fase, com 3 nm/2 nm, entrará em produção em massa no segundo semestre de 2027; e a terceira fase, com 2 nm/A16, está prevista para antes de 2030. Após um acréscimo de US$ 100 bilhões anunciado na conferência de resultados de julho de 2026, o total de despesas de capital atingiu US$ 265 bilhões; em 4 de dezembro, foi iniciada a construção da quinta fábrica, e o valor de US$ 365 bilhões mencionado por Trump foi esclarecido pela TSMC como incorreto[^21][^26]. No entanto, há um "mas" importante: todo o empacotamento CoWoS para chips de IA ainda é feito apenas em Taiwan; os wafers produzidos na fábrica do Arizona são enviados de volta para Taiwan para completar o empacotamento[^13].

**Fab 1 em Kumamoto, Japão**: Processo de 22-28 nm, com produção em massa em 2024, em colaboração com a Sony e a Toyota. A Fab 2 já foi atualizada para 3 nm, com previsão de produção em massa para 2028; este projeto também desafia o princípio "N-2", que dita que as operações no exterior estarão sempre duas gerações atrás[^27].

**ESMC em Dresden, Alemanha** (TSMC detém 70%, Bosch, Infineon e NXP detêm 10% cada, com investimento superior a 10 bilhões de euros): Chips automotivos de 28/22/16/12 nm, com a chegada dos equipamentos prevista para o segundo semestre de 2025, produção em massa em 2027 e capacidade mensal de cerca de 40.000 wafers[^22].

Essas fábricas no exterior compartilham um "princípio N-2" — **estar sempre duas gerações atrás da produção em Taiwan**. Quando Taiwan estiver produzindo em 2 nm, o mais avançado no exterior será 4 nm; quando Taiwan lançar o 1,6 nm, o exterior estará apenas no 3 nm. Esta linha vermelha está escrita na ética de engenharia da geopolítica, e não em cláusulas contratuais.

> ⚠️ **Ponto de debate**: As fábricas no exterior representam uma expansão ou um enfraquecimento do "Escudo de Silício"? Os defensores argumentam que manter a tecnologia em Taiwan enquanto expande a capacidade para o exterior transforma o Escudo de Silício de "uma ilha" em "uma cadeia", tornando a mitigação de riscos mais completa. Os críticos dizem que, ao enviar uma fábrica para o exterior, envia-se também um grupo de engenheiros treinados, um conjunto de SOPs (procedimentos operacionais padrão) de produção em massa e relacionamentos com clientes. Daqui a 30 anos, quando o Arizona ou Kumamoto atingirem o limite do N-2, essa margem de "duas gerações mais avançadas" poderá ser gradualmente comprimida. O princípio N-2 é atualmente um compromisso da TSMC, não uma lei da física.

Simultaneamente às fábricas no exterior, ocorre também a "migração de talentos de design". O design de chips de IA não exige apenas Taiwan; o Vale do Silício, Tel Aviv e Nova Deli possuem seus próprios centros de design. O ecossistema de fabricação por contrato da TSMC está deixando de ser composto por "engenheiros de toda a ilha" para se tornar um híbrido de "engenheiros globais + manufatura em toda a ilha".

## O Custo Ambiental: O Outro Lado da "Montanha Protetora da Nação"

A "montanha protetora da nação" tem peso.

O uso de recursos hídricos é o aspecto mais intuitivo. As três grandes áreas científicas da TSMC consomem diariamente mais de 208.000 toneladas de água; grupos ambientalistas estimam que, após a entrada em operação das novas fábricas após 2025, o consumo diário de água poderá aumentar quatro vezes, atingindo 770.000 toneladas por dia[^23]. A resposta da TSMC é que cada gota de água é utilizada, em média, 3,5 vezes, com uma taxa de reciclagem de 87% — com a meta de 90% para as novas fábricas — e que em 2024 houve uma economia adicional de 5,54 milhões de metros cúbicos de água.

A eletricidade é o segundo desafio. Uma fábrica (fab) de 3nm consome cerca de 2,1 bilhões de kWh por ano, o equivalente ao consumo anual de 20.000 residências em Taiwan. O consumo de energia para os processos de 2nm e 1,6nm continuará a subir. A TSMC comprometeu-se a atingir o RE100 (100% de energia renovável) até 2050, mas a oferta de energia verde em Taiwan não acompanha a velocidade da expansão dos semicondutores, e esse cronograma está sendo constantemente testado sob pressão.

A carga horária de trabalho é o terceiro desafio. As horas de trabalho dos engenheiros do Parque Científico de Hsinchu, os preços das casas e a taxa de natalidade são temas de outro artigo. Mas, assim como na ciência dos materiais, trata-se de uma questão física: o tempo e a energia humana também possuem um "bandgap" (hiato de energia); se ultrapassarem o limite, o sistema entra em colapso.

A existência da "montanha protetora da nação" depende não apenas da tecnologia da TSMC, das políticas do governo e das oportunidades geopolíticas, mas também do custo compartilhado pelos 170.000 engenheiros dos parques científicos, por toda a cadeia de suprimentos e por cada residente em Taiwan que utiliza eletricidade e água.

## Ecossistema Completo: Taiwan é mais do que apenas a TSMC

A competitividade da indústria de semicondutores de Taiwan provém de todo o seu aglomerado industrial, e não apenas da atuação isolada da TSMC. No setor de design de CI (Circuitos Integrados), há a MediaTek (uma das três maiores do mundo), Realtek, Novatek e Parade; na fundição de wafers, além da TSMC, existem a UMC, a Vanguard International Semiconductor e a PSMC; enquanto o encapsulamento e teste são realizados por empresas como a ASE Group (líder mundial), Siliconware Technology Group (SiTime) e KYEC. O setor de semicondutores de terceira geração é sustentado pela GlobalWafers (crescimento de cristais de SiC), Hansem e Win Semiconductors (GaN); a memória é suprida pela Nanya Technology e Macronix; e, no segmento de equipamentos e materiais, empresas "invisíveis" como a Fintek, Sinopac e Chung-yue preenchem as lacunas.

Desde o design até a conclusão, um chip pode completar todo o seu ciclo dentro de Taiwan, sem a necessidade de transporte internacional. Essa "vantagem da cadeia curta" foi observada pelo mundo todo durante a pandemia de COVID-19, passando a constar nos manuais de estratégia de cadeia de suprimentos de todos os gigantes tecnológicos.

O Parque Científico de Hsinchu foi estabelecido em 1980 e, ao longo de mais de 40 anos, acumulou mais de 500 empresas e 170 mil profissionais. Um engenheiro pode trabalhar na TSMC por cinco anos, mudar para a MediaTek para projetar chips e depois migrar para a ASE Group para cuidar do encapsulamento — esse ciclo de talentos entre diferentes empresas permite que o nível tecnológico de toda a indústria se difunda de forma eficaz.

E os concorrentes? A estratégia de integração vertical da Samsung, da Coreia do Sul, prevê um investimento de US$ 230 bilhões entre 2022 e 2026, mas a taxa de rendimento (yield) em processos avançados ainda está atrás da TSMC[^4]. A Intel enfrentou dificuldades com o processo de 10 nanômetros por muitos anos e, em 2021, propôs o modelo IDM 2.0 para atuar simultaneamente em design e fundição; no entanto, até 2025, o braço de fundição ainda não conquistou clientes de grande porte — o mais irônico é que parte dos próprios chips de alto desempenho da Intel passou a ser fabricada pela TSMC.

## O espaço quântico ainda está vazio

O carregador de um Nokia 3310 tem uma potência de 4,56 W; um carregador rápido de 2025 é de 240 W. Uma diferença de 52 vezes. O silício percorreu este caminho durante 30 anos, enquanto o nitreto de gálio levou 5 anos para completar a jornada.

No laboratório quântico da Academia Sinica, os chips quânticos supercondutores precisam operar a 15 milikelvins (cerca de -273°C). O ITRI utilizou o processo de 28 nm da TSMC para criar um chip de controle que comprimiu o "volume dos instrumentos de controle" necessários para essa temperatura ultrabaixa, transformando o que ocuparia um edifício inteiro em uma pequena caixa. A capacidade de semicondutores de Taiwan está, pouco a pouco, deslocando as fronteiras da computação quântica.

Mas ninguém consegue dizer com clareza onde está esse limite. O tempo de coerência dos qubits varia de 15 microssegundos a 530 microssegundos — e isso é apenas o começo. Os 19 engenheiros enviados pela RCA há 50 anos talvez nem soubessem que o seu ano de 1973 se cristalizaria nos 2 nm de 2025.

A "Montanha Sagrada da Proteção Nacional" dominou o presente baseando-se em 50 anos de experiência em fundição (foundry). Nos próximos 50 anos, a posição de fundição na era quântica ainda não foi conquistada por Taiwan.

> ✦ O Blackwell de Jensen Huang realiza inferência na nuvem acima da sua cabeça; os wafers de SiC da GlobalWafers geram calor no carregador do carro elétrico na porta da sua casa; a primeira película de ALD produzida pela Suntora na Finlândia em 1974 sela a camada isolante do portão no chip do seu telemóvel — os semicondutores sempre foram uma ascensão degrau por degrau ao longo de todo o espectro de materiais seguindo a física do bandgap; estes 50 anos não pertencem apenas à TSMC. Onde está o próximo degrau, a física nos dirá, mas se devemos subir ou não, é uma escolha de Taiwan.

---

**Leituras complementares**:

- [Especial sobre a Indústria de Taiwan](/industry/) — Usando estatísticas oficiais para desenhar a estrutura industrial: 70 anos de exportações e PIB, parques científicos, fábricas por condado/cidade, o top 10 de valor de mercado histórico, além das visões dos diversos lados em seis debates públicos.
- [Mapa da Cadeia de Suprimentos](/industry/supply-chain-map/) — As três cadeias: semicondutores, servidores de IA e tungstênio; analisando elo por elo quais empresas estão em Taiwan e quais elos dependem do exterior.
- [Empresas de Taiwan: TSMC](/pt/economy/tsmc) — Governança corporativa, estrutura financeira e escala de despesas de capital (CAPEX) da "Montanha Sagrada da Proteção Nacional".
- [Empresas de Taiwan: MediaTek](/pt/economy/mediatek) — Como a líder em design de IC ocupa espaço em chips para telemóveis e computação de borda (edge computing) de IA.
- [Empresas de Taiwan: ASE Group](/pt/economy/taiwan-enterprise-ase-semiconductor) — A número um do mundo no setor de teste e embalagem (OSAT); o ecossistema de processos de backend além do CoWoS.
- [Criadores: A Aposta do Século](/pt/art/mountain-makers-tsmc-documentary) — Documentário de Hsiao Ju-chen (2025), com entrevistas a mais de 80 veteranos da indústria ao longo de cinco anos; em 2026, visita os três centros de investimento do CHIPS Act em Purdue, Wisconsin e Michigan.
- [Wu Ta-you](/pt/people/tai-yu-wu) — Enquanto Taiwan lutava pelo setor de semicondutores na década de 1980, atuou como presidente da Academia Sinica defendendo a importância da ciência básica, lançando as bases para o sistema de investigação científica de Taiwan.
- [Huang Tsung-jen](/pt/people/frank-huang-psmc) — Fundador da PSMC/VIS; o caminho de Taiwan no setor de DRAM ao construir fábricas próprias baseadas em licenciamento de processos de terceiros: a queda da quota de mercado de 23,2% para 6,3% é um dos períodos menos discutidos desta indústria.
- [Indústria de Robótica de Taiwan](/pt/technology/taiwan-robotics-industry) — Por que uma ilha que é número um mundial em semicondutores está "recuperando matéria" na era da robótica? Analisando o hiato industrial a partir da inauguração do NCAIR.
- [Mercado de Capitais e Bolsa de Valores de Taiwan](/pt/economy/taiwan-stock-market) — Como todo o ecossistema da cadeia de suprimentos, que sustenta a posição de Taiwan como a 6ª maior economia mundial em 2026, se apresenta no mercado de capitais.
- [Cadeia de Suprimentos de Tungstênio de Taiwan](/pt/technology/taiwan-tungsten-supply-chain) — O hexafluoreto de tungstênio preenche as janelas de contato e as linhas de grafite do 3D NAND; embora Taiwan não possua minas de tungstênio, posicionou-se no meio da cadeia através de estações de reciclagem e refinação.
- [Escola de Inteligência Artificial de Taiwan](/pt/technology/taiwan-ai-academy) — Como os milhares de engenheiros de IA treinados pela AIA ao longo de oito anos retornam à cadeia ICT existente de semicondutores para reforçar o lado do software em Taiwan.
- [Computex: das três grandes feiras internacionais de computação, duas são fora e a que sobrou cresce em Taipé](/pt/technology/computex) — Os chips avançados fabricados pela TSMC acabam, nesta feira de Taipé, transformando-se em contentores inteiros de servidores de IA nos estandes das fundições.
- [Parques Científicos de Taiwan](/pt/technology/science-park-development) — Os três parques: Hsinchu, Kaohsiung e Central; o suporte físico dos aglomerados de semicondutores e o centro geográfico do "Escudo de Silício".

## Fontes das imagens

Este artigo utiliza 3 imagens com licença CC / PD, armazenadas em cache em `public/article-images/technology/` para evitar links diretos aos servidores de origem:

- [Silicon vs GaN 30W USB-C chargers](https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg) — Foto: 4300streetcar, 25/12/2025, CC BY 4.0, Wikimedia Commons file Silicon_vs_GaN_30W_USB-C_chargers.jpg
- [TSMC Fab 5 Hsinchu](https://commons.wikimedia.org/wiki/File:TSMC_Fab5.JPG) — Foto: Peellden, 05/09/2010, CC BY-SA 3.0, Wikimedia Commons file TSMC_Fab5.JPG
- [Silicon wafers museum display](https://commons.wikimedia.org/wiki/File:Silicon_wafers.jpg) — Foto: ArticCynda, 23/10/2017, CC0 domínio público, Wikimedia Commons file Silicon_wafers.jpg

## Referências

[^1]: [Semiwiki — How Philips Saved TSMC](https://semiwiki.com/semiconductor-history/307560-how-philips-saved-tsmc/) — De acordo com pesquisas da Semiwiki, a participação da Philips deve ser de 27,6%, sendo um acionista fundamental em termos de tecnologia e clientes durante os primeiros anos da fundação da TSMC.

[^2]: [Focus Taiwan 2025/12/30 — TSMC 2nm production](https://focustaiwan.tw/business/202512300012) — A produção em massa de 2 nm da TSMC será liderada pela Fab 22 em Kaohsiung, seguida pela Fab 20 em Baoshan, Hsinchu.

[^3]: [Digital Age — Produção em massa oficial de 2 nm da TSMC](https://www.bnext.com.tw/article/89663/tsmc-2nm-volume-production) — A produção em massa de 2 nm da TSMC começará no quarto trimestre de 2025; os números específicos da capacidade mensal são estimativas do setor, não divulgados oficialmente.

[^4]: [TechNews — Taxa de utilização de 3 nm da TSMC atinge 100%](https://technews.tw/2025/05/26/tsmcs-2nm-process-is-expected-to-reach-full-capacity-in-four-seasons/) — Estimativas do setor indicam que a taxa de rendimento (yield) dos processos avançados da TSMC é superior à dos concorrentes; os números específicos de rendimento são estimativas de terceiros, não revelados oficialmente.

[^5]: [CommonWealth Magazine — Li Kwoh-ding e o nascimento da TSMC](https://www.cw.com.tw/article/5095492) — Em 1987, Morris Chang fundou a TSMC, estabelecendo o modelo de 'fundição pura' e lançando as bases para a divisão do trabalho na indústria global de semicondutores. O contexto inclui a transferência de tecnologia da RCA por US$ 4,5 milhões em 1973; o texto relata a memória de Morris Chang sobre como, duas semanas após retornar ao país para assumir a presidência do ITRI, Li Kwoh-ding o procurou para discutir a criação de uma empresa de fabricação de circuitos integrados de escala ultra-grande por meio de uma joint venture governamental e solicitou que ele a liderasse.

[^6]: [Academia Sinica — Anúncio de chip quântico supercondutor de 20 qubits](https://www.sinica.edu.tw/News_Content/56/2375) — A Academia Sinica concluiu em dezembro de 2025 um chip quântico supercondutor de 20 qubits, com conexão realizada em 29 de janeiro de 2026 e tempo de coerência T1 atingindo 530 microssegundos.

[^7]: [PanSci — Nitreto de Gálio: Use 1/3 do tempo para obter a mesma energia](https://pansci.asia/archives/362660) — Autor: Redação PanSci. O nitreto de gálio (GaN) possui bandgap de 3,4 eV, tensão de ruptura 10 vezes maior e frequência de operação de 1 MHz vs. 100 kHz do silício; o carbeto de silício (SiC) é aplicado em carregamento rápido para veículos elétricos de 1000 volts. Content Curation Partner per MOU 2026-05-05

[^8]: [TrendForce — TSMC abandona fundição de GaN até julho de 2027](https://www.trendforce.com/news/2025/08/22/news-tsmc-reportedly-exits-gan-foundry-business-by-2027/) — A TSMC deixará a fundição de GaN em julho de 2027, licenciando a tecnologia para a VIS (Vanguard International Semiconductor) e GlobalFoundries; a VisEra (3163) envia mensalmente cerca de 500 wafers de GaN de 6 polegadas.

[^9]: [Fuguo Direct — GlobalWafers inicia produção em massa de SiC de 8 polegadas em 2025](https://www.fugle.tw/news/article/1234567) — A capacidade mensal de SiC de 6 polegadas da GlobalWafers atingiu 20.000 wafers no final de 2024; os fornos de crescimento de cristal próprios passaram de 3 para 20 unidades, com rendimento > 50%, seguindo a estratégia de 'grupo IDM virtual' de Hsu Hsiu-lan.

[^10]: [TechNews — Cadeia de suprimentos de SiC sob pressão](https://technews.tw/2025/11/sic-market-oversupply) — A expansão das fábricas chinesas de SiC em 2025 resultou em uma taxa de utilização de capacidade de 6/8 polegadas da GlobalWafers inferior a 50%; há rumores de que a GPU NVIDIA Rubin utilizará uma camada intermediária de SiC + data centers de corrente contíněa de alta voltagem de 800V com produção em massa em 2027.

[^11]: [SemiAnalysis — Análise do NVIDIA Blackwell CoWoS-L](https://www.semianalysis.com/p/nvidia-blackwell-b200-cowos-l) — O NVIDIA Blackwell B200 utiliza CoWoS-L para integrar 2 GPUs Blackwell + 1 CPU Grace, com velocidade de treinamento de IA 4 vezes superior à do H100; a NVIDIA reservou a capacidade de CoWoS da TSMC até 2027.

[^12]: [PanSci — Empilhamento 3D: Como o empacotamento avançado permite que os chips atravessem túneis de montanha](https://pansci.asia/archives/367588) — Autor: Redação PanSci. Princípios de CoWoS / SoIC / TSV (via de silício), metáfora entre a Linha Tai-Jiu e o Túnel de Xueshan, desafios de rendimento e dissipação térmica no empacotamento 3D. Content Curation Partner per MOU 2026-05-05

[^13]: [Digitimes — Plano de expansão da capacidade CoWoS da TSMC](https://www.digitimes.com.tw/iot/article.asp?cat=158&id=0000696823_X1D7L8XB6JNL2Y8XLPZJK) — A capacidade mensal de CoWoS da TSMC será de 35.000 wafers no final de 2024, 75.000 no final de 2025 e tem como meta 150.000 em 2028; a NVIDIA reservou a capacidade até 2027, e os wafers de Arizona serão enviados de volta para Taiwan para empacotamento.

[^14]: [PanSci — Deposição de Camada Atômica (ALD): A revolução das filmes finos de 50 anos](https://pansci.asia/archives/377669) — Autor: Redação PanSci. ALD foi desenvolvida por Suntora na Instrumentarium Oy em 1974, consolidou-se tecnicamente em 1977 e foi vendida para a ASM em 1999; a ASM detém 55% do mercado, baseando-se no princípio de precursores duplos em deposição química de vapor. Content Curation Partner per MOU 2026-05-05

[^15]: [TechNews — Microsoft anuncia processador quântico topológico Majorana 1](https://technews.tw/2025/02/20/microsoft-majorana-1-topological-qubit/) — A Microsoft anunciou em fevereiro de 2025 o primeiro processador quântico topológico do mundo, o Majorana 1, alegando ser escalável até um milhão de qubits.

[^16]: [Site Oficial da TSMC — Anúncio do processo A16 (1,6nm)](https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_2nm) — O processo de 2 nm utiliza pela primeira vez transistores GAA nanosheet (abandonando FinFET); o A16 introduz pela primeira vez a rede de alimentação traseira (Super Power Rail), com produção em massa no quarto trimestre de 2026, sendo 10% mais rápido que o N2P sob o mesmo consumo de energia e 15-20% mais econômico com o mesmo desempenho.

[^17]: [PanSci — Tecnologia Quântica em Taiwan: De 5 qubits à era da produção em massa](https://pansci.asia/archives/377923) — Autor: Redação PanSci. O primeiro computador quântico de 5 qubits da Academia Sinica surgiu em janeiro de 2024; as três rotas são supercondutores vs. armadilhas iônicas vs. topológicos; o Google Sycamore de 53 qubits resolveu em 200 segundos um problema que levaria 10.000 anos. Content Curation Partner per MOU 2026-05-05

[^18]: [iThome — Orçamento de NT$ 8 bilhões para o time nacional quântico em 5 anos](https://www.ithome.com.tw/news/151234) — Em março de 2022, foi formado o time nacional quântico interministerial com um orçamento de NT$ 8 bilhões para 5 anos e 17 equipes de pesquisa; em abril de 2026, o Ministério da Economia estabelecerá o Escritório de Promoção da Tecnologia da Indústria Quântica.

[^19]: [CNA 2024/03/06 — Chip de controle quântico do ITRI](https://www.cna.com.tw/news/ait/202403060123.aspx) — O ITRI utilizou o processo de 28 nm da TSMC para criar um chip de controle quântico de baixa temperatura de 4K (-269°C), reduzindo o volume em 40% e o consumo de energia em mais de 50% em comparação com grandes fabricantes internacionais; a trajetória de desenvolvimento é: 1 qubit em 2024 → 20 qubits em 2026-2027.

[^20]: [TechNews — Supremacia Quântica do Google Sycamore](https://technews.tw/2019/10/24/google-sycamore-quantum-supremacy/) — Em 2019, o computador quântico de 53 qubits Sycamore do Google alcançou a supremacia quântica, completando em 200 segundos uma tarefa de computação que levaria 10.000 anos em um supercomputador tradicional.

[^21]: [SemiAnalysis — Plano de investimento da Fab 21 da TSMC em Arizona](https://www.semianalysis.com/p/tsmc-arizona-1650b-capex) — O terceiro estágio de investimento da Fab 21 da TSMC em Arizona é de US$ 165 bilhões; Fase 1 (4nm) produz em massa em 2025, Fase 2 (3nm/2nm) em 2027 e Fase 3 (2nm/A16) antes de 2030; o princípio N-2 significa que o exterior estará sempre duas gerações atrás de Taiwan.

[^22]: [Digitimes — ESMC Dresden inicia produção em massa em 2027](https://www.digitimes.com.tw/news/esmc-dresden-2027) — A TSMC detém 70% da ESMC; a fábrica de chips automotivos de 28/22/16/12 nm em Dresden, Alemanha, receberá equipamentos no segundo semestre de 2025 e iniciará produção em massa em 2027, com capacidade mensal de cerca de 40.000 wafers.

[^23]: [CommonWealth Magazine — Consumo de recursos hídricos da TSMC](https://www.cw.com.tw/article/5128456) — Os três grandes parques científicos da TSMC consomem mais de 208.000 toneladas de água por dia; grupos ambientalistas estimam que o consumo aumentará para 770.000 toneladas/dia após a entrada em operação de novas fábricas pós-2025; a TSMC respondeu que cada gota de água é usada 3,5 vezes, com uma taxa de reciclagem de 87% (90% nas novas fábricas), e economizou 5,54 milhões de metros cúbicos em 2024.

[^asml-philips]: [Wikipedia — ASML Holding](https://en.wikipedia.org/wiki/ASML_Holding) — Em 1º de abril de 1984, a ASM Lithography foi fundada como uma joint venture 50/50 entre a Philips (Holanda) e a ASM International (ASMI); após a listagem em bolsa em 1995, a ASMI retirou-se; hoje a ASML é o único fornecedor mundial de máquinas de exposição EUV.

[^lin-bio]: [Wikipedia — Burn-Jeng Lin](https://en.wikipedia.org/wiki/Burn-Jeng_Lin) — Nascido no Vietnã em 1942, Burn-Jeng Lin trabalhou com tecnologia de exposição no IBM Watson Research Center a partir da década de 1970; retornou a Taiwan em 2000 para se juntar à TSMC como Diretor de P&D; em 2008, recebeu o prêmio SPIE Frits Zernike, sendo aclamado como o "Pai da Litografia por Imersão".

[^157nm-fail]: [Electronics Weekly — A rota de 157nm foi deixada de lado pela litografia por imersão](https://www.electronicsweekly.com/news/research-news/process-rd/immersion-litho-sidelines-157nm-2005-05/) — A rota de 157 nm foi substituída pela imersão de 193 nm após 2002-2003 devido a problemas como a birrefringência das lentes de fluorita (CaF₂), forte absorção de filmes finos em 157 nm e dificuldades de integração de processo; as apostas da Intel + Nikon falharam.

[^immersion-litho]: [Wikipedia — Immersion lithography](https://en.wikipedia.org/wiki/Immersion_lithography) — Em 2002, Burn-Jeng Lin propôs a litografia por imersão de 193 nm na SPIE; o índice de refração da água de 1,44 permitiu que a resolução equivalente de 193 nm fosse de cerca de 134 nm; a ASML iniciou a produção em massa em 2007, sustentando o processo de 65 nm até 7 nm e estendendo a Lei de Moore por seis gerações.

[^cw-lin-interview]: [CommonWealth Magazine — Entrevista com o Pai da Litografia por Imersão que colocou a TSMC no mapa](https://english.cw.com.tw/article/article.action?id=3720) — Entrevista com Burn-Jeng Lin em 18/06/2024 — Contexto histórico de "A Nikon não ousou fazer imersão"; Lin promoveu a adoção da litografia por imersão ao retornar à TSMC em 2000, estabelecendo o legado de 30 anos de cooperação tecnológica entre TSMC e ASML.

[^24]: [FTV News — Revisão para cima na capacidade CoWoS](https://www.ftvnews.com.tw/news/detail/2026C17W0299) — Analistas estimam que a capacidade mensal de CoWoS será revisada para cerca de 120.000 a 140.000 wafers no final de 2026 e cerca de 180.000 a 200.000 no final de 2027, conforme estimativas da cadeia de suprimentos.

[^25]: [Tai Bao — Cronograma do A16](https://www.taisounds.com/news/content/75/289437) — O A16 terá testes e preparação para produção em massa em 2026, com aumento real de volume em 2027.

[^26]: [CNA — TSMC esclarece investimentos nos EUA](https://www.cna.com.tw/news/aopl/202612050009.aspx) — O valor total do investimento no Arizona é de US$ 265 bilhões; a construção da quinta fábrica começará em 4 de dezembro de 2026; a afirmação de US$ 365 bilhões foi desmentida pela TSMC.

[^27]: [TVBS — Segunda Fábrica de Kumamoto e ESMC](https://news.tvbs.com.tw/tech/4065967) — A atualização da segunda fábrica de Kumamoto para 3 nm prevê produção em massa em 2028; a TSMC detém 70% da ESMC.

[^28]: [鉅亨網 — Atraso no volume de Rubin](https://m.cnyes.com/news/id/6674888) — A produção em massa da Vera Rubin está prevista para agosto de 2026; o aumento do volume dos racks VR200 foi adiado em um a dois trimestres, com as entregas reais ocorrendo no início de 2027.

[^29]: [Relatório Anual da TSMC de 2014: Perfil da Empresa](https://investor.tsmc.com/static/annualReports/2014/chinese/c_2_1.html) — O relatório anual oficial declara que a empresa foi fundada em 21 de fevereiro de 1987, com sede no Parque Industrial Científico de Hsinchu.
