---
title: 'Taihu: Primeiro busca em fontes históricas, depois responde a questões humanísticas sobre Taiwan'
description: 'Em 9 de dezembro de 2026, uma equipe interuniversitária da Universidade Nacional de Taiwan apresentou o sistema Taihu. Liderado por Su-Ling Yeh, o projeto reuniu pesquisadores da Universidade Nacional de Taiwan, da Universidade Central das Filipinas e da Universidade Normal de Taiwan, após cerca de três anos de desenvolvimento. O sistema conecta dezesseis bases de dados humanísticos licenciados para utilizar a Geração Aumentada de Recuperação (RAG), buscando primeiro documentos originais para depois organizar respostas com fontes citadas e verificação frase a frase, garantindo que cada resposta possa ser rastreada até o material histórico. A equipe também planeja colaborar com o Museu Nacional de História de Taiwan para integrar tecnologias de geração de conhecimento ao Banco de Memória Cultural Nacional, com previsão de que a operação seja transferida para o Museu do Centenário da Universidade Nacional de Taiwan em 2028.'
date: 2026-12-10
category: 'Technology'
tags:
  [
    'Inteligência Artificial',
    'Humanidades Digitais',
    'Pesquisa Histórica',
    'Geração Aumentada de Recuperação',
    'Humanidades de Taiwan',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-10
lastHumanReview: false
readingTime: 6
curation: 'incubating'
curationReason: 'unverified'
rationale:
  why_this_hook: '從「先找史料，再回答」切入，因為臺鵠的差異在可追溯的檢索流程，而不只是使用了生成式 AI。'
  whats_excluded: '不把臺鵠寫成台灣史百科全書，也不把它與通用聊天機器人做性能排名；前者超出單篇篇幅，後者缺乏同條件評測資料。'
  where_it_hedges: '涉及未來功能、資料庫擴充與 2028 年營運時使用「規劃」「預計」；涉及回答正確性時區分來源標示、查核功能與人文判讀。'
  whos_pushing_back: '研究者可能質疑對話介面會掩蓋史料脈絡，AI 使用者可能把引用誤認成正確保證。文章以原始資料回看、逐句查核、授權邊界與語意歧義回應這兩種疑慮。'
translatedFrom: 'Technology/TAIHU.md'
sourceCommitSha: 'a0c20e5cef'
sourceContentHash: 'sha256:75c84e95bb4ba2b1'
sourceBodyHash: 'sha256:080d3b2b10ae6772'
translatedAt: '2026-12-18T14:37:43.950744+00:00'
---

> **Resumo em 30 segundos:** O TAIHU é um sistema de exploração do conhecimento humanístico de Taiwan, desenvolvido por uma equipe interuniversitária da Universidade Nacional de Taiwan. Ele conecta documentos históricos dispersos em instituições de preservação a uma interface de diálogo, permitindo que os usuários façam perguntas em linguagem natural e recebam respostas organizadas pela tecnologia de Geração Aumentada de Recuperação (RAG). Cada parágrafo da resposta indica sua fonte, permitindo verificar se o conteúdo possui suporte documental. [^1] [^2]

## Uma pergunta, entrando primeiro em dezesseis bases de dados

Em 9 de dezembro de 2026, a Universidade Nacional de Taiwan (NTU) lançou publicamente o sistema TAIHU. O projeto é liderado pela professora Yeh Su-ling (葉素玲), do Departamento de Psicologia da NTU e decana da Faculdade de Ciências da NTU, reunindo pesquisadores de humanidades, inteligência artificial e psicologia da NTU, da Universidade Central (NCU) e da Universidade Normal de Taiwan (NTNU). [^8] [^10]

O nome em inglês do "TAIHU" é _TAIwan HUmanities Conversational AI Knowledge Discovery System_. O nome em chinês utiliza o caractere 鵠 (gǔ), derivado de "Honghu" (grande cisne), fazendo referência ao provérbio "Como pode um pardal conhecer as ambições de um grande cisne?", e descreve claramente o trabalho do sistema: partir de perguntas cotidianas para buscar o conhecimento profundo das humanidades de Taiwan. [^1] [^4]

Motores de busca comuns levam os usuários a páginas de resultados. O TAIHU visa resolver outro desafio: os dados históricos de Taiwan estão dispersos em diferentes instituições, com formatos de dados, interfaces de busca e barreiras de acesso distintos. O usuário pode perguntar sobre nomes de lugares, pessoas ou eventos em uma única interface de diálogo e retornar aos dados originais para verificar o contexto. [^1] [^5]

> 📝 **Nota do Curador:** O aspecto mais interessante do TAIHU é como ele traz a IA — que busca "responder como um humano" — de volta ao hábito da pesquisa humanística de perguntar "onde está a evidência".

Atualmente, as colaborações públicas incluem o _Boletim da Assembleia Legislativa de Taiwan_, _Arquivos Administrativos de Taiwan durante as Dinastias Ming e Qing_, o jornal _Hanwen Taiwan Rixinbao_, os _Diários de Zeelandia_, o _National Digital Memory Bank_ e o _Serviço de Informação de Nomes Geográficos_, entre outros. A página oficial de conjuntos de dados também lista registros locais de Taiwan, arquivos de Tamsui-Xinzhuang, a enciclopédia dos arquivos do Governo-Geral de Taiwan, impressões de estelas antigas de Taiwan e o dicionário de artefatos folclóricos de Taiwan. [^6]

Segundo o _Taipei Times_, a equipe afirmou que o sistema integra 16 bases de dados licenciadas, sendo que parte desses registros históricos é difícil de encontrar por meio de buscas comuns na internet. Os dados abrangem os períodos da ocupação holandesa, do Reino de Tungning, da Dinastia Qing, da ocupação japonesa e da sociedade pós-guerra. [^4]

## "Primeiro recuperar, depois responder" é o seu núcleo

O TAIHU utiliza a Geração Aumentada de Recuperação (_retrieval-augmented generation_, RAG). Após o usuário enviar uma pergunta, o sistema primeiro identifica os textos relevantes nos dados humanísticos designados e, em seguida, entrega esses resultados ao modelo de linguagem para organizar a resposta. Essa sequência difere daquela que depende apenas da memória do modelo para gerar respostas. [^1] [^2]

As respostas indicam a fonte ao lado de cada parágrafo. O usuário pode visualizar os dados originais, ler o texto completo ou solicitar que o sistema realize uma verificação adicional. A função de verificação indica frase por frase se o conteúdo possui suporte documental, exibindo as fontes correspondentes e o processo de raciocínio. [^1]

O usuário pode especificar o conjunto de dados que deseja consultar; quando não especificado, o sistema seleciona automaticamente fontes relevantes entre 17 conjuntos de dados. Embora a mídia reporte 16 bases de dados licenciadas, a página de introdução do sistema menciona 17 conjuntos — os dois números provêm de páginas diferentes. A explicação oficial indica que o sistema também pode incluir buscas na internet, mas o escopo é limitado a sites acadêmicos, governamentais, de notícias e de história de Taiwan devidamente filtrados. [^1]

Após concluir a resposta, o TAIHU pode organizar o conteúdo em um mapa mental, ajudando o usuário a visualizar as relações entre pessoas, eventos e locais. O sistema também sugere perguntas complementares, transformando uma consulta única no ponto de partida para a próxima questão de pesquisa. [^1] [^2]

O usuário ainda precisa retornar aos documentos históricos para a leitura propriamente dita. O TAIHU reduz o tempo gasto na primeira rodada de busca por dados, permitindo que o usuário forme um esboço do tema antes de retornar aos documentos originais para uma leitura detalhada. Publicações do Conselho Nacional de Ciência e Tecnologia (NSTC) também posicionam o TAIHU como uma ferramenta auxiliar para as etapas iniciais da pesquisa: pesquisadores podem primeiro compreender o contexto para depois realizar leituras minuciosas em cada base de dados. [^2]

## Três anos de desenvolvimento: transformando busca profissional em perguntas cotidianas

Segundo o _United Daily News_, o TAIHU passou por cerca de três anos de desenvolvimento. A equipe trabalhou desde a organização de bases de dados humanísticos e design de recuperação até a integração de modelos de linguagem e estudos de experiência do usuário, transformando gradualmente o processo de busca de dados — familiar aos pesquisadores — em uma interface de diálogo acessível ao público geral. [^10]

As perguntas demonstradas na coletiva de lançamento foram muito cotidianas: "De onde vem o nome deste lugar?" ou "Quando foi a primeira vez que os taiwaneses celebraram o Natal?". Esse tipo de pergunta não exige que o usuário conheça o nome da base de dados ou precise adivinhar a classificação dos arquivos. O sistema primeiro compreende a pergunta e depois busca os registros históricos relevantes nos dados licenciados. [^10]

Essa transição mudou o ponto de entrada, mas não alterou o status dos documentos históricos. Segundo a _Central News Agency_ (CNA), o TAIHU utiliza os dados originais recuperados como base para a resposta e emprega mecanismos de citação frase por frase e verificação, permitindo que o usuário distinga entre "o que o sistema organizou" e "o que o documento realmente diz". [^8]

As reportagens da _Radio Taiwan International_ (RTI) e do _United Daily News_ descrevem o sistema como algo onde se pode "perguntar e também verificar": a primeira parte reduz a barreira de acesso, enquanto a segunda preserva o caminho de rastreabilidade necessário para a pesquisa humanística. [^10] [^11]

## Por que criar uma IA para as humanidades de Taiwan?

Em entrevista à _Radio Taiwan International_, Yeh Su-ling apontou que IAs genéricas costumam dar respostas generalistas, mas para compreender a história e a cultura de Taiwan, é necessário o contexto local. Ela acredita que a linguagem não apenas transmite mensagens, mas também carrega profundos valores culturais. [^11]

Esse julgamento explica por que o TAIHU não considera "ter mais dados" como seu único objetivo. A época, o regime político, a língua e o propósito da compilação dos registros históricos variam. Um mesmo nome de lugar pode ter grafias diferentes em períodos distintos, e uma mesma palavra pode mudar de significado dependendo do contexto textual. Colocar esses materiais em uma única caixa de busca ainda exige que pesquisadores humanísticos e engenheiros de IA trabalhem juntos para lidar com ambiguidades. [^2] [^11]

A _CNA_ e o _Liberty Times_ descrevem o TAIHU como um resultado de pesquisa e desenvolvimento do NSTC. A colaboração interuniversitária envolve a NTU, a NCU e a NTNU, com membros das áreas de psicologia, engenharia elétrica e informática, história e humanidades digitais. [^8] [^9]

Os conjuntos de dados listados oficialmente pelo TAIHU conectam-se a instituições como o Museu Nacional de História de Taiwan, o Arquivo de Documentos de Taiwan do Palácio Nacional, o Centro de Pesquisa em Humanidades Digitais da NTU, o Departamento de Gestão de Patrimônio Cultural de Tainan, o Departamento de Terras do Ministério do Interior e a Biblioteca da NTU. Cada uma dessas instituições detém diferentes tipos de arquivos, jornais, nomes geográficos ou memórias culturais; somente assim o sistema pode processar questões que cruzam diversos acervos em um único diálogo. [^6]

## O valor dos dados humanísticos começa após a citação

O TAIHU recebeu o Prêmio de Tecnologia do Futuro na Exposição de Tecnologia Inovadora de Taiwan de 2025 e foi exibido publicamente pela primeira vez em outubro do mesmo ano. Publicações do NSTC indicam que a avaliação considerou não apenas a inovação tecnológica, mas também o potencial de aplicação e o impacto cultural dos resultados. [^2] [^3]

As perguntas demonstradas na exposição também pertencem ao uso cultural cotidiano. Usuários podem perguntar sobre a origem de nomes de lugares ou sobre a vida durante o período da ocupação japonesa, bem como buscar cenários históricos para romances ou materiais com imagens taiwanesas para composições musicais. Se a resposta vier acompanhada do texto original, os criadores podem verificar o contexto ao buscarem inspiração. [^2]

O cenário educacional também depende dessa sequência. Professores podem permitir que alunos usem o TAIHU para pesquisar mudanças em nomes geográficos e, em seguida, retornem aos dados originais para ler o documento completo. Os alunos praticam simultaneamente a formulação de perguntas, a leitura de fontes históricas e o julgamento de se um conteúdo gerado possui evidências. [^2]

> 📝 **A verdadeira barreira:** A IA organiza os registros históricos em frases de fácil acesso, mas não pode realizar a interpretação histórica no lugar do usuário. A citação permite que a resposta seja questionada; ela não deve omitir o próprio ato de questionar.

## Ele reduz o risco de alucinação, mas não elimina a responsabilidade da pesquisa

O mecanismo de verificação do TAIHU é uma resposta direta ao problema das alucinações em IAs generativas. A equipe explica em publicações do NSTC que o sistema indica as fontes documentais e os trechos necessários, comparando a resposta, a resposta padrão e os documentos relevantes por meio de métricas de avaliação para verificar se as citações são apropriadas. [^2]

Esse design torna os erros mais fáceis de serem detectados, mas "ter uma citação" não significa automaticamente que a "explicação está correta". Uma mesma palavra pode apontar para coisas diferentes em épocas distintas, e o vocabulário de textos históricos pode diferir do uso atual. Por isso, a equipe precisa lidar continuamente com julgamentos semânticos, ambiguidades lexicais e variações da linguagem histórica. [^2]

Uma demonstração reportada pela _PTS News_ foi sobre "como os mercados noturnos de Taiwan se formaram". Após o sistema gerar a resposta, o usuário pode ativar a "verificação de fonte" para ver se os documentos encontrados são suficientes para sustentar a resposta. Esse processo separa o "encontrar o material" do "julgar se o material sustenta a afirmação" em duas etapas. [^13]

Em uma entrevista ao professor Tsai Tsung-han (蔡宗翰), do Departamento de Ciência da Computação da NCU, para a _Future City_, o TAIHU foi inserido na discussão sobre "_benchmarks_ locais". Ele apontou que arquivos das dinastias Ming e Qing, o _Boletim da Assembleia Legislativa de Taiwan_ e os _Diários de Zeelandia_ podem ser usados para testar se o modelo encontra evidências corretas, em vez de apenas observar se a resposta é fluida. Este é outro ângulo pelo qual a equipe transformou a avaliação do conhecimento humanístico em uma funcionalidade do sistema. [^12]

O TAIHU também não está treinando um novo Grande Modelo de Linguagem (LLM) do zero. As perguntas frequentes oficiais explicam que o sistema utiliza principalmente RAG, engenharia de _prompt_, recuperação de dados e design de sistema para fortalecer a aplicação de modelos existentes no campo das humanidades de Taiwan. [^7]

Publicações do NSTC esclarecem ainda que os dados de colaboração são incluídos após a obtenção de licenças, sendo o uso focado em consulta e citação de conteúdo, não sendo utilizados para o retreinamento dos modelos. Esse arranjo trata dois problemas separadamente: como o modelo gera frases e se os dados de acervo podem ser usados de forma legal e rastreável. [^2]

A questão multilingue é outro desafio ainda não totalmente resolvido. O _Taipei Times_ relatou que perguntas em inglês para recuperar documentos históricos em chinês, bem como a tradução das respostas para o inglês, podem envolver questões de precisão terminológica e contexto histórico. Este é mais um ponto onde os dados humanísticos não podem ser tratados apenas por conversão linguística. [^4]

Atualmente, o TAIHU também está expandindo seus cenários de uso para dispositivos móveis e serviços culturais públicos. A _CNA_, o _Liberty Times_ e a _RTI_ reportaram que, além da versão web, o sistema oferece um assistente no LINE, permitindo que usuários consultem a história local. A NTU também planeja colaborar com o Museu Nacional de História de Taiwan para integrar a tecnologia de geração de conhecimento ao site do _National Digital Memory Bank_. [^8] [^9] [^11]

A equipe disse ao _Taipei Times_ que, no futuro, o sistema poderá incluir saída de voz em dialeto taiwanês (Hokkien), e a capacidade multilíngue será considerada conforme a demanda. Consultas e traduções entre idiomas ainda exigem o tratamento de termos históricos e contextos culturais. [^4]

A NTU planeja que, na celebração do centenário da universidade em 2028, o Museu do Centenário da NTU assuma a operação. A equipe também afirmou que continuará expandindo os bancos de dados e colaborando com mais instituições culturais. Este cronograma move o TAIHU de uma demonstração de pesquisa pontual para um sistema que exige manutenção de longo prazo de licenças de dados, qualidade de recuperação e serviço público. [^8] [^10]

O significado do TAIHU reside, portanto, em uma mudança muito concreta: os registros históricos de Taiwan podem primeiro ser perguntados, para depois serem vistos. A interface de diálogo aproxima mais pessoas dos acervos, enquanto as citações parágrafo por parágrafo empurram o leitor de volta ao próprio documento. O destino final da resposta continua sendo aquele registro histórico.

## Como uma pergunta se torna uma resposta rastreável

O fluxo de uso do TAIHU pode ser dividido em várias ações contínuas. O usuário primeiro faz uma pergunta em linguagem cotidiana; o sistema identifica o tempo, as pessoas, os lugares ou eventos envolvidos e busca textos relevantes nos conjuntos de dados disponíveis. O modelo de linguagem não recebe uma pergunta vazia, mas sim fragmentos documentais organizados pela recuperação. [^1] [^2]

Em seguida, o modelo organiza os fragmentos em uma resposta mais fácil de ler. As indicações de fonte ao lado da resposta informam ao usuário de onde veio cada trecho. Se a pergunta envolver múltiplos tempos ou locais, o mapa mental pode organizar as relações na resposta, mas ele continua sendo uma ferramenta de leitura e não substitui o contexto dos dados originais. [^1]

Por fim, ocorre a verificação. O usuário pode solicitar que o sistema revise a resposta frase por frase para verificar se uma determinada afirmação encontra suporte nos documentos recuperados. Este passo é crucial, pois "recuperar um texto relevante" e "este texto ser suficiente para sustentar uma afirmação completa" não são a mesma coisa. A _PTS News_ também lista a função de verificação de fonte como uma característica do sistema. [^2] [^13]

Esse fluxo oferece ao usuário três pontos de parada para checagem: se a pergunta foi clara, se o material encontrado pelo sistema é realmente relevante e se a resposta gerada extrapolou o que o material pode sustentar. Para pesquisadores, isso é mais útil do que apenas receber um resumo com tom fluído. Para leitores comuns, oferece um método de aprendizado gradual da leitura de fontes históricas. [^1] [^2]

## Dezesseis bases de dados representam dezesseis contextos de materiais

"Dezesseis bases de dados" não significa dezesseis artigos de internet com conteúdo idêntico. Os materiais listados na página oficial incluem jornais, boletins oficiais, arquivos administrativos, registros locais, impressões de estelas, dados geográficos e dicionários de artefatos folclóricos. O período de criação, o propósito da compilação, os hábitos de escrita e os objetos de descrição variam entre os conjuntos de dados. [^6]

Por exemplo, arquivos administrativos registram documentos do processo de governança; jornais refletem a narrativa pública de uma era específica; e registros históricos locais podem preservar memórias comunitárias e nomes regionais. Quando um usuário pergunta sobre um nome de lugar, a resposta pode encontrar simultaneamente o nome oficial, apelidos locais e variantes ortográficas de diferentes épocas. Essas diferenças não podem ser resolvidas apenas fundindo os textos; é preciso considerar a época e a origem dos dados. [^2] [^6]

O NSTC explica que os dados de colaboração do TAIHU são incluídos após a obtenção de licenças. A missão do sistema é permitir que o usuário consulte e cite os dados, não mover todo o conteúdo dos acervos para dentro do modelo sem limites. Esse arranjo preserva a responsabilidade das instituições de preservação sobre a forma como os dados são utilizados. [^2]

A escolha do conjunto de dados é, portanto, parte da experiência de uso. O usuário pode especificar um conjunto de dados para manter a pergunta dentro do escopo de um grupo específico de registros, ou deixar que o sistema escolha as fontes automaticamente. Quando a resposta envolve múltiplos conjuntos de dados, o leitor deve estar atento às diferentes épocas e identidades dos materiais, não tratando todos os textos como se fossem um único interlocutor. [^1] [^6]

## O hábito de leitura: do resultado ao documento histórico

O TAIHU é adequado para vários tipos de trabalho em fases iniciais de pesquisa. O primeiro é a criação de mapas temáticos. Quando o usuário não está familiarizado com um nome, pessoa ou evento, ele pode fazer perguntas mais amplas, usar as perguntas complementares para organizar palavras-chave e depois retornar ao banco de dados para consultar o texto completo. [^1] [^2]

O segundo é a comparação entre épocas. Segundo o _United Daily News_, pesquisadores podem usar o sistema para comparar documentos de diferentes períodos. Esse trabalho exige confirmar primeiro o significado de uma mesma palavra em cada época e depois comparar se as descrições mudaram. A resposta gerada pode ajudar a organizar as diferenças, mas não deve decidir diretamente o que essas diferenças significam para o leitor. [^10]

O terceiro é trazer os dados humanísticos para o ensino e a criação. Professores podem fazer com que alunos comecem com uma pergunta local, exijam uma segunda pergunta e, por fim, verifiquem as respostas nos documentos originais. Criadores podem usar o TAIHU para buscar cenários, nomes ou materiais de época, verificando se o texto citado realmente condiz com a necessidade da obra. O NSTC lista educação e criação como cenários de aplicação do TAIHU. [^2]

Essas formas de uso compartilham um princípio: tratar a resposta como um índice, não como uma conclusão final. O valor do índice está em guiar o leitor até o material; a responsabilidade da conclusão permanece com a interpretação do leitor sobre o material. É por isso que o TAIHU coloca as citações ao lado das respostas. [^1] [^2]

## O _benchmark_ local mede evidências, não eloquência

Em entrevista à _Future City_, o professor Tsai Tsung-han (蔡宗翰), da NCU, discutiu o TAIHU no contexto de "_benchmarks_ locais". Ele apontou que arquivos das dinastias Ming e Qing, o _Boletim da Assembleia Legislativa de Taiwan_ e os _Diários de Zeelandia_ podem ser usados para testar se o modelo encontra evidências corretas, em vez de apenas observar se a resposta é fluida. [^12]

Essa abordagem preenche uma lacuna que as avaliações comuns de modelos de linguagem costumam ignorar. Um modelo pode conhecer nomes geográficos comuns de Taiwan, mas ser incapaz de lidar com variantes ortográficas em livros antigos; ou pode saber a época aproximada de um evento, mas misturar sistemas de diferentes períodos. A avaliação do conhecimento humanístico exige colocar o tema, a resposta padrão e os documentos relevantes juntos para identificar se o erro ocorreu na recuperação, na compreensão ou na geração. [^2] [^12]

A _PTS News_ mencionou que Fu Li-cheng (傅立成) explicou que o sistema decompõe as fontes após a geração para confirmar se os documentos encontrados são suficientes para sustentar o resultado. Esse segundo nível de verificação permite que a avaliação não olhe apenas para "certo ou errado", mas também questione qual material foi citado e se a citação realmente corresponde à afirmação. [^13]

Para o TAIHU, o _benchmark_ não é uma tabela de classificação externa ao sistema. Ele influencia simultaneamente como os dados são organizados, como as perguntas são desenhadas e como as respostas são verificadas. Quando o tema vem de registros históricos de Taiwan, a avaliação força a equipe a enfrentar problemas reais como nomes locais, linguagens históricas e contextos trans-temporais. [^2] [^12]

## O contexto carregado pela linguagem não pode ser compensado apenas por tradução

O TAIHU lida com materiais humanísticos multilingues e de múltiplas épocas. Os registros podem usar chinês clássico, japonês ou terminologias administrativas de diferentes períodos, enquanto o usuário pode perguntar em chinês moderno ou inglês. O sistema precisa primeiro julgar o significado da palavra no material para então processar a recuperação e a resposta translinguística. Isso difere de traduzir uma frase moderna palavra por palavra para outro idioma. [^4]

Yeh Su-ling disse à _PTS News_ que a linguagem não apenas transmite mensagens, mas também carrega valores e cultura. Essa frase pode ser aplicada ao trabalho prático do TAIHU: diferentes grafias de um mesmo nome podem indicar mudanças em sistemas administrativos ou no uso social; a tradução de uma palavra pode remover sua posição histórica original. [^13]

O _Taipei Times_ relatou que a equipe listou como desafios pendentes a recuperação de documentos chineses via perguntas em inglês e a tradução das respostas para o inglês. A equipe também discutiu a possibilidade de saída de voz personalizada e em dialeto taiwanês. Para que essas funções sejam implementadas, além de modelos de voz, é necessário manter a correspondência entre o termo original, a tradução e a fonte. [^4]

Portanto, a direção multilíngue do TAIHU não é apenas aumentar os idiomas da interface. Ela visa permitir que o usuário veja qual idioma de material foi usado para uma resposta e dar ao usuário a oportunidade de retornar ao original. Para a pesquisa histórica, o original não é um adorno da resposta, mas parte integrante da interpretação. [^1] [^4]

## Como um leitor comum pode usar o TAIHU

O usuário pode começar com perguntas específicas e de escopo limitado. Por exemplo, perguntar primeiro o nome de um lugar em um determinado período, depois questionar em quais documentos ele aparece e, por fim, solicitar a verificação das frases relacionadas. Isso é mais eficaz para visualizar a fonte e o alcance da resposta do que pedir ao sistema para resumir séculos de história logo de início. [^1] [^13]

Ao ler uma resposta, observe três coisas: primeiro, se os dados citados são da mesma época da pergunta; segundo, se a fonte é um documento original, um dado organizado ou uma busca complementar na internet fornecida pelo sistema; terceiro, se a conclusão da resposta foi além do que o texto citado permite. Essas três checagens ajudam o leitor a distinguir entre dados, organização e inferência. [^1] [^2]

Se a resposta apresentar épocas, pessoas ou nomes geográficos desconhecidos, transforme isso na próxima pergunta e verifique a fonte original. O mapa mental e as sugestões do assistente são ideais para encontrar novos rumos, enquanto as citações parágrafo por parágrafo servem para confirmar se o trecho atual é sólido. As duas funções têm propósitos distintos. [^1]

O assistente no LINE reduz a barreira de entrada. A _PTS News_ apontou que, além da versão web, o TAIHU oferece um assistente no LINE, permitindo que usuários façam perguntas sobre história local pelo celular. Isso aproxima o sistema das perguntas cotidianas, mas torna as indicações de fonte e as operações de verificação ainda mais importantes, já que telas de celular facilitam a leitura apenas do resumo. [^13]

## Do projeto de pesquisa ao serviço público: um trabalho de manutenção contínuo

Para oferecer um serviço de longo prazo, a equipe precisa lidar continuamente com licenciamento de dados, atualização de informações, qualidade de recuperação e versões de modelos. Adicionar um novo banco de dados não é apenas aumentar o número de arquivos, mas também confirmar formatos, índices, marcações temporais e locais de citação. Se o conteúdo dos dados for revisado, a apresentação das fontes das respostas existentes também precisará ser reexaminada. [^2] [^6]

A NTU planeja colaborar com o Museu Nacional de História de Taiwan para integrar a tecnologia de geração de conhecimento ao _National Digital Memory Bank_. A direção planejada, conforme reportado pela _CNA_, é tornar os materiais culturais abertos existentes mais fáceis de serem questionados e compreendidos. Para manter a credibilidade, esse trabalho deve sempre conectar cada conteúdo gerado à sua fonte original, distinguindo claramente o acervo original da organização do sistema. [^8] [^10]

A equipe planeja que a operação seja assumida pelo Museu do Centenário da NTU em 2028. Naquele momento, a continuidade do sistema dependerá da manutenção das colaborações de dados, dos mecanismos de verificação e da capacidade do usuário comum de compreender as fontes. Esse trabalho não é tão visível quanto uma demonstração de modelo, mas decide se o TAIHU passará de um resultado de pesquisa para um portal público estável. [^8] [^11]

Sob esse ângulo, o problema de longo prazo do TAIHU não é se ele pode responder a mais perguntas, mas se cada resposta consegue preservar o caminho de volta aos documentos históricos. Os dados aumentarão, os modelos serão atualizados e as interfaces mudarão. Se a fonte permanecer visível, o leitor ainda terá a chance de verificar como o sistema chegou àquela resposta. [^1] [^2]

## Leitura Complementar

- [Desenvolvimento da IA em Taiwan e Estratégias Futuras](/pt/technology/artificial-intelligence-development-strategy) — Compreenda as direções do desenvolvimento da IA em Taiwan através de políticas nacionais e estruturas industriais.

- [National Digital Memory Bank](/pt/technology/national-cultural-memory-bank) — Um dos conjuntos de dados de colaboração do TAIHU e um portal importante para o acervo digital de Taiwan.

- [IA Generativa e a Guerra de Informação em Taiwan](/pt/society/generative-ai-and-taiwan-information-warfare) — Discussão sobre a credibilidade da informação em IA generativa e riscos sociais.

- [Sistema Oficial TAIHU](https://taihu.ntu.edu.tw/) — Acesse o TAIHU para ver a introdução do sistema e os conjuntos de dados de colaboração.

## Referências

[^1]: [TAIHU Oficial: Introdução ao Sistema](https://taihu.ntu.edu.tw/intro/oursystem) — Explica a nomenclatura, interface de diálogo, escolha de bases de dados, citação de fontes, verificação de fatos, mapas mentais e funções de perguntas complementares.

[^2]: [NSTC: Perguntando o Sabor de Taiwan: Sistema TAIHU recebe Prêmio de Tecnologia do Futuro 2025](https://www.nstc.gov.tw/nstc/attachments/b2419473-3cae-480d-afc6-2ae47d0f0912) — Apresenta a origem do projeto, documentos históricos de colaboração, tecnologia RAG, métodos de avaliação, pesquisa de usuário e aplicações em educação e criação.

[^3]: [Instituto de Estudos da História de Taiwan da NTNU: TAIHU recebe Prêmio de Tecnologia do Futuro na Exposição de Tecnologia Inovadora de Taiwan 2025](https://www.taih.ntnu.edu.tw/index.php/2025/10/22/post-10-28-02/) — Anúncio de premiação emitido pela unidade de pesquisa colaborativa, registrando o nome completo do projeto, universidades parceiras e cronograma de lançamento.

[^4]: [Taipei Times: NTU launches Taiwan-focused AI platform](https://www.taipeitimes.com/News/taiwan/archives/2026/12/10/2003869208) — Reportagem da mídia principal em inglês sobre o lançamento, bases de dados colaborativas, citações frase por frase, desafios multilíngues e planos futuros.

[^5]: [TAIHU Oficial: Conhecendo o TAIHU](https://taihu.ntu.edu.tw/intro/) — Explica como os dados humanísticos de Taiwan estão dispersos em diferentes unidades e o objetivo do projeto de integrar dados primários via sistema de diálogo.

[^6]: [TAIHU Oficial: Conjuntos de Dados de Colaboração](https://taihu.ntu.edu.tw/intro/data) — Lista conjuntos de dados, instituições de acervo, fontes de dados e informações de colaboração de licenciamento.

[^7]: [TAIHU Oficial: Perguntas Frequentes](https://taihu.ntu.edu.tw/intro/faqs) — Explica as diferenças entre o TAIHU e o TAIDE, unidades executoras, mecanismo RAG e o design atual que não treina modelos de linguagem base próprios.

[^8]: [CNA: NTU lança sistema "TAIHU", IA generativa dá vida a documentos históricos](https://www.cna.com.tw/news/ahel/202612090121.aspx) — Reportagem sobre a coletiva de lançamento de dezembro de 2026, líder do projeto, RAG, verificação de fontes, assistente no LINE, colaboração com o National Digital Memory Bank e planejamento operacional para 2028.

[^9]: [Liberty Times: NTU lança sistema "TAIHU", IA generativa dá vida a documentos históricos](https://news.ltn.com.tw/news/life/breakingnews/5667611) — Reimpressão da reportagem da CNA, registrando de forma cruzada as fontes do projeto, equipe interuniversitária, documentos históricos, _benchmarks_ e formas de uso público.

[^10]: [United Daily News: Explore a história de Taiwan apenas conversando, equipe interuniversitária da NTU desenvolve o sistema "TAIHU"](https://udn.com/news/story/6928/9929462) — Reportagem sobre três anos de desenvolvimento, 16 bases de dados licenciadas, aplicações em educação e pesquisa, comparação de documentos de diferentes épocas e planejamento de colaboração com o National Digital Memory Bank.

[^11]: [Radio Taiwan International: Equipe interuniversitária da NTU desenvolve sistema "TAIHU", tornando a busca por documentos históricos de Taiwan mais profissional](https://www.rti.org.tw/news?uid=3&pid=1056449) — Entrevista com o líder e co-líderes do projeto, complementando sobre contexto local, colaboração de dados, RAG, verificação de fontes e assistente no LINE.

[^12]: [Future City @天下: Do usuário ao formulador de regras, Taiwan precisa de sua própria régua de IA](https://futurecity.cw.com.tw/article/3913) — Entrevista com o professor Tsai Tsung-han, da NCU, explicando a visão do TAIHU em estabelecer um _benchmark_ local usando documentos históricos humanísticos de Taiwan.

[^13]: [PTS News: NTU constrói sistema de exploração de conhecimento "TAIHU", permitindo entender as humanidades de Taiwan através de perguntas cotidianas](https://news.pts.org.tw/article/839265) — Reportagem sobre 16 bases de dados licenciadas, exemplo de pergunta sobre mercados noturnos, RAG, indicação de fontes, verificação de origem, mapas mentais e assistente no LINE.
