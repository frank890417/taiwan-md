---
title: 'Supercomputadoras en Taiwán: capaces de fabricar los chips más rápidos del mundo, pero casi sin capacidad de cómputo propia'
description: 'En mayo de 2018, Taiwania 1 se puso en marcha con 1.33 PFLOPS; siete meses después, Taiwania 2 alcanzó el puesto 20 con 9 PFLOPS. Siete años más tarde, Nano 4 llega a 81.5 PFLOPS, otorgando a Taiwán la potencia necesaria para modelos de IA, aunque el reto ahora es la energía y el talento.'
date: 2026-12-11
category: 'Technology'
tags:
  [
    'Supercomputadoras en Taiwán',
    'Taiwania',
    'NCHC',
    'TOP500',
    'Inteligencia Artificial',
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
translatedAt: '2026-12-12T05:00:44+08:00'
---

# Supercomputadoras en Taiwán: capaces de fabricar los chips más rápidos del mundo, pero casi sin capacidad de cómputo propia

> **Resumen en 30 segundos:** Taiwán fabrica los chips de IA para todo el mundo; los procesos avanzados de TSMC y los servidores de IA de Foxconn y Quanta sostienen la mayor parte del hardware de IA global. Sin embargo, antes de 2018, Taiwán solo contaba con una supercomputadora nacional, la Forerunner (御風者) de 177 TFLOPS, lo que obligaba a los proyectos de investigación a hacer fila y reducir la resolución de sus cálculos. Siete años después, Nano 4 de Jincuang 26 ha alcanzado el puesto 29 del TOP500 mundial con 81.5 PFLOPS, dotando finalmente a Taiwán de la capacidad de cómputo necesaria para entrenar modelos de gran escala.

![Supercomputadora Taiwania 3](/article-images/technology/taiwania-3-supercomputer.webp)

_Pie de foto: Supercomputadora Taiwania 3. Fotografía: Academia Nacional de Investigación, distribuido por Focus Taiwan (CNA), Wikimedia Commons, Licencia de Datos Abiertos del Gobierno de Taiwán versión 1.0 (OGDL-Taiwan-1.0)._

En noviembre de 2018, cuando se publicó la lista mundial TOP500 de supercomputadoras, una máquina llamada Taiwania 2 ocupó el puesto 20, y en la lista Green500 de eficiencia energética alcanzó el décimo lugar. Este fue el mejor resultado para una supercomputadora taiwanesa desde su inclusión en la lista, situándose solo por detrás de EE. UU., China, Suiza, Japón, Alemania, Corea del Sur, Italia y Francia. [^1]

Esta posición debe analizarse junto a otro hecho: las obleas de TSMC, los servidores de Quanta y las líneas de ensamblaje de Foxconn sostienen el hardware de la revolución de la IA global; pero en ese mismo año, si un investigador en Taiwán quería realizar simulaciones climáticas, cribado de fármacos o entrenamiento de IA, tenía que hacer fila para usar una única máquina. Saber fabricar chips no garantiza tener capacidad de cómputo propia; este es el punto de partida de la historia de las supercomputadoras en Taiwán.

## Una sala de 33 metros cuadrados con 1.33 mil billones de operaciones

Taiwania 1 se puso en funcionamiento en mayo de 2018, con su nombre inspirado en el _Taiwania edulis_ (cedro de Taiwán), un árbol endémico de la isla. Hsieh Tse-kun (謝錫堃), director del Centro Nacional de Computación de Alto Rendimiento (NCHC), afirmó durante la inauguración que esta máquina debía ser, como el cedro de Taiwán, una base sólida para la investigación tecnológica del país. [^2]

Su capacidad de cómputo era de 1.33 PFLOPS (es decir, 1.33 mil billones de operaciones de punto flotante por segundo), lo que la situó en el puesto 95 del TOP500, convirtiéndose en la primera computadora de alto rendimiento pública en Taiwán con capacidad de nivel Peta. [^2] La máquina constaba de 630 nodos de cálculo puramente CPU y 64 nodos con CPU y GPU adicionales, contando con 25,200 núcleos Intel CPU, 256 GPUs NVIDIA P100 y 3.4 PB de almacenamiento; todo ello instalado en una sala de apenas 33 metros cuadrados (10 _ping_). Su potencia era aproximadamente siete veces superior a la de su predecesora, Forerunner.

Forerunner se puso en línea en 2011 con solo 177 TFLOPS, y para 2018 ya estaba operando al límite de su capacidad. Los proyectos de investigación formaban largas colas, el tiempo de espera se prolongaba y la resolución de los cálculos debía reducirse al mínimo. [^2] Tras la llegada de Taiwania 1, se abrió el acceso a la academia y la industria con una tarifa equivalente a solo una décima parte del coste operativo; el NCHC estimó que alcanzaría el 70% de su capacidad en dos años y estaría a plena carga en el tercero.

La cifra de los 33 metros cuadrados ilustra bien la situación de aquel entonces. Taiwania 1 no era un edificio ni un campus entero; era una máquina del tamaño de una habitación que intentaba contener las necesidades de cálculo científico de toda una isla. Una habitación pequeña con una ambición enorme.

## Siete meses para alcanzar los 9 PFLOPS y el puesto 20 mundial

Mientras que Taiwania 1 fue diseñada para cálculos científicos generales, Taiwania 2 se centró desde el principio en la IA. En 2018, el NCHC formó un "equipo nacional" integrando a Quanta, ASUS y Taiwan Mobile, logrando construir Taiwania 2 en solo siete meses. Alcanzó una capacidad de 9 PFLOPS, situándose en el puesto 20 del TOP500 y en el 10 del Green500. [^1]

Su arquitectura era directa: 252 nodos, cada uno con dos CPUs Intel Xeon Gold y ocho GPUs NVIDIA V100, con una eficiencia energética de 11.285 GF/W y un consumo de 798 kW. [^1] Aunque inicialmente se estimaba un rendimiento de 7 PFLOPS, el equipo logró optimizarla hasta alcanzar los 9 PFLOPS.

La asignación de recursos también estaba claramente definida: la mitad para proyectos estratégicos liderados por el gobierno y el sector académico (incluyendo robótica inteligente, campos de prueba para vehículos autónomos y centros de investigación de IA), y la otra mitad para industrias innovadoras en áreas como tecnología financiera (fintech), fabricación inteligente, medicina inteligente y ciudades inteligentes. [^1] Esta máquina se convirtió posteriormente en una fuente crucial de cómputo para proyectos de IA, como el entrenamiento de modelos de lenguaje de gran escala en chino tradicional.

El plazo de siete meses también es digno de mención. Desde el diseño, la supervisión y el ensamblaje hasta las pruebas de rendimiento, el equipo nacional completó una máquina que alcanzó el puesto 20 mundial en solo siete meses, logrando cumplir con los ciclos del TOP500 que ocurren dos veces al año. La velocidad fue, en sí misma, la primera historia de esta máquina.

| Sistema            | Puesta en marcha  | Capacidad   | Arquitectura                       |
| :----------------- | :---------------- | :---------- | :--------------------------------- |
| Taiwania 1         | Mayo de 2018      | 1.33 PFLOPS | Basada en CPU, con GPU adicionales |
| Taiwania 2         | Noviembre de 2018 | 9 PFLOPS    | Basada en GPU, para cómputo de IA  |
| Taiwania 3         | Noviembre de 2020 | 2.7 PFLOPS  | CPU de propósito general           |
| Taiwania 4         | 2024              | 3.53 PFLOPS | CPU, Intel Xeon                    |
| Jincuang 26 Nano 4 | 2025              | 81.5 PFLOPS | GPU, H200                          |

## CPUs para el clima, GPUs para los modelos

Taiwania 3 se lanzó en noviembre de 2020 con 900 nodos de cálculo y un total de 50,400 núcleos, utilizando CPUs Intel Xeon Platinum 8280 y una capacidad total de 2.7 PFLOPS. [^6] A diferencia del enfoque de GPUs de la segunda versión, el fuerte de la tercera fue el campo de las ciencias físicas, químicas, atmosféricas y la mecánica de fluidos, que requieren un intenso cálculo científico. Utiliza el sistema operativo CentOS, el planificador Slurm para tareas y conexiones InfiniBand de alta velocidad entre nodos.

Tras la tercera versión, la línea de la serie Taiwania se bifurcó: una rama continúa con sistemas basados en CPU para las ciencias básicas, mientras que la otra avanza hacia sistemas basados en GPU para servir a la IA. Esta división es más evidente en la cuarta versión.

Taiwania 4 fue construida por ASUS. [^6] Cuando NVIDIA presentó dos supercomputadoras taiwanesas en mayo de 2023, anunció que esta utilizaría el Grace CPU Superchip. [^3] En las presentaciones del NCHC se le denomina Forerunner; la que entró en la lista TOP500 es Forerunner 1, con procesadores Intel Xeon y un total de 62,496 núcleos. [^6][^10] Su capacidad es de 3.53 PFLOPS, situándose en el puesto 222 del TOP500 en noviembre de 2023 y en el 92 del Green500, con un índice de eficiencia energética (PUE) de 1.275. [^5]

En abril de 2023, algunos medios la vincularon con TAIDE, el motor de diálogo de Taiwán, pero el NCHC publicó una aclaración: la cuarta versión es un sistema de arquitectura CPU destinado a sustituir a Taiwania 1 para proporcionar recursos de alto rendimiento en predicción climática, simulación astrofísica, modelado molecular y diseño de ingeniería; no fue construida específicamente para desarrollar motores de diálogo. [^4] Si se utilizara un sistema basado en CPU para el entrenamiento de IA, su rendimiento sería muy inferior al de uno basado en GPU.

> 📝 **Nota del editor**
>
> Existe la idea común de que "la capacidad de cómputo es el poder nacional", y que la posición en las listas refleja ese poder. Aunque esta narrativa es atractiva, invierte la causalidad a medias. Taiwania 4 ocupa el puesto 222, mientras que Nano 4 está en el 29; ninguna de las dos máquinas es una "perdedora", simplemente calculan cosas distintas. Los sistemas CPU calculan el clima y las moléculas; los sistemas GPU entrenan modelos y ejecutan IA. Las clasificaciones usan la misma vara de medir, pero sus misiones nunca han estado en la misma línea.

Taiwania 1 fue retirada posteriormente para ser sustituida por la cuarta versión. [^4] Al mismo tiempo, el motor principal de la capacidad de cómputo de IA en Taiwán ya había pasado a la siguiente generación de sistemas basados en GPU.

## Tras los 81.5 PFLOPS, ¿hacia dónde va el cómputo?

Desde 2024, bajo el proyecto Jincuang, el NCHC construye cada año una nueva generación de supercomputadoras. [^6] La más destacada es Nano 4 del sistema Jincuang 26, que utiliza GPUs NVIDIA H200 con una capacidad de 81.5 PFLOPS, alcanzando el puesto 29 mundial en el TOP500 de noviembre de 2025 y el 73 en el Green500. [^6]

Nano 5, del mismo sistema, tiene una capacidad de 13 PFLOPS con GPUs H100 y H200, ocupando el puesto 118 del TOP500 en junio de 2025. [^6] El propósito de estas máquinas es claro: IA generativa, investigación de semiconductores y cálculos científicos a gran escala.

La planificación gubernamental va más allá. Según el plan de infraestructura de IA del Ejecutivo, se espera que la capacidad de supercomputación de Taiwán alcance los 480 PFLOPS para 2029, con la construcción de nuevos centros de datos y supercomputadoras en lugares como el Parque Científico de Shalan (Tainan) y el Parque Científico de Hsinchu. [^7]

El sector privado también sigue su propio camino. NVIDIA y Foxconn han anunciado la construcción en Kaohsiung de la supercomputadora de IA más grande de Taiwán, basada en la arquitectura Blackwell con la plataforma GB200 NVL72, que incluye 64 racks y 4,608 GPUs Tensor Core, con un rendimiento de IA superior a los 90 exaflops, prevista para su despliegue total en 2026. [^8] En 2025, Foxconn y NVIDIA anunciaron también la construcción conjunta de una supercomputadora de "fábrica de IA" equipada con 10,000 GPUs Blackwell. [^9]

Es importante tener cuidado con un error numérico: los 90 exaflops se refieren al rendimiento de IA, no al rendimiento de punto flotante de doble precisión (FP64) utilizado en el TOP500 tradicional; ambos no son comparables directamente. [^8] Aun restando esta diferencia, sigue siendo la supercomputadora de IA más rápida planificada en Taiwán hasta la fecha. [^8]

Desde los 0.177 PFLOPS de Forerunner hasta los 81.5 PFLOPS de Nano 4, la capacidad de cómputo nacional de Taiwán ha crecido más de 460 veces en quince años. Las cifras son impresionantes, pero el verdadero cuello de botella no es la máquina, sino lo que hay detrás. Primero, la electricidad: las supercomputadoras son monstruos energéticos; aunque el PUE de Nano 4 es de aproximadamente 1.18 (muy eficiente), los centros de datos de nivel "fábrica de IA" requieren un suministro eléctrico y una refrigeración extremadamente estables. Segundo, el talento: personas capaces de escribir código de computación de alto rendimiento, ajustar modelos y gestionar clústeres son más difíciles de encontrar que las propias máquinas. Tercero, el uso: si la capacidad de cómputo solo se usa para subir en los rankings, son solo números; solo cuando se convierte en una herramienta cotidiana para la predicción climática, el cribado de fármacos o la investigación de semiconductores, cumple su verdadera función.

La ventaja de Taiwán reside en que no solo posee supercomputadoras, sino también la cadena industrial para fabricarlas: TSMC fabrica los chips, Quanta y ASUS los servidores, y Foxconn realiza la integración de sistemas. Esta ventaja permite a Taiwán situarse simultáneamente en el lado de la fabricación y en el del uso durante la era de la IA.

Aquella sala de 33 metros cuadrados de 2018 ya ha sido retirada. En su lugar, hay máquinas cada vez más grandes y centros de datos cada vez más vastos. La habitación ha crecido, pero también los desafíos: Taiwán ha tardado ocho años en obtener su propia capacidad de cómputo; lo que debe responder ahora es qué tipo de futuro quiere calcular con ella.

## Lecturas relacionadas

- [TAIDE](/technology/TAIDE) — El modelo de lenguaje en chino tradicional del Ministerio de Ciencia y Tecnología (NSTC), cuyo desarrollo inicial utilizó la potencia de Taiwania 2.
- [NVIDIA en Taiwán](/es/technology/nvidia-in-taiwan) — Los socios y la cadena industrial detrás de la supercomputadora de IA en Kaohsiung.
- [Industria de semiconductores](/es/technology/taiwan-semiconductor-industry) — La otra mitad de la historia: cómo Taiwán fabrica los chips para el mundo.
- [Desarrollo de la IA en Taiwán y estrategias futuras](/es/technology/artificial-intelligence-development-strategy) — Más allá del cómputo, el panorama estratégico completo de la IA en Taiwán.

## Referencias

[^1]: [NSTC: Taiwania 2, la supercomputadora de IA desarrollada localmente, establece un nuevo récord](https://www.nstc.gov.tw/nstc/attachments/9e8aaf91-8fcc-437f-9fad-8f380b15d212) — Nota de prensa del NSTC sobre los 9 PFLOPS de Taiwania 2, su puesto 20 en el TOP500, puesto 10 en Green500 y su arquitectura de 252 nodos.

[^2]: [NSTC: ¡Todo por la IA! Nace Taiwania, la primera supercomputadora de nivel Peta de Taiwán](https://digi.nstc.gov.tw/Page/1538F8CF7474AB4E/95d73a16-98eb-46ea-bf70-dbb49e04d41b) — Noticia del NSTC sobre la puesta en marcha de Taiwania 1 el 9 de mayo de 2018, con 1.33 PFLOPS, puesto 95 en TOP500, 25,200 núcleos CPU y 3.4 PB de almacenamiento.

[^3]: [HPCwire: Nvidia Announces Four Supercomputers, With Two in Taiwan](https://www.hpcwire.com/2023/05/29/nvidia-announces-four-supercomputers-with-two-in-taiwan/) — Reportaje en inglés de HPCwire sobre la construcción de Taiwania 4 por ASUS, el uso del Grace CPU Superchip y su servicio para simulaciones climáticas.

[^4]: [NCHC: La supercomputadora Taiwania 4 no fue construida ni actualizada para fines de un motor de diálogo taiwaneses](https://www.nchc.org.tw/Message/MessageView/3832?mid=46&page=1) — Aclaración del NCHC indicando que la cuarta versión es un sistema CPU para sustituir a Taiwania 1 en simulaciones climáticas, astrofísicas y de ingeniería.

[^5]: [Legislativo: Cuenta general de la República de China para el año fiscal 112](https://ppg.ly.gov.tw/ppg/download/agenda1/02/agendaAnnex/11/01/16/110116371.pdf) — Documento presupuestario que registra los 3.53 PFLOPS de Taiwania 4, su puesto 222 en TOP500 y puesto 92 en Green500, con un PUE de 1.275.

[^6]: [NCHC: Presentación de Servicios de Investigación del NCHC](https://indico4.twgrid.org/event/64/contributions/2929/attachments/1101/1517/20260318_ISGC_NCHC_final.pdf) — Presentación del NCHC detallando que Nano 4 tiene 81.5 PFLOPS (puesto 29 TOP500) y Nano 5 tiene 13 PFLOPS, además de la evolución de la serie Taiwania.

[^7]: [Taipei Times: Cabinet to announce major AI scheme](https://www.taipeitimes.com/News/front/archives/2025/06/08/2003838233) — Reportaje en inglés del Taipei Times sobre el plan de infraestructura de IA del gobierno y la previsión de alcanzar 480 PFLOPS para 2029.

[^8]: [Data Center Dynamics: Nvidia and Foxconn to build Taiwan's fastest AI supercomputer](https://www.datacenterdynamics.com/en/news/nvidia-and-foxconn-to-build-taiwans-fastest-ai-supercomputer/) — Reportaje en inglés de Data Center Dynamics sobre el plan de Foxconn y NVIDIA para construir una supercomputadora Blackwell en Kaohsiung con rendimiento superior a 90 exaflops.

[^9]: [NVIDIA: Foxconn Builds AI Factory in Partnership With Taiwan and NVIDIA](https://nvidianews.nvidia.com/news/foxconn-ai-factory-tsmc-taiwan-nvidia) — Nota de prensa de NVIDIA de mayo de 2025 sobre la construcción conjunta de una supercomputadora de fábrica de IA con 10,000 GPUs Blackwell.

[^10]: [TOP500: Listado de noviembre de 2023, puestos 201–300](https://www.top500.org/lists/top500/list/2023/11/?page=3) — Datos de Forerunner 1 (sistema del NCHC construido por ASUS) con Intel Xeon Platinum 8480+, 62,496 núcleos y Rmax de 3.53 PFLOPS.

## Fuentes de imágenes

- **Supercomputadora Taiwania 3**: [Taiwania 3 Supercomputer](https://commons.wikimedia.org/wiki/File:Taiwania_3_Supercomputer.jpg) — Fotografía de la Academia Nacional de Investigación, distribuido por Focus Taiwan (CNA), Wikimedia Commons, Licencia de Datos Abiertos del Gobierno de Taiwán versión 1.0. La versión utilizada en este artículo está almacenada en `public/article-images/technology/taiwania-3-supercomputer.webp`.
