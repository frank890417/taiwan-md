---
title: 'Laboratorio de Inteligencia Artificial de Taiwán (Taiwan AI Labs)'
description: 'Fundada en marzo de 2017 por Ethan Tu, «padre de PTT», como una institución de investigación de IA sin ánimo de lucro. Junto con su socio estratégico Yating Intelligence, desarrolló el modelo de lenguaje empresarial FedGPT, entrenado con un corpus de más de 60 mil millones de tokens en chino tradicional. Se centra en la medicina inteligente y la defensa contra la guerra cognitiva. Aplicación de distanciamiento social para COVID (Bluetooth descentralizado).'
date: 2026-03-19
category: 'Technology'
tags:
  [
    'Inteligencia artificial',
    'Medicina inteligente',
    'Ethan Tu',
    'Innovación tecnológica',
    'Defensa contra la guerra de información',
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
translatedAt: '2026-12-12T12:12:20.083501+00:00'
---

# Laboratorio de Inteligencia Artificial de Taiwán (Taiwan AI Labs)

> **Resumen en 30 segundos:** Taiwan AI Labs fue fundado en marzo de 2017 por Du Yijin, «padre de PTT», convirtiéndose en la primera institución de investigación de IA sin fines de lucro de Asia.[^1] Trayectoria de Du Yijin: en 1995, durante su segundo año de universidad, creó PTT en una computadora 486 desde su dormitorio; se unió a Microsoft en 2006 e ingresó a la división de inteligencia artificial de Microsoft en 2012 (véase P0⚠️ para la descripción del cargo en Asia-Pacífico).[^2] Modelo de lenguaje: en colaboración con el socio estratégico Yating Intelligence, desarrolló el **FedGPT** de nivel empresarial, entrenado con un corpus de más de 60 000 millones de tokens en chino tradicional.[^3] Áreas principales: medicina inteligente, defensa contra la guerra cognitiva, aplicación de distanciamiento social para COVID-19 (Bluetooth descentralizado).[^4]

## Contexto de fundación y filosofía central

Taiwan AI Labs fue fundado en marzo de 2017 por Du Yijin.[^1] En aquel momento, el desarrollo global de la IA estaba dominado principalmente por grandes corporaciones tecnológicas multinacionales. Du Yijin identificó las ventajas únicas de Taiwán en hardware de semiconductores, talento en software y la base de datos del seguro médico nacional, y decidió regresar a Taiwán para establecer el laboratorio.

Cargo de Du Yijin: según comunicados de prensa de TSMC y algunos medios, aparece como "exdirector de investigación en inteligencia artificial de Microsoft para Asia-Pacífico", pero Wikipedia lo registra como "departamento de inteligencia artificial de Microsoft". Existe una discrepancia en la descripción exacta del cargo (P0⚠️); se recomienda consultar el perfil oficial de LinkedIn o los anuncios del sitio web de Taiwan AI Labs.[^2]

Filosofía central: "Tecnología para el bien (Tech for Good)" y "espíritu de código abierto" — no perseguir únicamente el interés comercial, centrarse en los problemas sociales y compartir los resultados de la investigación de forma abierta o colaborativa con la industria, el gobierno y la academia.

---

## Tres áreas principales de investigación

### Medicina inteligente (Smart Healthcare)

Utiliza los datos del seguro médico nacional de Taiwán y datos clínicos para desarrollar aplicaciones de IA médica: reconocimiento de imágenes médicas (tumores cerebrales, lesiones pulmonares), análisis de secuenciación genética por IA, entre otros.

Para resolver los problemas de privacidad de los datos médicos, se emplea el "aprendizaje federado (Federated Learning)": los modelos de IA se entrenan localmente en los servidores de cada hospital, solo se transmiten los parámetros del modelo y los datos originales de los pacientes nunca salen del hospital, rompiendo así los silos de datos entre instituciones médicas.

### Ciudadas inteligentes e interfaz hombre-máquina

Incluye sistemas de inspección con drones, análisis de tráfico inteligente y "Yating", una IA de voz y música capaz de realizar reconocimiento de voz localizado preciso en chino (incluyendo mandarín taiwanés y mezcla de chino e inglés), así como composición musical.

### Guerra de información y defensa contra la guerra cognitiva

Taiwán es considerada una de las regiones más gravemente afectadas por ataques de desinformación a nivel mundial. El proyecto "Infodemic" utiliza IA para analizar comportamientos coordinados inauténticos (Coordinated Inauthentic Behavior) en redes sociales, publicando periódicamente informes de observación del entorno informativo.

---

## Modelo de lenguaje en chino tradicional: FedGPT

Taiwan AI Labs, junto con su socio estratégico Yating Intelligence, desarrolló el modelo de lenguaje empresarial **FedGPT**; según su sitio web oficial, este se entrenó con tecnología LLM desarrollada localmente en Taiwán y un corpus de chino tradicional de más de 60 mil millones de tokens, de modo que las respuestas se basan en la base de conocimientos interna de la organización y, mediante el aprendizaje federado, los secretos comerciales y la privacidad de los clientes permanecen dentro de la organización.[^3] Du Yijin también presentó en la primera Exposición de Competitividad Nacional en Inteligencia Artificial de Estados Unidos (AI Expo for National Competitiveness) los modelos de lenguaje de código abierto desarrollados localmente en Taiwán, TAIDE y TAME, donde TAIDE es un proyecto del Consejo Nacional de Ciencia y Tecnología (véase 〈[TAIDE](/technology/TAIDE)〉). Estos modelos abordan conjuntamente el problema de la proporción extremadamente baja de corpus en chino tradicional en los datos de entrenamiento de IA a nivel mundial y la dificultad estructural de evitar los supuestos de perspectiva del chino simplificado.

## Práctica de prevención de epidemias COVID-19

Durante la pandemia a partir de 2020, Taiwan AI Labs colaboró con el gobierno para lanzar la "App de Distanciamiento Social de Taiwán": utiliza tecnología Bluetooth descentralizada, no recopila datos de ubicación GPS personal y, al tiempo que protege la privacidad, asiste en el rastreo epidemiológico, convirtiéndose en un referente internacional de la prevención tecnológica de epidemias.[^4] Este producto es también un caso concreto de cómo la línea de investigación de "aprendizaje federado" y "privacidad primero" pasó de la teoría a un despliegue público a gran escala.

---

## Lecturas complementarias

- [Desarrollo y estrategia futura de la inteligencia artificial en Taiwán: del doble Nobel de 2024 al mercado nocturno de Ningxia](/es/technology/artificial-intelligence-development-strategy) — Sitúa a Taiwan AI Labs en el panorama general de la hegemonía en hardware + el doble Nobel de 2024, para evaluar la distancia entre TAIDE y la investigación global en fundamentos de IA.
- [Sitio web oficial de Taiwan AI Labs](https://ailabs.tw/)
- [Du Yijin — Wikipedia](https://zh.wikipedia.org/zh-tw/杜奕瑾)
- [BNext: Du Yijin regresa a Taiwán para fundar un laboratorio de IA](https://www.bnext.com.tw/article/44267/founder-of-ptt-ethan-tu-back-to-taiwan-to-establish-an-ai-lab)
- [IORG Centro de Investigación sobre el Entorno Informativo de Taiwán](https://iorg.tw/)

---

## Referencias

---

_Este artículo fue escrito por el contribuidor de la comunidad @idlccp02, actualizado el 2026-05-07 para complementar los resultados de la verificación de hechos P0 (salvedad sobre el cargo de Du Yijin en Microsoft)._

[^1]: [Taiwan AI Labs: Acerca de nosotros](https://ailabs.tw/zh/關於我們/) — Confirma que Du Yijin lo fundó en marzo de 2017, posicionándolo como la primera institución de investigación de IA sin fines de lucro en Asia.

[^2]: [Wikipedia: Du Yijin](https://zh.wikipedia.org/zh-tw/杜奕瑾) — Confirma que en 1995, en su segundo año de universidad, creó PTT con una computadora 486 en el dormitorio; ingresó a Microsoft en 2006; ingresó al departamento de inteligencia artificial de Microsoft en 2012 (el título exacto 'Director de Investigación de Asia-Pacífico' tiene diferencias en la descripción P0⚠️).

[^3]: [Laboratorio de Inteligencia Artificial de Taiwán: Acerca de nosotros](https://ailabs.tw/zh/%E9%97%9C%E6%96%BC%E6%88%91%E5%80%91/) — El hito del sitio web oficial registra que FedGPT fue entrenado con un corpus de chino tradicional de más de 60 mil millones de tokens, desarrollado por el socio estratégico Yating Intelligence, y que Du Yijin compartió en la AI Expo de EE. UU. los modelos de lenguaje de código abierto desarrollados por Taiwán, TAIDE y TAME.

[^4]: [Ministerio de Salud y Bienestar, Centro de Control de Enfermedades: Explicación de la App de Distanciamiento Social de Taiwán](https://www.cdc.gov.tw/) — Confirma que la App de distanciamiento social para COVID-19 adopta tecnología Bluetooth descentralizada y no recopila ubicación GPS.

[^5]: [BNext: Du Yijin regresa a Taiwán para fundar AI Lab](https://www.bnext.com.tw/article/44267/founder-of-ptt-ethan-tu-back-to-taiwan-to-establish-an-ai-lab) — Reportaje sobre el trasfondo y la motivación del regreso de Du Yijin a Taiwán para fundar Taiwan AI Labs.
