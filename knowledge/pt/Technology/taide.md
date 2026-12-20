---
title: 'TAIDE: 7 bilhões de parâmetros contra 175 bilhões, por que Taiwan ainda precisa criar seus próprios modelos de linguagem?'
description: 'Em 14 de junho de 2023, o NSTC apresentou o TAIDE, o primeiro grande modelo de linguagem em chinês tradicional de Taiwan, baseado em um modelo de código aberto da Meta com apenas 7 bilhões de parâmetros; em abril de 2024, foram lançadas as versões comercial LX-7B e a acadêmica/de pesquisa LX-13B (sob licença). Treinado com textos locais devidamente licenciados, o modelo evoluiu para funções como busca agrícola, ensino de taiwanês, correção de redações e assistente de documentos oficiais, acumulando mais de 180 mil downloads, mas enfrentando as barreiras do poder computacional e da escassez de dados em chinês tradicional. A partir de 2025, o projeto passará para a gestão do National Center for High-performance Computing (NCHC), com uma estratégia que não busca mais o tamanho máximo, mas sim a construção de um corpus de IA soberana e implantação em dispositivos locais.'
date: 2026-12-12
category: 'Technology'
tags:
  [
    'TAIDE',
    'Grande Modelo de Linguagem',
    'Chinês Tradicional',
    'NSTC',
    'IA Soberana',
    'IA Generativa',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-12
lastHumanReview: false
difficulty: '中級'
readingTime: 8
curation: 'incubating'
rationale:
  why_this_hook: '「70 億對 1750 億」是最具體的落差，也是全篇錨點「選擇」的起點。'
  whats_excluded: '不寫聯發科 Breeze、台智雲、Project TAME 等其他繁中模型。'
  where_it_hedges: '經費有 2 億多元與 2 至 3 億元兩種說法，文中用 2 億多元。新模型預計 2026 年底前公布，截稿時尚未見公開釋出紀錄。人工智慧基本法三讀日期多數來源為 2025 年 12 月 23 日，個別來源作 12 月 24 日，文中用 12 月 23 日。'
  whos_pushing_back: '受訪的資深 AI 專家認為 2、3 億元太少，30 億元還差不多。iThome 指出 TAIDE 至今尚未看到實際應用案例。'
translatedFrom: 'Technology/TAIDE.md'
sourceCommitSha: 'a0c20e5cef'
sourceContentHash: 'sha256:68ab6c709395c55e'
sourceBodyHash: 'sha256:04e1789e671b6987'
translatedAt: '2026-12-18T17:39:03.103549+00:00'
---

# TAIDE: 70 bilhões de parâmetros contra 175 bilhões, por que Taiwan ainda faz seu próprio modelo de linguagem

> **Visão geral em 30 segundos:** Em 14 de junho de 2023, o Conselho Nacional de Ciência e Tecnologia apresentou o primeiro modelo de linguagem de grande escala em chinês tradicional de Taiwan, o TAIDE, com apenas 70 bilhões de parâmetros, contra 175 bilhões do ChatGPT. O TAIDE compete em pertencimento: treinado com dados em chinês tradicional legalmente licenciados em Taiwan, ele escreve o chinês que os taiwaneses usam, bloqueia perguntas que não deve responder. Três anos depois, ele cresceu para busca agrícola, ensino de taiwanês, avaliação de redações e assistente de documentos oficiais, com mais de 180 mil downloads, mas esbarrou em duas barreiras: poder computacional e dados. O TAIDE aposta em saber se, no futuro, quando os taiwaneses perguntarem algo a uma IA, terão sua própria escolha. [^1][^4]

## A demonstração de tradução na coletiva de imprensa

Em 14 de junho de 2023, o Conselho Nacional de Ciência e Tecnologia realizou a "Coletiva de imprensa sobre os resultados da primeira fase do projeto TAIDE", exibindo o modelo 7B do motor de diálogo de inteligência artificial confiável TAIDE. No vídeo de demonstração exibido na coletiva, o modelo traduziu o inglês "Taiwan's own Jay Chou" para "o cantor de Taiwan Jay Chou" (周杰倫), "K-Pop sensation BTS" para "o grupo musical masculino sul-coreano BTS", e ainda conseguiu recomendar cinco pontos turísticos imperdíveis de Taiwan em formato de carta. [^1][^5]

7B significa 7 bilhões de parâmetros. O ChatGPT na época usava o GPT-3.5 de 175 bilhões de parâmetros; o TAIDE tinha apenas um vigésimo quinto disso. O presidente do Conselho Nacional de Ciência e Tecnologia, Wu Cheng-chung (吳政忠), disse na coletiva que o TAIDE deve ter a cultura de Taiwan como base, incorporando a linguagem, os valores e os costumes únicos da região, para que o modelo compreenda e responda às necessidades dos usuários locais. [^1][^5]

Este modelo 7B é o primeiro modelo intermediário produzido pelo TAIDE, desenvolvido e ajustado por especialistas acadêmicos a partir do protótipo LLaMA de código aberto da Meta. Os quatro aspectos testados foram resumo automático, tradução de texto, escrita de cartas e escrita de artigos, com destaque para o processamento de chinês tradicional, mais estável e preciso. [^1][^8]

## Por que precisamos do nosso próprio modelo de linguagem

No final de 2022, o ChatGPT surgiu; meio ano depois, a Baidu da China anunciou o lançamento do chatbot em chinês Ernie Bot. Taiwan é um dos poucos países que usam chinês tradicional; a criação de seu próprio modelo de linguagem de grande escala em chinês tradicional tornou-se então uma pauta urgente. [^3]

A questão também envolve ponto de vista. Nos dados globais de treinamento de IA, o chinês é majoritariamente simplificado; a proporção de chinês tradicional é extremamente baixa, e as respostas dos modelos costumam trazer hábitos linguísticos e pressupostos de ponto de vista da China. A diretora-geral da Ernst & Young Advisory, Wan Yu-chun (萬幼筠), aponta que uma das características dos chatbots de IA é "sua natureza de invasão cultural ser muito forte". [^3][^13]

No final de janeiro de 2023, o professor do Departamento de Matemática Aplicada da Universidade Nacional Yang Ming Chiao Tung, Lee Yu-jie (李育杰), entregou ao presidente do Conselho Nacional de Ciência e Tecnologia, Wu Cheng-chung, a proposta de pesquisa para desenvolver um modelo de linguagem de grande escala de Taiwan. Wu Cheng-chung imediatamente alocou mais de NT$200 milhões do fundo de desenvolvimento científico e tecnológico interministerial do Conselho de Ciência e Tecnologia, com a missão de criar, até março de 2024, o motor de diálogo em chinês tradicional TAIDE e estabelecer um centro de avaliação de inteligência artificial. [^3]

Lee Yu-jie é o convocador-geral do projeto TAIDE; por trás dele há uma equipe interministerial e interinstitucional, com o Conselho Nacional de Ciência e Tecnologia como órgão orientador e o Instituto Nacional de Pesquisa Experimental (NARLabs) como órgão executor. [^16] O Centro Nacional de Rede de Alto Desempenho (NCHC) do NARLabs é responsável pela construção do novo supercomputador e da plataforma de serviços de aplicação; o Centro de Políticas Científicas e Tecnológicas fica encarregado de reunir e processar os dados de treinamento; o Ministério do Desenvolvimento Digital (moda) responde pelo ambiente de verificação e avaliação do modelo. A revista _CommonWealth_ contabilizou que o projeto reuniu pelo menos 16 unidades, incluindo NARLabs, moda, Academia Sinica e várias universidades. [^1][^2][^3]

## Quatro meses para补上 a aula de chinês

Lee Yu-jie descreve que o TAIDE, sobre o protótipo LLaMA, "ajudou ele a补上 a aula de chinês". O material didático para补课 foram 10.236 MB de dados fornecidos por 15 órgãos governamentais, dos quais mais de 70% vieram da rede de notícias em chinês da Agência Central de Notícias (CNA), que possui 4 milhões de notícias. Lee Yu-jie diz que a CNA tem poucos títulos sensacionalistas, por isso o tom do TAIDE é como o de um assistente profissional e rigoroso. [^3][^8]

A fonte de todo o material deve ser legalmente licenciada. O Conselho Nacional de Ciência e Tecnologia enfatiza que os dados textuais usados no treinamento do modelo foram todos obtidos com autorização legal, e isso é exatamente a origem do "confiável" no nome TAIDE. A equipe ainda expandiu caracteres e vocábulos do chinês tradicional, tornando o texto gerado mais fluido, preciso e com mais características de Taiwan. [^1][^7]

No entanto, o modelo 7B de junho de 2023 ainda não podia ser usado pela indústria. Lee Yu-jie admitiu na coletiva que, quando o texto é muito longo, o modelo não consegue resumir nem traduzir; seria preciso esperar o modelo grande de 13B para que a indústria pudesse usá-lo. A meta da próxima fase era exibir, até o final do ano, o modelo 13B e a capacidade de recusar gerar respostas inadequadas, como não responder como fabricar armas ou drogas. [^1][^8]

Lee Yu-jie pensava ainda mais longe. Ele disse que, se colocassem uma enciclopédia de fraudes no corpus, quando o público suspeitasse de estar diante de um golpe, pelo menos poderia perguntar ao TAIDE quais casos existem, lembrando que investimento sempre envolve risco. [^8]

## Colocar o modelo nas mãos de todos

Em 15 de abril de 2024, a equipe do TAIDE lançou oficialmente a versão comercial de código aberto do modelo TAIDE LX-7B; a versão para pesquisa acadêmica TAIDE LX-13B seria obtida mediante solicitação de autorização e assinatura de memorando de cooperação. Os dois modelos têm como base o Llama 2 da Meta, desenvolvidos mediante coleta e treinamento com textos em chinês tradicional e locais. [^2][^6]

Os modelos lançados reforçaram o treinamento em cinco grandes funções, incluindo resumo automático, escrita de cartas, escrita de artigos, tradução chinês-inglês e inglês-chinês, e desenvolveram capacidade de diálogo de múltiplas rodadas. O Conselho Nacional de Ciência e Tecnologia relatou ao Yuan Legislativo que o desempenho dos dois modelos nas cinco tarefas já se equipara ao do ChatGPT 3.5. [^2][^6]

Em menos de meia mês, o LX-7B já tinha mais de 6.000 downloads. Em 19 de abril, a Meta lançou publicamente o Llama 3; a equipe do TAIDE levou apenas 4 dias para completar o modelo Llama 3-TAIDE-LX-8B-Chat-Alpha1, lançado publicamente em 29 de abril. Em fevereiro de 2025, a equipe lançou novamente o modelo 8B baseado no Llama 3.1. [^2][^4]

Em 11 de dezembro de 2023, a ministra do Desenvolvimento Digital, Audrey Tang (唐鳳), revelou que usava diariamente, em seu computador pessoal, a versão de teste do TAIDE rodando e ajustada localmente para responder e-mails em chinês. Da versão 1 à versão 11, a usabilidade teve progresso evidente. Audrey Tang também enfatizou: "Eu confirmo cada caractere de cada e-mail que envio". [^9]

## Para onde o modelo foi

O design do TAIDE nunca foi o de fazer um chatbot que faz tudo. Lee Yu-jie explica que se pode entender o TAIDE como um modelo preliminar que fala chinês tradicional; cada unidade o leva de volta e, conforme sua necessidade, o ajusta para virar uma ferramenta especializada em determinado domínio; no processo, os dados gerados ficam apenas no hardware de cada um, sem serem devolvidos a grandes empresas como a OpenAI. [^3]

O "Shennong TAIDE" da Universidade Nacional Chung Hsing é um dos primeiros exemplos. O professor associado do Departamento de Engenharia da Informação, Fan Yao-chung (范耀中), liderou estudantes na criação de um sistema de busca de conhecimento agrícola; em dezembro de 2023, trocaram o motor do ChatGPT pelo TAIDE. Embora a introdução do TAIDE exija algumas horas de treinamento, diferentemente do ChatGPT que já roda na hora, a precisão do chinês do sistema melhorou visivelmente. Fan Yao-chung fez as contas: antes, cada pergunta-resposta no Shennong GPT custava cerca de NT$1 a NT$2 à OpenAI; depois de mudar para o TAIDE, o custo passou a ser apenas a conta de luz de dois computadores do laboratório. [^3]

A equipe da Universidade Nacional de Tainan usou o TAIDE para criar um robô de diálogo em taiwanês, ensinando taiwanês a alunos do ensino fundamental e médio. Em outubro de 2024, a Universidade Nacional de Tainan e a Ubitus lançaram em parceria o robô bilíngue de aprendizado conjunto taiwanês-inglês "TaiYingHui", transformando o TAIDE em ferramenta de aprendizado bilíngue e preservação da cultura de Taiwan. A Universidade Nacional Yang Ming Chiao Tung treinou versões do modelo TAIDE em taiwanês e hakka, adicionando interface de IA de voz, dando ao computador capacidade de ouvir, falar, ler e escrever em mandarim, taiwanês, hakka e inglês. [^2][^12]

A equipe do professor Wu Chun-hsing (吳俊興) da Universidade Nacional de Kaohsiung desenvolveu a plataforma de aplicação de IA generativa de código aberto Kuwa GenAI OS, com o modelo TAIDE pré-carregado, permitindo que desenvolvedores combinem e conectem funções periféricas de forma flexível, e usuários interajam com o modelo através de uma interface web simples. A Academia Sinica usa o TAIDE para responder a perguntas administrativas frequentes; empresas privadas o usam para atendimento inteligente ao cliente. [^2][^7]

O ambiente educacional também tem espaço para o TAIDE. O projeto Write AI, liderado pelo professor Tsai Tsung-han (蔡宗翰) da Universidade Nacional Central, baseado no projeto TAIDE do Conselho Nacional de Ciência e Tecnologia, coletou milhares de amostras padrão de correção do Centro de Exames de Admissão Universitária, expandindo para centenas de milhares de amostras de treinamento, criando um modelo de IA dedicado à educação de Taiwan. O tempo de avaliação de redações caiu de 7 minutos para 15 segundos, devolvendo aos professores o tempo para o ensino personalizado. [^10]

Em dezembro de 2023, o Centro de Avaliação de Inteligência Artificial de Taiwan, sob o Ministério do Desenvolvimento Digital, foi oficialmente inaugurado; o TAIDE foi o primeiro modelo de linguagem de grande escala a passar pela inspeção. [^3]

## As duas barreiras: poder computacional e dados

A primeira barreira do TAIDE é o poder computacional. No início do desenvolvimento do modelo, usou-se o Taiwan杉 2 (Taiwania 2); depois, a equipe adquiriu 9 servidores DGX H100, com 72 GPUs e 4,8 PF de poder computacional dedicados ao desenvolvimento do modelo TAIDE. A partir de 2025, o Centro Nacional de Rede de Alto Desempenho assumiu o projeto TAIDE, por quatro anos, com orçamento de NT$140 milhões no primeiro ano; mas os 9 servidores H100 passaram de poder computacional dedicado a poder computacional compartilhado maior, e o projeto TAIDE terá que compartilhar poder computacional com outros projetos de pesquisa, podendo dispor de menos recursos que antes. [^4]

A segunda barreira são os dados. Obter autorização para dados em chinês tradicional não é fácil, dificultando a coleta de grandes volumes de dados para treinamento; até hoje o TAIDE não lançou versão com maior escala de parâmetros. O vice-reitor da Faculdade de Informática da Universidade Nacional Yang Ming Chiao Tung, Wu Yi-cheng (吳毅成), admite francamente que o desenvolvimento de Taiwan na área de IA, seja em hardware, experiência ou verbas, "falta quase tudo". [^3][^4]

A estratégia também mudou. O TAIDE passou de lançar pioneiramente modelo de linguagem localizado em chinês tradicional, para, em 2025, reduzir a frequência de atualizações, optando por lançar novos modelos apenas em versões de código aberto com características importantes, treinando simultaneamente com dados de valores diversos, enfatizando a característica de conformidade com os valores diversos locais de Taiwan. No país, equipes como a da MediaTek e da Taiwan AI Cloud já lançaram modelos em chinês tradicional; modelos internacionais de código aberto também não param de melhorar no processamento de chinês tradicional; o TAIDE não busca mais ser o mais rápido, mas ser diferente. [^4]

> **📝 Nota do curador:** Não use a contagem de parâmetros para julgar o TAIDE. A diferença entre 7B e 175B é uma diferença de orçamento, não de capacidade. Um especialista sênior em IA afirmou diretamente: se for feito com força nacional, investir dois, três bilhões ainda é pouco; NT$3 bilhões seria mais ou menos. Desde o início, o objetivo do TAIDE é fazer o modelo que melhor entende Taiwan, não o maior: modelo pequeno, tarefas específicas, dados que não saem do país — esses três pontos somados é que são seu desenho.

## A próxima estação da IA soberana

O próximo passo do TAIDE já ultrapassa o próprio modelo. O Ministério do Desenvolvimento Digital está construindo o corpus de treinamento de IA soberana de Taiwan, com corpus de alta qualidade, em chinês tradicional, com ponto de vista de Taiwan, para uso no desenvolvimento de modelos nacionais, e espera que seja adotado por modelos internacionais de código aberto. O Ministério também está preparando o projeto de lei para promover a inovação e o desenvolvimento do uso de dados, incentivando órgãos públicos a abrir dados para pesquisa de IA. [^4]

A legislação também saiu do papel e virou lei. O projeto de Lei Básica de Inteligência Artificial elaborado pelo Conselho Nacional de Ciência e Tecnologia revela 7 grandes princípios básicos: desenvolvimento sustentável, autonomia humana, proteção da privacidade, segurança da informação e segurança, transparência e explicabilidade, equidade e não discriminação, e prestação de contas. Em 23 de dezembro de 2025, o Yuan Legislativo aprovou em terceira leitura a Lei Básica de Inteligência Artificial; em 14 de janeiro de 2026, foi promulgada e entrou em vigor, com 20 artigos no total, sendo o Conselho Nacional de Ciência e Tecnologia a autoridade central competente. [^4][^15]

Em 27 de outubro de 2026, o presidente do Conselho Nacional de Ciência e Tecnologia, Wu Cheng-wen (吳誠文), disse no Yuan Legislativo que o TAIDE já teve desenvolvimento adicional, incluindo novos modelos de linguagem e de comportamento, com previsão de divulgação até o final do ano, e serão abertos para uso civil. O Ministério do Desenvolvimento Digital simultaneamente constrói rapidamente um corpus de IA soberana autônomo, centrado em chinês tradicional e cultura própria. [^14]

O _Nikkei Asia_ de julho de 2026 noticiou que Taiwan acelera o desenvolvimento de seus próprios modelos de IA generativa, com o objetivo de preservar línguas e culturas locais, reduzindo a dependência de sistemas de IA estrangeiros. A reportagem aponta que o TAIDE foi treinado com dados locais de Taiwan combinados a modelos base de código aberto como o Gemma do Google. A pesquisadora associada do Instituto de Ciência da Informação da Academia Sinica, Huang Han-hsuan (黃瀚萱), chamou o TAIDE de "fortaleza digital", que pode proteger a língua, a história e a autonomia social de Taiwan. Ela disse que, se não desenvolver capacidade local de IA, equivale a entregar o "cérebro" da sociedade para fora. [^13]

Em maio de 2025, o modelo TAIDE entrou no Qualcomm AI Hub; a equipe do professor Tsai Tsung-han da Universidade Nacional Central otimizou e implantou o Llama3-TAIDE-LX-8B nas plataformas Snapdragon X Elite e Snapdragon 8 Elite, com tempo de resposta do primeiro token medido entre 0,21 e 6,77 segundos, e saída de 10 tokens por segundo. O TAIDE saiu de um projeto governamental e entrou no dispositivo, começando a ter uma segunda via. [^11]

> **✦** "Talvez não possamos competir de imediato com os grandes motores, mas, tendo nosso próprio motor de diálogo, pelo menos todos têm uma escolha." — Lee Yu-jie, convocador-geral do projeto TAIDE [^3]

O TAIDE caminhou do modelo 7B de junho de 2023 até hoje; os parâmetros não alcançaram o ChatGPT, as aplicações ainda não floresceram por toda parte. Mas deixou três coisas: um modelo base em chinês tradicional lançado em código aberto, uma leva de talentos de IA de Taiwan treinados, e uma proposição que pode ser verificada. Wu Yi-cheng diz que, depois de rodar um ciclo, o significado mais importante do projeto para Taiwan é elevar o ambiente de cultivo de IA a outro patamar. A aposta do TAIDE nunca foi nos parâmetros, mas na escolha. Quando os taiwaneses no futuro perguntarem algo a uma IA, haverá ou não uma opção que responda com a língua de Taiwan, os dados de Taiwan, os valores de Taiwan. [^3][^4]

## Leituras complementares

- [Desenvolvimento de inteligência artificial de Taiwan e estratégia futura: o bilhete de entrada do hardware está na mão, onde é a próxima batalha](/pt/technology/artificial-intelligence-development-strategy) — O lugar do TAIDE na estratégia geral de IA de Taiwan.
- [Laboratório de Inteligência Artificial de Taiwan (Taiwan AI Labs)](/pt/technology/taiwan-ai-labs) — Instituição de pesquisa de IA sem fins lucrativos fundada por Ethan Tu (杜奕瑾), outra via de modelo em chinês tradicional construída pela sociedade civil.
- [Indústria de semicondutores](/pt/technology/taiwan-semiconductor-industry) — A base de poder computacional e chips por trás do TAIDE.
- [IA generativa e a guerra de informação de Taiwan](/pt/society/generative-ai-and-taiwan-information-warfare) — Outro lado da IA generativa no ambiente de informação de Taiwan.
- [Site oficial do TAIDE](https://taide.tw/) — Download do modelo e histórico do projeto.

## Referências

[^1]: [Conselho Nacional de Ciência e Tecnologia: Resultados iniciais do motor de diálogo TAIDE apresentados, governo, indústria e academia reunidos para testemunhar](https://www.nstc.gov.tw/folksonomy/detail/f094b57a-204e-4114-99d3-a9412ae42d7a?l=ch) — Coletiva de resultados da primeira fase em 14 de junho de 2023, modelo 7B, quatro capacidades e divisão de trabalho interministerial.

[^2]: [Conselho Nacional de Ciência e Tecnologia: TAIDE tem resultados em um ano, cooperação público-privada impulsiona conjuntamente modelo de linguagem de grande escala com características de Taiwan](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — Coletiva de resultados em 3 de maio de 2024, LX-7B e LX-13B, 6.000 downloads, lançamento do Llama 3 em quatro dias e aplicações diversas.

[^3]: [Revista CommonWealth: "Prevenir invasão cultural da IA chinesa" — o primeiro modelo de linguagem de grande escala em chinês tradicional de Taiwan, o TAIDE, o que ele faz?](https://www.cw.com.tw/article/5129076) — Invasão cultural, orçamento de mais de NT$200 milhões, corpus de 4 milhões de notícias da CNA, Shennong TAIDE e avaliações de especialistas.

[^4]: [iThome: De modelo soberano, para expansão de poder computacional público e corpus em chinês tradicional — o próximo passo da estratégia de IA soberana de Taiwan](https://www.ithome.com.tw/news/168121) — Orçamento de NT$200 milhões, 9 servidores H100, 180 mil downloads, mudança de estratégia e corpus soberano.

[^5]: [TechNews: Motor de diálogo de IA versão Taiwan lança modelo grande no final do ano, base para desenvolvimento de versão comercial](https://technews.tw/2023/06/15/taide/) — Demonstração de tradução na coletiva, orçamento de NT$200 a NT$300 milhões e comparação de parâmetros 175B contra 7B.

[^6]: [Yuan Legislativo, Comissão de Educação e Cultura: Situação atual e direções futuras do impulso à inteligência artificial (IA)](https://ppg.ly.gov.tw/ppg/SittingAttachment/download/2024053057/63610342094002090002.pdf) — Conselho Nacional de Ciência e Tecnologia relata progresso do TAIDE ao Yuan Legislativo, cinco tarefas equiparadas ao ChatGPT 3.5, forma de autorização do 13B para pesquisa e planejamento futuro de versão dedicada.

[^7]: [iThome: Conselho Nacional de Ciência e Tecnologia lança modelo de linguagem em chinês tradicional TAIDE-LX-7B!](https://www.ithome.com.tw/news/162312) — Lançamento do LX-7B em 15 de abril de 2024, textos com autorização legal, plataforma Kuwa e casos de aplicação em vários domínios.

[^8]: [Rádio Central de Radiodifusão: Motor de diálogo de IA confiável versão Taiwan mostra resultados iniciais — traduz, escreve cartas, resumo automático](https://www.rti.org.tw/news?uid=3&pid=59096) — Lee Yu-jie "补上 aula de chinês", 7B ainda não serve para indústria e ideia da enciclopédia de fraudes.

[^9]: [Agência Central de Notícias: Audrey Tang: Motor de IA TAIDE versão de teste 11 — alta usabilidade para escrita de cartas](https://www.cna.com.tw/news/aipl/202312110153.aspx) — 11 de dezembro de 2023, Audrey Tang usa versão de teste do TAIDE para escrever cartas, da versão 1 à versão 11.

[^10]: [Cidade do Futuro @ CommonWealth: Do TAIDE ao Write AI: avaliação de redações de 7 minutos para 15 segundos, libertando professores para ensino personalizado](https://futurecity.cw.com.tw/article/3860) — Tsai Tsung-han fala sobre EDU TAIDE e Write AI, dados do Centro de Exames e equipe do modelo.

[^11]: [Qualcomm: Modelos TAIDE adicionados ao Qualcomm AI Hub](https://www.qualcomm.com/developer/blog/2025/05/taide-model-on-qualcomm-ai-hub) — TAIDE entra no Qualcomm AI Hub, equipe da Universidade Nacional Central otimiza, resultados medidos em plataformas Snapdragon.

[^12]: [Ubitus: Ubitus e Universidade Nacional de Tainan lançam robô virtual TAIDE TaiYingHui](https://ubitus.ai/taide/) — Lançamento em outubro de 2024 do robô de aprendizado conjunto taiwanês-inglês TaiYingHui.

[^13]: [Taiwan News: Taiwan desenvolve modelo de IA para proteger língua e cultura](https://www.taiwannews.com.tw/news/6402476) — Reportagem do Nikkei Asia sobre TAIDE como fortaleza digital, Huang Han-hsuan fala do "cérebro" da sociedade e modelo base Gemma.

[^14]: [Agência Central de Notícias: Conselho Nacional de Ciência e Tecnologia: TAIDE já desenvolveu mais — novos modelos serão divulgados antes do final do ano](https://www.cna.com.tw/news/aipl/202610270268.aspx) — 27 de outubro de 2026, Wu Cheng-wen anuncia novos modelos de linguagem e comportamento até o final do ano, abertos para uso civil.

[^15]: [AI Policy Tracker: Lei Básica de IA de Taiwan é promulgada e entra em vigor](https://aipolicytracker.org/changes/2026-01-14-taiwan-ai-basic-act-promulgated) — Lei Básica de Inteligência Artificial aprovada em terceira leitura em 23 de dezembro de 2025, promulgada em 14 de janeiro de 2026, Conselho Nacional de Ciência e Tecnologia como autoridade central competente.

[^16]: [Site oficial do TAIDE](https://taide.stpi.niar.org.tw/) — Órgão orientador: Conselho Nacional de Ciência e Tecnologia; órgão executor: Instituto Nacional de Pesquisa Experimental; projeto iniciado em 27 de abril de 2023.
