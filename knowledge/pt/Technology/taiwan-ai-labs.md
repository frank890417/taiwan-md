---
title: 'Taiwan AI Labs (Laboratório de IA de Taiwan)'
description: 'Instituição de pesquisa de IA sem fins lucrativos fundada em março de 2017 por Tu Yi-chin, o "pai do PTT". Em parceria estratégica com a Yating Smart, desenvolveu o modelo de linguagem de nível empresarial FedGPT, treinado com mais de 60 bilhões de tokens de dados em chinês tradicional. Foca em medicina inteligente e defesa contra guerra cognitiva. Desenvolveu o aplicativo de distanciamento social para COVID (Bluetooth descentralizado).'
date: 2026-03-19
category: 'Technology'
tags:
  [
    'Inteligência Artificial',
    'Medicina Inteligente',
    'Tu Yi-chin',
    'Inovação Tecnológica',
    'Defesa contra Guerra de Informação',
    'FedGPT',
    'PTT',
  ]
subcategory: '人工智慧'
author: 'idlccp02'
featured: true
lastVerified: 2026-05-07
lastHumanReview: true
readingTime: 8
translatedFrom: 'Technology/台灣人工智慧實驗室.md'
sourceCommitSha: 'e3d1865a43'
sourceContentHash: 'sha256:040f2785a0ba186c'
sourceBodyHash: 'sha256:e277ffd533540e06'
translatedAt: '2026-12-12T12:15:00.038106+00:00'
---

# Taiwan AI Labs

> **Resumo de 30 segundos:** O Taiwan AI Labs foi fundado em março de 2017 por Ethan Tu, o "pai do PTT", sendo a primeira instituição de pesquisa de IA com orientação não lucrativa na Ásia. [^1] Histórico de Ethan Tu: criou o PTT em seu dormitório universitário usando um computador 486 durante o segundo ano da faculdade em 1995; ingressou na Microsoft em 2006 e, em 2012, passou a integrar o departamento de inteligência artificial da Microsoft (ver descrição do cargo para a região Ásia-Pacífico em P0⚠️). [^2] Modelos de linguagem: desenvolveu o **FedGPT** de nível empresarial em parceria estratégica com a Yating Intelligence, treinado com um corpus de mais de 60 bilhões de tokens em chinês tradicional. [^3] Áreas principais: saúde inteligente, defesa contra guerra cognitiva e o aplicativo de distanciamento social para COVID-19 (via Bluetooth descentralizado). [^4]

---

## Contexto de fundação e princípios fundamentais

O Taiwan AI Labs foi fundado por Ethan Tu em março de 2017. [^1] Na época, o desenvolvimento global de IA era majoritariamente dominado por grandes gigantes da tecnologia multinacionais. Ethan Tu reconheceu as vantagens únicas de Taiwan em hardware de semicondutores, talentos em software e no banco de dados do Seguro Nacional de Saúde, decidindo retornar ao Taiwan para fundar o laboratório.

O cargo de Ethan Tu: em comunicados de imprensa da TSMC e em algumas mídias, é descrito como "ex-diretor de pesquisa da região Ásia-Pacífico da Microsoft em IA", mas a Wikipedia registra como "departamento de IA da Microsoft". A descrição exata do cargo apresenta divergências (P0⚠️), sendo recomendável consultar o LinkedIn oficial ou os comunicados do site do Taiwan AI Labs. [^2]

Princípios fundamentais: "Tecnologia para o Bem (Tech for Good)" e "Espírito de Código Aberto" — não tendo o lucro comercial como único objetivo, foca nas dores sociais e compartilha os resultados da pesquisa com o setor industrial, governo e academia por meio de código aberto ou cooperação.

---

## Três áreas centrais de pesquisa

### Saúde Inteligente (Smart Healthcare)

Utiliza os dados do Seguro Nacional de Saúde e dados clínicos de Taiwan para desenvolver aplicações de IA médica — como reconhecimento de imagens médicas (tumores cerebrais, lesões pulmonares) e análise de sequenciamento genético por IA.

Para resolver o problema da privacidade dos dados médicos, adota a "Aprendizado Federado (Federated Learning)": os modelos de IA são treinados localmente nos servidores de cada hospital, retornando apenas os parâmetros do modelo, enquanto os dados originais dos pacientes nunca saem do hospital, quebrando os silos de dados entre as instituições de saúde.

### Cidades Inteligentes e Interfaces Homem-Máquina

Inclui sistemas de inspeção por drones, análise de tráfego inteligente e a IA de voz e música "Yating" — capaz de realizar reconhecimento de voz chinês localizado preciso (incluindo mandarim taiwanês e mistura de chinês-inglês), bem como criação musical.

### Prevenção de Guerra de Informação e Cognitiva

O Taiwan é considerado uma das regiões mais afetadas por ataques de desinformação no mundo. O projeto "Infodemic" utiliza IA para analisar comportamentos coordenados inautênticos (Coordinated Inauthentic Behavior) nas redes sociais, publicando regularmente relatórios de observação do ambiente de informação.

---

## Modelo de linguagem em chinês tradicional: FedGPT

O Taiwan AI Labs e o seu parceiro estratégico, a Yating Smart Development, colaboram no modelo de linguagem empresarial **FedGPT**. O site oficial afirma que ele foi treinado com tecnologia LLM desenvolvida em Taiwan e um corpus de mais de 60 mil milhões de tokens em chinês tradicional; as suas respostas baseiam-se no conhecimento interno da organização e utilizam aprendizagem federada (_federated learning_) para garantir que segredos comerciais e a privacidade dos clientes permaneçam dentro da instituição. [^3] Ethan Tu também apresentou internacionalmente, na primeira AI Expo for National Competitiveness nos Estados Unidos, os modelos de linguagem de código aberto desenvolvidos em Taiwan, o TAIDE e o TAME, sendo o TAIDE um projeto do National Science and Technology Council (veja 「[TAIDE](/technology/TAIDE)」). Estes modelos respondem conjuntamente ao dilema estrutural de que o corpus de chinês tradicional representa uma percentagem extremamente baixa nos dados de treino globais de IA, tornando difícil evitar os preconceitos estruturais impostos pelas perspectivas do chinês simplificado.

## Prática de prevenção de pandemias COVID-19

Durante a pandemia a partir de 2020, o Taiwan AI Labs colaborou com o governo para lançar o "Aplicativo de Distância Social de Taiwan": utiliza tecnologia Bluetooth descentralizada, não coleta localização GPS pessoal, auxiliando na investigação epidemiológica sob a garantia da privacidade, tornando-se um modelo internacional de prevenção de pandemias por tecnologia [^4]. Este produto também é um caso concreto da rota de pesquisa "aprendizado federado" e "privacidade em primeiro lugar", transformando a ideia em uma implementação pública em larga escala.

---

## Leituras adicionais

- [Miin: Ethan Tu ensina IA a identificar contas que puxam o vento, mas ele próprio é processado por roubo de notícias](/pt/technology/miin-music-app) — O produto principal do laboratório voltado ao público geral, que usa IA para identificar contas de operações coordenadas, entrou em processo judicial por direitos autorais devido a notícias agregadas no final de 2025.
- [Desenvolvimento e Estratégia Futura da IA em Taiwan: de 2024 com dois Prêmios Nobel ao Mercado Noturno de Ningxia](/pt/technology/artificial-intelligence-development-strategy) — Coloca o Taiwan AI Labs de volta ao tabuleiro geral de hegemonia de hardware + dois Prêmios Nobel de 2024, observando a distância entre o TAIDE e a pesquisa básica global de IA.
- [Por que Taiwan precisa de seu próprio banco de conhecimento](/pt/about/why-taiwan-needs-its-own-knowledge-base) — A outra face da construção de capacidades de IA pela sociedade civil: a lacuna de corpus para alimentar os modelos, e como a recusa de resposta da IA sobre temas de Taiwan pode ser quantificada.
- [Site oficial do Taiwan AI Labs](https://ailabs.tw/)
- [Ethan Tu — Wikipedia](https://zh.wikipedia.org/zh-tw/杜奕瑾)
- [BNext: Ethan Tu retorna ao Taiwan para fundar o Laboratório de IA](https://www.bnext.com.tw/article/44267/founder-of-ptt-ethan-tu-back-to-taiwan-to-establish-an-ai-lab)
- [Centro de Pesquisa do Ambiente de Informação de Taiwan do IORG](https://iorg.tw/)

---

## Referências

---

_Este artigo foi escrito pelo colaborador da comunidade @idlccp02 e atualizado em 07/05/2026 com os resultados da verificação de fatos P0 (ajuste do cargo de Du Yi-chin na Microsoft)._

[^1]: [Taiwan AI Labs: Sobre nós](https://ailabs.tw/zh/關於我們/) — Confirma o posicionamento como a primeira instituição de pesquisa de IA sem fins lucrativos da Ásia, fundada em março de 2017 por Du Yi-chin.

[^2]: [Wikipedia: Du Yi-chin](https://zh.wikipedia.org/zh-tw/杜奕瑾) — Confirma que ele fundou o PTT no dormitório da universidade em 1995 usando um computador 486; ingressou na Microsoft em 2006; e entrou no departamento de inteligência artificial da Microsoft em 2012 (há uma divergência na descrição exata do cargo de "Diretor de Pesquisa da Ásia-Pacífico" no P0⚠️).

[^3]: [Taiwan AI Labs: Sobre nós](https://ailabs.tw/zh/%E9%97%9C%E6%96%BC%E6%88%91%E5%80%91/) — O registro de marcos no site oficial descreve o FedGPT, treinado com mais de 60 bilhões de tokens de corpus em chinês tradicional e desenvolvido pelo parceiro estratégico Yating Intelligence, bem como a apresentação de Du Yi-chin na AI Expo nos EUA sobre os modelos de linguagem de código aberto desenvolvidos em Taiwan, TAIDE e TAME.

[^4]: [CDC do Ministério da Saúde e Bem-Estar: Explicação sobre o App de Distanciamento Social de Taiwan](https://www.cdc.gov.tw/) — Confirma que o aplicativo de distanciamento social para COVID-19 utiliza tecnologia Bluetooth descentralizada e não coleta localização por GPS.

[^5]: [BNext: Du Yi-chin retorna a Taiwan para fundar o AI Lab](https://www.bnext.com.tw/article/44267/founder-of-ptt-ethan-tu-back-to-taiwan-to-establish-an-ai-lab) — Reportagem sobre o contexto e as motivações de Du Yi-chin ao retornar a Taiwan para fundar o Taiwan AI Labs.
