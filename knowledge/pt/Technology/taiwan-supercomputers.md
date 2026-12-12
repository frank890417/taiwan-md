---
title: 'Supercomputadores de Taiwan: capazes de criar os chips mais rápidos do mundo, mas quase sem poder computacional próprio'
description: 'Em maio de 2018, o Taiwania 1 foi ativado em uma sala de 33 m², com 1,33 PFLOPS, entrando no TOP100 mundial. Sete meses depois, o Taiwania 2 atingiu a 20ª posição com 9 PFLOPS. Sete anos depois, o Nano 4 do projeto Chip Innovation 26 chegou a 81,5 PFLOPS; Taiwan finalmente tem poder para treinar grandes modelos, mas eletricidade, talentos e aplicações são os próximos desafios.'
date: 2026-12-11
category: 'Technology'
tags:
  [
    'Supercomputadores de Taiwan',
    'Taiwania',
    'NCHC',
    'TOP500',
    'Inteligência Artificial',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-11
lastHumanReview: false
difficulty: 'intermediate'
readingTime: 10
curation: 'incubating'
translatedFrom: 'Technology/超級電腦.md'
sourceCommitSha: '0a19bca323'
sourceContentHash: 'sha256:445b1ff61706494e'
sourceBodyHash: 'sha256:41958164070dc6fd'
translatedAt: '2026-12-12T05:00:48+08:00'
---

# Supercomputadores de Taiwan: capazes de criar os chips mais rápidos do mundo, mas quase sem poder computacional próprio

> **Resumo em 30 segundos:** Taiwan fabrica chips de IA para o mundo todo; os processos avançados da TSMC e os servidores de IA da Foxconn e da Quanta sustentam a maior parte do hardware de IA global. Mas antes de 2018, Taiwan possuía apenas um supercomputador de nível nacional, o Forerunner, com 177 TFLOPS; projetos de pesquisa precisavam entrar em filas de espera, reduzindo a resolução das simulações ao mínimo. Sete anos depois, o Nano 4 do projeto Chip Innovation 26 atingiu 81,5 PFLOPS, alcançando a 29ª posição no TOP500 mundial, garantindo que Taiwan finalmente tivesse poder computacional para treinar grandes modelos.

![Supercomputador Taiwania 3](/article-images/technology/taiwania-3-supercomputer.webp)

_Legenda: Supercomputador Taiwania 3. Fotografia: Academia Nacional de Pesquisa, publicada via Focus Taiwan (CNA), Wikimedia Commons, Licença de Dados Abertos do Governo Versão 1 (OGDL-Taiwan-1.0)._

Em novembro de 2018, quando a lista mundial TOP500 de supercomputadores foi publicada, uma máquina chamada Taiwania 2 ocupou o 20º lugar, e no ranking de eficiência energética Green500, ficou em 10º. Este foi o melhor desempenho de um supercomputador de Taiwan desde sua inclusão na lista, ficando atrás apenas de Estados Unidos, China, Suíça, Japão, Alemanha, Coreia do Sul, Itália e França. [^1]

Este ranking deve ser visto ao lado de outro fato: os wafers da TSMC, os servidores da Quanta e as linhas de montagem da Foxconn sustentam o hardware da revolução global da IA, mas, no início daquele mesmo ano, pesquisadores taiwaneses que precisavam realizar simulações climáticas, triagem de medicamentos ou treinamento de IA tinham que enfrentar filas para usar uma única máquina. Ser capaz de fabricar chips não significa necessariamente ter poder computacional; este é o ponto de partida da história dos supercomputadores de Taiwan.

## Uma sala de 33 m² abrigando 1,33 quatrilhões de operações

O Taiwania 1 foi ativado em maio de 2018, com o nome inspirado na árvore nativa de Taiwan, a _Taiwanshan_ (Taiwan Cypress), e seu nome em inglês é Taiwania. Durante a inauguração, Xie Xi-kun (謝錫堃), diretor do NCHC (Centro Nacional de Computação de Alta Performance), afirmou que esta máquina deveria ser como o Taiwan Cypress: um alicerce sólido para a pesquisa tecnológica de Taiwan. [^2]

Sua capacidade era de 1,33 PFLOPS (ou seja, 1,33 quatrilhão de operações de ponto flutuante por segundo), ocupando o 95º lugar no TOP500. Foi o primeiro computador de alto desempenho público de Taiwan a atingir o nível Peta. [^2] A máquina era composta por 630 nós de computação puramente CPU e 64 nós com CPUs adicionais de GPU, possuindo 25.200 núcleos Intel CPU, 256 GPUs NVIDIA P100 e 3,4 PB de armazenamento. Tudo isso ocupava uma sala de apenas 33 m², com um poder computacional cerca de sete vezes maior que o da geração anterior, o Forerunner.

O Forerunner, lançado em 2011, tinha apenas 177 TFLOPS e já estava operando no limite em 2018. Os projetos de pesquisa formavam longas filas, o tempo de espera aumentava e a resolução das simulações precisava ser reduzida ao mínimo. [^2] Após a chegada do Taiwania 1, o uso foi aberto à academia e à indústria, com taxas correspondentes a apenas um décimo do custo operacional. O NCHC estimou que 70% da capacidade seria utilizada em dois anos, atingindo a carga total no terceiro ano.

O número de 33 m² ilustra bem a situação da época. O Taiwania 1 não era um edifício ou um campus inteiro; era uma máquina do tamanho de uma sala, tentando acomodar as necessidades de computação científica de uma ilha inteira. A sala era pequena, mas a ambição era enorme.

## Sete meses para atingir 9 PFLOPS e o 20º lugar mundial

Enquanto o Taiwania 1 foi projetado para computação científica geral, o Taiwania 2 foi focado em IA desde o início. Em 2018, o NCHC formou uma "equipe nacional" composta pelo Quanta, ASUS e Taiwan Mobile, construindo o Taiwania 2 em apenas sete meses. Ele alcançou 9 PFLOPS, ocupando o 20º lugar no TOP500 e o 10º no Green500. [^1]

Sua arquitetura era direta: 252 nós, cada um com duas CPUs Intel Xeon Gold e oito GPUs NVIDIA V100, com eficiência energética de 11,285 GF/W e consumo de 798 kW. [^1] A performance estimada inicialmente era de apenas 7 PFLOPS, mas a equipe, após otimizações, elevou o desempenho para 9 PFLOPS.

A alocação de recursos também foi bem definida: metade da capacidade computacional foi destinada a projetos estratégicos liderados pelo governo e à academia (incluindo robótica inteligente, campos de teste para carros autônomos e centros de pesquisa de inovação em IA); a outra metade foi destinada à indústria inovadora, aplicada em fintech, manufatura inteligente, saúde digital e cidades inteligentes. [^1] Esta máquina tornou-se uma das principais fontes de poder computacional para projetos de treinamento de Grandes Modelos de Linguagem (LLMs) em chinês tradicional em Taiwan.

O prazo de sete meses também é digno de nota. Do design à montagem e testes de desempenho, a equipe nacional entregou uma máquina que alcançou o 20º lugar mundial, acompanhando o ritmo dos desafios do TOP500, que ocorrem duas vezes por ano. A velocidade, por si só, foi a primeira história desta máquina.

| Máquina                   | Ativação         | Poder Computacional | Arquitetura                   |
| :------------------------ | :--------------- | :------------------ | :---------------------------- |
| Taiwania 1                | Maio de 2018     | 1,33 PFLOPS         | Base CPU, com GPUs adicionais |
| Taiwania 2                | Novembro de 2018 | 9 PFLOPS            | Base GPU, computação de IA    |
| Taiwania 3                | Novembro de 2020 | 2,7 PFLOPS          | CPU para uso geral            |
| Taiwania 4                | 2024             | 3,53 PFLOPS         | CPU, Intel Xeon               |
| Chip Innovation 26 Nano 4 | 2025             | 81,5 PFLOPS         | GPU, H200                     |

## CPUs para o clima, GPUs para modelos

O Taiwania 3 foi lançado em novembro de 2020, com 900 nós de computação e um total de 50.400 núcleos, utilizando CPUs Intel Xeon Platinum 8280, com poder total de 2,7 PFLOPS. [^6] Diferente da linha focada em GPU do Taiwania 2, o ponto forte do número 3 são áreas que exigem intensa computação científica, como física, química, ciências atmosféricas e mecânica de fluidos. O sistema operacional é CentOS, o escalonador de tarefas é o Slurm e os nós são conectados por rede de alta velocidade InfiniBand.

Após o Taiwania 3, a linha da série Taiwania começou a se bifurcar: um lado continuou com máquinas baseadas em CPU para servir às ciências básicas, enquanto o outro seguiu para máquinas baseadas em GPU para atender à IA. Essa divisão fica clara no Taiwania 4.

O Taiwania 4 foi construído pela ASUS. [^6] Quando a NVIDIA anunciou dois supercomputadores de Taiwan em maio de 2023, mencionou que este utilizaria o Grace CPU Superchip. [^3] Nos apresentações do NCHC, ele é chamado de Forerunner; o modelo que entrou no TOP500 foi o Forerunner 1, utilizando processadores Intel Xeon com um total de 62.496 núcleos. [^6][^10] Com 3,53 PFLOPS, ocupou a 222ª posição no TOP500 em novembro de 2023 e o 92º no Green500, com um PUE (eficiência de uso de energia) de 1,275. [^5]

Em abril de 2023, a mídia associou esta máquina ao TAIDE (o motor de diálogo de Taiwan), mas o NCHC emitiu um esclarecimento: o Taiwania 4 é uma máquina de arquitetura CPU destinada a substituir o Taiwania 1, fornecendo recursos para previsão climática, simulação astrofísica, modelagem molecular e design de engenharia; não foi construído especificamente para criar motores de diálogo. [^4] Se uma máquina baseada em CPU for usada para treinamento de IA, seu desempenho será muito inferior ao de uma máquina baseada em GPU.

> 📝 **Nota do Curador**
>
> O ditado comum é que "poder computacional é poder nacional", e o ranking na lista seria o ranking do poder nacional. Embora essa frase seja narrativamente atraente, ela inverte metade da causalidade. O Taiwania 4 está em 222º, enquanto o Nano 4 está em 29º; nenhuma das máquinas é perdedora, elas apenas calculam coisas diferentes. Máquinas CPU calculam clima e moléculas; máquinas GPU treinam modelos e rodam IA. Os rankings usam réguas diferentes, pois as tarefas nunca estão na mesma linha de produção.

O Taiwania 1 foi posteriormente desativado, sendo substituído pelo número 4. [^4] Ao mesmo tempo, o protagonismo do poder computacional de IA em Taiwan já estava sendo passado para a próxima geração de máquinas baseadas em GPU.

## Após os 81,5 PFLOPS, para onde vai o poder computacional?

A partir de 2024, sob o projeto Chip Innovation (晶創), o NCHC passou a construir novas gerações de supercomputadores anualmente. [^6] O mais notável é o Nano 4 do sistema Chip Innovation 26, que utiliza GPUs NVIDIA H200, com 81,5 PFLOPS, alcançando a 29ª posição mundial no TOP500 de novembro de 2025 e o 73º no Green500. [^6]

O Nano 5 do mesmo sistema possui 13 PFLOPS, utilizando GPUs H100 e H200, ocupando a 118ª posição no TOP500 de junho de 2025. [^6] O propósito dessas máquinas é claro: IA generativa, pesquisa e desenvolvimento de semicondutores e computação científica de larga escala.

O planejamento governamental vai além. De acordo com o plano de infraestrutura de IA do Executivo, espera-se que o poder computacional dos supercomputadores de Taiwan atinja 480 PFLOPS até 2029, com a construção de novos supercomputadores e centros de dados em locais como Shalan (Tainan) e no Parque Científico de Hsinchu. [^7]

O setor privado também segue seu caminho. A NVIDIA e a Foxconn anunciaram a construção do maior supercomputador de IA de Taiwan em Kaohsiung, utilizando a plataforma GB200 NVL72 com arquitetura Blackwell, incluindo 64 racks e 4.608 GPUs Tensor Core, com desempenho de IA superior a 90 exaflops, com implantação total prevista para 2026. [^8] Em 2025, a Foxconn e a NVIDIA anunciaram também a construção conjunta de um supercomputador de "fábrica de IA" equipado com 10.000 GPUs Blackwell. [^9]

É preciso ter cuidado com uma armadilha numérica: 90 exaflops refere-se ao desempenho de IA, não ao desempenho de ponto flutuante de precisão dupla (FP64) usado no TOP500 tradicional; os dois não podem ser comparados diretamente. [^8] Mesmo descontando essa diferença, ainda é o supercomputador de IA mais rápido planejado para Taiwan na época. [^8]

Do 0,177 PFLOPS do Forerunner aos 81,5 PFLOPS do Nano 4, o poder computacional de nível nacional de Taiwan cresceu mais de 460 vezes em quinze anos. Os números são impressionantes, mas o verdadeiro gargalo não está nas máquinas, mas no que há por trás delas. Primeiro, a eletricidade: supercomputadores são monstros consumidores de energia; embora o PUE do Nano 4 seja de cerca de 1,18 (o que é eficiente), centros de dados do nível de uma "fábrica de IA" ainda exigem energia e resfriamento extremamente estáveis. Segundo, os talentos: pessoas capazes de escrever programas de computação de alto desempenho, ajustar modelos e gerenciar clusters são mais difíceis de encontrar do que as próprias máquinas. Terceiro, a aplicação: se o poder computacional for usado apenas para subir em rankings, será apenas um número; ele só cumpre seu papel quando se torna uma ferramenta cotidiana para previsão climática, triagem de medicamentos e pesquisa de semicondutores.

A vantagem de Taiwan reside no fato de não possuir apenas supercomputadores, mas toda a cadeia industrial para fabricá-los: a TSMC faz os chips, a Quanta e a ASUS fazem os servidores, e a Foxconn faz a integração de sistemas. Essa vantagem permite que Taiwan esteja presente tanto na ponta da fabricação quanto na ponta do uso na era da IA.

Aquela sala de 33 m² de 2018 já foi desativada. Substituindo-a, há máquinas cada vez maiores e centros de dados cada vez mais vastos. As salas cresceram, e os problemas também: Taiwan levou oito anos para finalmente ter seu próprio poder computacional; o próximo passo é responder com esse poder: que tipo de Taiwan queremos calcular?

## Leitura Adicional

- [TAIDE](/technology/TAIDE) — Modelo de linguagem em chinês tradicional do NSTC; o Taiwania 2 foi usado em seus estágios iniciais de desenvolvimento.
- [NVIDIA em Taiwan](/pt/technology/nvidia-in-taiwan) — Parceiros e cadeia industrial por trás do supercomputador de IA em Kaohsiung.
- [Indústria de Semicondutores](/pt/technology/taiwan-semiconductor-industry) — A outra metade da história de como Taiwan fabrica chips para o mundo.
- [Desenvolvimento da IA em Taiwan e Estratégias Futuras](/pt/technology/artificial-intelligence-development-strategy) — Além do poder computacional, o tabuleiro estratégico completo da IA em Taiwan.

## Referências

[^1]: [NSTC: Taiwania 2, supercomputador de IA desenvolvido localmente, estabelece novo recorde](https://www.nstc.gov.tw/nstc/attachments/9e8aaf91-8fcc-437f-9fad-8f380b15d212) — Comunicado de imprensa do NSTC, detalhando os 9 PFLOPS do Taiwania 2, 20º lugar no TOP500, 10º no Green500, além da arquitetura de 252 nós e alocação de recursos.

[^2]: [NSTC: Tudo pela IA! Nasce o Taiwania, o primeiro supercomputador de nível Peta de Taiwan](https://digi.nstc.gov.tw/Page/1538F8CF7474AB4E/95d73a16-98eb-46ea-bf70-dbb49e04d41b) — Notícia do NSTC, registrando a ativação do Taiwania 1 em 9 de maio de 2018, com 1,33 PFLOPS, 95º no TOP500, 25.200 núcleos de CPU e 3,4 PB de armazenamento.

[^3]: [HPCwire: Nvidia Announces Four Supercomputers, With Two in Taiwan](https://www.hpcwire.com/2023/05/29/nvidia-announces-four-supercomputers-with-two-in-taiwan/) — Reportagem em inglês da HPCwire, explicando que o Taiwania 4 foi construído pela ASUS, utiliza o Grace CPU Superchip com 44 nós para atender demandas como simulação climática.

[^4]: [NCHC: Supercomputador Taiwania 4 não foi atualizado/construído para fins de motor de diálogo](https://www.nchc.org.tw/Message/MessageView/3832?mid=46&page=1) — Esclarecimento do NCHC, explicando que o número 4 é uma máquina baseada em CPU para substituir o Taiwania 1, usada para simulações climáticas, astrofísicas e de engenharia.

[^5]: [Legislativo: Orçamento Final de Taiwan, ano 112](https://ppg.ly.gov.tw/ppg/download/agenda1/02/agendaAnnex/11/01/16/110116371.pdf) — Documento orçamentário do Legislativo, registrando o Taiwania 4 com 3,53 PFLOPS, 222º no TOP500, 92º no Green500 e PUE de 1,275.

[^6]: [NCHC: Apresentação dos Serviços de Pesquisa do NCHC](https://indico4.twgrid.org/event/64/contributions/2929/attachments/1101/1517/20260318_ISGC_NCHC_final.pdf) — Apresentação do NCHC listando o Nano 4 com 81,5 PFLOPS (29º no TOP500), o Nano 5 com 13 PFLOPS e a evolução da capacidade da série Taiwania.

[^7]: [Taipei Times: Cabinet to announce major AI scheme](https://www.taipeitimes.com/News/front/archives/2025/06/08/2003838233) — Reportagem em inglês do Taipei Times sobre os dez grandes planos de infraestrutura de IA do governo e a previsão de que o poder computacional atinja 480 PFLOPS até 2029.

[^8]: [Data Center Dynamics: Nvidia and Foxconn to build Taiwan's fastest AI supercomputer](https://www.datacenterdynamics.com/en/news/nvidia-and-foxconn-to-build-taiwans-fastest-ai-supercomputer/) — Reportagem em inglês da Data Center Dynamics sobre o plano da Foxconn e NVIDIA de construir um supercomputador Blackwell em Kaohsiung com desempenho de IA superior a 90 exaflops.

[^9]: [NVIDIA: Foxconn Builds AI Factory in Partnership With Taiwan and NVIDIA](https://nvidianews.nvidia.com/news/foxconn-ai-factory-tsmc-taiwan-nvidia) — Comunicado de imprensa da NVIDIA de maio de 2025, sobre a construção conjunta de um supercomputador de fábrica de IA com 10.000 GPUs Blackwell pela Foxconn e NVIDIA.

[^10]: [TOP500: Lista de novembro de 2023, posições 201–300](https://www.top500.org/lists/top500/list/2023/11/?page=3) — O Forerunner 1 é um sistema do NCHC construído pela ASUS, com Intel Xeon Platinum 8480+, 62.496 núcleos e Rmax de 3,53 PFLOPS.

## Fontes de Imagem

- **Supercomputador Taiwania 3**: [Taiwania 3 Supercomputer](https://commons.wikimedia.org/wiki/File:Taiwania_3_Supercomputer.jpg) — Fotografia da Academia Nacional de Pesquisa, publicada via Focus Taiwan (CNA), Wikimedia Commons, Licença de Dados Abertos do Governo Versão 1 (OGDL-Taiwan-1.0). Esta versão foi utilizada via cache em `public/article-images/technology/taiwania-3-supercomputer.webp`.
