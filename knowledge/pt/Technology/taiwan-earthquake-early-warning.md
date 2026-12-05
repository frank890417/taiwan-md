---
title: 'Alerta de Terremoto: Taiwan consegue ganhar mais dez segundos, mas não o tempo perto do epicentro'
description: 'Após um terremoto, as ondas P chegam primeiro com baixa amplitude; as ondas S são destrutivas e vêm depois. O alerta precoce usa essa lacuna física.'
date: 2026-08-19
category: 'Technology'
tags:
  [
    'Alerta de terremoto',
    'P-Alert',
    'tecnologia de prevenção de desastres',
    'ciência sísmica',
    'resiliência social',
  ]
subcategory: '防災科技'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-08-19
lastHumanReview: false
curation: 'incubating'
readingTime: 10
translatedFrom: 'Technology/地震預警系統.md'
sourceCommitSha: '3a84a6cfe6'
sourceContentHash: 'sha256:8ecbda1ce4216015'
sourceBodyHash: 'sha256:75c9a6e5a001effb'
translatedAt: '2026-12-05T13:02:43+08:00'
---

> **Visão geral de 30 segundos:** Após o terremoto de Chi-Chi em 1999, Taiwan integrou gradualmente a observação sísmica, a comunicação em tempo real e a prevenção de desastres escolares. Os alertas de terremotos fortes de hoje não são previsões; eles utilizam as ondas P, que chegam primeiro, para emitir notificações antes das ondas S, que são mais destrutivas. Quanto mais longe do epicentro, mais segundos ou até dezenas de segundos podem ser ganhos; quanto mais perto do epicentro, pode ser que nada seja recebido. O terremoto de Hualien em 2024 mostrou que o verdadeiro desafio não é apenas a "velocidade", mas também a capacidade de estimar corretamente a intensidade quando a direção da ruptura muda.

# Os sensores de baixo custo de Wu Yi-min começaram com uma pergunta

À 1h47 da manhã de 21 de setembro de 1999, o terremoto de Chi-Chi (集集) levou os problemas de prevenção de desastres sísmicos de Taiwan dos livros didáticos para a porta de cada família. Este terremoto de magnitude 7,6 causou mais de 2.400 mortes e mais de 11.000 feridos. Pesquisas e reformas de engenharia posteriores transformaram a questão "podemos fazer algo extra antes que o tremor forte chegue?" em um problema de nível nacional. [^1]

![Mapa de intensidade do terremoto de Chi-Chi de 1999 (Domínio público; USGS, via Wikimedia Commons)](https://upload.wikimedia.org/wikipedia/commons/8/81/1999_Chi-Chi_earthquake_intensity_map.jpg)

_Figura: Mapa de intensidade do terremoto de Chi-Chi de 1999. Domínio público; [página de arquivo do Wikimedia Commons](https://commons.wikimedia.org/wiki/File:1999_Chi-Chi_earthquake_intensity_map.jpg). [^11]_

![Mapa da localização do epicentro do terremoto de Chi-Chi de 1999 (Domínio público; USGS, via Wikimedia Commons)](https://upload.wikimedia.org/wikipedia/commons/8/80/Taiwan_M7.6_earthquake_1999_map.jpg)

_Figura: Mapa da localização do epicentro do terremoto de Chi-Chi. Domínio público; [página de arquivo do Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Taiwan_M7.6_earthquake_1999_map.jpg). [^12]_

A equipe de pesquisa do professor Wu Yi-min (吳逸民), do Departamento de Ciências Geológicas da Universidade Nacional de Taiwan, desenvolveu posteriormente um alerta de ondas P de baixo custo. Ele não espera o terremoto terminar; em vez disso, lê as primeiras ondas P que chegam e estima a magnitude dos tremores subsequentes. A chave desta ideia não é fazer o instrumento adivinhar "onde haverá um terremoto amanhã", mas transformar um terremoto que já ocorreu em uma mensagem que ainda pode ser utilizada. [^2]

📝 Nota do curador: O aspecto mais contra-intuitivo do alerta de terremotos em Taiwan é que, quanto menos ele parece uma "profecia", mais se aproxima de uma tecnologia real que salva vidas.

Desde 1991, Taiwan construiu gradualmente estações de campo livre para acumular dados de terremotos fortes. O terremoto de Chi-Chi deixou um grande volume de registros próximos a falhas, permitindo que pesquisadores coloquem ondas sísmicas, condições do solo e respostas de edifícios no mesmo gráfico. Uma retrospectiva da Universidade Dong Hwa (東華大學) aponta que esses dados de observação sustentaram posteriormente os boletins sísmicos rápidos, o design antissísmico e a pesquisa em engenharia sísmica. [^3]

O P-Alert, em operação desde 2013, utiliza sensores MEMS de baixo custo para formar uma rede de alta densidade. A página do projeto do Instituto de Ciências da Terra da Academia de Ciências de Taiwan lista atualmente 786 estações de medição. Elas não apenas emitem alertas locais, mas também fornecem informações sísmicas em tempo real e dados de forma de onda, permitindo que pesquisadores criem mapas de intensidade rapidamente. [^4]

O "baixo custo" aqui não é sinônimo de "barato", mas sim uma estratégia de densidade. Se cada estação tivesse que usar instrumentos caros, seria difícil espalhar a rede com densidade suficiente. Com a queda no custo dos sensores, mais estações podem ser instaladas em escolas, unidades de pesquisa e diferentes regiões, permitindo que o sistema veja mais cedo onde o terremoto começa e para onde ele se desloca.

Essa densidade também mudou o uso das informações pós-terremoto. O P-Alert não responde apenas a "onde vai tremer primeiro", mas também pode compor mapas de intensidade a partir dos sinais em tempo real de cada estação, permitindo que as unidades de socorro vejam antecipadamente as direções possivelmente afetadas. Um estudo sobre o terremoto de Dapu, em Chiayi, em 2025, mostrou que o P-Alert produziu mapas de intensidade detalhados 36 segundos após o evento. Sensores locais dentro de 30 km do epicentro também podem fornecer notificações antes dos alertas regionais. [^9]

![Falha de Chelongpu atravessando uma pista de atletismo escolar (CC BY-SA 2.0; Bob Yeats/Oregon State University, via Wikimedia Commons)](https://upload.wikimedia.org/wikipedia/commons/c/c7/Running_track_after_1999_Chichi_earthquake_in_Taiwan.jpg)

_Figura: Foto do local da falha de Chelongpu atravessando uma pista de atletismo em Taiwan após o terremoto de 1999. Autor: Bob Yeats; Fonte: Oregon State University; [Licença CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/); [página de arquivo do Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Running_track_after_1999_Chichi_earthquake_in_Taiwan.jpg). [^13]_

# Alerta não é previsão: as ondas P chegam primeiro, as ondas S são as destrutivas

Após um terremoto, o que chega primeiro são as ondas P. Elas têm velocidade maior e amplitude geralmente menor. As ondas S e as ondas de superfície, que chegam em seguida, costumam trazer tremores mais fortes. O alerta precoce de terremotos fortes utiliza justamente essa lacuna física: a estação recebe primeiro as ondas P, o sistema calcula rapidamente a localização e a magnitude, e então notifica as áreas possivelmente afetadas antes da chegada das ondas S. [^5]

O Centro Meteorológico Central (CWA) separa claramente esta tecnologia da previsão de terremotos. O alerta é uma notificação rápida "após o terremoto já ter ocorrido". A previsão é a tentativa de estimar tempo, local e magnitude antes do terremoto acontecer, algo que ainda não pode ser feito com precisão a curto prazo. [^5]

Para Taiwan, esses segundos não são apenas unidades científicas abstratas. Segundo explicações do CWA, os procedimentos atuais para terremotos de médio e grande porte sentidos a até 10 km da costa da ilha principal de Taiwan completam as informações preliminares e a estimativa de intensidade em média entre 20 a 30 segundos após o evento. Em áreas a mais de 100 km do epicentro, é possível obter um tempo de alerta de cerca de 10 segundos ou mais. [^5]

A distância determina, portanto, tanto o valor quanto as limitações do alerta. Em locais muito próximos ao epicentro, as ondas S podem chegar antes que o sistema complete a interpretação, criando uma zona cega de alerta. Em locais mais distantes, embora a mensagem chegue um pouco mais tarde, ela pode ser crucial para desacelerar trens, parar linhas de produção em fábricas, desligar o gás ou permitir que as pessoas busquem abrigo imediato. [^5]

📝 Nota do curador: A métrica do alerta não é apenas "precisão", mas sim "o que esses dez segundos permitem que alguém faça primeiro".

O alerta local lê as ondas P diretamente perto do usuário, estimando o tremor subsequente no local. O alerta regional integra múltiplas estações próximas à fonte para localizar e estimar a magnitude, projetando então a intensidade em outras áreas. Ambos podem formar um sistema híbrido, priorizando os resultados que atingem os critérios de emissão mais rapidamente. [^3]

O serviço de alerta sísmico via celular do CWA também indica claramente que as notificações são enviadas aproximadamente 10 a 15 segundos após o terremoto e utilizam apenas parte dos dados próximos ao epicentro para ganhar velocidade; por isso, a intensidade estimada pode diferir da sensação real. [^10]

Isso explica por que não se deve confiar em apenas um aplicativo de celular para alertas sísmicos. O valor do alerta vem da conexão entre estações, algoritmos, comunicações, receptores e processos de resposta. Sem qualquer um desses elos, o que resta pode ser apenas um som na tela.

# O terremoto de Hualien fez a "velocidade" encontrar o problema da direção

O terremoto de Hualien em 6 de fevereiro de 2018 tornou-se um caso importante para testar o P-Alert. Equipes de pesquisa analisaram o desempenho da rede de baixo custo durante este evento de magnitude 6,4, demonstrando como as estações de alta densidade podem produzir rapidamente mapas de intensidade e informações de alerta local após o tremor. [^6] Revisões acadêmicas indicam que, no terremoto de Hualien em 2018, após o sistema regional emitir o alerta, a rede local do P-Alert ainda conseguiu fornecer entre 2 a 8 segundos de alerta em certas zonas cegas. [^6]

Em 3 de abril de 2024, ocorreu um terremoto de magnitude 7,4 no mar ao largo de Hualien. Pesquisas subsequentes indicaram que o sistema do CWA estimou uma magnitude de 6,8 em 15 segundos. Devido a essa subestimativa, a área metropolitana de Taipé não recebeu o alerta que seria disparado pelo limiar original, embora a intensidade sentida em Taipé tenha atingido quase o nível 5. [^7]

Isso não é uma história de "falha total do sistema", mas sim de um problema mais complexo: quando a ruptura sísmica se estende rapidamente em uma direção, se o sistema detectar apenas parte das estações no início, a distribuição das estações e a direção dos dados podem levar a uma superestimação ou subestimação da magnitude. Pesquisas descobriram que usar apenas as estações ao norte resulta em superestimação, enquanto usar apenas as do sul pode resultar em subestimação. A forma como as estações estão distribuídas afeta diretamente a interpretação do alerta. [^7]

O terremoto de Hualien de 2024 também lembrou que a magnitude não determina sozinha os danos. Estudos comparando os terremotos de Hualien de 2018 e 2024 apontaram que o de 2018 foi mais raso e a falha de Milun (米崙) rompeu através da cidade de Hualien, causando movimentos de solo localmente muito fortes. O de 2024 teve magnitude maior, mas o foco foi mais profundo e não houve a mesma ruptura superficial, resultando em padrões de danos diferentes. [^8]

📝 Nota do curador: Um número maior não corresponde necessariamente a uma ferida urbana maior. O que realmente determina como as pessoas se machucam é também a profundidade, a direção, o tipo de solo e a construção.

Pesquisas após o terremoto de Hualien também indicaram que alertas em tempo real e redes de compartilhamento de dados sísmicos ajudam na evacuação e resposta, mas são apenas parte da resiliência. A resistência antissísmica das construções, o reforço escolar, os processos de decisão dos governos locais, as organizações civis e a experiência de abrigo também determinam se a mensagem se transformará em ação após o alerta soar. [^8]

# Das estações às fábricas: para quem distribuir esses dez segundos?

## Estudantes do ensino médio transformaram a zona cega em um aplicativo

Quando Lin Rui (林睿) estava no primeiro ano do ensino médio na Fudan High School, em Taoyuan, ele começou a pensar: "Existe uma maneira de saber mais rápido que um terremoto está chegando?". Ele e Guo Chen-yu (郭宸毓) não começaram com um tema de feira de ciências ou uma tarefa escolar; eles compraram materiais, montaram seus próprios sensores de aceleração e enviaram os tremores detectados para um servidor. Essa caixa, menor que um power bank, custava menos de NT$800 por unidade. Posteriormente, a dupla expandiu as estações, formando a equipe ExpTech de 15 pessoas entre escolas, e criou o aplicativo DPIP para alertas meteorológicos e sísmicos. [^15] [^16]

Quando a agência de notícias CNA reportou em 2024, a equipe já havia instalado mais de 150 sismógrafos caseiros em escolas e residências. O DPIP envia os sinais das estações para o servidor e, com base na localização do usuário, estima o tempo de chegada da onda sísmica e a intensidade do tremor. O objetivo não é "prever" o terremoto, mas transformar a diferença de tempo enquanto o alerta regional de nível nacional ainda está processando os cálculos em uma camada de observação civil que pode notificar o usuário primeiro. [^14]

📝 Nota do curador: A história de Lin Rui não é sobre "estudantes vencendo o CWA", mas sobre decompor a tecnologia de prevenção de desastres em um problema que um estudante pode enfrentar: primeiro faça um sensor para que os dados retornem, e depois pense se ele pode oferecer uma porta de entrada de julgamento antes que as pessoas mais próximas do epicentro recebam o alerta oficial.

O DPIP evoluiu para além dos alertas sísmicos. A biblioteca de código aberto da ExpTech descreve-o como uma plataforma de integração de informações de prevenção de desastres, integrando alertas de terremotos fortes, intensidade em tempo real, relatórios sísmicos, clima e vários tipos de avisos de desastres. Sua rede de observação TREM-Net é composta por dois subsistemas: observação de sismos fortes e microtremores. Essa mudança é importante: um aplicativo que começou no ensino médio não é apenas um som de alerta no celular, mas coloca a observação, o serviço de dados e a interface do usuário dentro de um mesmo problema público de prevenção de desastres. [^17]

O DPIP também torna a pergunta "um aplicativo civil pode substituir o alerta oficial?" uma abordagem equivocada. Lin Rui e sua equipe ainda precisam dos dados, da capacidade de medição e das interfaces de cooperação do CWA. As estações civis complementam com densidade, sinais locais e velocidade para o usuário final. Quando ambos conhecem suas limitações, a cooperação não transforma alguns segundos em uma "garantia absoluta de segurança". [^14] [^15] [^17]

Os cenários de aplicação listados pelo CWA são muito concretos: veículos de alta velocidade podem desacelerar, tubulações de gás ou sistemas de suporte à vida podem ser desligados, linhas de produção de fábricas podem parar e discos rígidos de computadores podem pausar a leitura/escrita. Essas funções não exigem que as pessoas entendam sismologia, mas sim conectam o alerta a controles automáticos já projetados. [^5]

As escolas são outra aplicação. Quando os alertas de terremotos fortes foram promovidos inicialmente, o sistema usou escolas primárias e secundárias de todo o país como alvo de teste e divulgação, pois as escolas têm responsabilidades claras de resposta e oportunidades para praticar "o que fazer quando o alerta soar" durante exercícios regulares. [^5]

Uma retrospectiva da Universidade Dong Hwa menciona que Taiwan desenvolveu gradualmente alertas locais, regionais e híbridos, estendendo a aplicação para o trem de alta velocidade, a ferrovia de Taiwan (TRA), elevadores, gás, eletricidade e guias de evacuação. O problema mudou de "existe um alerta?" para "quais equipamentos já estão conectados e quem sabe qual é o próximo passo?". [^3]

Mais importante ainda, os dados de alerta podem ajudar a priorizar ações antes que o tremor pare completamente. Um mapa de intensidade não dirá diretamente aos socorristas qual prédio certamente desabará, mas pode colocar as observações das estações, as condições do solo e a direção da ruptura no mesmo espaço, marcando primeiro as áreas que precisam de verificação. Isso faz com que o valor do P-Alert não esteja apenas nos segundos antes do alerta, mas também no primeiro mapa de informações após ele. [^4] [^9]

Para o cidadão comum, a função mais importante do alerta costuma ser menor: parar de correr, afastar-se de vidros e proteger-se no local até que o tremor principal passe. Se toda a expectativa for colocada em quanto tempo o alerta chega antecipadamente, pode-se negligenciar que a fixação de móveis e os exercícios regulares são proteções de escala temporal muito maior.

# O fato de não poder garantir que tocará sempre é o que o sistema deve deixar claro

Os alertas de terremotos fortes têm algumas limitações estruturais. Áreas próximas ao epicentro podem cair na zona cega do alerta. Se dois terremotos ocorrerem em um intervalo muito curto, o sistema pode ter dificuldade em distinguir as formas de onda. Ruídos de fundo nas estações, qualidade da comunicação ou interferência humana também podem causar alarmes falsos. O CWA inclui explicitamente essas limitações em suas descrições técnicas, em vez de vender o alerta como uma garantia infalível. [^5]

Pesquisas sobre o terremoto de Hualien de 2024 trouxeram outra limitação à luz: o sistema deve tomar decisões enquanto os dados ainda estão incompletos, enfrentando a incerteza da direção da ruptura, a distribuição espacial das estações e a estimativa da magnitude. Parâmetros mais estáveis, configurações de estações mais abrangentes e informações de um segundo relatório são as direções para a melhoria contínua da pesquisa. [^7]

Portanto, "não receber um alerta" não é sinônimo de "não há risco sísmico", e "receber um alerta" não significa "saber onde o desastre ocorrerá". O alerta é uma porta de entrada para a comunicação de risco; depois dele, ainda são necessários o design de edifícios, a organização comunitária, o controle de tráfego, a medicina e o resgate.

📝 Nota do curador: Uma tecnologia de prevenção de desastres madura não promete que não errará, mas aponta onde os erros podem ocorrer, para que as pessoas saibem onde está o próximo nível de proteção.

# O que Taiwan comprou não é o futuro, mas a escolha

Dos sensores de ondas P de baixo custo da equipe de Wu Yi-min ao P-Alert operando desde 2013 e aos alertas regionais do CWA, o que Taiwan acumulou não foi uma invenção isolada, mas um conjunto de experiências que conectam a ciência sísmica aos sistemas públicos. [^2] [^4] [^5] [^9]

Essa experiência carrega as próprias condições geográficas de Taiwan: uma ilha pequena, com terremotos frequentes e população e indústria altamente concentradas; portanto, a densidade das estações e a velocidade do alerta devem ser exigidas simultaneamente. Para uma sociedade que não pode saber antecipadamente quando um terremoto ocorrerá, o progresso mais pragmático não é encontrar uma profecia mágica, mas tornar cada alerta mais próximo da realidade, cada edifício mais capaz de suportar tremores e cada pessoa ciente do que pode fazer naqueles poucos segundos.

Na próxima vez que um alerta soar, o sistema pode ganhar apenas alguns segundos para certas regiões. Mas se esses segundos já estiverem conectados às decisões de trens, fábricas, escolas e famílias, eles não serão apenas uma contagem regressiva. Eles são a maneira pela qual Taiwan escolhe se preparar antecipadamente, mesmo sob as condições de não poder prever terremotos.

## Referências

[^1]: [A preliminary report on the 1999 Chi-Chi (Taiwan) earthquake](https://www.usgs.gov/publications/a-preliminary-report-1999-chi-chi-taiwan-earthquake) — Detalhes da página de publicação do USGS, registrando o relatório de investigação preliminar do terremoto de Chi-Chi, servindo como ponto de partida histórico para o desenvolvimento da tecnologia de prevenção de desastres em Taiwan.

[^2]: [Construção de um sistema de observação de movimentos intensos do solo em tempo real usando alertas de ondas P de baixo custo e sua aplicação no alerta de terremotos](https://www.airitilibrary.com/Article/Detail/U0001-0108201312590300) — Página de detalhes da pesquisa explicando a construção de um sistema de observação de movimentos intensos do solo usando sensores MEMS de baixo custo, validando o tempo de produção de relatórios de alerta e mapas de intensidade com casos de terremotos desde 2013.

[^3]: [Do terremoto de 921 ao terremoto de 0403: uma breve discussão sobre o desenvolvimento da tecnologia de prevenção de desastres sísmicos em Taiwan](https://journal.ndhu.edu.tw/%E5%BE%9E921%E5%9C%B0%E9%9C%87%E5%88%B00403%E5%9C%B0%E9%9C%87%EF%BC%8C%E6%B7%BA%E8%AB%87%E5%8F%B0%E7%81%A3%E5%9C%B0%E9%9C%87%E9%98%B2%E7%81%BD%E7%A7%91%E6%8A%80%E7%9A%84%E7%99%BC%E5%B1%95/) — Pesquisadores da Universidade Dong Hwa revisam a rede de observação, os princípios de alerta, cenários de aplicação e o contexto de prevenção dos terremotos de 921 e 0403.

[^4]: [P-Alert](https://palert.earth.sinica.edu.tw/) — Página do projeto P-Alert da Academia de Ciências de Taiwan explicando a origem do plano, a operação desde 2013 e a rede de observação de alta densidade com 786 estações.

[^5]: [Boletim Sísmico — Princípios do Alerta Precoce de Terremotos Fortes](https://scweb.cwa.gov.tw/zh-tw/guidance/eew/3) — Explicação do CWA sobre a diferença entre alerta e previsão, princípios das ondas P e S, tempo de alerta, zonas cegas e limitações de alarmes falsos.

[^6]: [A Review on the Development of Earthquake Warning System Using Low-Cost Sensors in Taiwan](https://pmc.ncbi.nlm.nih.gov/articles/PMC8622038/) — Revisão acadêmica usando o terremoto de Hualien em 2018 para explicar a diferença entre alertas regionais e locais, bem como o desempenho do P-Alert ao fornecer de 2 a 8 segundos de alerta em zonas cegas.

[^7]: [Magnitude determination for earthquake early warning using P-alert low-cost sensors during 2024 Mw7.4 Hualien, Taiwan earthquake](https://www.nature.com/articles/s41598-025-97748-z) — Estudo sobre a estimativa precoce da magnitude no terremoto de Hualien em 2024, o problema da subestimativa e o impacto da direção da ruptura e da distribuição das estações.

[^8]: [Earthquake disaster resilience in Taiwan observed from the April 2024 ML 7.1 Hualien earthquake](https://www.frontiersin.org/journals/built-environment/articles/10.3389/fbuil.2025.1593942/full) — Estudo internacional que organiza as diferenças de foco sísmico, medidas antissísmicas, compartilhamento de dados de alerta e resiliência a desastres do terremoto de Hualien de abril de 2024.

[^9]: [Performance of the P-Alert real-time shakemaps system and onsite warning during the 2025 ML6.4 Dapu earthquake](https://link.springer.com/article/10.1007/s44195-025-00086-w) — Estudo sobre a diferença de tempo entre os mapas de intensidade do P-Alert, o alerta local e o alerta regional do CWA durante o terremoto de Dapu em 2025.

[^10]: [Earthquake App](https://www.cwa.gov.tw/V8/E/S/eservice/app/app_e.html) — Explicação do CWA de que as notificações de alerta sísmico via celular são enviadas cerca de 10 a 15 segundos após o terremoto, e sobre as limitações de estimativa de intensidade, zonas cegas e erros de informação.

[^11]: [File:1999 Chi-Chi earthquake intensity map.jpg](https://commons.wikimedia.org/wiki/File:1999_Chi-Chi_earthquake_intensity_map.jpg) — Página do Wikimedia Commons indicando que este mapa de intensidade do USGS é de domínio público; o texto utiliza o link direto do arquivo original sem baixar a imagem.

[^12]: [File:Taiwan M7.6 earthquake 1999 map.jpg](https://commons.wikimedia.org/wiki/File:Taiwan_M7.6_earthquake_1999_map.jpg) — Página do Wikimedia Commons indicando que este mapa do epicentro de Chi-Chi do USGS é de domínio público; o texto utiliza o link direto do arquivo original sem baixar a imagem.

[^13]: [File:Running track after 1999 Chichi earthquake in Taiwan.jpg](https://commons.wikimedia.org/wiki/File:Running_track_after_1999_Chichi_earthquake_in_Taiwan.jpg) — Página do Wikimedia Commons indicando o autor Bob Yeats, fonte Oregon State University, licença CC BY-SA 2.0; o texto mantém o autor, a fonte e o link da licença.

[^14]: [Estudantes de ensino médio desenvolvem em grupo o aplicativo de alertas sísmicos DPIP; criam sismógrafos caseiros e oferecem suporte ao público](https://www.cna.com.tw/news/ahel/202404260334.aspx) — Reportagem da CNA sobre Lin Rui, Guo Chen-yu, a equipe ExpTech, os mais de 150 sismógrafos caseiros, as funções do aplicativo e a cooperação com o CWA.

[^15]: [Desenvolvendo o aplicativo de alertas sísmicos DPIP com 500 mil downloads: Lin Rui, graduado da Fudan High School](https://today.line.me/tw/v3/article/2DONplz) — Detalhes do artigo LINE TODAY registrando o desenvolvimento de Lin Rui desde o primeiro ano, sensores de baixo custo, 180 pontos de observação, equipe de 15 pessoas e o processo de desenvolvimento no ensino médio.

[^16]: [Desenvolvido por uma equipe de estudantes! Aplicativo de terremoto "assina contrato com o CWA" e oferece suporte para esclarecer dúvidas](https://news.tvbs.com.tw/life/2468525) — Detalhes do artigo da TVBS relatando a entrevista da CNA, registrando a identidade de Lin Rui como estudante, a equipe de 15 pessoas, os mais de 150 sismógrafos caseiros, a cooperação com o CWA e o tratamento de alarmes falsos.

[^17]: [ExpTechTW/DPIP: Disaster Prevention Information Platform](https://github.com/ExpTechTW/DPIP) — Repositório oficial do DPIP explicando a integração de terremotos, clima e avisos de desastres no aplicativo, além de apresentar a rede de observação TREM-Net mantida pela ExpTech e suas fontes de dados.
