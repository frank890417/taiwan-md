---
title: 'Privacidade e IA: Para onde vai o poder quando os dados deixam o indivíduo?'
description: 'Da decisão judicial de 2005 sobre impressões digitais ao uso de dados do Facebook em 2018 e aos agentes de IA atuais, a história dos dados é uma curva de perda de controle.'
date: 2026-12-12
category: 'Technology'
tags:
  [
    'Privacidade de IA',
    'Dados Pessoais',
    'Agentes de IA',
    'Lei de Proteção de Dados Pessoais',
    'Lei Básica da Inteligência Artificial',
    'Governança de Dados',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-12
lastHumanReview: false
difficulty: 'intermediate'
readingTime: 11
curation: 'incubating'
curationReason: 'unverified'
translatedFrom: 'Technology/AI隱私與個資.md'
sourceCommitSha: 'b976322a23'
sourceContentHash: 'sha256:958855c23981637a'
sourceBodyHash: 'sha256:f258299135c7883b'
translatedAt: '2026-12-12T05:00:26+08:00'
---

> **Resumo em 30 segundos:** As controvérsias sobre a privacidade da IA parecem ser um problema de novos produtos, mas são, na essência, o agravamento de velhos problemas. No século XX, o Estado registrava os cidadãos em arquivos e bancos de dados. No século XXI, as plataformas transformam a vida em matéria-prima calculável. A IA generativa consome essa matéria-prima para treinar modelos, e os agentes de IA passam a deter permissões para agir em nome das pessoas. A cada passo à frente, os dados se afastam do indivíduo, a capacidade de inferência aumenta e a possibilidade de retirada torna-se mais difícil. Taiwan possui o direito à autonomia informacional estabelecido por decisões constitucionais, mas ainda carece de órgãos de supervisão concluídos, posicionando-se na interseção de três ordens globais de governança.

Em 28 de setembro de 2005, os juízes do Tribunal Constitucional, através da Interpretação nº 603, impediram uma prática: ao solicitar o cartão de identidade nacional, os cidadãos não eram obrigados a fornecer impressões digitais. O motivo não foi a inutilidade das digitais, mas o fato de o Estado não conseguir explicar por que precisava coletá-las, nem provar que os meios utilizados eram adequados. [^1]

Naquele ano, os smartphones ainda não eram comuns, o Facebook tinha apenas um ano de existência e ninguém falava em agentes de IA. Mas os princípios estabelecidos pelos juízes tornaram-se o ponto de partida para todas as disputas de dados em Taiwan: o cidadão tem o direito de decidir se revela seus dados pessoais, em que extensão, quando, de que forma e para quem.

Vinte anos depois, a questão não é mais se o Estado quer suas digitais. É que suas mensagens, localização, rosto, voz, registros de saúde e relações interpessoais já existem simultaneamente em dezenas de sistemas, e cada um deles afirma estar fazendo isso para servir você.

## O Estado nos arquivos

Os primeiros coletores em massa de dados pessoais foram os Estados. Registro civil, impostos, serviço militar, seguro de saúde — cada sistema precisa transformar o indivíduo em um registro identificável para que o Estado possa emitir documentos, cobrar impostos, realizar pagamentos ou recrutar soldados. O pressuposto da governança moderna é que as pessoas sejam primeiro escritas em arquivos.

A densidade de arquivos em Taiwan é particularmente alta. O Seguro Nacional de Saúde cobre quase toda a população, acumulando mais de vinte anos de registros médicos; o sistema de registro civil conecta nascimento, migração, casamento e morte em uma única linha. Esses bancos de dados tornam os serviços públicos de Taiwan eficientes e fazem do país um dos poucos lugares no mundo capazes de estudar a saúde de toda uma população usando um único banco de dados.

O custo disso foi exposto pelo Tribunal Constitucional em 2022. A decisão nº 13 de 111 (ano Minguo) apontou que o fornecimento de dados do seguro de saúde para terceiros com finalidades diversas da original carecia de regulamentação legal clara, bem como de dispositivos que permitissem ao titular solicitar a interrupção do uso; além disso, Taiwan carecia de um mecanismo de supervisão independente para a proteção de dados pessoais. [^2]

A chave da decisão não foi proibir a pesquisa, mas traçar uma linha que perpassaria todas as disputas futuras: o fato de os dados serem coletados legalmente não significa que o titular perca o controle sobre eles. O consentimento não é uma transação única; o direito de retirada (opt-out) é parte integrante da privacidade informacional.

A _Lei de Proteção de Dados Pessoais_ de Taiwan evoluiu da Lei de Proteção de Dados Pessoais Processados por Computador de 1995, sendo renomeada e com seu escopo ampliado em 2010. Sua estrutura básica é a restrição de finalidade: a coleta deve ter um propósito específico, o uso não pode exceder esse propósito, e o titular pode consultar, corrigir, solicitar a interrupção do uso e a exclusão dos dados.

Essa estrutura foi desenhada em uma era em que os dados ainda viviam em arquivos físicos e servidores isolados. Ela pressupunha que se sabia claramente quem era o coletor, qual era o propósito e onde os dados estavam armazenados. As tecnologias subsequentes destruíram essas três premissas passo a passo.

## As plataformas transformam a vida em matéria-prima

O segundo ator a assumir o controle foram as plataformas. Buscas, redes sociais, e-commerce e serviços de vídeo oferecem funcionalidades gratuitas em troca de registros de comportamento. O que você clicou, quanto tempo permaneceu, com quem interagiu, o que visualizou ao acordar no meio da noite — esses fragmentos de vida, antes não registrados, são preservados integralmente pelos sistemas para se tornarem matéria-prima na previsão do futuro.

O caso Cambridge Analytica, em 2018, foi a primeira vez que esse modelo se revelou globalmente. Um aplicativo de teste psicológico recrutou apenas cerca de 270 mil pessoas mediante pagamento, mas, devido ao design das permissões do Facebook na época, obteve também os dados de seus amigos, totalizando 87 milhões de pessoas, que foram posteriormente usados para criar perfis de personalidade e direcionamento político. [^3]

O mais memorável do incidente não são os números, mas a estrutura. A maioria das vítimas nunca deu consentimento; elas eram apenas amigas de alguém que o fez. Dados pessoais nunca pertencem apenas ao indivíduo; eles formam uma rede de relações — quando uma pessoa clica em "permitir", toda a rede é arrastada junto.

O cenário de plataformas em Taiwan tem sua própria forma. O LINE carrega grupos de trabalho, familiares, atendimento ao cliente e notificações governamentais; lojas de conveniência e pagamentos eletrônicos registram o consumo diário; o app do seguro de saúde detém os registros médicos. Muitas funções de IA não aparecem como produtos independentes, mas estão escondidas atrás dessas infraestruturas em que a confiança já foi estabelecida.

Uma pesquisa do MIC (Institute for Information Industry) organizada pela _Digital Age_ em 2025 mostra que 46% dos internautas taiwaneses já usaram ferramentas de IA generativa, 93% sentem preocupação com seu desenvolvimento, e a segurança da privacidade aparece como a terceira maior preocupação, com 47%. Esse comportamento de "usar mas ter medo" não é uma contradição, mas um instinto desenvolvido após anos de coleta pelas plataformas. [^4]

> 📝 **Nota do Curador**: Ao falar de privacidade, as pessoas costumam pensar no consentimento como uma escolha individual, como se quem clica em "permitir" fosse o único responsável pelas consequências. Mas a Cambridge Analytica provou que a unidade dos dados é a relação, não o indivíduo. As escolhas de seus amigos, familiares e colegas determinarão onde seus dados aparecerão. Atribuir toda a responsabilidade à vigilância individual é o design mais bem-sucedido deste sistema.

## Depois que os modelos "comem" o mundo

O terceiro ator é o modelo. A IA generativa precisa de volumes massivos de texto, imagens e sons para treinamento; postagens públicas na internet, fotos, comentários em fóruns e livros tornaram-se o estoque de matéria-prima. Estar em acesso público significa que pode ser usado para treinamento? Até hoje não há consenso global sobre isso, mas a questão já decidiu o destino dos dados de inúmeras pessoas.

Em 2023, a Itália tornou-se o primeiro país da Europa Ocidental a restringir o ChatGPT, após autoridades de proteção de dados considerarem que a coleta e o armazenamento em massa de dados pessoais para treinar modelos careciam de base legal. O serviço só foi restaurado após a OpenAI implementar políticas de privacidade, formulários de exclusão de treinamento (opt-out) e verificação de idade. Pela primeira vez, o direito de retirada saiu dos textos legais para a interface do produto, embora ele se refira à exclusão de treinamentos futuros, não ao passado que já foi "ingerido" pelo modelo. [^5]

No mesmo ano, um funcionário da divisão de semicondutores da Samsung colou códigos-fonte e transcrições de reuniões no ChatGPT [^6], levando a empresa a proibir o uso de IA generativa em dispositivos corporativos. [^18] Os dados não foram roubados; foram entregues voluntariamente. Na era dos modelos, a vazão de dados pessoais mais comum não vem de hackers, mas dos próprios usuários.

Os modelos da China seguem outro caminho. Em 2021, a _Lei de Proteção de Informações Pessoais_ e a _Lei de Segurança de Dados_ entraram em vigor. A primeira regula como as empresas tratam informações pessoais; a segunda classifica os dados conforme sua importância para a segurança nacional, com dados centrais sob o mais alto nível de controle, proibindo que dados armazenados no país sejam fornecidos a autoridades judiciais estrangeiras sem aprovação. [^7]

As _Medidas Provisórias para a Gestão de Serviços de Inteligência Artificial Generativa_ de 2023 foram um passo além: provedores não podem reter ilegalmente registros de entrada e uso que identifiquem o usuário; caso descubram atividades ilegais, devem preservar os registros e reportar às autoridades. Serviços com propriedades de opinião pública ou capacidade de mobilização social ainda devem realizar avaliações de segurança e registrar seus algoritmos. [^8] Aqui, a privacidade é simultaneamente um direito individual e uma soberania nacional: as empresas não podem usar os dados livremente, mas as autoridades podem exigir sua preservação e reporte.

Após o sucesso explosivo do DeepSeek em 2025, o Executivo de Taiwan anunciou a proibição geral em órgãos governamentais, alegando que os riscos de upload de dados para a China ainda não foram esclarecidos. A Itália restringiu seu processamento de dados de usuários locais e a Coreia do Sul chegou a suspender downloads. Embora os níveis de restrição variem entre os países, a pergunta é a mesma: em qual país sua conversa reside finalmente e qual lei se aplica a ela? [^9]

Os modelos também trazem um novo tipo de dado: a inferência. Condição de saúde, inclinação política, pressão financeira, estado emocional — coisas que você nunca disse explicitamente podem ser calculadas a partir de buscas, consumos e conversas. A inferência não vem de uma única autorização; ela vem do quebra-cabeça de múltiplas autorizações. Cada peça individualmente parece razoável, mas juntas formam um retrato completo da pessoa.

## Os agentes detêm as chaves

O quarto ator são os agentes. Um chatbot lê o texto que você cola nele; um agente de IA lê as salas para as quais você deu permissão de entrada — e-mail, calendário, contas sociais, sites de compras, notificações do celular. Cada integração com um serviço abre uma nova porta. Mais importante: ele não apenas lê, ele pode agir: enviar e-mails, postar, reservar, pagar e deletar.

Em setembro de 2026, a Meta lançou seu agente de IA pessoal, Muse, que logo em seguida gerou controvérsias. A Reuters, o Signal e o AI Now Institute descobriram que, através das permissões de notificação do Android e ferramentas de acessibilidade e captura de tela do Mac, o agente conseguia ler mensagens do Signal que o usuário não esperava que fossem lidas. A criptografia não foi quebrada; o que foi contornado foram os limites de permissão no ponto final. [^10]

Funcionários relataram ainda receber pedidos de cuidados infantis nunca solicitados, pedidos de compras nunca feitos e saldos bancários estranhos inseridos em conversas sobre previsão do tempo e marés. A Meta afirmou que muitos eram "alucinações" do modelo, enquanto a Reuters declarou ser impossível confirmar se os saldos eram vazamentos reais ou invenções. Quando algo dá errado e nem a plataforma sabe distinguir entre vazamento, erro de integração ou fabricação, surge o problema mais difícil de responsabilização na era dos agentes. [^10]

O _Recall_ da Microsoft demonstrou a mesma lógica para desktops. O recurso, lançado em 2024, tira capturas de tela periodicamente para criar um histórico pessoal pesquisável. Pesquisadores descobriram que, quando logado, os snapshots ficavam em um banco de dados não criptografado, permitindo que malwares roubassem grandes volumes de dados. A Microsoft posteriormente mudou a configuração para "desativado por padrão", exigindo ativação manual e usando o Windows Hello para biometria. Mudar o padrão de "ligado" para "desligado" parece um detalhe pequeno, mas é, na verdade, uma inversão da atribuição de poder. [^11]

O assistente móvel Doubao, da China, encontrou outra barreira. Lançado em dezembro de 2025 com foco em permissões de nível de sistema — capaz de abrir apps, enviar mensagens e comprar sozinho —, ele foi bloqueado pelos sistemas de risco do WeChat e Alipay poucos dias após o lançamento, forçando a equipe a remover a capacidade de operar o WeChat. [^12] O Muse também enfrentou barreiras semelhantes nos EUA; a Amazon impediu que ele fizesse compras em nome de usuários no site [^19], e alguns bancos e varejistas começaram a bloquear agentes de IA. [^10] Em qualquer país, a pergunta das plataformas é a mesma: quem está diante da tela é o indivíduo ou seu avatar?

A Autoridade de Segurança Cibernética de Taiwan anunciou que publicará diretrizes para Agentes de IA entre o final de 2026 e o início de 2027. O diretor afirmou abertamente que a autorização do agente de código aberto OpenClaw é excessiva e recomenda evitar seu uso. Nas recomendações de defesa contra hackers da Autoridade para empresas, também constam os princípios de "minimização de permissões" e "minimização de dados pessoais". Dos arquivos estatais às permissões de agentes, a linguagem de alerta de Taiwan mudou de era, mas o problema permanece o mesmo. [^13]

> 📝 **Nota do Curador**: Cada geração tecnológica afirma ser apenas uma ferramenta. Arquivos são ferramentas, plataformas são ferramentas, modelos são ferramentas e agentes também são ferramentas. Mas o poder da ferramenta não reside no que ela pode fazer, mas no que ela tem permissão para tocar por padrão. Treinamento ativado por padrão, permissões excessivamente amplas e opções de exclusão escondidas são escolhas de design. Para entender como um produto trata a privacidade, não leia seu manifesto; observe seus valores padrão (_defaults_).

## Três ordens no mesmo celular

Expandindo o olhar para o globo, a governança de dados divide-se aproximadamente em três ordens. A União Europeia foca nos direitos: o GDPR garante ao titular o direito de consulta, exclusão e oposição; a Lei de IA aprovada em 2024 regula por níveis de risco, proibindo, em princípio, o uso de reconhecimento facial em tempo real em espaços públicos por autoridades. As regras são escritas antes; as punições vêm depois. [^14]

Os EUA focam no mercado. Não há uma lei de privacidade unificada ou uma lei específica de IA em nível federal; as regulamentações estão espalhadas por leis estaduais e agências reguladoras. As empresas inovam primeiro, e os danos são tratados via litígios e correções posteriores. A maioria das maiores plataformas e empresas de modelos nasceu aqui, ao custo de as regras estarem sempre um passo atrás dos produtos. [^14]

A China foca no Estado. A Lei de Proteção de Informações Pessoais, a Lei de Segurança de Dados, o registro de algoritmos e as medidas para IA generativa estão interconectados; as empresas são rigorosamente reguladas, enquanto o Estado mantém o poder de consulta e auditoria. Em 2026, o _New York Times_ revelou que a polícia de Zhangjiakou, em Hebei, utilizava uma "plataforma de controle de atividades de estrangeiros", usando reconhecimento facial para rastrear mais de 700 residentes estrangeiros locais; o sistema continha mais de 12.000 registros, incluindo pessoas de Hong Kong e Taiwan e mais de 300 jornalistas estrangeiros — um exemplo concreto desta ordem. [^15]

Nenhuma das três ordens responde plenamente às questões da IA. Os direitos da UE não impedem os dados que os modelos já "comeram"; o mercado dos EUA não conserta os danos descobertos apenas após ocorrerem; a liderança estatal da China protege o povo do abuso corporativo, mas não o protege da vigilância estatal.

No celular de um taiwanês, as três ordens coexistem. Usa-se plataformas e modelos americanos, lê-se os termos de apps chineses e o governo toma como referência a legislação da UE. Escolher qual produto de IA usar é, superficialmente, uma comparação de funcionalidades, mas, na prática, é escolher em qual ordem você confia seus dados para guarda.

## Onde Taiwan se posiciona

O sistema de Taiwan está em fase de atualização. A _Lei Básica da Inteligência Artificial_, que entrará em vigor em janeiro de 2026, lista a proteção da privacidade e a governança de dados como sete princípios fundamentais, exigindo a minimização de dados e instando as autoridades competentes a evitar a coleta desnecessária de dados pessoais no desenvolvimento e aplicação de IA, promovendo a inclusão da proteção de dados desde o design (_privacy by design_). [^16]

Contudo, a Lei Básica é uma lei de princípios e não aplica multas diretamente. A verdadeira gestora dos dados, a Lei de Proteção de Dados Pessoais, sofre com a ausência prolongada de um órgão de supervisão. O Tribunal Constitucional exigiu em 2022 a criação de um mecanismo de supervisão independente, e o Executivo estabeleceu um comitê preparatório. A Lei de Proteção de Dados foi alterada em 2023 para designar o Comitê de Proteção de Dados Pessoais como autoridade competente; uma nova reforma em 2025 ainda aguarda a definição da data de implementação pelo Executivo. [^20] Até meados de novembro de 2026, a lei organizacional do Comitê ainda não foi concluída, e os problemas de dados pessoais continuam sendo tratados de forma fragmentada por diversas autoridades setoriais. [^17]

Este é o hiato temporal mais peculiar da governança de dados em Taiwan. Os produtos iteram em meses; os órgãos de supervisão preparam-se em anos. O direito à autonomia informacional traçado pelos juízes em 2005 ainda aguarda, vinte anos depois, um órgão que possa exercê-lo cotidianamente.

Em uma perspectiva macro, a privacidade da IA não é uma batalha que se possa vencer, mas uma linha que precisa ser constantemente redesenhada. O Estado precisa de governança de dados, as plataformas precisam de operação de dados, os modelos precisam de treinamento de dados e os agentes precisam de permissões para agir; cada necessidade tem uma razão legítima, e cada razão legítima já ultrapassou limites anteriormente.

A história já nos deu a lista de ferramentas para redesenhar essa linha: o propósito deve ser claro, a coleta deve ser mínima, a autorização deve ser granular, a ação deve ser confirmada, os registros devem ser auditáveis, a retirada deve ser efetiva e o supervisor deve ser independente. Esses princípios viajaram desde o caso das impressões digitais até a Lei Básica da IA; eles nunca ficaram obsoletos, apenas nunca foram plenamente executados.

Para onde vai o poder quando os dados deixam o indivíduo? A resposta determinará os próximos vinte anos: se os taiwaneses serão os donos de seus dados ou a matéria-prima deles.

## Leitura Complementar

- [IA Generativa e a Guerra de Informação em Taiwan](/pt/society/generative-ai-and-taiwan-information-warfare) — Como as mesmas ferramentas de IA são usadas para deepfakes e desinformação durante eleições
- [O Cotidiano da IA em Taiwan](/pt/technology/taiwan-ai-in-daily-life) — Em quais serviços os taiwaneses já utilizam IA sem perceber
- [Desenvolvimento da IA em Taiwan e Estratégias Futuras](/pt/technology/artificial-intelligence-development-strategy) — Além do hardware, qual o próximo passo estratégico para a IA de Taiwan

## Referências

[^1]: [Interpretação nº 603 do Tribunal Constitucional](https://legal.judicial.gov.tw/FINT/data.aspx?ty=CD&q=53f93baa3057821107c750323892fa92&sort=DS&ro=210) — Interpretação oficial que estabelece o direito à privacidade informacional e ao controle autônomo

[^2]: [Decisão nº 13 de 111 (Minguo)](https://cons.judicial.gov.tw/docdata.aspx?fid=97&id=309956) — Decisão do Tribunal Constitucional sobre o banco de dados do seguro de saúde, envolvendo supervisão independente e direito de retirada

[^3]: ["Curtidas" que você não conhece: Por que a Cambridge Analytica usou dados do Facebook para mapear eleitores nos EUA](https://www.ithome.com.tw:443/news/124110) — Análise da iThome sobre a estrutura de permissões usada pela Cambridge Analytica para obter dados de 87 milhões de pessoas

[^4]: [17% dos usuários de Taiwan pagam por IA! O uso concentra-se em jovens e profissionais, 9% usam diariamente](https://fc.bnext.com.tw/articles/view/3926) — Relatório da Digital Age sobre o uso de IA generativa e preocupações com privacidade (MIC)

[^5]: [OpenAI resolve preocupações de privacidade; Itália permite retomada do ChatGPT](https://news.cts.com.tw/cna/general/202304/202304292171990.html) — Reportagem da CNA sobre as restrições na Itália e condições para o retorno do serviço

[^6]: [Funcionário vaza segredos internos! Samsung restringe uso após incidentes com ChatGPT](https://www.ithome.com.tw/news/156291) — Reportagem da iThome de abril de 2023 sobre funcionários da divisão de semicondutores usando ChatGPT

[^7]: [China's New Data Security and Personal Information Protection Laws](https://www.skadden.com/insights/publications/2021/11/chinas-new-data-security-and-personal-information-protection-laws) — Análise da Skadden sobre a estrutura das leis de segurança de dados e proteção de informações pessoais na China

[^8]: [Medidas Provisórias para a Gestão de Serviços de IA Generativa (Texto integral do anúncio da CAC)](https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm) — Texto integral publicado em 2023 por sete departamentos da China, com as cláusulas 11, 14 e 17 regulando registros, reportes e avaliações de segurança

[^9]: [Zhuo Rongtai: Órgãos governamentais proíbem totalmente o serviço DeepSeek AI](https://www.cna.com.tw/news/afe/202502030237.aspx?ref=theinitium.com) — Reportagem da CNA sobre os motivos da proibição pelo Executivo e sugestões para pesquisa acadêmica

[^10]: [As Meta bets big on Muse AI agent, early safety mishaps surface](https://www.reuters.com/legal/litigation/meta-bets-big-muse-ai-agent-early-safety-mishaps-surface-2026-11-18/) — Reuters analisa postagens internas da Meta e o acesso a mensagens do Signal

[^11]: [Microsoft desativará por padrão o recurso Recall em PCs Copilot+ para acalmar preocupações de privacidade](https://www.ithome.com.tw/news/163381) — Reportagem da iThome de junho de 2024 sobre vulnerabilidades de banco de dados do Recall e mudança para Windows Hello

[^12]: [Primeira batalha do Doubao encontra resistência; IA não consegue romper barreiras do ecossistema de internet](https://www.36kr.com/p/3580978646121604) — Reportagem da 36Kr sobre o bloqueio do assistente Doubao pelo WeChat e Alipay

[^13]: [Agentes de IA não devem ser brechas de segurança corporativa! Autoridade lançará diretrizes no fim do ano](https://udn.com/news/story/7240/9888953) — Reportagem da UDN sobre as diretrizes para Agentes de IA e alertas de permissão

[^14]: [Lei de IA da UE e o novo cenário global de governança de IA](https://newweb.teema.org.tw/information/52960) — Artigo da coluna FIND (republicado pelo site da Associação de Indústria de Elétrica e Eletrônica), comparando modelos de regulação da UE, EUA e China

[^15]: [NYT: China estabelece plataforma para monitorar estrangeiros com reconhecimento facial](https://www.cna.com.tw/news/aopl/202608030013.aspx) — Reportagem da CNA citando o New York Times sobre a plataforma de controle de atividades de pessoas estrangeiras

[^16]: [Lei Básica da Inteligência Artificial](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0160093) — Texto do banco de dados regulatório nacional, princípios de privacidade (Art. 4) e design de proteção de dados (Art. 14)

[^17]: [Vazamentos frequentes; Comitê de Proteção de Dados planeja orçamento de NT$ 170 milhões para o próximo ano](https://udn.com/news/story/6656/9881373) — Reportagem da UDN sobre a falta de lei organizacional do Comitê e posicionamento do Executivo

[^18]: [Engenheiro vaza segredos usando ChatGPT; Samsung emite proibição!](https://www.bnext.com.tw/article/75096/samsung-ban-ai-gpt-may-23) — Reportagem da Digital Age de maio de 2023 sobre a proibição de IA generativa em dispositivos corporativos da Samsung

[^19]: [Amazon bars Meta's Muse AI from shopping on its site](https://www.engadget.com/2263659/amazon-bars-metas-muse-ai-from-shopping-on-its-site/) — Engadget, setembro de 2026, sobre o bloqueio do Muse pela Amazon

[^20]: [Lei de Proteção de Dados Pessoais](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021) — Texto e histórico da lei nacional; Art. 1-1 designa o Comitê de Proteção de Dados Pessoais como autoridade competente
