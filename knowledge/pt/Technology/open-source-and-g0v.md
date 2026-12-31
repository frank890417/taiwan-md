---
title: 'Comunidade de Código Aberto e g0v'
description: 'Em 2 de fevereiro de 2020, o mapa de máscaras em lojas de conveniência do engenheiro Wu Zhan-wei entrou no ar; em 6 de fevereiro, o sistema de registro nominal de máscaras foi implementado, e o mapa de máscaras em farmácias foi lançado no mesmo dia, evoluindo posteriormente para mais de 140 versões. A história começa em outubro de 2012, quando Kao Chia-liang, ao ver o vídeo promocional produzido pelo governo com um custo de mais de NT$ 40 milhões, ficou indignado e mudou o "o" de gov.tw para "0". Sem chefes, sem orçamento e sem escritório, a g0v passou da visualização de orçamentos de mais de 500 páginas às transmissões ao vivo ininterruptas durante os 24 dias do Movimento de 318. A conclusão deste experimento é: fazer um fork do governo não é derrubá-lo, mas sim provar que existem possibilidades melhores.'
date: 2026-03-23
category: 'Technology'
tags: ['Tecnologia', 'Comunidade de código aberto', 'g0v', 'Tecnologia cívica']
subcategory: '開源社群'
author: 'Taiwan.md'
featured: false
lastVerified: 2026-12-30
lastHumanReview: true
readingTime: 8
translatedFrom: 'Technology/開源社群與g0v.md'
sourceCommitSha: '1b8aee2ab6'
sourceContentHash: 'sha256:f8a81f63a14fbffb'
sourceBodyHash: 'sha256:0247040afa5d5a23'
translatedAt: '2026-12-31T17:17:29.167784+00:00'
patchedBy: 'ollama:gemma4:26b'
---

# Comunidade de código aberto e o g0v

> **Resumo de 30 segundos:** Em 2012, após o governo gastar uma fortuna em um comercial sem conteúdo, um grupo de engenheiros decidiu "fazer um fork do governo" — mudando gov.tw para g0v.tw para redesenhar como o governo deveria ser. Oito anos depois, com a explosão da pandemia de COVID-19, esse grupo de programadores "amadores" construiu um mapa de máscaras em apenas 72 horas, permitindo que todos em Taiwan consultassem em tempo real o estoque de máscaras nas farmácias conveniadas ao seguro de saúde em todo o país. Isso não foi uma conquista do governo, mas uma vitória dos cidadãos.

Em uma noite de outubro de 2012, Kao Chia-liang estava sentado diante do computador assistindo ao comercial do "Plano de Impulsionamento do Dinamismo Econômico" do governo, ficando cada vez mais indignado. O governo gastou mais de NT$40 milhões para produzir o vídeo promocional, mas o conteúdo era tão vazio que ele chegou a questionar: seria mais útil simplesmente jogar esse dinheiro no esgoto?

Naquela noite, ele tomou uma decisão que mudaria Taiwan: **se o governo não consegue fazer bem feito, nós mesmos faremos.**

Ele trocou o "o" de gov.tw por um "0", transformando-o em g0v.tw[^1]. Esse simples jogo de palavras simbolizava um conceito totalmente novo: **fork the government** (fazer um fork do governo). Assim como no software de código aberto, se a versão original apresenta problemas, você faz um _fork_ para criar uma ramificação e escreve sua própria versão melhorada.

## Fork do governo: um experimento cívico na era digital

O g0v não visa derrubar o governo, mas sim "paralelizar" o governo — usar a colaboração de código aberto para reimaginar como os serviços governamentais deveriam ser.

**Dezembro de 2012**, a zeroth g0v hackathon (maratona de programação) foi realizada na Academia Sinica, com mais de 40 participantes. O primeiro projeto foi resgatar o "Orçamento Geral do Governo Central" do inferno dos PDFs, transformando-o em um site de visualização interativa.

Originalmente, o orçamento do governo era um PDF de mais de 500 páginas, cheio de números e tabelas densas, que pessoas comuns simplesmente não conseguiam entender. Os voluntários do g0v reorganizaram esses dados, criando gráficos interativos — **com um clique, você via para onde o governo estava enviando o dinheiro dos seus impostos.**

> **📝 Nota do curador**
> A escolha do g0v de visualizar o orçamento governamental como primeiro projeto não foi coincidência. O orçamento é o núcleo da política democrática — o que o governo faz com o dinheiro do povo, o povo tem o direito de saber. Mas o orçamento tradicional é feito justamente para você não entender. O g0v usou a tecnologia para quebrar essa "opacidade intencional".

Esse pequeno experimento provou uma coisa: **o governo não fazer não significa que não dê para fazer. Significa apenas que ninguém foi lá fazer.**

## Movimento 318: demonstração de força da tecnologia cívica

Na noite de 18 de março de 2014, estudantes ocuparam o Yuan Legislativo. Na manhã seguinte, voluntários do g0v apareceram no local, não para protestar, mas para "construir infraestrutura".

**Ninguém organizou, ninguém comandou.** Os participantes da comunidade g0v fizeram espontaneamente o seguinte:

- **Transmissão ao vivo em tempo real**: montaram um sistema de transmissão multi-câmera, permitindo que o mundo inteiro visse a situação dentro do plenário
- **Integração de informações**: criaram pastas hackfoldr[^2], coletando, organizando e verificando em tempo real todo tipo de informação da internet
- **Colaboração em massa**: estabeleceram sistema de escrita colaborativa, permitindo que cidadãos fora do local também participassem da coleta de dados e verificação de fatos
- **Conexão externa**: forneceram tradução instantânea multilíngue, para que a mídia internacional pudesse entender as demandas do protesto em tempo real

**24 dias de ocupação, transmissão em alta qualidade ininterrupta, sem queda de sinal.** Em 2014, isso era uma conquista técnica inacreditável. Na época, o Facebook Live nem existia, a transmissão ao vivo do YouTube não era popular, mas os voluntários do g0v usaram ferramentas de código aberto para construir por conta própria um sistema de transmissão mais estável que o da mídia profissional.

Mais importante, eles provaram o poder da "transparência". Por causa da transmissão ao vivo, todos podiam ver o que acontecia no plenário, tornando impossível para o governo distorcer os fatos. Esse modelo de "usar tecnologia para fiscalizar o governo" foi visto internacionalmente como um modelo possível; Coreia do Sul, Tailândia, Japão, Alemanha viram nascer comunidades de tecnologia cívica de natureza semelhante[^3].

## Mapa de Máscaras: O milagre de 72 horas

No início de fevereiro de 2020, a pandemia de COVID-19 explodiu em Taiwan. O governo anunciou uma política de registro nominal para máscaras, permitindo que cada pessoa comprasse duas unidades por semana. O problema era: onde comprá-las? Qual farmácia ainda tinha estoque?

**2 de fevereiro**: o mapa de máscaras em lojas de conveniência, criado pelo engenheiro Wu Chan-wei, entrou no ar[^9], contando com relatos manuais dos usuários sobre os estoques disponíveis[^10].

**3 de fevereiro**: a Ministra sem pasta Audrey Tang procurou Wu Chan-wei e declarou na plataforma do g0v que o governo liberaria dados como mapas de farmácias credenciadas pelo seguro de saúde, distribuição de máscaras e quantidades em estoque, esperando que a sociedade civil ajudasse a desenvolver uma nova versão do mapa de máscaras[^4].

**6 de fevereiro**, às 10h da manhã: o mapa de máscaras em farmácias foi lançado; posteriormente, surgiram mais de 140 versões diferentes[^4].

Este não foi um projeto licitado pelo governo para empresas de TI, mas sim o resultado de programadores de todo Taiwan "trabalhando voluntariamente em hora extra". **Cada pessoa queria contribuir com o combate à pandemia, e a única coisa que os programadores podiam fazer era escrever código.**

As versões mais populares incluíram:

- **Taiwan Mask Map** por Howard Wu: uma interface de mapa simples e clara.
- **Ainda tem máscara? (還有口罩嗎)** por kiang: integrava avaliações de farmácias e informações de funcionamento.
- **Onde comprar máscaras? (口罩哪裡買)** por Finjon Kiang: com suporte para consultas por voz.

Em 72 horas, Taiwan passou a ter o sistema de consulta de estoque de máscaras mais completo do mundo[^5]. **Enquanto os cidadãos de outros países ainda faziam filas para tentar comprar máscaras, os taiwaneses já podiam consultar em seus celulares quantas máscaras restavam na farmácia mais próxima.**

> **⚠️ Ponto de controvérsia**
> Alguns criticaram o governo por "terceirizar a responsabilidade para voluntários", deixando que a sociedade civil criasse sistemas gratuitamente para o Estado. No entanto, a resposta da comunidade g0v foi direta: não estamos sendo usados pelo governo; nós escolhemos ativamente usar nossa expertise para retribuir à sociedade. Além disso, os mapas de máscaras de código aberto eram mais fáceis de usar, mais inovadores e atendiam melhor às necessidades dos usuários do que o sistema que o próprio governo desenvolveu.

## A magia da colaboração de código aberto

O modelo de operação do g0v é muito simples: **sem chefes, sem funcionários, sem orçamento e sem escritório.** O que existe é apenas um grupo de pessoas dispostas a usar a tecnologia para resolver problemas sociais, aliado a uma cultura de colaboração de código aberto.

### Cultura de Hackathon

A cada dois meses, realiza-se um "Da Song" (um hackathon de grande escala), onde os participantes propõem ideias, formam equipes e colocam a mão na massa no local[^11]. O processo é:

1. **Proposta de três minutos**: qualquer pessoa pode subir ao palco para apresentar uma ideia.
2. **Formação livre de equipes**: quem tiver interesse pode se juntar ao projeto.
3. **Implementação imediata**: o trabalho começa no próprio dia.
4. **Apresentação de resultados**: à tarde, compartilha-se o progresso alcançado no dia.

**Ninguém é rejeitado e nenhuma ideia é negada.** O único requisito é: o projeto deve ser de código aberto, permitindo que outras pessoas possam continuar aprimorá-lo.

### Ferramentas de colaboração

- **Canais do Slack**: discussões cotidianas e compartilhamento de informações.
- **GitHub**: gerenciamento de código e controle de versão[^6].
- **HackMD**: documentos colaborativos e atas de reuniões.
- **Trello**: gerenciamento de projetos e acompanhamento de progresso.

### Três princípios fundamentais

1. **Código aberto**: o código, os dados e a documentação de todos os projetos são públicos.
2. **Descentralização**: não há uma hierarquia de liderança; qualquer pessoa pode iniciar um projeto.
3. **Ação acima de tudo**: "Talk is cheap, show me the code" (Falar é fácil, mostre-me o código).

> **💡 Você sabia?**
> No círculo do g0v, "Song" é uma abreviação de hackathon. O hackathon de um único dia e grande escala, organizado pelo grupo Jiu Song a cada dois meses, é chamado de "Da Song"; após o término do evento, os próprios participantes costumam organizar publicamente "Xiao Song" (hackathons menores) para dar continuidade aos projetos[^11]. Para quem quer participar pela primeira vez, mas não sabe por onde começar, o site oficial possui um guia para iniciantes[^1].

## Projetos importantes e impacto social

Ao longo de 8 anos, a comunidade g0v produziu centenas de projetos, muitos dos quais influenciaram diretamente políticas governamentais e o funcionamento da sociedade.

### Transparência dos trabalhos do Yuan Legislativo

As **atas do Yuan Legislativo** costumavam ser apenas em versão textual, e o público em geral dificilmente entendia o que os legisladores realmente faziam no Yuan. Voluntários do g0v criaram a plataforma "Transparência dos Trabalhos do Yuan Legislativo", oferecendo:

- **Transmissão ao vivo em tempo real**: transmissão ao vivo das sessões do Yuan Legislativo
- **Registros de fala**: estatísticas e busca de conteúdo das falas de cada legislador
- **Registros de votação**: resultados de votação de projetos de lei importantes
- **Acompanhamento de propostas**: processo completo desde a apresentação até a terceira leitura

O resultado foi: **os legisladores começaram a se importar com seus "dados".** Taxa de presença, número de interrogações, quantidade de propostas — esses números que antes ninguém ligava, agora têm sites que os compilam para você. Os representantes eleitos descobriram que cada movimento seu era monitorado, e o comportamento começou a mudar.

### vTaiwan: experimento de democracia digital

Em 2014, o g0v e o governo lançaram em parceria a plataforma vTaiwan[^7], permitindo que cidadãos participassem do processo de formulação de políticas. O caso mais famoso é a controvérsia do Uber:

**2015**, a operação do Uber em Taiwan provocou protestos de taxistas. A forma tradicional de lidar era o governo decidir unilateralmente, mas o vTaiwan ofereceu um terceiro caminho: deixar todas as partes interessadas dialogarem na plataforma online, buscando uma solução ganha-ganha.

Após meses de discussão online e workshops presenciais, formou-se a política de "táxis diversificados", que protegia os direitos dos taxistas tradicionais e permitia a existência de modelos de serviço inovadores.

**Foi a primeira vez que Taiwan usou a "democracia digital" para resolver uma controvérsia política.**

### Impulsionador do governo aberto

A defesa do g0v influenciou diretamente políticas governamentais:

- **2012**: projeto de visualização do orçamento impulsionou a abertura de dados orçamentários pelo governo
- **2013**: projeto de transparência do Yuan Legislativo promoveu a transmissão ao vivo das sessões
- **2014**: após o Movimento Girassol, o governo comprometeu-se a revisar a "Lei de Acesso à Informação Governamental"
- **2015**: plataforma vTaiwan tornou-se canal oficial de participação política do governo
- **2016**: Audrey Tang assumiu como Ministra da Política Digital, trazendo a experiência do g0v para dentro do governo

## Influência e conexões internacionais

A experiência do g0v não influenciou apenas Taiwan, mas inspirou o movimento de tecnologia cívica no mundo todo.

### Rede Code for All

O g0v é membro fundador da rede internacional **Code for All**[^8], colaborando estreitamente com organizações como Code for Japan (Japão), Code for Korea (Coreia do Sul), Code for America (EUA), entre outras.

**2019**, o g0v summit foi realizado em Taipé, reunindo comunidades de tecnologia cívica de mais de 30 países para compartilhar experiências e tecnologias.

### Cooperação internacional durante a pandemia

Em 2020, durante a pandemia, a experiência do mapa de máscaras do g0v foi aprendida por outros países:

- **Itália**: versão Roma do mapa de máscaras
- **Alemanha**: versão Berlim do mapa de máscaras
- **EUA**: mapa de EPI (equipamentos de proteção individual)
- **Coreia do Sul**: 마스크맵 (mapa de máscaras)

Voluntários do g0v também ajudaram ativamente outros países a construir sistemas semelhantes, compartilhando a experiência tecnológica de prevenção epidêmica de Taiwan com o mundo.

## Desafios e futuro

Como uma "organização sem chefe", o g0v enfrenta os desafios que todas as comunidades de código aberto enfrentam.

### Sustentabilidade dos projetos

Muitos projetos do g0v são "fruto de um impulso momentâneo", sem manutenção de longo prazo. O mapa de máscaras foi muito ativo durante a pandemia, mas após o fim da pandemia foi gradualmente deixado sem manutenção. **Como fazer bons projetos continuarem operando é o maior desafio do g0v.**

### Fadiga dos participantes

Oito anos de participação voluntária de alta intensidade levaram alguns contribuintes iniciais à fadiga. Como atrair novos sangues, como tornar a participação mais sustentável, são problemas que a comunidade precisa enfrentar.

### Relação com o governo

A relação do g0v com o governo é sutil: há cooperação e há fiscalização. Quando o governo abraça ativamente o código aberto e a democracia digital, o papel "antagônico" do g0v fica nebuloso. Como manter independência e espírito crítico na cooperação é um desafio contínuo.

### Desinformação e guerra de informação

Na era da guerra de informação, o princípio da abertura e transparência também pode ser abusado. Como manter a abertura evitando virar canal de propagação de desinformação é um novo desafio.

## Um experimento que continua

Em 2012, no momento em que Chia-liang Kao transformou gov.tw em g0v.tw, ele só queria expressar insatisfação com o governo. 12 anos depois, o g0v já se tornou parte da democracia de Taiwan, e uma força importante no movimento global de tecnologia cívica.

Esse experimento provou algumas coisas:

1. **A tecnologia pode ser ferramenta de participação cívica**, não apenas meio de lucro comercial
2. **Abertura e transparência são mais importantes que eficiência governamental**, porque a transparência traz eficiência
3. **Uma pequena raiva pode mudar o mundo**, desde que você esteja disposto a botar a mão na massa
4. **Fazer fork do governo não é derrubar o governo**, é provar que existe uma possibilidade melhor

Nesta era de retrocesso democrático, o g0v nos lembra: **cidadãos não são usuários do governo, são co-criadores.** O que o governo não faz bem, nós podemos fazer nós mesmos. O que o governo faz bem, nós podemos ajudar a fazer ainda melhor.

Não é uma revolução terminada, é um experimento contínuo. Cada hackathon, cada novo projeto, cada linha de código, respondem à mesma pergunta: na era digital, como pode ser a democracia?

A resposta ainda está sendo escrita, e cada pessoa disposta a contribuir é autora dessa resposta.

## Referências

[^1]: [Site oficial do g0v (Zero Hour Government)](https://g0v.tw/) — Portal da comunidade g0v, apresentando eventos de hackathon e os modelos de operação de diversos projetos.

[^2]: [Pasta de colaboração g0v hackfoldr](https://beta.hackfoldr.org/) — Plataforma de documentos compartilhados e colaboração de dados utilizada a longo prazo pela comunidade g0v.

[^3]: [A Guide to Win Democracy Back: Civic Tech Project and Community Handbook (Friedrich Naumann Foundation, 2025-06-09)](https://www.freiheit.org/fr/node/49973) — Manual de tecnologia cívica escrito com a participação da comunidade g0v e apresentado pela Fundação Friedrich Naumann, da Alemanha. O manual descreve o g0v como uma das forças mais importantes da democracia digital em Taiwan e um possível modelo para o mundo, incluindo casos da Coreia do Sul, Tailândia, Japão e Alemanha.

[^4]: [Manager: "Eu não tomo decisões nem dou ordens!" Audrey Tang: Quando a equipe é progressista e transparente, a melhor solução aparece](https://www.managertoday.com.tw/articles/view/62063) — Registra o processo de desenvolvimento do mapa de máscaras de farmácia entre 3 e 6 de fevereiro de 2020, bem como as versões subsequentes.

[^5]: [Entrevista com os desenvolvedores do Mapa de Máscaras](https://www.ithome.com.tw/news/136038) — Entrevista da iThome com os desenvolvedores do mapa de máscaras, registrando a trajetória dos desenvolvedores no projeto de prevenção à pandemia.

[^6]: [Organização g0v no GitHub](https://github.com/g0v) — Repositórios de código e registros de colaboração dos projetos de código aberto da comunidade g0v.

[^7]: [Plataforma de democracia digital vTaiwan](https://vtaiwan.tw/) — Plataforma de discussão de políticas online e construção de consenso, fruto da colaboração entre o g0v e o governo.

[^8]: [Rede internacional Code for All](https://codeforall.org/) — Site oficial da rede internacional Code for All, que conecta organizações de tecnologia cívica ao redor do mundo.

[^9]: [The Reporter: Antes da conclusão do Mapa de Máscaras, havia esta história emocionante](https://www.storm.mg/lifestyle/3159648) — Publicado em 30 de outubro de 2020, narra como Wu Zhan-wei colocou o mapa de máscaras das lojas de conveniência em seu próprio site às dez da manhã de 2 de fevereiro.

[^10]: [TechNews: Os bastidores do primeiro dia do sistema de registro nominal de máscaras](https://technews.tw/2020/02/08/behind-the-scenes-of-mask-real-name-system/) — Reportagem de 8 de fevereiro de 2020, explicando que a versão do mapa para lojas de conveniência dependia de relatos manuais dos internautas.

[^11]: [Hackathon g0v (g0v Juson)](https://jothon.g0v.tw/) — Página do evento Juson, descrevendo que os hackathons ocorrem uma vez a cada dois meses, com duração de um dia, apresentações de propostas de três minutos e relatórios de resultados de cinco minutos; após o evento, os participantes realizam o "Jiu Xiao Song" (convite aberto para pequenos projetos).

## Temas relacionados

- [Fundação Cultura Aberta](/pt/technology/open-culture-foundation): a fundação por trás do g0v que faz contabilidade, emite recibos, assume a administração da comunidade, e sua história de crescer dos bastidores para cão de guarda dos direitos digitais
- [Indústria de semicondutores](/pt/technology/taiwan-semiconductor-industry): a base do poder tecnológico de Taiwan
- [Mini Taiwan Pulse](/pt/technology/mini-taiwan-pulse-civic-tech): implementação pessoal de código aberto de tecnologia cívica em 2026 — usa dados abertos TDX + Three.js para desenhar Taiwan como trilhos de luz 3D
