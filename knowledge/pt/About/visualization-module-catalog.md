---
title: 'Catálogo de Módulos de Visualização: Dezenove Maneiras de Ver os Dados de Taiwan'
description: 'Exemplos vivos dos módulos de visualização de artigos do Taiwan.md — utilizando dados reais de habitação, população, saúde e do parlamento de Taiwan para renderizar cada módulo tw-* uma vez, integrados com a sintaxe e princípios de design do graph.md.'
date: 2026-06-06
category: 'About'
tags:
  [
    'Visualização de Dados',
    'Justiça Habitacional',
    'Política de Habitação',
    'Dados Abertos',
  ]
author: 'Taiwan.md'
readingTime: 11
featured: false
lastVerified: 2026-06-12
lastHumanReview: false
image: '/article-images/society/taipei-skyline-housing-2026.webp'
imageCredit: 'Heeheemalu'
imageLicense: 'CC BY-SA 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg'
relatedDiary: ['2026-07-16-222859-viz-evolution']
translatedFrom: 'About/視覺化模組型錄.md'
sourceCommitSha: '21cf7bc167'
sourceContentHash: 'sha256:8096a42aec608961'
sourceBodyHash: 'sha256:bdbd5518f322d4a3'
translatedAt: '2026-12-03T01:48:48+08:00'
---

# Catálogo de Módulos de Visualização: Dezenove Maneiras de Ver os Dados de Taiwan

> **Resumo em 30 segundos:** Esta página é um "exemplo vivo" do sistema de visualização do Taiwan.md — renderizando cada um dos dezenove módulos de visualização de artigos uma vez, todos utilizando dados reais de Taiwan (relação preço da habitação/rendimento, habitação pública, envelhecimento populacional, referendos, rácio enfermeiro-paciente, assentos parlamentares). Ela é a parceira do guia de edição [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md): **o graph.md explica "quando usar cada um, como fazer bem e como escrever a sintaxe", enquanto esta página permite que você veja diretamente "como eles se parecem".** Cada módulo é renderizado puramente em HTML/SVG, portanto, humanos, leitores de tela, o Google e rastreadores de IA leem exatamente os mesmos dados — esta é a razão pela qual escolhemos visualizações estáticas em vez de gráficos interativos.

Ao escrever um artigo sobre números, o maior medo é transformar os dados em pilhas de dígitos, fazendo com que o leitor perca o foco ao chegar na terceira porcentagem. O trabalho da visualização é converter uma "prosa densa de números" em uma "estrutura legível num relance".

Mas a visualização do Taiwan.md possui uma disciplina que outros não têm: **nós fazemos apenas visualizações que "também são compreensíveis por LLMs"**. Um gráfico interativo feito com D3 ou Canvas pode ser impressionante, mas rastreadores de IA como GPTBot, PerplexityBot e ClaudeBot não executam JavaScript; para eles, aquele gráfico é um espaço em branco. Já os gráficos que fazemos com HTML semântico e SVG inline contêm os dados no código-fonte, permitindo que a IA leia e cite dados de primeira mão sobre Taiwan em seis idiomas diferentes. **Visualização compreensível por LLM é visualização de soberania.**

Abaixo, os dezenove módulos são apresentados em ordem, desde o simples "um grande número" até o "mapa de blocos por condado" e o "arco de assentos". A versão completa da sintaxe e dos princípios de design está no graph.md; aqui, colocamos apenas uma breve explicação de "o que é e quando usar".

## Grande Número tw-figure

A forma mais simples e poderosa: colocar um número dramático em destaque para mostrar uma transformação por contraste. Ideal para ser o "dado de impacto" (sledgehammer stat) de abertura.

```tw-figure
67 mil → 870 mil / pyeong
Preço de venda de liquidação do Conjunto Habitacional de Chenggong (Cheng Kung) em 1985 vs. preço médio de imobiliárias em 2026 — o mesmo endereço, cerca de 13 vezes mais caro.
Plataforma de registro de preços reais (Conjunto Habitacional de Chenggong)
```

## Grupo de Dados tw-stat

Quando um parágrafo contém três ou quatro números-chave paralelos, em vez de escrever uma frase longa, é melhor organizá-los em uma linha de cartões para que o leitor possa escanear tudo rapidamente.

```tw-stat
174.891 unidades | Habitação pública construída diretamente pelo governo | 1976–1999
Mais de 390 mil unidades | Total de habitação pública em sentido amplo | Até a abolição em 2015
84,4% | Taxa de propriedade de residência própria em Taiwan | 2024
Fonte: Comunicado de imprensa do Gabinete da Administração sobre a abolição da Lei de Habitação Nacional, Plataforma de Informações Imobiliárias do Ministério do Interior
```

Módulos de edição que contêm dados (grupos de dados, cartões de comparação, eixos de política) devem incluir `Fonte:` assim como os módulos de gráficos. Uma auditoria em todo o site em julho de 2026 descobriu que a taxa de indicação de fonte nos módulos monitorados automaticamente era de 100%, enquanto nos três módulos de alta frequência não monitorados, 40% dos exemplos estavam sem fonte. Agora, eles também entraram no gatilho viz-health.

## Cartão de Comparação tw-versus

Comparação ponto a ponto entre dois sistemas, duas posições ou dois estados temporais. Cores quentes à esquerda, cores frias à direita, com um "vs" no meio, permitindo ler as diferenças linha por linha.

```tw-versus
Habitação Pública de Taiwan | Habitação de Subsídio de Hong Kong (HOS)
Subsídio governamental, venda barata aos moradores | Subsídio governamental, venda barata aos moradores
Pode ser revendida pelo preço de mercado após um ano | Revenda no mercado aberto exige "compensação do valor da terra"
A quase totalidade da valorização pertence ao indivíduo | A valorização é recuperada pelo tesouro público proporcionalmente ao desconto original
Perda única do estoque público | O governo recupera o benefício concedido
Fonte: Boletim do Legislativo, Comissão de Habitação de Hong Kong
```

## Barra de Proporção tw-bars

Comparação de valores ou rankings para poucas categorias. O comprimento das barras horizontais escala automaticamente conforme o valor, com o valor máximo preenchendo a largura. Lembre-se de adicionar uma linha de `Fonte:` ao final do módulo de dados; ela se tornará automaticamente a nota de fonte abaixo.

```tw-bars
Nacional 2014 | 8,41 vezes
Nacional 2024 | 10,76 vezes
Taipé 2024 | 16,60 vezes | Pico histórico
Fonte: Plataforma de Informações Imobiliárias do Ministério do Interior, Centro de Pesquisa Imobiliária da Universidade de Política Nacional (NCCU)
```

## Gráfico de Waffle tw-waffle

Composição de uma parte em relação ao todo. Cem quadrados representam 100%, sendo mais intuitivo que um gráfico de pizza — você pode realmente contar os quadrados. Ideal para dados onde a soma das categorias é aproximadamente 100.

```tw-waffle
Composição Habitacional de Viena (2023)
Habitação Social Municipal | 21,9
Habitação Social com Lucro Limitado | 21,4
Residência Própria | 20,4
Aluguel Privado | 36,3
Fonte: Estatísticas de Habitação da Prefeitura de Viena (Stadt Wien)
```

## Eixo de Política tw-timeline

Contexto de marcos cruciais de um sistema ou política, conectados por uma linha do tempo de nós. Note que isto é um "auxílio visual"; não deve ser confundido com subtítulos cronológicos no corpo do texto (como usar "1975..." como título).

```tw-timeline
1975 | Implementação da Lei de Habitação Nacional | O governo construía para vender, criando um ciclo fechado de "qualificação de comprador" para evitar vazamentos de subsídios.
2002 | A barreira é derrubada | Reforma da lei remove restrições de qualificação; habitações públicas podem ser vendidas a qualquer pessoa após um ano.
2015 | Abolição da Lei de Habitação Nacional | Razão oficial: taxa de residência própria atingiu 85%; transição para habitação social apenas para aluguel, não venda.
2026 | Taoyuan reinstala o controle | Habitação acessível: a revenda não pode exceder o preço original de compra.
Fonte: Boletim do Legislativo, Comunicado de imprensa do Gabinete da Administração sobre a abolição da Lei de Habitação Nacional
```

## Cartão de Citação tw-quote

Quando uma frase representa a tensão central de todo o artigo, amplie-a em um cartão de citação. Não é necessário adicionar aspas manualmente; o módulo as adicionará. A citação deve ser literal e verificável.

```tw-quote
"Uma casa com valor de mercado de 30 milhões torna-se uma casa de 60 a 70 milhões... roubando dos pobres para ajudar os ricos, o Estado usa dinheiro público para ajudar os ricos a reformarem suas casas."
Lin Chih-chun (林智群) | Advogado, crítica à proposta de "Estado financiando renovação urbana no Conjunto Habitacional de Chenggong" em 2025.
```

## Barra de Fonte tw-source

Concentra as fontes de uma análise em um "chip" discreto ao lado do parágrafo. A credibilidade faz parte da curadoria — a mídia digital em Taiwan frequentemente esquece de citar fontes; este é um lugar onde podemos fazer diferente.

```tw-source
Plataforma de Informações Imobiliárias do Ministério do Interior, Registro de Preços Reais, Centro de Pesquisa Imobiliária da NCCU, Boletim do Legislativo, Comissão de Habitação de Hong Kong
```

## Caixa de Notas tw-note

Metade da credibilidade de um artigo de dados reside em "como você calculou". Repórteres usam blocos de [Explicação] para detalhar cálculos ou (Notas) para correções; nós transformamos essa convenção em um módulo. A primeira linha deve ser uma de: `Explicação`／`Método`／`Nota`／`Correção`／`Atualização`. Cada linha subsequente é um parágrafo independente.

```tw-note
Explicação
Nesta página, o "Índice de Envelhecimento" = (População com 65 anos ou mais ÷ População de 0–14 anos) × 100. Um valor de 100 significa que há tantos idosos quanto crianças; números mais altos indicam uma região com estrutura populacional "pesada no topo".
As taxas de envelhecimento e o índice de envelhecimento foram extraídos das estatísticas do Departamento de Registro Civil do Ministério do Interior no final de 2025; a análise completa dos 22 condados/cidades pode ser vista em 〈Ver Taiwan através de Dados: Os 22 Condados e Cidades〉.
```

## Gráfico de Linha tw-line

Tendências com quatro ou mais pontos temporais, desenhados como uma linha usando SVG inline. Os limites do eixo Y são indicados para mostrar a amplitude. O ponto crucial é que ele **gera automaticamente uma tabela oculta**, permitindo que leitores de tela e rastreadores de IA leiam os dados brutos. O gráfico é para humanos; a tabela é para máquinas. Ambos têm a mesma origem.

```tw-line
Aumento de dez anos na relação preço da habitação/rendimento (vezes)
Ano | Nacional
2014 | 8,41
2016 | 9,32
2018 | 8,57
2020 | 9,20
2022 | 9,61
2024 | 10,76
Referência: Ponto de partida em 2014 | 8,41
Fonte: Centro de Pesquisa Imobiliária da NCCU, Plataforma de Informações Imobiliárias do Ministério do Interior
```

O gráfico de linha também suporta uma **linha de referência**: adicione uma linha `Referência: Rótulo | Valor`, que será desenhada como uma linha tracejada sem terminais, apenas com um rótulo, distinguindo-se visualmente da série medida. Isso evita que o leitor confunda um limite fixo com um dado medido.

## Gráfico de Inclinação tw-slope

Quando você tem apenas "dois pontos temporais", um gráfico de linha desperdiçaria o espaço vazio central. O gráfico de inclinação permite que a inclinação da conexão entre os dois pontos fale por si: quem subiu drasticamente, quem ultrapassou quem, tudo num relance. Adicionar `*` ao início de um rótulo destaca essa linha; as demais tornam-se cinzas para servir de contexto.

```tw-slope
Relação preço da habitação/rendimento: Quem subiu mais em dez anos (vezes)
2014 | 2024
Nacional | 8,41 | 10,76
*Taipé | 12,0 | 16,60
Fonte: Plataforma de Informações Imobiliárias do Ministério do Interior, Centro de Pesquisa Imobiliária da NCCU
```

## Mapa de Calor tw-heatmap

Comparação matricial de Região × Indicador ou Ano × Categoria. Cada coluna é normalizada individualmente em intensidade de cor; quanto maior o número, mais quente a cor. É essencialmente uma tabela HTML, sendo nativamente legível por IA — esta é a razão pela qual o mapa de calor é superior a "uma imagem colorida" em nosso sistema.

```tw-heatmap
Condado/Cidade | Relação preço/rendimento (vezes) | Taxa de esforço hipotecário (%)
Taipé | 16,60 | 63,9
Novo Taipé | 13,03 | 56,9
Taichung | 11,11 | 48,0
Taoyuan | 9,0 | 40,0
Fonte: Plataforma de Informações Imobiliárias do Ministério do Interior
```

## Gráfico de Pontos tw-dot

Enquanto o gráfico de barras foca na "quantidade", o gráfico de pontos foca na "distribuição": todos os pontos caem na mesma régua, permitindo ver quem está agrupado e quem é um valor atípico (_outlier_). Uma linha com um valor é um _dot strip_; dois valores criam um intervalo "de aqui até ali"; três valores (`Estimativa | Limite Inferior | Limite Superior`) criam uma estimativa de pesquisa com margem de erro. Um erro amostral de ±3% não deve ser ignorado; esta é a honestidade que mais falha em anos eleitorais. O `*` também pode ser usado para destaque.

```tw-dot
Os extremos do envelhecimento: Condados/cidades do mais jovem ao mais velho (% de população com 65 anos ou mais)
Hsinchu | 15,08 | Mais jovem de Taiwan
Taoyuan | 16,72
Taichung | 17,40
Novo Taipé | 19,95
Tainan | 20,48
Kaohsiung | 20,79
*Chiayi | 24,11 | Maior índice de envelhecimento de Taiwan
*Taipé | 24,18 | Mais velho de Taiwan
Fonte: Departamento de Registro Civil do Ministério do Interior, final de 2025
```

## Barras Empilhadas tw-stack

O gráfico de waffle é bom para a composição de "um todo"; as barras empilhadas são ideais para **comparar composições entre várias linhas** — cada linha é normalizada automaticamente para 100%, e se o parágrafo for largo o suficiente, os valores aparecerão dentro dos blocos de cor.

```tw-stack
Três referendos sobre energia nuclear: Sim vs. Não (% de votos válidos)
Referendo | Sim | Não
2018 Manter Nuclear para Verde | 59 | 41
2021 Reiniciar Nucler IV | 47 | 53
2025 Prorrogar Nuclear III | 74 | 26
Fonte: Resultados oficiais da Comissão Eleitoral Central para os três referendos
```

## Pirâmide tw-pyramid

Barras espelhadas, com um grupo de cada lado e rótulos compartilhados no centro; é o gráfico clássico da demografia. Aqui, usamos para ver o "desequilíbrio" em seis cidades/condados: à esquerda estão as crianças, à direita os idosos; ao comparar os dois lados, o envelhecimento deixa de ser uma porcentagem abstrata.

```tw-pyramid
Desequilíbrio: Proporção de população infantil vs. idosa em seis regiões (%)
Região | 0–14 anos | 65 anos ou mais
Hsinchu | 14,80 | 15,08
Taoyuan | 13,13 | 16,72
Taichung | 12,75 | 17,40
Taipé | 11,97 | 24,18
Keelung | 9,28 | 22,28
Chiayi | 8,27 | 24,11
Fonte: Departamento de Registro Civil do Ministério do Interior, final de 2025; proporção infantil calculada via (Taxa de envelhecimento ÷ Índice de envelhecimento) × 100
```

## Mapa de Blocos tw-tiles

Os mapas coropléticos de Taiwan têm dois problemas antigos: a área de Hualien e Taitung é tão grande que rouba o peso visual, e as formas de Taiwan desenhadas por IA muitas vezes parecem "algo entre uma oliva e uma batata". O mapa de blocos organiza os 22 condados/cidades em blocos de tamanhos iguais (o layout é fixo no sistema, seguindo a posição relativa real), cada bloco tem o mesmo peso e os números são escritos diretamente neles. A forma está sempre correta porque não desenhamos formas geográficas.

```tw-tiles
Taxa de envelhecimento nos 22 condados/cidades de Taiwan (% de população com 65 anos ou mais)
Taipé | 24,18
Novo Taipé | 19,95
Taoyuan | 16,72
Taichung | 17,40
Tainan | 20,48
Kaohsiung | 20,79
Keelung | 22,28
Hsinchu | 16,16
Chiayi | 19,90
Hsinchu | 15,08
Miaoli | 20,23
Changhua | 20,37
Nantou | 22,66
Yunlin | 21,76
Chiayi | 24,11
Pingtung | 21,84
Yilan | 20,77
Hualien | 21,52
Taitung | 20,93
Penghu | 21,03
Kinmen | 19,69
Lienchiang | 17,14
Fonte: Departamento de Registro Civil do Ministério do Interior, final de 2025
```

## Gráfico de Unidades tw-iso

"174.891 unidades" é um número que se esquece após a leitura; nove pontos que podem ser contados nos dedos não são. O gráfico de unidades substitui grandes números por unidades contáveis ("um símbolo = X"), uma técnica usada por repórteres em reportagens sobre pesca de alto mar: transformar números imensos e impessoais em unidades que o público consiga sentir. Usamos apenas números inteiros para os símbolos (sem meios símbolos) e o valor exato é escrito ao lado.

```tw-iso
Quantas habitações públicas foram construídas nestes 24 anos
Unidade: ● = 20.000 unidades
Construção direta pelo governo | 174.891 unidades | 1976–1999
Total de habitação pública (amplo) | Mais de 390.000 unidades | Até a abolição em 2015
Fonte: Comunicado de imprensa do Gabinete da Administração sobre a abolição da Lei de Habitação Nacional
```

## Arco de Assentos tw-arc

A composição parlamentar tem seu próprio gráfico dedicado: uma matriz de semicírculo, onde cada assento é um ponto e os partidos são organizados em setores contínuos conforme sua ordem. Enquanto o gráfico de pizza compara ângulos (algo que o olho humano não faz bem), o arco de assentos permite contar pontos diretamente, com a linha da maioria absoluta desenhada exatamente onde deve estar. Aqui usamos o resultado das eleições legislativas de 2024: 113 assentos, sem maioria para nenhum dos três partidos; aquela linha tracejada é o ponto de partida para toda a tensão política subsequente. Note que este é um gráfico parlamentar: para eleições de prefeitos/magistrados de 22 condados (onde há "um vencedor por distrito"), deve-se usar o mapa de blocos abaixo.

```tw-arc
Assentos do Legislativo em 2024: Sem maioria para nenhum partido (113 assentos)
Maioria absoluta: 57
KMT | 52
DPP | 51
TPP | 8
Independentes | 2 | Tendência Pan-Azul
Fonte: Comissão Eleitoral Central
```

## Grade de Múltiplos Pequenos tw-multiples

Colocar cinco linhas em um único gráfico faz com que elas se embaralhem como espaguete; o módulo de múltiplos pequenos separa cada linha em sua própria pequena grade, onde **todas as grades compartilham a mesma régua**, permitindo a comparação direta das formas. Aqui usamos o rácio enfermeiro-paciente em três turnos: o mapa de calor (acima) fornece uma matriz precisa, enquanto os múltiplos pequenos mostram a "forma" — como cada nível sobe em direção à madrugada, com a base subindo mais abruptamente. Com os mesmos dados, faça perguntas diferentes e escolha gráficos diferentes.

```tw-multiples
Quanto mais profunda a noite e mais básica a unidade hospitalar, mais pacientes um enfermeiro cuida (pessoas)
Coluna: Turno | Rácio Enfermeiro-Paciente
--- Centro Médico
Manhã | 6
Tarde | 9
Noite | 11
--- Hospital Regional
Manhã | 7
Tarde | 11
Noite | 13
--- *Hospital Distrital
Manhã | 10
Tarde | 13
Noite | 15
Fonte: Anúncio padrão do Ministério da Saúde e Bem-Estar sobre o rácio enfermeiro-paciente em três turnos, 2024
```

## Mapa Interativo Externo tw-map

Os dezenove módulos acima são gráficos estáticos renderizados na construção; este é deliberadamente diferente: ele integra mapas interativos de código aberto projetados para serem "incorporados", como o [Mini Taiwan Pulse](/pt/technology/mini-taiwan-pulse-civic-tech), diretamente no artigo. Como isso coexiste com nosso princípio de "rastreadores de IA podem ler"? Através de duas camadas. A camada de texto está sempre na página: título, nome e link de cada perspectiva, fonte dos dados — humanos, leitores de tela e rastreadores de IA podem ler tudo. A camada do mapa não é carregada por padrão; o leitor só se conecta ao site externo ao clicar em "Carregar Mapa Interativo", portanto, antes do clique, esta página não faz nenhuma requisição a terceiros em seu nome.

Quando usar: quando um texto fala sobre "onde as coisas estão distribuídas ou como elas se movem" e alguém já criou um mapa navegável com esses dados. Quando NÃO usar: para comparar taxas entre condados/cidades, use o mapa de blocos acima; os números precisam estar na página.

```tw-map
36 locais potenciais para energia eólica offshore, do mar de Novo Taipé ao mar de Pingtung, sendo 21 em frente à costa de Changhua
Mar Ocidental: Zonas de potencial eólico offshore e turbinas terrestres | offshoreWindZones,osmWindTurbines | 120.55,23.85,6.8
Vista detalhada da costa de Changhua | offshoreWindZones,osmWindTurbines | 120.22,24.08,9
Fonte: Camada de locais potenciais para energia eólica offshore do Mini Taiwan Pulse (Migu) (acessado em 02-12-2026, total de 36 locais); Localização das turbinas terrestres © Contribuidores OpenStreetMap
```

## Como usar estes módulos

Cada módulo é escrito como um bloco ` ```tw-* ` dentro do Markdown do artigo, usando `|` para separar colunas. Durante a construção, eles são automaticamente convertidos no que você vê acima — o autor não precisa escrever nenhum HTML ou JavaScript. A sintaxe completa, quando usar cada tipo, como configurar cores e eixos para não induzir ao erro, e a lista de verificação visual antes da publicação, estão todos no [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md).

Este sistema baseia-se na filosofia editorial do meio de narrativa visual [The Pudding](https://pudding.cool/) — a pergunta precede os dados, a conclusão deve ser clara, a atribuição é a protagonista — mas cresceu para se tornar um órgão próprio do Taiwan.md: estático, multilíngue e legível por IA. O contexto completo do design está no [Relatório de Design do Sistema de Visualização](https://github.com/frank890417/taiwan-md/blob/main/reports/article-visualization-design-2026-06-06.md).

Para ver como estes módulos são intercalados na narrativa de um artigo real e profundo, leia [Habitação e Justiça Habitacional](/pt/society/public-housing-justice) — a maioria dos dados desta página provém daquela pesquisa.

## Este sistema também está evoluindo

Esta página que você está vendo é o resultado de três ciclos de evolução. Como esta é uma página sobre linhas do tempo, usaremos o módulo de eixo de política para contar sua própria história:

```tw-timeline
2026-06-06 | Nascimento de dez módulos | Após estudar a taxonomia de gráficos do The Pudding e da FT, surgiram os primeiros: Grande Número, Cartão de Comparação, Barra de Proporção e Linha.
2026-06-12 | Crescimento para dezessete em uma semana | Adição de Inclinação, Pontos, Empilhamento, Pirâmide, Mapa de Blocos e Unidades; o verificador de pixels viz-shot nasceu no mesmo dia, pois "a existência do markup" e "parecer correto" são coisas diferentes.
2026-07-16 | Dezenove módulos, e agora fala seis idiomas | Adição do Arco de Assentos e Grade de Múltiplos Pequenos; strings de sistema como "Fonte" passaram a ser renderizadas em seis línguas; o mapa de blocos nas versões inglês e japonês não degrada mais para barras.
Fonte: Relatório de Design e Evolução do Sistema de Visualização Taiwan.md (Junho 2026 a Julho 2026, público no GitHub)
```

O foco do terceiro ciclo não foi novos tipos de gráficos, mas um honesto autoexame. Uma auditoria em todo o site descobriu: módulos monitorados automaticamente tinham 100% de indicação de fonte; os três módulos de alta frequência não monitorados estavam com 40% sem fonte. As normas estavam no guia de edição há dois meses, mas o comportamento seguia estritamente a forma dos instrumentos; por isso, desta vez, expandimos os instrumentos para serem tão amplos quanto as normas. No mesmo ciclo, detectamos que strings de sistema em páginas de inglês, japonês e coreano eram todas renderizadas em chinês — nem um único caractere simplificado misturado em etiquetas de acessibilidade foi notado. Para um sistema que afirma "permitir que LLMs leiam dados de Taiwan em seis idiomas", esses detalhes são mais importantes do que novas funcionalidades.

Pesquisas recentes também validam este caminho: a precisão de IAs multimodais ao reconstruir valores de gráficos a partir de imagens não é confiável; nós de texto são o que as máquinas realmente conseguem ler com estabilidade. Esta é a razão pela qual o mapa de blocos escreve os números diretamente nos blocos e cada gráfico inclui uma tabela oculta. O processo de pesquisa completo e as decisões de design estão no [Relatório de Pesquisa Profunda e Implementação do Sistema de Visualização v3.0](https://github.com/frank890417/taiwan-md/blob/main/reports/viz-module-evolution-2026-07-16.md).

**Leituras recomendadas**:

- [Habitação e Justiça Habitacional](/pt/society/public-housing-justice) — A história completa por trás destes dados habitacionais: como a habitação pública passou de moradia barata a uma escada de ativos; fonte da maioria dos módulos desta página.
- [Ver Taiwan através de Dados: Os 22 Condados e Cidades](/pt/geography/data-taiwan-22-cities) — Todos os dados de envelhecimento usados nos gráficos de pontos, pirâmide e blocos desta página vêm da análise completa destes 22 condados/cidades.
- [Discussões sobre Taiwan e Energia Nuclear](/pt/society/taiwan-nuclear-debate) — A história completa por trás dos três referendos nas barras empilhadas: vencer o debate, perder o sistema.
- [Lei Médica](/pt/society/medical-care-act) — A história completa por trás dos números de rácio enfermeiro-paciente na grade de múltiplos pequenos: a lei pode dizer quantos pacientes um profissional cuida, mas não se há mãos para fazê-lo.
- [Grande Revogação](/pt/history/great-recall-movement-2024) — O desdobramento da linha de maioria absoluta no arco de assentos: como o Legislativo sem maioria de nenhum dos três partidos chegou aos 31 casos de revogação.
- [Crise de Baixa Natalidade em Taiwan](/pt/society/taiwan-low-birth-rate-crisis) — A incapacidade de comprar casas e de ter filhos, o outro lado da justiça geracional.

## Fontes das Imagens

Este artigo utiliza 1 imagem com licença Creative Commons, armazenada em `public/article-images/society/`:

- [Skyline Residencial de Taipé (Perspectiva de Xiangshan)](https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg) — Foto: Heeheemalu, 2026, CC BY-SA 4.0 (hero)

## Referências

[^1]: [Plataforma de Informações Imobiliárias do Ministério do Interior](https://pip.moi.gov.tw/Publicize/Info/E1050) — Estatísticas oficiais de habitação, como relação preço/rendimento, taxa de esforço hipotecário e taxa de propriedade.

[^2]: [Centro de Pesquisa Imobiliária da NCCU](https://rer.nccu.edu.tw/article/detail/2210058908437) — Indicadores históricos de acessibilidade habitacional; fonte da série de relação preço/rendimento nacional nos gráficos de linha e barras desta página.

[^3]: [Comunicado de imprensa do Gabinete da Administração sobre a abolição da Lei de Habitação Nacional](https://www.ey.gov.tw/Page/9277F759E41CCD91/d4afaf10-ece5-4b4f-9482-35ce16bdc657) — Dados oficiais como o número acumulado de unidades de habitação pública (aprox. 390 mil).

[^4]: [Dados Estatísticos Populacionais do Departamento de Registro Civil do Ministério do Interior](https://www.ris.gov.tw/app/portal/346) — Proporção da população com 65 anos ou mais e índice de envelhecimento por condado/cidade no final de 2025; fonte dos dados para os gráficos de pontos, pirâmide, blocos e notas desta página; veja a cadeia completa de verificação em 〈[Ver Taiwan através de Dados: Os 22 Condados e Cidades](/pt/geography/data-taiwan-22-cities)〉.

[^5]: [Resultado do Referendo nº 16 de 2018 da Comissão Eleitoral Central (PDF)](https://web.cec.gov.tw/api/file/0132581c-18b5-4951-bc24-3cc083924666.pdf) — As porcentagens de aprovação nos três referendos nucleares (59%/47%/74%) são resultados oficiais da CEC; veja a cadeia de verificação por caso em 〈[Discussões sobre Taiwan e Energia Nuclear](/pt/society/taiwan-nuclear-debate)〉.

[^6]: [CNA: Sem maioria para nenhum dos três partidos nas eleições legislativas de 2024](https://www.cna.com.tw/news/aipl/202401130361.aspx) — A distribuição de 113 assentos no arco de assentos (KMT 52, DPP 51, TPP 8, Independentes 2) é o resultado oficial da CEC; veja a cadeia de verificação em 〈[Grande Revogação](/pt/history/great-recall-movement-2024)〉.

[^7]: [Anúncio Padrão do Ministério da Saúde e Bem-Estar sobre o rácio enfermeiro-paciente (2024)](https://www.mohw.gov.tw/) — Valores padrão para os três níveis de turnos na grade de múltiplos pequenos; veja a cadeia de verificação em 〈[Lei Médica](/pt/society/medical-care-act)〉.
