---
title: 'Conflito de civilizações no teclado: a evolução de um século dos métodos de entrada de caracteres do Leste Asiático'
description: 'Enquanto os teclados de todo o mundo utilizam o layout QWERTY projetado para máquinas de escrever inglesas na década de 1870, os caracteres chineses possuem mais de 50.000 variações. Taiwan utiliza o Zhuyin: o alfabeto fonético estabelecido pela Conferência de Unificação de Pronúncia em 1913 e oficialmente publicado em 1918, totalmente independente do alfabeto latino. Em 1976, Zhu Bangfu inventou o método de entrada Cangjie baseado na decomposição de caracteres, abrindo mão da patente em 1982. A China promulgou o esquema Pinyin em 1958, promoveu os caracteres simplificados a partir de 1956 e introduziu o método Wubi de Wang Yongmin em 1983. A Coreia utiliza o Hangul, criado pelo Rei Sejong em 1443, com um layout de duas etapas que distribui as 24 letras entre as mãos esquerda e direita.'
date: 2026-03-19
category: 'Technology'
tags:
  [
    'método de entrada',
    'tecnologia',
    'cultura',
    'Zhuyin',
    'Cangjie',
    'teclado',
    'digitalização',
    'Leste Asiático',
    'escrita',
  ]
subcategory: '文字與工具'
author: 'Taiwan.md'
featured: true
lastVerified: 2026-03-19
lastHumanReview: false
image: '/article-images/technology/zhuyin-mechanical-keyboard-taiwan-2017.webp'
imageCredit: 'Sinchen.Lin / Wikimedia Commons'
imageLicense: 'CC BY 2.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:2017_Taiwan_Keyboard_Party_(38237147534).jpg'
readingTime: 15
curation: 'incubating'
curationReason: 'unverified'
translatedFrom: 'Technology/東亞文字輸入法.md'
sourceCommitSha: 'f6a4893888'
sourceContentHash: 'sha256:17b8a468e65140a7'
sourceBodyHash: 'sha256:ffca95eca4fe4f46'
translatedAt: '2026-12-31T20:48:36.919948+00:00'
patchedBy: 'ollama:gemma4:26b'
---

# Conflito Civilizacional no Teclado: A Evolução de Cem Anos dos Métodos de Entrada de Caracteres do Leste Asiático

## Visão Geral em 30 Segundos

Os teclados de computadores ao redor do mundo usam o layout QWERTY, um arranjo projetado para máquinas de escrever em inglês na década de 1870. No entanto, os sistemas de escrita usados por mais de 2 bilhões de pessoas na Ásia (Hanzi, Kana, Hangul, Tailandês, Birmanês) não se alinham diretamente com os 26 alfabetos latinos: Hanzi possui milhares de formas; embora Hangul, Tailandês e Birmanês sejam sistemas fonéticos, o número de letras e as regras de combinação são completamente diferentes do inglês. O que eles fizeram? A resposta é: cada civilização inventou sua própria "camada de tradução" — o método de entrada. Esses métodos não são apenas ferramentas técnicas; são campos de batalha para a identidade cultural. Taiwan usa Zhuyin, China usa Pinyin, Japão usa alfabeto latino (Romaji), e Coreia decompõe as letras diretamente; cada escolha reflete uma filosofia diferente que cada civilização tem em relação à digitalização.

---

## A Essência do Problema: 26 Letras vs. Dezenas de Mil Caracteres

Usuários de inglês nunca precisaram de um "método de entrada" — o teclado tinha 26 letras, e o que você digitava era o que saía. Mas Hanzi possui mais de 50.000 caracteres, com cerca de 3.000 a 5.000 sendo os mais usados. Você não pode fazer um teclado com 5.000 teclas.

Isso significa que as civilizações do Leste Asiático tiveram que resolver um problema fundamental: **como expressar infinitos caracteres com teclas limitadas?**

Cada civilização deu uma resposta drasticamente diferente, e essas respostas refletem profundamente suas estruturas linguísticas, seus sistemas educacionais e até mesmo suas escolhas políticas.

---

## 🇹🇼 Taiwan: Zhuyin (Encontrando caracteres através da "pronúncia")

### As raízes históricas do Zhuyin

O método de entrada dominante em Taiwan é o **método de entrada Zhuyin**, que utiliza 37 símbolos (ㄅㄆㄇㄈ...) para marcar a pronúncia. Se você quiser digitar "Taiwan" (台灣), pressiona `ㄊㄞˊ ㄨㄢ` e o sistema lista os caracteres homófonos para você escolher.

Originalmente chamado de "alfabeto Zhuyin", o sistema foi deliberado com base nos métodos "Niúwén" e "Yùnwén" — simplificações dos radicais de caracteres antigos propostas por Zhang Taiyan — durante a "Conferência de Unificação da Pronúncia" convocada pelo Ministério da Educação em 1913, sendo oficialmente publicado em 1918[^7]. É um **sistema de pronúncia completamente independente do alfabeto latino**, e este é um ponto crucial.

### Por que Taiwan insiste no Zhuyin?

A insistência de Taiwan no Zhuyin baseia-se em quatro camadas de razões que se reforçam mutuamente. O sistema educacional é a base: nas primeiras 10 semanas do primeiro ano do ensino fundamental, o foco total é o ensino do Zhuyin; esta é a ferramenta de alfabetização mais profundamente enraizada de cada taiwanês, e o custo de substituí-la seria alto demais. A identidade cultural é o motor: os símbolos Zhuyin são um sistema de marcação exclusivo do mundo do chinês tradicional que não utiliza o alfabeto latino, sendo visto como uma continuação da tradição da cultura chinesa. Tecnicamente, o Zhuyin permite marcar com precisão os quatro tons e o tom neutro do mandarim. Por fim, os teclados em Taiwan possuem os símbolos Zhuyin correspondentes marcados ao lado de cada letra inglesa, criando uma marcação de via dupla que permite que este sistema esteja solidamente enraizado também no nível do hardware.

### As limitações do Zhuyin

O maior problema do Zhuyin é o **excesso de homófonos**. O mandarim possui apenas cerca de 1.300 sílabas diferentes, mas elas precisam corresponder a dezenas de milhares de caracteres chineses. Ao digitar "ㄕˋ", podem aparecer dezenas de caracteres como 「是、事、式、室、市、試、視、適、勢、世⋯⋯」. O usuário deve selecionar o caractere correto na lista de candidatos, o que reduz a velocidade de digitação.

Nos últimos anos, métodos de entrada Zhuyin inteligentes (como o Microsoft New Zhuyin e o RIME) aumentaram significativamente a precisão por meio de previsões de contexto baseadas em IA, mas o problema fundamental da seleção de caracteres ainda persiste.

### Cangjie: Outro caminho

Em 1976, **Chu Bong-fu**, conhecido como o "pai do computador chinês", inventou o **método de entrada Cangjie**, um método que não depende da pronúncia, mas sim da **decomposição da forma do caractere**. Cada caractere é dividido em 1 a 5 "radicais", que correspondem a 25 teclas no teclado (de A a Y, excluindo a tecla Z[^2]).

Por exemplo, 「明」 = Sol + Lua = `A` + `B`.

A vantagem do Cangjie é que possui a menor taxa de repetição entre os métodos de entrada chineses[^2], e usuários experientes quase não precisam selecionar caracteres. A velocidade de um usuário proficiente em Cangjie pode superar a do Zhuyin. Em 1982, Chu Bong-fu publicou um anúncio nos jornais renunciando aos direitos de patente do método de entrada Cangjie[^2], permitindo que qualquer pessoa o utilizasse e o integrasse gratuitamente — mais de dez anos antes do termo "código aberto" (open source) se tornar popular (1998).

O Cangjie é um dos métodos de entrada mais usados em Hong Kong, mas em Taiwan sempre foi uma minoria, principalmente devido à sua curva de aprendizado íngreme.

### Método de entrada Xinglie

O **método de entrada Xinglie**, inventado por Liao Ming-te, é outra solução local de Taiwan, que decompõe a forma do caractere com base na "linha" (xing) e na "coluna" (lie) da posição dos radicais no teclado. As versões iniciais utilizavam a fileira superior de teclas numéricas, totalizando 40 códigos, chamada de "Xinglie 40"; o atual "Xinglie 30" utiliza apenas três fileiras de teclas de letras[^8]. Ele representa a inovação contínua de Taiwan no campo dos métodos de entrada.

## 🇨🇳 China: Hanyu Pinyin (Escrever chinês usando o alfabeto latino)

### A escolha do Pinyin

O método de entrada predominante na China continental é o **Hanyu Pinyin**, que utiliza diretamente as 26 letras do alfabeto inglês para transcrever a pronúncia dos caracteres chineses. Para digitar 「台灣」, digita-se `taiwan`, e o sistema converte para chinês simplificado.

Essa escolha possui um profundo contexto histórico:

1. **Promulgação do esquema Hanyu Pinyin em 1958**: substituiu os símbolos Zhuyin anteriores (renomeados para 「注音符號」 em 1930) e o Wade-Giles.
2. **Reforma dos caracteres simplificados**: a partir de 1956, a implementação dos caracteres simplificados complementou o uso do Pinyin — aprende-se o Pinyin $\rightarrow$ usa-se o Pinyin para digitar $\rightarrow$ resultando em caracteres simplificados.
3. **Considerações de internacionalização**: o Pinyin utiliza o alfabeto latino, facilitando o aprendizado do chinês por estrangeiros e permitindo que falantes de chinês digitem em qualquer teclado padrão.

### Pinyin vs. Zhuyin: Uma divergência cultural que você pode não ter notado

Superficialmente, tanto o Zhuyin quanto o Pinyin servem para "encontrar caracteres através da pronúncia". No entanto, as diferenças profundas são enormes:

|                              | Zhuyin de Taiwan                | Pinyin da China                           |
| ---------------------------- | ------------------------------- | ----------------------------------------- |
| Sistema de símbolos          | Símbolos independentes (ㄅㄆㄇ) | Alfabeto latino (bpmf)                    |
| Origem cultural              | Derivado dos radicais de Hanzi  | Derivado do movimento de latinização      |
| Pré-requisito de aprendizado | Não requer o inglês primeiro    | Requer o conhecimento das letras inglesas |
| Necessidade de teclado       | Teclado com marcações Zhuyin    | Qualquer teclado padrão (QWERTY)          |
| Relação com a escrita        | "Descreve a pronúncia"          | "Traduz para o alfabeto latino"           |

Essa diferença não é apenas técnica; ela reflete uma divergência fundamental entre os dois lados do estreito sobre "como o chinês deve se integrar ao mundo". Taiwan optou por preservar um sistema de símbolos independente do Ocidente, enquanto a China optou por abraçar a latinização.

### Wubi: O "Cangjie" da China

Vale mencionar que a China também possui métodos de entrada baseados na forma dos caracteres, sendo o principal o **Wubi** (criado por Wang Yongmin, em 1983). Sua lógica é semelhante ao Cangjie, decompondo os caracteres chineses em traços correspondentes às teclas do teclado. O Wubi foi extremamente popular nos escritórios da China durante a década de 1990, mas com a inteligência dos métodos de entrada Pinyin e a popularização dos smartphones, sua taxa de uso caiu drasticamente. Hoje, a maioria dos usuários na China utiliza o Pinyin para digitar.

---

## 🇯🇵 Japão: A Transformação em Três Etapas (Romaji → Kana → Kanji)

### O Desafio Único da Digitação em Japonês

O japonês é um dos sistemas de escrita mais complexos do mundo, utilizando simultaneamente três conjuntos de caracteres:

- **Hiragana** (ひらがな): 46 símbolos silábicos básicos.
- **Katakana** (カタカナ): 46 símbolos, usados principalmente para palavras estrangeiras.
- **Kanji** (漢字): aproximadamente 2.000 a 3.000 caracteres de uso comum.

O método padrão para entrada de texto em japonês é o "**Romaji Input**" (ローマ字入力):

1. Digita-se letras do alfabeto latino → convertidas automaticamente em Hiragana: `ka` → `か`, `n` → `ん`.
2. Continua-se a digitação e o sistema compõe as palavras: `kanji` → `かんじ`.
3. Pressiona-se a tecla de espaço para converter em Kanji: `かんじ` → `漢字`.

Este é um processo de **conversão em três camadas**: letras latinas → kana → kanji, onde cada camada exige o julgamento do usuário.

### Por que o Japão usa Romaji em vez de digitar diretamente em Kana?

O Japão possui, de fato, a opção de "**entrada direta em Kana**" (かな入力), onde cada tecla do teclado corresponde a um caractere kana. No entanto, isso exige memorizar mais de 50 posições de teclas e, como o Romaji já é ensinado nas aulas de língua nacional nas escolas primárias japonesas, a maioria das pessoas considera o uso de letras latinas mais conveniente.

No computador, a grande maioria dos usuários japoneses utiliza o método Romaji; a entrada direta em kana tornou-se uma minoria. Nos smartphones, ocorre o oposto, sendo amplamente utilizado o método de seleção direta de kana[^6].

### O Significado Cultural da Digitação em Japonês

A conversão de Kanji no japonês gera um efeito cultural interessante: os jovens estão começando a **esquecer como escrever kanji à mão**. Como o método de entrada exibe automaticamente o kanji correto, o usuário só precisa saber "como se pronuncia", sem a necessidade de memorizar "como se escreve". É comum que japoneses façam autocrítica, dizendo que, após tanto tempo digitando, conseguem ler os kanjis, mas esquecem como escrevê-los ao pegar uma caneta.

---

## 🇰🇷 Coreia: Dubeolsik (O Design de Teclado Mais Elegante)

### O Gênio do Hangul: Letras Mapeadas Diretamente para Teclas

Hangul (한글), criado por ordem do Rei Sejong em 1443, é um sistema de letras entre os poucos no mundo a ter um "inventor claro". Ele é composto por 14 consoantes (ㄱㄴㄷㄹ...) e 10 vogais (ㅏㅓㅗㅜ...), que se combinam para formar blocos silábicos.

O total de apenas 24 letras básicas em Hangul se encaixa perfeitamente nos 26 botões do teclado QWERTY!

### Dubeolsik (두벌식): Consoantes na Mão Esquerda, Vogais na Mão Direita

O método de entrada padrão da Coreia, **Dubeolsik** (두벌식, que significa "dois conjuntos": um conjunto para consoantes e outro para vogais), é extremamente intuitivo[^3]:

- A **mão esquerda** é responsável por pressionar as consoantes: ㄱ(r) ㄴ(s) ㄷ(e) ㄹ(f) ㅁ(a)...
- A **mão direita** é responsável por pressionar as vogais: ㅏ(k) ㅓ(j) ㅗ(h) ㅜ(n) ㅡ(m)...

Durante a digitação, as duas mãos alternam, o ritmo é excelente, e o mais importante: **não há necessidade de selecionar um caractere; o que você digita sai imediatamente**.

No círculo cultural do Hanzi, este é um dos poucos métodos que **não requer uma lista de sugestões** (o teclado coreano tem teclas para Hanzi separadamente, mas isso não é usado na digitação diária). Os blocos silábicos do Hangul são combinados em tempo real: digitar `ㅎ` + `ㅏ` + `ㄴ` = 한; digitar `ㄱ` + `ㅡ` + `ㄹ` = 글. Todo o processo é sem atraso e sem seleção de caracteres.

### Por Que a Entrada Coreana É a Mais Elegante?

Porque o próprio Hangul foi projetado para ser "fácil de aprender". A introdução do _Hunminjeongeum_ em 1446, com o prefácio escrito pelo ministro Jeong Lin-ji, elogia os vinte e oito caracteres criados por Sejong: "Os sábios aprendem em uma manhã; os tolos podem aprender em dez dias"[^9]. Seis séculos depois, este design ainda se adapta perfeitamente à era digital: 24 letras cabem no teclado, consoantes e vogais são divididas entre as mãos, sem conversão, sem seleção.

---

## 🇹🇭 Tailandês: Kedmanee (um layout que perdura desde a era das máquinas de escrever)

### O desafio do tailandês: 44 consoantes + sinais tonais

O tailandês possui 44 símbolos de consoantes, 16 símbolos de vogais (que podem ser combinados para formar pelo menos 32 formas vocálicas diferentes) e 4 sinais tonais, totalizando mais de 60 caracteres, o que excede em muito o número de teclas de um teclado padrão[^10].

A solução é o **layout Kedmanee** (เกษมณี), originado das máquinas de escrever tailandesas introduzidas na década de 1920. Ele foi conhecido como o "layout tradicional" até a década de 1970, quando passou a ser nomeado em homenagem à lendária designer Suwanprasert Ketmanee[^4]. O layout posiciona os caracteres mais utilizados em locais que não exigem a tecla Shift, deixando os menos frequentes para a camada do Shift.

![Teclado de um laptop prateado, com letras inglesas e caracteres tailandeses impressos simultaneamente nas teclas](/article-images/technology/macbook-pro-thai-kedmanee-keyboard.webp)
_O teclado de um MacBook Pro, com letras inglesas e caracteres do layout Kedmanee tailandês impressos simultaneamente nas teclas. Foto: [Angkun-ane / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MacBook%5FPro%5FLate%5F2006%5Fkeyboard,%5FThai%5FKedmanee%5Flayout.jpg), CC BY-SA 4.0_

### As particularidades da entrada em tailandês

O tailandês é um **sistema de escrita fonético**, mas suas regras de escrita são extremamente complexas: as vogais podem aparecer antes, depois, acima ou abaixo da consoante. Por exemplo, o símbolo เ (e) é escrito antes da consoante, mas é pronunciado depois dela. Isso significa que a ordem de digitação e a ordem de leitura nem sempre coincidem, exigindo que o usuário se acostume com situações em que deve "digitar a vogal antes da consoante".

A entrada em tailandês não requer seleção de caracteres (semelhante ao coreano), mas exige memorizar duas camadas de teclas (normal + Shift).

## 🇲🇲 Birmanês: A Guerra do Unicode

### Zawgyi vs. Myanmar Unicode: Uma Guerra Civil Digital

A história do método de entrada birmês é a mais dramática do Leste Asiático. O birmanês tem 33 consoantes e regras complexas de combinação, mas o verdadeiro problema não está no método de entrada em si, mas na **codificação da fonte**.

A **fonte Zawgyi**, lançada em 2007, não é compatível com o padrão Unicode, mas se popularizou rapidamente por ser útil, sendo a fonte mais usada nos sites birmaneses até 2019[^5].

O problema é: Zawgyi e Unicode são incompatíveis. O mesmo trecho de texto aparece completamente diferente em dois sistemas, causando grande confusão na comunicação.

O governo birmanês designou o dia 1º de outubro de 2019 como "U-Day", passando oficialmente para o **Myanmar Unicode**[^5]. O Facebook também introduziu a conversão automática, ajudando os usuários a converterem textos Zawgyi em Unicode. Esta transição afetou celulares e sites de todo o país, uma escala comparável à mudança completa da infraestrutura digital.

---

## Comparação: A Filosofia do Teclado das Seis Civilizações

| Civilização  | Método de Entrada Dominante | Princípio                                     | Requer Seleção?        | Posição Cultural              |
| :----------- | :-------------------------- | :-------------------------------------------- | :--------------------- | :---------------------------- |
| 🇹🇼 Taiwan    | Zhuyin                      | Fonética com Símbolos Independentes           | ✅ Muitos homônimos    | Independência Cultural        |
| 🇨🇳 China     | Pinyin                      | Fonética com Alfabeto Latino                  | ✅ Muitos homônimos    | Conexão Internacional         |
| 🇯🇵 Japão     | Romaji                      | Latino $\rightarrow$ Kana $\rightarrow$ Hanzi | ✅ Conversão de Hanzi  | Múltiplas Camadas             |
| 🇰🇷 Coreia    | Dubeolsik                   | Mapeamento Direto de Letras                   | ❌ Combinação Imediata | Adaptação Perfeita            |
| 🇹🇭 Tailândia | Kedmanee                    | Mapeamento Direto de Caracteres               | ❌ Saída Direta        | Legado da Máquina de Escrever |
| 🇲🇲 Birmanês  | Myanmar Unicode             | Combinação de Caracteres                      | ❌ Saída Direta        | Batalha pela Padronização     |

---

## A Era do Celular: Um Novo Campo de Batalha

Os smartphones mudaram completamente o ecossistema dos métodos de entrada. Os teclados Zhuyin (grade de nove ou teclado completo) em Taiwan ainda são a maioria nos celulares, mas as taxas de uso da digitação manual e voz estão aumentando rapidamente. A China avançou para o impulsionado por IA: Sogou Pinyin e Baidu Input se tornaram dominantes, e a "digitação deslizante" aumentou drasticamente a eficiência do Pinyin. O Japão desenvolveu o **Método de Entrada Flick** (フリック入力), onde os dedos deslizam em uma grade de nove para selecionar a direção dos Kana, sem precisar do alfabeto latino. A Coreia tem o **Método Cheonjiin** (천지인), que usa os três traços básicos ㆍ(Céu), ㅡ(Terra) e ㅣ(Pessoa) para combinar todas as vogais, sendo extremamente adequado para telas pequenas.

A era do celular tornou um fenômeno mais evidente: **as gerações jovens estão perdendo a habilidade de escrever à mão**. Isso é particularmente grave no círculo cultural Hanzi: quando o método de entrada faz você lembrar todos os Hanzi, sua mão esquece.

---

## A Era da IA: O Fim do Método de Entrada?

Com o avanço do reconhecimento de voz e das tecnologias de conversação por IA, surge uma questão fundamental: **ainda precisamos dos métodos de entrada?** A digitação por voz já substituiu a digitação em muitos cenários, sendo particularmente alta a taxa de uso de mensagens de voz no WeChat na China. A previsão da IA torna os métodos de entrada cada vez mais "inteligentes", prevendo frases inteiras com apenas algumas palavras digitadas. O avanço da tecnologia de reconhecimento de escrita manual também tornou viável "escrever com o dedo na tela".

Mas os métodos de entrada não desaparecerão. Porque eles não são apenas ferramentas — eles são **veículos da memória cultural**. As dez semanas que as crianças em Taiwan aprendem Zhuyin, o momento em que os japoneses transformam letras latinas em Hanzi no teclado, ou o ritmo das mãos esquerda e direita dos coreanos, são todas conversas íntimas de cada civilização com sua escrita na era digital.

---

## Leitura Complementar

- [Indústria de Semicondutores](/pt/technology/taiwan-semiconductor-industry) — A indústria dos chips por trás do teclado

## Referências

[^1]: [Decifrando o Código da Origem do Teclado (Parte 2): História Cultural da Entrada Cangjie e Zhuyin](https://www.thenewslens.com/article/12229) — Revista Crítica, história e contexto cultural do método de entrada Cangjie.

[^2]: [Método de Entrada Cangjie](https://zh.wikipedia.org/zh-tw/倉頡輸入法) — Wikipédia; Inventado por Chu Pang-fu em 1976, patente abandonada publicamente em 1982, com a menor taxa de codificação entre os métodos de entrada chineses.

[^3]: [Guia do Layout de Teclado Coreano](https://www.90daykorean.com/korean-keyboard/) — 90 Day Korean; Descrição da configuração do teclado coreano Dubeolsik (2 conjuntos).

[^4]: [Layout de Teclado Kedmanee Tailandês](https://en.wikipedia.org/wiki/Thai_Kedmanee_keyboard_layout) — Wikipédia; Derivado da máquina de escrever tailandesa dos anos 1920, nomeado na década de 1970 pelo lendário Suwanprasert Ketmanee.

[^5]: [Fonte Zawgyi](https://en.wikipedia.org/wiki/Zawgyi_font) — Wikipédia; Lançada em 2007, o governo birmanês designou 1º de outubro como U-Day para a transição ao Unicode.

[^6]: [Kana Input](https://ja.wikipedia.org/wiki/かな入力) — Wikipédia Japonesa; §Situação de uso do Kana: métodos de entrada direta de Kana são amplamente usados em celulares, enquanto o método Romaji é predominante em PCs.

[^7]: [Símbolos Zhuyin](https://zh.wikipedia.org/zh-tw/注音符號) — Wikipédia; Estabelecido na Conferência de Unificação da Pronúncia em 1913, baseada nos Niuwen e Yunwen de Zhang Tai-yan, publicado oficialmente em 1918.

[^8]: [Método de Entrada Hanjie](https://zh.wikipedia.org/zh-tw/行列輸入法) — Wikipédia; Inventado por Liao Ming-te, as versões iniciais "Hanjie 40" usavam teclas numéricas, enquanto a versão atual "Hanjie 30" usa apenas três linhas de letras.

[^9]: [Hunminjeongeum](https://zh.wikisource.org/wiki/訓民正音) — Texto original da Biblioteca Wiki; O prefácio de Jeong Lin-ji diz: "Os sábios aprendem em uma manhã; os tolos podem aprender em dez dias", datado de setembro do décimo primeiro ano.

[^10]: [Escrita Tailandesa](https://en.wikipedia.org/wiki/Thai_script) — Wikipédia; 44 símbolos consonantais, 16 formas vocálicas que formam pelo menos 32 tipos de vogais e 4 símbolos tonais.
