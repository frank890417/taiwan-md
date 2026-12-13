---
title: 'Desenvolvimento da Inteligência Artificial em Taiwan e Estratégias Futuras: O ingresso no hardware foi garantido, onde será a próxima batalha?'
description: 'Em 8 de outubro de 2024, o Nobel de Física foi concedido a Hopfield e Hinton; no dia seguinte, o de Química foi para os três integrantes do AlphaFold. Em 29 de maio do mesmo ano, Jensen Huang comeu ostras fritas com Morris Chang no mercado noturno de Ningxia, em Taipei. Taiwan fabrica 90% dos servidores de IA e 72% dos wafers avançados do mundo, mas esteve ausente nas soluções para os problemas de redes neurais de 42 anos e o enovelamento de proteínas de 50 anos. Do Taiwan AI Labs, fundado por Du Yi-chin (fundador do PTT), ao modelo de LLM em chinês tradicional TAIDE, apoiado pelo NSTC, será suficiente para esta ilha ser apenas uma fábrica de montagem?'
date: 2026-03-19
category: 'Technology'
tags:
  [
    'Inteligência Artificial',
    'IA',
    'Semicondutores',
    'Política Tecnológica',
    'Transformação Digital',
    'Prêmio Nobel',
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
sourceCommitSha: 'b22767fc05'
sourceContentHash: 'sha256:712349c439e19c5e'
sourceBodyHash: 'sha256:c9bd2279625f6cd9'
translatedAt: '2026-12-13T16:29:40.263230+00:00'
---

# Desenvolvimento e Estratégia Futura da Inteligência Artificial em Taiwan: O Ingresso para o Hardware foi Garantido, onde será a Próxima Batalha?

> **Resumo de 30 segundos:** Em 8 de outubro de 2024, o Prêmio Nobel de Física foi concedido ao físico que escreveu a Rede de Hopfield e ao cientista cognitivo que escreveu o _backpropagation_[^N1]. No dia seguinte, 9 de outubro, o Prêmio Nobel de Química foi concedido a três pesquisadores que usaram IA para resolver o enigma de cinquenta anos do enovelamento de proteínas[^N2]. Em 29 de maio do mesmo ano, o CEO da NVIDIA, Jensen Huang, apareceu no mercado noturno Ningxia, em Taipé, comendo _oyster omelet_ ao lado de Morris Chang, Jerry Lin e Tsai Li-hsing. A TSMC detém 72% da receita do mercado global de fundição de semicondutores; Foxconn, Quanta e Wistron produzem, juntas, 90% dos servidores de IA do mundo. No entanto, nesta cerimônia científica de dois dias consecutivos que conferiu legitimidade a quarenta e dois anos de história das redes neurais, nenhum nome veio de Taiwan. Do Taiwan AI Labs, fundado por Du Yi-chin (fundador do PTT), ao TAIDE — o modelo de linguagem de grande escala em chinês tradicional no qual o governo está apostando —, uma aposta que vai de "fabricar IA" para "tornar-se IA" está em curso.

---

## A confirmação de 42 anos: dois prêmios Nobel em dois dias em 2024

Manhã de 8 de outubro de 2024, Estocolmo. A Real Academia das Ciências da Suécia anunciou que o Prêmio Nobel de Física deste ano foi concedido a dois cientistas de IA: John J. Hopfield, professor honorário de 91 anos da Universidade de Princeton, e Geoffrey Hinton, de 76 anos, que deixou o Google há apenas cinco meses. O prêmio é de 11 milhões de coroas suecas, divididos igualmente entre os dois[^N1].

A justificativa do comitê de seleção foi "por descobertas e invenções fundamentais que possibilitam o aprendizado de máquina com redes neurais artificiais" (for foundational discoveries and inventions that enable machine learning with artificial neural networks) [^N1]. Esta é a primeira vez na história do Prêmio Nobel de Física que o reconhecimento é direcionado explicitamente ao campo das redes neurais.

No dia seguinte, 9 de outubro, veio o prêmio de Química. Três vencedores: David Baker, da Universidade de Washington, junto com duas pessoas da DeepMind, Demis Hassabis e John Jumper. Baker recebeu metade do prêmio, enquanto Hassabis e Jumper dividiram a outra metade[^N2]. A justificativa foi dividida em duas partes: a primeira para Baker pelo "design computacional de proteínas" e a segunda para Hassabis e Jumper pela "predição da estrutura de proteínas".

Dois dias, dois Nobéis, ambos relacionados à IA. Isso não tem precedentes na história do Prêmio Nobel.

Comparando a linha do tempo: quando Hopfield publicou o artigo intitulado 《Neural networks and physical systems with emergent collective computational abilities》 nas _Proceedings of the National Academy of Sciences_ (PNAS) em 1982, ele acabara de migrar da física da matéria condensada para a neurociência[^N3]. De 1982 a 2024, passaram-se exatos 42 anos. O artigo de 1986[^N4] em que Hinton e Rumelhart transformaram o algoritmo de _backpropagation_ em uma ferramenta utilizável levou 38 anos da publicação até a premiação. Já o AlphaFold, desde sua primeira aparição no CASP13 em 2018 até ganhar o Nobel em 2024, levou apenas 6 anos.

No fim das contas, os destinatários desses dois Nobéis não foram o ChatGPT, mas sim aqueles artigos de trinta ou quarenta anos atrás que ninguém entendia. O hiato entre a pesquisa básica e a aplicação industrial sempre foi assim.

![Retrato oficial de Geoffrey E. Hinton durante uma entrevista na Semana Nobel em Estocolmo, em 8 de dezembro de 2024; terno escuro, cabelos brancos, expressão calma diante da câmera](/article-images/technology/hinton-nobel-2024.webp)
_Geoffrey Hinton, vencedor do Prêmio Nobel de Física de 2024, na Semana Nobel em Estocolmo. Foto: Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>)._

## Um banquete de trilhões no mercado noturno de Ningxia

No entardecer de 29 de maio de 2024, na véspera da abertura do Computex, um grupo de clientes incomuns apareceu no mercado noturno de Ningxia, em Taipé. Jensen Huang, CEO da NVIDIA, acompanhado pelo fundador da TSMC, Morris Chang, pelo presidente da Quanta Computer, Barry Lam, e pelo CEO da MediaTek, Rick Tsai, estava espremido em uma barraca comendo _o-a-chien_ (omelete de ostras) [^1]. Ao ser reconhecido, Jensen Huang foi instantaneamente cercado por fãs e jornalistas, em uma cena comparável à perseguição de uma celebridade.

O valor de mercado somado das empresas representadas por essas pessoas ultrapassa trilhões de dólares. Mas a verdadeira história não está na mesa de jantar, mas sim na cadeia industrial por trás dela: as empresas que esses indivíduos lideram sustentam a base física da computação global de IA. Durante essa viagem a Taiwan, Jensen Huang declarou publicamente: "Taiwan é um dos países mais importantes do mundo." [^2] Isso não foi apenas cortesia. Sem Taiwan, a base de hardware da revolução da IA simplesmente não existiria.

Jensen Huang nasceu em Taipé em 1963, passou sua infância em Tainan e imigrou para os Estados Unidos aos nove anos [^3]. A NVIDIA, que ele cofundou em 1993, é hoje sinônimo de chips de IA. Cada GPU avançada projetada pela NVIDIA — desde as A100 e H100 usadas no treinamento do ChatGPT até a mais recente série Blackwell — é inteiramente fabricada pela TSMC [^4].

Nas duas listas de vencedores do Prêmio Nobel anunciadas em Estocolmo quatro meses depois, nenhum nome estava relacionado a este jantar. Essa disparidade não é uma coincidência, mas um fato estrutural.

---

## Hardware: Uma Ilha Sustenta Toda a Revolução da IA

Descrever a posição de Taiwan na cadeia de suprimentos de hardware de IA apenas como "crucial" é um eufemismo.

No elo da fabricação de chips, em 2025, a TSMC conquistou uma fatia de 72% da receita do mercado global de fundição de wafers[^5]. Nos processos mais avançados, abaixo de 7 nanômetros, a participação de mercado da TSMC supera os 90%. A NVIDIA detém cerca de 86% do mercado de GPUs para IA, e quase todas essas GPUs são fabricadas pela TSMC[^6]. A maior parte do poder computacional usado no mundo para treinar e executar modelos de IA nasce nas salas limpas de Taiwan.

Depois que os chips são fabricados, eles precisam ser montados em servidores para entrar nos centros de dados. Este elo também é dominado por Taiwan. Os três grandes fabricantes de ODM — Foxconn, Quanta e Wistron — produzem juntos cerca de 90% dos servidores de IA do mundo[^7]. Em 2025, a receita anual de cada uma dessas três empresas ultrapassou NT$1 trilhão (cerca de US$ 32 bilhões), sendo que, no segundo trimestre, a receita proveniente de servidores de IA superou pela primeira vez a de produtos eletrônicos de consumo[^8].

O desempenho dos chips de IA não depende apenas da miniaturização do processo, mas também da tecnologia de empacotamento. A tecnologia de empacotamento avançado CoWoS (_Chip on Wafer on Substrate_) da TSMC é a chave para que as GPUs de alto desempenho da NVIDIA alcancem seus objetivos de performance. Em 2026, estima-se que apenas a demanda da NVIDIA por wafers CoWoS chegue a 595.000 unidades, representando 60% da demanda global[^9].

A Foxconn também está colaborando com a NVIDIA e o governo de Taiwan para construir um supercomputador de fábrica de IA de nível de 100 megawatts (MW) em Kaohsiung, utilizando a mais recente arquitetura Blackwell da NVIDIA[^10]. Taiwan está evoluindo de "o lugar onde se fabricam chips de IA" para "o lugar onde se executa a IA".

![Exterior da fábrica Fab 5 da TSMC no Parque Científico de Hsinchu, cenário da década de 2010, o local físico da fabricação de fundição de wafers de semicondutores](/article-images/technology/tsmc-fab5-hsinchu-2010.webp)
_A fábrica Fab 5 da TSMC em Hsinchu, o local físico da fabricação de chips de IA. Foto: Wikimedia Commons via [TSMC Fab 5 file](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg)._

A questão é: o hardware já garantiu o ingresso; onde será a próxima batalha?

> 📝 **Nota do Curador**
>
> A narrativa comum é que "a 'Montanha Protetora da Nação' de Taiwan sustenta a revolução da IA". Essa frase é fácil de usar, mas inverte metade da causalidade. É a revolução da IA que precisa de GPUs e, por isso, escolhe a TSMC; não é a TSMC que cresceu graças à revolução da IA. A verdadeira tensão reside em: quando a GPU se torna uma commodity, para onde o valor migrará na próxima fase? As duas premiações do Nobel em 2024 deram a resposta: o próprio modelo — as 12 páginas escritas por Hopfield; a noite de 2012 em que Hinton e seu aluno Krizhevsky fizeram o AlexNet reduzir a taxa de erro de reconhecimento de imagem no ImageNet de 26,2% para 15,3%[^N5]; e a tarde em que o grupo de Hassabis fez o AlphaFold alcançar uma mediana de GDT de 92,4 no CASP14.

## Hopfield 1982: O modelo de memória escrito por um físico

Em 1982, o físico de matéria condensada de Princeton, John Hopfield, escreveu um artigo de apenas 12 páginas com um título longo: 《Neural networks and physical systems with emergent collective computational abilities》, publicado nos _Proceedings of the National Academy of Sciences_ [^N3].

O que ele fez foi, essencialmente, traduzir a "memória" para a linguagem da física.

Na física, existe algo chamado _spin glass_ (vidro de spin): um conjunto de átomos magnéticos onde cada um possui uma direção de spin e interage com os outros, fazendo com que o sistema inteiro encontre espontaneamente um ponto de energia mínima. Hopfield aplicou esse conceito aos neurônios: imaginou os neurônios como _spins_ e a força das conexões como interações, permitindo que toda a rede converja espontaneamente para um estado estável de "mínimo de energia" (_energy minimum_) [^N3]. Cada _energy minimum_ representa uma memória armazenada.

A elegância deste modelo reside no fato de ele transformar a memória em algo que pode ser descrito por meio da linguagem física. Ao receber pistas incompletas, a rede encontra sozinha o ponto de energia mínima mais próximo, completando assim toda a memória. Este é o ancestral matemático do que a IA generativa faz hoje em dia.

Em 1982, o cenário em Taiwan era de uma indústria eletrônica em estágio inicial; a TSMC ainda não havia sido fundada. Morris Chang teria que esperar até 1987 para fundar a empresa que, 42 anos depois, se tornaria a "Montanha Sagrada da Proteção Nacional". Até 2026, o número de citações do artigo de Hopfield no Google Scholar já acumulava mais de 27.000 [^N6].

O mais interessante é uma frase que Hopfield disse posteriormente. Ele dedicou toda a sua vida à física de matéria condensada em Princeton, e sua transição para a neurociência foi vista por seus colegas da época como um mero "passatempo". Até que a lista dos vencedores do Nobel de 2024 foi anunciada: aos 91 anos, quando a Real Academia Sueca de Ciências o questionou por telefone sobre suas impressões ao ganhar o prêmio, ele disse sentir-se inquieto com o fato de "ninguém compreender ou controlar a direção da IA" [^N7].

A pessoa que escreveu as bases matemáticas de toda a IA moderna alertou o mundo para ter cautela no dia em que recebeu o prêmio.

![Retrato de John J. Hopfield sendo entrevistado durante a Semana Nobel em Estocolmo, em 8 de dezembro de 2024; terno escuro, cabelos brancos e expressão serena](/article-images/technology/hopfield-nobel-2024.webp)
_John J. Hopfield, vencedor do Prêmio Nobel de Física de 2024, na Semana Nobel em Estocolmo. Foto: Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg.\_

## Hinton: O artigo de 1986 e o alerta ao deixar o Google em 2023

Geoffrey Hinton, nascido em Wimbledon, Londres, em 1947, é mais uma pessoa que a história levou 38 anos para reconhecer[^N8].

Em 1986, Hinton publicou junto com David Rumelhart e Ronald Williams um artigo sobre _backpropagation_ na 《Nature》[^N4]. O significado deste algoritmo é: quando uma rede neural comete um erro, o sinal de erro pode ser enviado de volta para cada camada, ajustando os pesos das conexões camada por camada. Esta é a maneira como todos os modelos de aprendizado profundo (_deep learning_) de hoje treinam a si mesmos.

Este algoritmo foi escrito em 1986, mas precisou que três fatores estivessem presentes para explodir: poder computacional suficientemente barato, uma quantidade massiva de dados e pessoas dispostas a acreditar nesse caminho. Os dois primeiros fatores ficaram prontos no início da década de 2010; o representante do terceiro fator foi Hinton e seus dois alunos, Alex Krizhevsky e Ilya Sutskever. Em 2012, a rede neural convolucional AlexNet, treinada por eles usando GPUs, alcançou uma taxa de erro top-5 de 15,3% na competição de reconhecimento de imagem ImageNet, superando amplamente os 26,2% do segundo colocado[^N5]. Naquele momento, toda a indústria passou a acreditar que o _backpropagation_ realmente funcionava.

Em março de 2013, o Google adquiriu a pequena empresa de Hinton, a DNNresearch, por US$ 44 milhões, trazendo o então profissional de 65 anos para sua estrutura[^N8]. Nos dez anos seguintes, ele se tornou o acadêmico de IA mais prestigiado do Vale do Silício.

Então, em 1º de maio de 2023, o 《The New York Times》 publicou uma entrevista: Hinton deixou o Google.

O motivo de sua saída não foi a aposentadoria. Na entrevista, ele disse que queria "poder falar livremente sobre os riscos da IA, sem ter que considerar o impacto disso para o Google"[^N9]. Os alertas que ele fez incluem: sistemas de IA podem se tornar inteligentes mais rápido do que os humanos, podem ser usados por pessoas mal-intencionadas para fazer o mal, e "é difícil ver como impedir isso"[^N9]. Ele chegou a dizer que sente "uma parte de arrependimento" em relação ao trabalho de toda a sua vida[^N9].

Quando lhe foi concedido o Prêmio Nobel de Física em 2024, ele repetiu o alerta em uma entrevista por telefone: cuidado com a possibilidade de a IA perder o controle[^N10].

A pessoa que escreveu o algoritmo de treinamento de _deep learning_ e a pessoa que escreveu o modelo de memória subiram simultaneamente ao palco da Real Academia Sueca de Ciências em um dia de outubro de 2024, alertando todos ao mesmo tempo que essa tecnologia pode ser mais perigosa do que se imagina. Essa cena tem uma ressonância com a expressão de Oppenheimer ao observar a nuvem de cogumelo surgir no deserto do Novo México em 1945.

Dois meses depois, em 8 de dezembro de 2024, Hinton proferiu seu discurso do Nobel no Aula Magna da Universidade de Stockholm. O tema foi 〈Boltzmann Machines〉 — um trabalho precoce que ele e Hopfield compartilharam, integrando distribuições de probabilidade termodinâmica em redes neurais. Ao ouvir, percebe-se que o artigo de _backpropagation_ de 1986 não foi um insight isolado, mas sim um conjunto de ideias que floresceu no cruzamento da física e das ciências cognitivas nos anos 80:

<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;">
  <iframe src="https://www.youtube.com/embed/iCS1ds0UDP8" title="Boltzmann Machines — Nobel Prize lecture by Geoffrey Hinton, Nobel Prize in Physics 2024" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

_Canal oficial da Royal Swedish Academy of Sciences: O discurso de Geoffrey Hinton para o Prêmio Nobel de Física em 8 de dezembro de 2024, "Boltzmann Machines". Desde a década de 1980, quando ele e Sejnowski escreveram sobre máquinas de Boltzmann, passando pelo *backpropagation* até os LLMs de hoje — quarenta anos inteiros. Nos últimos 5 minutos, ele relembrou suas preocupações com os riscos da IA, desta vez do palco do Nobel._

---

## Do PTT ao Laboratório de IA: As duas empreitadas de Du Yi-chin

De volta à ilha de Taiwan. Na mesma época em que Hopfield escreveu seu modelo de memória, os departamentos de ciência da computação em Taiwan estavam apenas começando.

Em 1995, Du Yi-chin, então estudante do segundo ano de Ciência da Computação na Universidade Nacional de Taiwan (NTU), utilizou um computador 486 e software de código aberto para montar o [PTT](/pt/technology/ptt-bulletin-board-system/) em seu dormitório, que viria a se tornar o maior sistema de fóruns eletrônicos de Taiwan. Trinta anos depois, o PTT continua com centenas de milhares de usuários online todos os dias, sendo um fóssil vivo da cultura de internet de Taiwan.

Du Yi-chin seguiu carreira na Microsoft, participando do desenvolvimento da assistente de voz Cortana. Em abril de 2017, ele abriu mão dos altos salários do Vale do Silício para retornar a Taiwan e fundar o "Taiwan AI Labs", a primeira instituição de pesquisa de IA sem fins lucrativos e aberta da Ásia[^11].

Sua motivação foi direta: Taiwan possui talentos de software de nível mundial, mas esses talentos estão todos indo para o Vale do Silício. Ele queria construir uma plataforma que oferecesse um lugar para quem deseja retornar ou permanecer no país realizar pesquisas em IA.

O produto mais conhecido do Taiwan AI Labs é o "Yating Transcribe", um sistema de reconhecimento de voz otimizado para chinês tradicional e sotaques taiwaneses. Durante a pandemia de COVID-19, o laboratório também desenvolveu ferramentas de detecção de desinformação e IA médica baseada em aprendizado federado[^12]. O ponto comum desses projetos é que todos resolvem problemas locais de Taiwan, utilizando dados locais, em vez de apenas traduzir modelos americanos para uso aqui.

A história de Du Yi-chin, do PTT ao AI Labs, é, de certa forma, um microcosmo do desenvolvimento de software em Taiwan: não falta capacidade técnica, falta o ecossistema que permita a retenção desses talentos.

> 💡 **Você sabia?**
>
> No ano em que Hinton publicou o _backpropagation_ em 1986, o PIB de Taiwan era de aproximadamente US$ 77,9 bilhões, o PIB per capita era de cerca de US$ 4.007 e o Parque Científico de Hsinchu estava operando há apenas seis anos[^N11]. Essas três coisas aconteceram simultaneamente no mesmo planeta, mas levou 26 anos para que essa linha histórica se cruzasse com o conjunto de dados ImageNet. A escala de tempo da pesquisa básica é sempre mais longa do que a percepção das narrativas industriais.

## AlphaFold: A outra metade do Nobel para o enigma de 50 anos do enovelamento de proteínas

A história do Nobel de Química de 2024 começa com um problema de 1972.

Naquele ano, ao receber o Prêmio Nobel de Química, o bioquímico americano Christian Anfinsen propôs uma hipótese: a estrutura de enovelamento tridimensional de uma proteína é determinada inteiramente pela sua sequência de aminoácidos[^N12]. Se essa hipótese estivesse correta, teoricamente, bastaria observar uma sequência de aminoácidos para calcular a sua estrutura 3D correspondente. Mas esse "bastaria" manteve-se sem ser realizado por meio século. O enovelamento de proteínas é conhecido como um _grand challenge_. A comunidade científica realiza a competição CASP a cada dois anos, comparando os resultados das previsões submetidas com as estruturas experimentais; desde o início em 1994, passaram-se 13 edições e ninguém conseguiu romper a barreira[^N13].

Até que, no CASP13 em 2018, a DeepMind enviou a primeira geração do AlphaFold, que venceu a competição, mas com uma precisão ainda abaixo do nível prático. O verdadeiro ponto de viragem foi o CASP14, em 30 de novembro de 2020: o AlphaFold 2 apresentou um resultado mediano de GDT 92,4[^N13]. Um GDT de 92,4 significa que, em mais da metade das previsões, o desvio entre a posição dos átomos e os valores experimentais é inferior a um ángstrom, atingindo o nível de resolução experimental. O organizador do CASP, John Moult, afirmou naquele dia que "em grande medida, este problema já foi resolvido"[^N13].

Um problema não resolvido durante 50 anos foi solucionado, em apenas seis anos, por uma equipa de investigação de Londres.

A partir daí, as coisas aceleraram. Em julho de 2021, o código-fonte do AlphaFold 2 foi disponibilizado em _open source_; no mesmo ano, a DeepMind colaborou com o European Molecular Biology Laboratory (EMBL-EBI) para transformar as estruturas proteicas previstas pelo AlphaFold num banco de dados público. Em julho de 2022, este banco de dados cobria 1 milhão de espécies e cerca de 200 milhões de estruturas proteicas, o que equivale a disponibilizar gratuitamente os modelos 3D de quase todas as proteínas conhecidas na Terra[^N14].

Em 8 de maio de 2024, a DeepMind publicou o AlphaFold 3 na revista 《Nature》, expandindo a capacidade de previsão de uma única proteína para as interações entre proteínas e DNA, RNA, ligandos e iões[^N15]. Desde o desenvolvimento de novos fármacos e design de vacinas até à engenharia de enzimas, todos os campos que necessitam de saber como as moléculas se encaixam foram redefinidos por esta ferramenta.

Demis Hassabis, o criador do AlphaFold, não é um bioquímico tradicional. Começou a jogar xadrez aos quatro anos e alcançou o título de mestre aos 13; aos 17 anos, desenvolveu em conjunto com Peter Molyneux o jogo de simulação 《Theme Park》, que vendeu milhões de cópias[^N16]. Em 2010, fundou a DeepMind em Londres com Shane Legg e Mustafa Suleyman, sendo adquirida pela Google em 2014 por £400 milhões[^N16]. Em 2016, o AlphaGo da DeepMind derrotou Lee Sedol; em 2020, veio o AlphaFold 2; e em 2024, o Nobel. Entre estes três marcos, passaram-se menos de dez anos.

O fio condutor entre eles é a mesma aposta: usar redes neuronais para resolver problemas que a mente humana não conseguiu decifrar no passado. O Go tem regras fechadas; o enovelamento de proteínas tem regras abertas, mas com fortes restrições físicas. Hassabis escolheu corretamente o campo de batalha em ambos os casos.

Em Taiwan, a investigação sobre glicobiologia proteica estabelecida durante o mandato do diretor Weng Chi-hui do Academia Sinica (2006-2016) representa o investimento académico mais próximo desta linha da frente[^N17]. O Instituto de Bioengenharia e o Instituto de Biologia Química da Academia Sinica também possuem equipas que utilizam os pesos _open source_ do AlphaFold para investigação aplicada. No entanto, Taiwan ainda não possui uma estrutura institucional correspondente para o desenvolvimento de modelos centrais ao nível do AlphaFold.

> ⚠️ **Ponto de Controvérsia**
>
> O facto de o AlphaFold ter recebido o Nobel de Química gerou debate na comunidade científica: parte dos estruturalistas biológicos argumenta que o prémio deveria ser atribuído aos académicos que realizaram os primeiros experimentos cruciais através de difração de raios X ou ressonância magnética nuclear, em vez de elevar uma ferramenta computacional ao panteão da química[^N18]. Outra parte considera que este debate é, por si só, ultrapassado — quando um algoritmo consegue ajudar a humanidade a completar as estruturas 3D de quase todas as proteínas da Terra num período de cinco anos, isso é química. Após outubro de 2024, o debate entre as duas posições inclinou-se gradualmente para a segunda, mas a tensão que ele representa não desapareceu: à medida que as capacidades da IA se expandem, deverão as fronteiras das disciplinas tradicionais ser redesenhadas?

## TAIDE: Por que Taiwan precisa de seu próprio modelo de linguagem

Em abril de 2023, seis meses após o ChatGPT varrer o mundo, o Conselho Nacional de Ciência e Tecnologia (NSTC) de Taiwan lançou o projeto "TAIDE", cujo nome completo é _Trustworthy AI Dialogue Engine_ (Motor de Diálogo de IA Confiável) [^13].

Por que uma nação insular de 23 milhões de pessoas precisaria desenvolver seu próprio modelo de linguagem de grande escala?

A razão vai além da autonomia tecnológica. O chinês tradicional representa uma proporção extremamente baixa nos dados globais de treinamento de IA; a maior parte dos dados em chinês provém de sites em chinês simplificado. Quando os taiwaneses utilizam o ChatGPT ou outros modelos, as respostas obtidas frequentemente carregam hábitos linguísticos e pressupostos de visão de mundo da China continental. "视频" (_shìpín_) em vez de "影片" (_yǐngpiàn_), ou "质量" (_zhìliàng_) em vez de "品質" (_pǐnzhí_) — essas diferenças, que parecem sutis, escondem uma questão de subjetividade cultural. A _CommonWealth Magazine_ reportou sobre o TAIDE com o título direto: "Prevenindo a invasão cultural da IA da China" [^14].

Em abril de 2024, a equipe do TAIDE lançou as versões comercial TAIDE-LX-7B e acadêmica/de pesquisa TAIDE-LX-13B, que apresentaram bons desempenhos em tarefas como escrita, tradução e sumarização [^15]. No dia 19 do mesmo mês, quando a Meta lançou publicamente o Llama 3, a equipe do TAIDE levou apenas quatro dias para criar o Llama 3-TAIDE-LX-8B-Chat-Alpha1, que foi disponibilizado em 29 de abril [^16].

Ainda mais interessante é o florescimento nas aplicações práticas. A Universidade de Chung Hsing utilizou o TAIDE para criar o "Shennong TAIDE", um sistema de recuperação de conhecimento agrícola; a Universidade Nacional de Tainan desenvolveu um chatbot de diálogo em taiwanês para o ensino da língua local; e a Universidade Yang Ming Chiao Tung treinou versões do modelo TAIDE em taiwanês e hakka [^17]. Essas aplicações confirmam um fato: um modelo de linguagem é, simultaneamente, um produto tecnológico e um veículo cultural. Uma IA que não compreenda conceitos como "天穿日" (_tiān chuān rì_) ou "媽祖遶境" (_Mazu procession_) não pode servir verdadeiramente ao povo de Taiwan.

No entanto, a escala do TAIDE ainda é pequena: os parâmetros das versões comercial (8B) e acadêmica (13B) estão mais de dois níveis de magnitude abaixo do nível do GPT-4 da OpenAI (cujo número de parâmetros é estimado em mais de 1 trilhão). Essa disparidade deve-se a questões de orçamento de GPU, e não de capacidade técnica. Treinar um LLM de fronteira exige um poder computacional cujos custos são contados em centenas de milhões de dólares, algo na mesma ordem de grandeza do orçamento anual de uma instituição de pesquisa de nível nacional.

## A cibersegurança de IA forjada em ataques

Taiwan é um dos países com maior frequência de ataques cibernéticos no mundo. Esta realidade infeliz acabou por impulsionar, inesperadamente, uma indústria robusta de cibersegurança baseada em IA.

Fundada no final de 2017, a CyCraft foi a primeira empresa de segurança em Taiwan a combinar IA com monitoramento de endpoints. Sua tecnologia foi incluída sete vezes nos relatórios da consultoria global Gartner e é a única empresa taiwanesa a passar três vezes pelas avaliações de autoridade do MITRE ATT&CK dos EUA[^18]. Em fevereiro de 2026, a CyCraft estreou na bolsa de valores de Taiwan (Taipei Exchange - Emerging Stock Market), tornando-se a primeira fabricante de software de cibersegurança de IA com capacidade de pesquisa e desenvolvimento independente de nível internacional no mercado de capitais de Taiwan[^19].

Os clientes da CyCraft abrangem órgãos governamentais de Taiwan, unidades de defesa, bancos e empresas de semicondutores — justamente os alvos mais visados por hackers de nível estatal. Com subsidiárias no Japão e em Singapura, a empresa está exportando sua "experiência de combate forjada em ataques reais" para toda a região Ásia-Pacífico.

Este caso demonstra um ponto fundamental: a vantagem de Taiwan em IA não provém apenas dos semicondutores, mas também da capacidade prática desenvolvida através de sua situação geopolítica única.

## Política: Do "Ano Inaugural da IA" ao Ministério do Desenvolvimento Digital

O desenvolvimento das políticas de IA em Taiwan pode ser compreendido através de três marcos principais (planos anuais, orçamentos e as cinco áreas fundamentais, organizados em [〈A Ascensão da Ilha da IA: A Estrutura de Políticas de Inteligência Artificial de Taiwan〉](/pt/technology/ai-development-in-taiwan)).

O período de 2017 a 2018 foi a fase inicial. O então Ministro da Ciência e Tecnologia, Chen Liang-ji, declarou 2017 como o "Ano Inaugural da IA" e propôs a 「Estratégia de Pequena Nação para a Grande Guerra de IA」[^21], reconhecendo que o mercado de Taiwan é pequeno, mas enfatizando três trunfos: a fabricação de semicondutores, a cadeia de suprimentos de TIC (Tecnologia da Informação e Comunicação) e o talento em áreas de ciência e engenharia. Em 2018, foi lançada a primeira fase do 「Plano de Ação de IA de Taiwan」, com um investimento superior a NT$40 bilhões ao longo de quatro anos, focando na construção da infraestrutura de computação de IA "Taiwan AI Cloud" (TWCC) [^20].

Em 2022, o processo caminhou para a institucionalização. Foi criado o Ministério do Desenvolvimento Digital (moda), integrando as atividades digitais que antes estavam dispersas nos Ministérios da Ciência e Tecnologia, da Economia e dos Transportes. O significado deste passo foi que a política de IA deixou de ser um "projeto do Ministério da Ciência e Tecnologia" para se tornar uma "estratégia nacional interministerial". No mesmo ano, o governo publicou as 「Diretrizes para o Desenvolvimento Científico de Inteligência Artificial」, enfatizando princípios como o foco no ser humano, transparência, explicabilidade e equidade sem discriminação.

De 2023 até o presente, o foco mudou para a IA generativa. O impacto do ChatGPT forçou uma mudança rápida nas políticas. O projeto TAIDE foi lançado, a implementação de IA no setor público foi acelerada e a 《Lei Básica da Inteligência Artificial》 foi aprovada em terceira leitura em 23 de dezembro de 2025, tendo o Conselho Nacional de Ciência e Tecnologia (NSTC) como autoridade reguladora[^22]. A estratégia de Taiwan é muito pragmática: não compete com os EUA ou a China no número de artigos de pesquisa básica, mas sim integra a IA às suas vantagens já existentes na indústria manufatureira. Manufatura inteligente, imagens médicas e previsão de rendimento (yield) de semicondutores são áreas onde Taiwan possui dados, cenários aplicáveis e competitividade.

A questão é que, nos dois dias de anúncios dos vencedores do Nobel em outubro de 2024, nenhum deles veio do caminho da "manufatura inteligente".

## Ansiedade: O hiato de software no império do hardware

Por trás dos números deslumbrantes, o desenvolvimento da IA em Taiwan enfrenta um problema estrutural: um grave desequilíbrio entre hardware e software.

Taiwan produz 90% dos servidores de IA do mundo e a maioria dos chips de IA, mas sua presença é muito baixa nos elos "macios", como o desenvolvimento de modelos de IA, ecossistemas de dados e softwares de plataforma. Nenhum dos vinte maiores modelos de IA do mundo — incluindo GPT, Claude, Gemini e LLaMA — vem de Taiwan. Ao comparar com os trabalhos premiados com os dois Prêmios Nobel em 2024, desde a Hopfield Network e o _backpropagation_ até o AlphaFold, essas três linhas estão muito distantes da indústria taiwanesa.

A causa é uma nova versão de um velho problema. Quando o salário anual de um engenheiro da TSMC pode ultrapassar NT$2 milhões, torna-se difícil para as startups de software competirem por talentos de ponta. Empresas como Google, Microsoft e NVIDIA estabeleceram centros de pesquisa em Taiwan, e seus salários e benefícios criam um poderoso efeito de sucção. A primeira escolha de um graduado em Ciência da Computação da Universidade Nacional de Taiwan (NTU) costuma ser uma empresa estrangeira ou o setor de TI da TSMC, em vez de ingressar em uma startup local de IA.

O desafio ainda mais fundamental são os dados. O valor dos modelos de IA provém dos dados de treinamento, e o volume de dados de alta qualidade em chinês tradicional é ínfimo quando comparado ao inglês ou ao chinês simplificado. O volume de texto produzido pela população de 23 milhões de pessoas de Taiwan é, por natureza, incomparável ao do mundo anglófono ou da China continental. O projeto TAIDE tenta resolver esse problema, mas a desvantagem de escala dos dados é estrutural.

A verdadeira aposta da IA em Taiwan recai sobre aplicações verticais, e não sobre modelos de base: em vez de enfrentar diretamente a OpenAI ou o Google em modelos generalistas, Taiwan escolheu encontrar posições insubstituíveis em áreas como IA para processos de semicondutores, IA para imagens médicas, IA para segurança cibernética e Processamento de Linguagem Natural (NLP) em chinês tradicional. Nesses campos, Taiwan possui vantagens únicas de dados e cenários que são difíceis de replicar por outros.

## A Escolha de IA de uma Ilha

Em 2026, Taiwan ocupa uma posição única: nunca foi tão indispensável na cadeia de suprimentos de hardware de IA, mas continua à margem do ecossistema de software de IA.

Isso não é inteiramente algo ruim. Historicamente, o modelo de sucesso de Taiwan tem sido "não ser a marca, mas a marca por trás da marca". O modelo de fundição pura inventado por Morris Chang em 1987 permitiu que a TSMC se tornasse uma das dez empresas com maior valor de mercado do mundo. Hoje, a mesma lógica está sendo repetida na indústria de servidores de IA: a Foxconn não cria modelos de IA, mas todos os modelos de IA do mundo rodam em servidores montados pela Foxconn.

No entanto, as regras do jogo na era da IA podem ser diferentes. Quando o centro de valor desliza do hardware para o software e os dados, a margem de lucro de apenas fazer a fabricação por contrato será comprimida. Os dois laureados com o Nobel em 2024 pertenciam inteiramente à camada de software. Hopfield escreveu modelos matemáticos, Hinton escreveu algoritmos de treinamento e Hassabis escreveu métodos de solução para a biologia. Todo esse trabalho roda em hardware fabricado em Taiwan, mas o prêmio não é concedido ao hardware.

Taiwan precisa desenvolver capacidades de software e dados sobre a base de sua hegemonia no hardware: o hardware continua sendo o chassi, e novas camadas de valor são sobrepostas a ele. O TAIDE é uma tentativa, a CyCraft é uma tentativa, o Taiwan AI Labs é uma tentativa. O ponto em comum entre eles é: não buscam ser a "maior IA do mundo", mas sim a "IA que melhor entende Taiwan".

Há 42 anos, quando Hopfield escreveu aquelas 12 páginas em Princeton, ninguém sabia que aquilo se tornaria a base matemática para os modelos de memória humana de hoje. Há 50 anos, quando Anfinsen propôs a hipótese do enovelamento de proteínas em seu discurso do Nobel, ninguém previu que seria necessário esperar até aquela tarde de 2020 para que um grupo de londrinos a resolvesse. A escala de tempo da pesquisa básica é mais longa do que qualquer edição da Computex.

Aquela refeição no Mercado Noturno de Ningxia representa a posição acumulada por Taiwan nestes últimos 42 anos. Onde será a próxima batalha — não será diante de uma barraca de _o-a-chien_ (omelete de ostra), mas sim se Taiwan terá a coragem de permitir que um estudante escrevendo código em um dormitório da Universidade Nacional Taiwan (NTU) conquiste, daqui a vinte ou trinta anos, o Nobel pertencente a esta ilha.

---

**Leitura Adicional**:

- [A Ascensão da Ilha de IA: A Estrutura de Políticas para a Inteligência Artificial em Taiwan](/pt/technology/ai-development-in-taiwan) — Visão geral da estrutura de políticas: as duas fases do Plano de Ação de IA, os cinco grandes domínios estratégicos e a Lei Básica da Inteligência Artificial, que passará pela terceira leitura no final de 2025.
- [Indústria de Inteligência Artificial](/pt/technology/artificial-intelligence-industry) — O lado corporativo: como setores como medicina, manufatura e finanças aplicam a IA na prática.
- [Taiwan AI Labs](/pt/technology/taiwan-ai-labs) — A trajetória completa de Yi-Chin Du, do PTT ao AI Labs, e o FedGPT, um modelo em chinês tradicional de nível empresarial.
- [TAIDE: 70 bilhões de parâmetros contra 175 bilhões, por que Taiwan ainda precisa criar seu próprio modelo de linguagem?](/technology/TAIDE) — A versão completa da seção sobre o TAIDE deste artigo: como o projeto foi iniciado, as diversas versões do modelo e os dois obstáculos: poder computacional e dados.
- [Taiwan AI School](/pt/technology/taiwan-ai-academy) — Aquela ligação que não terminou, e a "escola militar de IA" estabelecida com NT$180 milhões em captação de recursos privados por Chen Sheng-wei: a história da formação de talentos com mais de 10.000 ex-alunos em oito anos.
- [O Dia a Dia da IA em Taiwan](/pt/technology/taiwan-ai-in-daily-life) — Um registro da entrada da IA generativa no cotidiano de Taiwan, desde pedidos em lojas de conveniência até observações detalhadas sobre as revisões em lote do Departamento Nacional de Seguro de Saúde.
- [Empresa de Taiwan: TSMC](/pt/economy/tsmc) — A líder mundial em fundição de semicondutores e o núcleo da fabricação de chips de IA; a história que vai do modelo de fundição pura de Morris Chang ao empacotamento avançado.
- [Indústria de Semicondutores](/pt/technology/taiwan-semiconductor-industry) — Do design de circuitos integrados (IC) ao teste e encapsulamento: o panorama completo do ecossistema de semicondutores de Taiwan.
- [Desenvolvimento da Indústria de Cibersegurança em Taiwan](/pt/technology/taiwan-cybersecurity-industry-development) — Como as pressões geopolíticas impulsionaram uma indústria de cibersegurança de IA de nível Ásia-Pacífico.

---

## Fontes das imagens

Este artigo utiliza 4 imagens de domínio público / licenciadas sob CC, todas armazenadas em cache em `public/article-images/technology/` para evitar o hotlinking dos servidores de origem:

- [Estructura tridimensional de la proteïna CBLN1 per AlphaFold amb codificació rainbow](https://commons.wikimedia.org/wiki/File:Estructura_tridimensional_de_la_prote%C3%AFna_CBLN1_per_AlphaFold_amb_codificaci%C3%B3_rainbow.png) — hero, estrutura predita pelo AlphaFold da proteína CBLN1, com codificação de cores arco-íris do terminal N ao C. Foto: BQUB25-UPoch (trabalho próprio, AlphaFold + PyMOL), 15-11-2025, CC BY 4.0.
- [Geoffrey E. Hinton, 2024 Nobel Prize Laureate in Physics (3x4 cropped)](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>) — inline, retrato oficial de Hinton durante a Semana do Nobel de 2024. Foto: Arthur Petron, 08-12-2024, CC BY-SA 4.0.
- [John J. Hopfield, 2024 Nobel Prize Laureate in Physics 1 (cropped)](<https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg>) — inline, retrato oficial de Hopfield durante a Semana do Nobel de 2024. Foto: Arthur Petron, 08-12-2024, CC BY-SA 4.0.
- [TSMC Fab 5](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg) — inline, instalações da Fab 5 da TSMC em Hsinchu, o local físico da fabricação de chips de IA. Foto: Wikimedia Commons (cache existente).

---

## Referências

[^1]: [Tom's Hardware: Lendas dos semicondutores passeiam em um mercado noturno de Taiwan](https://www.tomshardware.com/tech-industry/semiconductor-legends-take-a-stroll-in-a-taiwanese-night-market-nvidia-tsmc-mediatek-and-quanta-heads-seen-eating-dinner) — Reportagem sobre o mercado noturno de Ningxia em 29 de maio de 2024, registrando o momento em que Jensen Huang, Morris Chang, Byron Lin e Li-Hsing Tsai jantaram juntos.

[^2]: [Taiwan News: CEO da Nvidia chama Taiwan de 'um dos países mais importantes do mundo'](https://www.taiwannews.com.tw/news/5880054) — Declarações públicas de Jensen Huang durante sua visita a Taiwan em 30/05/2024.

[^3]: [Wikipedia: Jensen Huang](https://en.wikipedia.org/wiki/Jensen_Huang) — Dados biográficos sobre Jensen Huang, nascido em Taipei em 1963, com infância em Tainan e imigração para os EUA aos nove anos.

[^4]: [Klover.ai: TSMC AI Fabricating Dominance](https://www.klover.ai/tsmc-ai-fabricating-dominance-chip-manufacturing-leadership-ai-era/) — Todos os GPUs avançados da NVIDIA (séries A100, H100 e Blackwell) são fabricados pela TSMC. Veja

[^5]: [SQ Magazine: Estatísticas de Chips de IA 2025](https://sqmagazine.co.uk/ai-chip-statistics/) — Fonte dos dados sobre a participação de mercado de 72% na receita de fundição de wafers da TSMC em 2025; veja também o relatório do Motley Fool para o mesmo período.

[^6]: [PatentPC: A Explosão do Mercado de Chips de IA](https://patentpc.com/blog/the-ai-chip-market-explosion-key-stats-on-nvidia-amd-and-intels-ai-dominance) — Fonte dos dados sobre a participação de mercado de 86% dos GPUs de IA da NVIDIA.

[^7]: [Tech-Now: Taiwan lidera a mudança global para servidores de IA, superando os iPhones em 2025](https://tech-now.io/en/blogs/taiwans-ai-server-revolution-how-foxconn-and-odms-redefined-global-tech-leadership-in-2025) — Dados de que Foxconn, Quanta e Wistron detêm 90% das remessas globais de servidores de IA.

[^8]: [DigiTimes: Foxconn, Wistron e Quanta manterão receita de trilhões de dólares em servidores de IA em 2026](https://www.digitimes.com/news/a20260109PD249/revenue-ai-server-foxconn-wistron-quanta.html) — Relatório de dados mostrando que a receita anual das três ODMs ultrapassará o trilhão, com os servidores de IA superando a eletrônica de consumo.

[^9]: [36Kr: Quem dividirá a capacidade de produção CoWoS em 2026?](https://eu.36kr.com/en/p/3580962946874242) — Dados sobre a demanda da NVIDIA por 595.000 wafers CoWoS, representando 60% do mercado global.

[^10]: [NVIDIA Newsroom: Foxconn constrói fábrica de IA em parceria com Taiwan e NVIDIA](https://nvidianews.nvidia.com/news/foxconn-builds-ai-factory-in-partnership-with-taiwan-and-nvidia) — Projeto de cooperação para uma fábrica de IA de 100MW em Kaohsiung; veja também a reportagem da CNBC sobre a capacidade de 100MW de energia.

[^11]: [Site oficial do Taiwan AI Labs - Sobre Nós](https://ailabs.tw/zh/關於我們/) — Introdução oficial detalhando que Yi-Chin Du fundou o PTT na Universidade Nacional de Taiwan em 1995 e retornou a Taiwan em abril de 2017 para fundar o Taiwan AI Labs.

[^12]: [TechNews: Talentos de IA em Taiwan, devem partir ou ficar? Entrevista com Yi-Chin Du, fundador do Taiwan AI Labs](https://finance.technews.tw/2025/08/18/taiwan-ai-labs-ethan/) — Introdução de projetos centrais como a transcrição de Yatink e IA médica baseada em aprendizado federado.

[^13]: [Executivo Yuan: Aperfeiçoando a infraestrutura de IA de Taiwan — Criando o motor de diálogo de IA confiável TAIDE](https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/582206fe-26fc-4184-b911-aa6e4569ff3e) — Explicação oficial sobre o lançamento do projeto TAIDE em abril de 2023.

[^14]: [天下雜誌 (CommonWealth Magazine): "Prevenindo a invasão cultural da IA da China" O primeiro grande modelo de linguagem em chinês tradicional de Taiwan, o TAIDE, o que ele pode fazer?](https://www.cw.com.tw/article/5129076) — Reportagem temática sobre o TAIDE, fonte do discurso sobre a soberania cultural dos LLMs em chinês tradicional.

[^15]: [Comunicado de imprensa da NSTC: Sucesso de um ano do TAIDE, cooperação público-privada para promover modelos de linguagem de grande escala com características taiwanesas](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — Lançamento das versões comercial (TAIDE-LX-7B) e acadêmica/pesquisa (13B) em abril de 2024.

[^16]: [NSTC: Sucesso de um ano do TAIDE, cooperação público-privada para promover modelos de linguagem de grande escala com características taiwanesas](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — Apresentação de resultados em 3 de maio de 2024; o Llama 3-TAIDE-LX-8B-Chat-Alpha1 foi concluído quatro dias após o lançamento do Llama 3 e tornado público em 29 de abril.

[^17]: [NSTC: Sucesso de um ano do TAIDE, cooperação público-privada para promover modelos de linguagem de grande escala com características taiwanesas](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — Casos de aplicação listados na conferência de apresentação de resultados em 3 de maio de 2024: o sistema de recuperação de conhecimento agrícola da Universidade de Chung Hsing "Shennong TAIDE", o chatbot "Taiyu-English" da Universidade Nacional de Tainan para o ensino de taiwanês para alunos do ensino fundamental e médio, e o modelo de linguagem de grande escala TAIDE com interface de IA de voz para o dialeto Taike da Universidade Yang Ming Chiao Tung.

[^18]: [CIO Taiwan: Tour pelas empresas de segurança cibernética de Taiwan — AuY Intelligence](https://www.cio.com.tw/taiwanese-ahn-an-smart-technology/) — Detalhes sobre como a AuY Intelligence foi listada sete vezes pelo Gartner e passou três vezes nas avaliações do MITRE ATT&CK.

[^19]: [Site oficial da AuY Intelligence: O rei da segurança cibernética de IA estreia na Nasdaq Innovation Board! AuY Cyber lista hoje](https://www.cycraft.com/news/taiwans-first-ai-cybersecurity-stock-20260205) — Comunicado de imprensa sobre a listagem na Nasdaq Innovation Board em 5 de fevereiro de 2026.

[^20]: [NSTC: Estratégia de Pesquisa Científica de IA](https://www.nstc.gov.tw/folksonomy/detail/dbf8da09-22be-4ef1-8294-8832fc6e8a26?l=ch) — Estrutura de políticas, incluindo o orçamento de NT$40 bilhões para a primeira fase do Plano de Ação de IA de Taiwan e a construção da TWCC.

[^21]: [Semicondutores e Arena Tecnológica: Chen Liang-ji: NT$16 bilhões para impulsionar a IA em Taiwan — Visão Magazine, 2017](https://www.gvm.com.tw/article/39819) — O Ministro da Ciência e Tecnologia, Chen Liang-ji, declarou 2017 como o ano inaugural da IA e propôs a estratégia de "Pequena Nação de IA" em meados de agosto.

[^22]: [Legislativo aprova Lei Básica da Inteligência Artificial em terceira leitura, NSTC será a autoridade reguladora — TechNews, 23-12-2025](https://technews.tw/2025/12/23/artificial-intelligence-basic-law/) — A "Lei Básica da Inteligência Artificial" foi aprovada em terceira leitura pelo Legislativo em 23 de dezembro de 2025, com o NSTC como autoridade central supervisora.

[^N1]: [The Nobel Prize in Physics 2024 press release](https://www.nobelprize.org/prizes/physics/2024/press-release/) — Anúncio oficial da Real Academia Sueca de Ciências em 8 de outubro de 2024. Texto original: "The Royal Swedish Academy of Sciences has decided to award the Nobel Prize in Physics 2024 to John J. Hopfield and Geoffrey Hinton 'for foundational discoveries and inventions that enable machine learning with artificial neural networks.'" O prêmio é de 11 milhões de coroas suecas, divididos igualmente entre os dois.

[^N2]: [The Nobel Prize in Chemistry 2024 press release](https://www.nobelprize.org/prizes/chemistry/2024/press-release/) — Anunciado em 9 de outubro de 2024. O prêmio é de 11 milhões de coroas suecas, sendo metade para David Baker "for computational protein design" e a outra metade compartilhada por Demis Hassabis e John Jumper "for protein structure prediction".

[^N3]: [PNAS, 79(8), 2554-2558](https://www.pnas.org/doi/10.1073/pnas.79.8.2554) — Hopfield, J. J. (1982). "Neural networks and physical systems with emergent collective computational abilities."

[^N4]: [Nature, 323, 533-536](https://www.nature.com/articles/323533a0) — Rumelhart, D. E., Hinton, G. E., & Williams, R. J. (1986). "Learning representations by back-propagating errors."

[^N5]: [NeurIPS 2012 / NIPS Proceedings](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) — Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). "ImageNet Classification with Deep Convolutional Neural Networks."

[^N6]: [PanSci: Prêmio Nobel de Física 2024 — Hopfield e Hinton inauguraram a era do aprendizado de máquina com redes neurais artificiais](https://pansci.asia/archives/378242) — Parceiro de Curadoria de Conteúdo conforme MOU 2026-05-05. Abrange o contexto da proposta da Rede de Hopfield, a analogia com spin glass, o acúmulo de citações do artigo e as conexões matemáticas com o deep learning contemporâneo.

[^N7]: [The Guardian: Vencedor do Prêmio Nobel de Física 2024, John Hopfield, alerta sobre os perigos da IA](https://www.theguardian.com/science/2024/oct/08/nobel-prize-physics-2024-john-hopfield-geoffrey-hinton-ai-machine-learning) — Relato de uma entrevista telefônica sobre o Prêmio Nobel de Física de 2024; Hopfield e Hinton emitiram alertas sobre os riscos da IA no mesmo dia.

[^N8]: [Wikipedia: Geoffrey Hinton](https://en.wikipedia.org/wiki/Geoffrey_Hinton) — Hinton nasceu em Wimbledon, Londres, em 6 de dezembro de 1947; ele se juntou ao Google em 2013 após a aquisição da DNNresearch por US$ 44 milhões.

[^N9]: [BBC News: O 'padrinho' da IA, Geoffrey Hinton, alerta sobre perigos ao deixar o Google](https://www.bbc.com/news/world-us-canada-65452940) — Em 01/05/2023, após deixar o Google, Hinton expressou preocupações sobre os riscos da IA à BBC. O original cita: "Eu saí para poder falar sobre os perigos da IA sem considerar como isso impacta o Google" e "uma parte de mim agora se arrepende do trabalho da minha vida". Detalhes de uma entrevista simultânea do NYT também são citados nesta reportagem.

[^N10]: [Nature: Cientista de IA Geoffrey Hinton ganha o Prêmio Nobel de Física](https://www.nature.com/articles/d41586-024-03213-8) — Detalhes da Nature sobre a cerimônia de premiação do Nobel de Física de 2024 e uma entrevista telefônica com Hinton.

[^N11]: [Wikipedia: História econômica de Taiwan](https://en.wikipedia.org/wiki/Economic_history_of_Taiwan) — Dados do PIB de Taiwan em 1986; o Parque Científico de Hsinchu foi fundado em dezembro de 1980.

[^N12]: [Science, 181(4096), 223-230](https://www.science.org/doi/10.1126/science.181.4096.223) — Anfinsen, C. B. (1973). "Principles that govern the folding of protein chains."

[^N13]: [Nature: 'Isso mudará tudo': IA da DeepMind dá salto gigantesco na resolução de estruturas proteicas](https://www.nature.com/articles/d41586-020-03348-4) — Relato sobre os resultados do CASP14 publicados em 30 de novembro de 2020; a mediana de GDT do AlphaFold 2 foi de 92,4, e o organizador do CASP, John Moult, comentou que "de certa forma, o problema está resolvido".

[^N14]: [DeepMind: AlphaFold revela a estrutura do universo proteico](https://www.deepmind.com/blog/alphafold-reveals-the-structure-of-the-protein-universe) — Em 28 de julho de 2022, foi anunciado que o AlphaFold Protein Structure Database cobre 1 milhão de espécies e cerca de 200 milhões de estruturas de proteínas.

[^N15]: [Abramson, J., Adler, J., Dunger, J. et al. (2024). Accurate structure prediction of biomolecular interactions with AlphaFold 3. Nature 630, 493-500](https://www.nature.com/articles/s41586-024-07487-w) — Publicação do AlphaFold 3 em 8 de maio de 2024, expandindo para a previsão de complexos de proteínas com DNA / RNA / ligantes / íons.

[^N16]: [Wikipedia: Demis Hassabis](https://en.wikipedia.org/wiki/Demis_Hassabis) — Hassabis começou a jogar xadrez aos 4 anos; aos 17 (1994) desenvolveu o jogo "Theme Park" com Peter Molyneux; fundou a DeepMind em Londres em 2010, que foi adquirida pelo Google por cerca de £ 400 milhões em 2014.

[^N17]: [Centro de Pesquisa Genômica da Academia Sinica](https://www.genomics.sinica.edu.tw/) — Centro de pesquisa de estrutura de proteínas e moléculas de açúcar estabelecido durante a presidência de Weng Chi-hui (2006-2016).

[^N18]: [PanSci: Prêmio Nobel de Química 2024 — David Baker, Demis Hassabis e John Jumper resolvem o enigma do enovelamento de proteínas](https://pansci.asia/archives/378388) — Parceiro de Curadoria de Conteúdo conforme MOU 2026-05-05. Abrange a controvérsia do Nobel de Química sobre o AlphaFold e discussões sobre as fronteiras disciplinares entre biologia estrutural e química computacional.

[^N19]: [PanSci: AlphaFold 3 prevê interações entre proteínas e outras moléculas, elevando o nível do desenvolvimento de fármacos](https://pansci.asia/archives/377917) — Parceiro de Curadoria de Conteúdo conforme MOU 2026-05-05. Análise do impacto a jusante do AlphaFold 3 no desenvolvimento de medicamentos e engenharia enzimática.

[^N20]: [PanSci: O desafio do OI (Inteligência Orgânica) à IA — o tecido cerebral em placas de Petri pode substituir os chips de silício?](https://pansci.asia/archives/366027) — Parceiro de Curadoria de Conteúdo conforme MOU 2026-05-05. Pesquisa sobre cérebro artificial da equipe de Thomas Hartung na Johns Hopkins, como uma direção de computação alternativa além da rota da IA.
