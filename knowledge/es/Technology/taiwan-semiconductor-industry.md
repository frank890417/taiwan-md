---
title: 'Industria de semiconductores: 50 años de revolución de materiales, desde la transferencia tecnológica de RCA hasta el nitruro de galio y el encapsulado cuántico'
description: 'En 1973, el ITRI invirtió 4.5 millones de dólares para adquirir tecnología de circuitos integrados de la estadounidense RCA y envió a 19 ingenieros a Estados Unidos para su formación; esta inversión se convirtió en la primera piedra del reino de los semiconductores en Taiwán. En 1987, Morris Chang fundó TSMC, creando un modelo de fabricación pura sin precedentes. Cuarenta años después, el proceso de 2 nanómetros lidera el mundo con producción masiva en Kaohsiung; el nitruro de galio reduce el tamaño de tus cargadores rápidos y el encapsulado CoWoS sostiene los chips de IA de NVIDIA. El próximo campo de batalla se ha extendido a los chips cuánticos y la ciencia de materiales, pero Taiwán aún no ha asegurado su posición en la fabricación para la era cuántica.'
date: 2026-03-17
category: 'Technology'
tags:
  [
    'semiconductores',
    'TSMC',
    'TSMC',
    'nitruro de galio',
    'encapsulado 3D',
    'CoWoS',
    'computación cuántica',
    'procesos avanzados',
    'Escudo de Silicio',
    'ciencia de materiales',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md'
featured: true
lastVerified: 2026-12-18
lastHumanReview: true
difficulty: 'intermediate'
readingTime: 22
image: '/article-images/technology/silicon-vs-gan-charger-2025.webp'
imageCredit: '4300streetcar'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg'
sporeLinks:
  - id: 87
    platform: 'threads'
    date: '2026-05-25'
    url: 'https://www.threads.com/@taiwandotmd/post/DYvqEURgXm-'
  - id: 88
    platform: 'x'
    date: '2026-05-25'
    url: 'https://x.com/taiwandotmd/status/2058735515021783190'
translatedFrom: 'Technology/半導體產業.md'
sourceCommitSha: '0167b3f7ea'
sourceContentHash: 'sha256:488a87fd00753634'
sourceBodyHash: 'sha256:62653b3db6855e1b'
translatedAt: '2026-12-20T07:03:08.352571+00:00'
---

# Industria de los semiconductores: de la transferencia tecnológica de RCA a la revolución de materiales de 50 años con nitruro de galio y empaquetado cuántico

![Comparación de dos cargadores rápidos USB-C de 30W de la misma potencia; el producto de material de silicio de la izquierda es notablemente más grande, mientras que el de nitruro de galio de la derecha se reduce casi a la mitad, reflejando cómo la ciencia de materiales comprime la densidad de energía en la palma de la mano](/article-images/technology/silicon-vs-gan-charger-2025.webp)
_Comparación de volumen entre cargadores USB-C de Si vs GaN con el mismo vataje. Photo: 4300streetcar, 2025-12-25. [License via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg)._

> **Resumen en 30 segundos:** TSMC comenzará la producción en masa de 2 nm en su planta Fab 22 de Kaohsiung en el cuarto trimestre de 2025, liderando al mundo por 2 o 3 generaciones[^2]. Pero la historia no trata solo de hacer transistores cada vez más pequeños: el cargador rápido que llevas en tu mochila contiene nitruro de galio (GaN), GlobalWafers fabrica obleas de carburo de silicio (SiC) de 8 pulgadas en Zhongli, y las GPU Blackwell de NVIDIA dependen totalmente del empaquetado CoWoS de TSMC para llegar a los centros de datos. Desde que el ITRI pagó NT$4.5 millones por la tecnología de RCA en 1973[^5], hasta que en 2026 el chip cuántico superconductor de 20 qubits del Academia Sinica se conecte a la red[^6], Taiwán ha recorrido un largo río de ciencia de materiales que va desde la física de la banda prohibida hasta el depósito de capa atómica y los cúbits topológicos. La "Montaña Protectora de la Nación" se apoya en 50 años de experiencia en la fabricación por contrato, pero Taiwán aún no ha asegurado su posición en la fabricación para la era cuántica.

Una tarde de 1985, el ministro sin rango Li Kwo-ting buscó en la Ejecutiva a Morris Chang, quien acababa de regresar a Taiwán para asumir la presidencia del ITRI. Li fue directo al grano: «Queremos crear una empresa de fabricación de circuitos integrados a gran escala; tú estarás al frente».

Morris Chang se quedó atónito: pensaba que solo venía a ser el presidente del instituto, pero dos semanas después lo arrastraron para fundar una empresa con un modelo de negocio que nadie había intentado jamás.

Esa conversación cambió el mundo, pero al mirar atrás 40 años después, ese «mundo» es mucho más profundo de lo que se imaginó aquella tarde. Incluye ese cargador rápido de 65 vatios que apenas ocupa el espacio de dos falanges junto a tu móvil; incluye cada GPU Blackwell que NVIDIA consume en los centros de datos; y también incluye los cúbits de los laboratorios de la Academia Sinica, que necesitan enfriarse hasta casi el cero absoluto para poder despertar.

## La apuesta de la fabricación en 1987

![Exterior de las instalaciones Fab 5 de TSMC en el Parque Científico de Hsinchu; este edificio industrial de varios niveles conectado con Guangfu Road es uno de los complejos representativos del periodo de expansión de TSMC en la década de 1990](/article-images/technology/tsmc-fab5-hsinchu-2010.webp)
_Instalaciones Fab 5 de TSMC en el Parque Científico de Hsinchu, 2010. Photo: Peellden. [License via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:TSMC_Fab5.JPG)._

La historia comienza mucho antes: en 1973, el ITRI invirtió 4,5 millones de dólares para adquirir la tecnología de circuitos integrados de la empresa estadounidense RCA y envió a 19 ingenieros a formarse en Estados Unidos[^5]. En aquel momento, nadie imaginaba que esa «matrícula» se convertiría en la primera piedra del reino de los semiconductores en Taiwán. En 1980, tras la transferencia tecnológica del ITRI, se fundó UMC, convirtiéndose en la primera empresa de semiconductores de Taiwán. Pero Li Kwo-ting no estaba satisfecho: la escala de UMC era demasiado pequeña y su tecnología no alcanzaba los estándares internacionales; Taiwán necesitaba un avance mayor.

El 21 de febrero de 1987, Morris Chang fundó Taiwan Semiconductor Manufacturing Company (TSMC) en el Parque Científico de Hsinchu, inaugurando un modelo de negocio sin precedentes: la **fabricación por contrato** (pure-play foundry).

En aquel entonces, la idea sonaba descabellada: todas las empresas de semiconductores del mundo estaban integradas verticalmente, controlando desde el diseño hasta la fabricación; ¿cómo era posible dedicarse solo a fabricar y no al diseño? ¿Acaso los clientes entregarían sus planos más confidenciales?

La lógica de Morris Chang era sencilla: la industria de los semiconductores es cada vez más compleja, y el diseño y la fabricación son dos especialidades completamente distintas. En lugar de intentar hacerlo todo sin ser experto en nada, era mejor concentrarse en una sola cosa: hacer que la fabricación de chips fuera la mejor del mundo.

La estructura de propiedad de TSMC en sus inicios fue muy ingeniosa: el gobierno invirtió un 48,3 %, el sector privado un 24,2 % y la empresa holandesa Philips poseía el 27,6 %[^1]. La participación de Philips fue clave. En aquel momento, la industria de los semiconductores estaba monopolizada por Estados Unidos y Japón, y Europa necesitaba urgentemente proveedores alternativos. Philips no solo invirtió, sino que también confió sus pedidos de chips a TSMC, convirtiéndose en su primer cliente importante.

Este modelo de fabricación provocó una gran división del trabajo en la industria: las empresas de diseño de circuitos integrados (IC design) se centraron en diseñar chips (Qualcomm, NVIDIA, MediaTek), las fundiciones en la fabricación (TSMC, UMC, GlobalFoundries) y las empresas de encapsulado y prueba en los procesos posteriores (ASE, Siliconware). Antes, solo gigantes como Intel o IBM podían permitirse las astronómicas inversiones que requieren las plantas de obleas; ahora, cualquier startup con una buena idea puede diseñar un chip y entregárselo a TSMC para su fabricación.

El núcleo del modelo de fabricación es la confianza: los clientes deben estar seguros de que TSMC no robará sus diseños, no filtrará secretos comerciales ni competirá con ellos. TSMC estableció un conjunto de «reglas de confianza» basadas en cuatro principios: neutralidad tecnológica (nunca diseñan sus propios chips), igualdad de clientes (todos disfrutan de la misma tecnología y servicio), acuerdos de confidencialidad de máximo nivel y distribución justa de la capacidad de producción. Este sistema se ha aplicado durante casi 40 años sin una sola excepción.

> 📝 **Nota del curador**: En el Taiwán de 1987, los 19 ingenieros enviados por el ITRI a RCA tenían apenas poco más de 40 años. Lo que aprendieron fue el proceso de fabricación de silicio que los estadounidenses usaban en la década de 1960; nadie podía prever que, 30 años después, se convertirían en los principales clientes del sector del encapsulado mundial. Y esa cláusula de «autolimitación» —la decisión de TSMC de no diseñar sus propios chips— terminó siendo el vínculo indispensable para figuras como Jensen Huang, Tim Cook o Lisa Su. La grandeza del modelo de fabricación no reside en lo que hace, sino en lo que **elige no hacer**. Si retrocedemos aún más en el tiempo: la invención del transistor en los Laboratorios Bell en 1947, la creación de circuitos integrados por Texas Instruments y Fairchild en 1958, y la llegada de una oleada de tecnócratas con formación científica tras el traslado del gobierno a Taiwán en 1949 (quienes formarían la columna vertebral del ITRI)... los 4,5 millones de dólares de RCA no fueron el punto de partida, sino un relevo en una carrera larguísima.

## Burn J. Lin y ASML: La apuesta de dos "pequeños" en la exposición por inmersión

La fabricación por contrato no es asunto exclusivo de TSMC. El lector [@malathrone_21k_running](https://www.threads.com/@malathrone_21k_running) añadió esta línea histórica clave en la sección de comentarios: TSMC comparte raíces con Philips, al igual que ASML —la empresa de equipos de litografía que se separó de Philips Países Bajos en 1984 y que hoy es el único proveedor mundial de máquinas EUV (ultravioleta extremo)—. Hace 30 años, ambas empresas eran consideradas "pequeños" jugadores despreciados por los gigantes de la industria[^asml-philips].

La clave de la historia es un ingeniero taiwanés llamado Burn J. Lin. Desde 1992, trabajó en tecnología de exposición en el centro de investigación IBM Watson y, en el año 2000, regresó a Taiwán para unirse a TSMC como director de I+D[^lin-bio]. En aquella época, la disputa sobre el siguiente paso en la evolución de las máquinas de litografía giraba en torno al ultravioleta profundo de 157 nm. Nikon e Intel apostaron por esa ruta, pero los 157 nm sufrieron problemas constantes: las lentes de fluoruro de calcio presentaban problemas de birrefringencia, las películas delgadas absorbían demasiado esta longitud de onda y la integración del proceso era extremadamente difícil[^157nm-fail].

En la conferencia de óptica SPIE de 2002, Burn J. Lin propuso una idea descabellada: «Mantener la fuente de luz de 193 nm, pero inyectar agua entre la lente y la oblea». El índice de refracción del agua es de 1,44, lo que significa que la luz de 193 nm en el agua equivale a una resolución de aproximadamente 134 nm; esto es más fino que los 157 nm y no requiere cambiar ni la fuente de luz ni las lentes[^immersion-litho].

Nikon no creyó en ello y continuó apostando por los 157 nm. ASML, sin embargo, estuvo dispuesta a arriesgar; al igual que TSMC, era un "pequeño" jugador que buscaba una palanca física para cambiar su destino. En 2003, ASML comenzó el desarrollo de las máquinas de litografía por inmersión de 193 nm (193i) y fue la primera en producir en masa en 2007. Esta tecnología sostuvo la industria durante **seis generaciones** de procesos hasta llegar a la actual era de la EUV[^immersion-litho][^cw-lin-interview].

«Nikon no se atrevió a implementar la inmersión por miedo al calor, así que ASML y nosotros tuvimos que hacerlo por nuestra cuenta». Esta ruta tecnológica desplazó a Nikon de su trono en el sector de las máquinas de litografía[^cw-lin-interview]. Hace 30 años, dos "pequeños" jugadores hicieron sus apuestas; hoy, uno es el único fabricante mundial de máquinas EUV y el otro es la única fundición mundial de procesos de 2 nm. Las dos semillas plantadas por Philips en los Países Bajos se encuentran hoy en el mismo escenario en el siglo XXI.

## Genealogía de materiales de 50 años: del silicio al nitruro de galio y a los superconductores topológicos

Para entender el campo de batalla de los semiconductores en 2025, primero hay que comprender una línea física que nunca se ha explicado con claridad.

El silicio (Si) es el punto de partida de esta línea: su «banda prohibida» (gap de energía) es de 1,1 electronvoltios (eV), que es la entrada mínima de energía necesaria para que un electrón salte de la banda de conducción a la banda de valencia. Una banda prohibida pequeña facilita la fabricación de chips, pero presenta dos límites: colapsa ante voltajes altos y genera calor ante frecuencias altas. PanSci explica este límite de forma muy sencilla: «El límite de frecuencia de trabajo de los semiconductores basados en silicio es de apenas menos de 100 kHz; si se supera este valor, la eficiencia de conversión cae drásticamente y surge un problema grave de desperdicio de energía».[^7]

La banda prohibida del nitruro de galio (GaN) es de 3,4 eV, el triple que la del silicio. Su límite de voltaje de ruptura es diez veces superior al del silicio. La frecuencia de trabajo puede alcanzar los 1000 kHz, un orden de magnitud por encima del silicio[^7]. Traduciendo estas cifras físicas a la vida cotidiana: con la misma potencia, las bobinas de inducción de un transformador de GaN pueden ser mucho más pequeñas y sus requisitos de disipación de calor mucho menores; así es como nacieron los cargadores rápidos que caben en la palma de la mano.

El carburo de silicio (SiC) sigue otro camino: también es de banda ancha (banda prohibida de 3,26 eV), pero es más resistente a altas temperaturas y presiones. PanSci señala directamente su campo de batalla: «El carburo de silicio posee una excelente estabilidad bajo altas temperaturas y voltajes; especialmente ante el aumento de la demanda de carga rápida para vehículos eléctricos en el futuro, los requisitos de carga superiores a 1000 voltios harán que los semiconductores de silicio, que solo soportan 600 voltios, resulten insuficientes, por lo que se espera que el SiC asuma el control de componentes clave en los vehículos eléctricos».[^7]

> 💡 **¿Sabías que...?**: La «banda prohibida» de un semiconductor determina cuánto voltaje puede soportar, a qué frecuencia puede operar y cuánto calor genera. Los 1,1 eV del silicio han sido la base de la electrónica de consumo durante 50 años; los 3,4 eV del nitruro de galio sustentan la carga rápida de 240 W para móviles; los 3,26 eV del carburo de silicio permiten entrar en los inversores de vehículos eléctricos de 800 voltios. La próxima parada podría ser el semiconductor de diamante con 5,5 eV. Toda esta genealogía de materiales es una escalera donde la «densidad de energía sube un peldaño a la vez», y cada escalón que Taiwán sube requiere negociar con los límites físicos de la ciencia de materiales.

La siguiente parada aún no tiene nombre: podría ser el diamante (C, banda prohibida de 5,5 eV), el óxido de galio (Ga₂O₃, 4,8 eV), o entrar en un mecanismo físico completamente distinto, como los superconductores topológicos (_topological superconductors_), que es la ruta que sigue el procesador cuántico Majorana 1 anunciado por Microsoft en febrero de 2025[^15]. Cuando la física cambia, toda la cadena industrial se reescribe con ella.

## El nitruro de galio en tu cargador de carga rápida

Vuelve la mirada a tu mochila.

El cargador del Nokia 3310 tenía una potencia de 4,56 W; un cargador de carga rápida en 2025 alcanza los 240 W. Una diferencia de 52 veces. PanSci ha recopilado esta línea temporal: «Los cargadores de nitruro de galio (GaN) más populares actualmente tienen una potencia de hasta 65 W, lo que supone una diferencia de 13 veces; idealmente, el tiempo de carga también se reduciría a una treceava parte». [^7] Más impresionante aún es la marca china realme, que a principios de 2023 lanzó el GT Neo5 con carga ultrarrápida de 240 W, elevando este multiplicador por encima de 50.

Esta curva de crecimiento se apoya físicamente en el cambio al nitruro de galio; a pesar de ello, tanto el grosor del cable de cobre como el volumen de la batería están disminuyendo. Para aumentar la potencia y reducir el tamaño simultáneamente, el método más directo es elevar la frecuencia de trabajo, pero «el límite de la frecuencia de trabajo de los semiconductores basados en silicio se encuentra por debajo de los 100 kHz» [^7], lo que PanSci denomina «el límite del silicio». El nitruro de galio eleva la frecuencia de trabajo por encima de 1 MHz, permitiendo que el transformador y el inductor se reduzcan al mismo tiempo, logrando que todo el cargador quepa en un bolsillo.

El problema es que, justo cuando el mercado de carga rápida en Taiwán estaba a punto de explotar, TSMC anunció una cosa: **en julio de 2027 dejará la fundición de GaN** [^8].

Detrás de esta decisión hay dos presiones: primero, las fábricas chinas de GaN (como Hua Rune Micro, Silan Micro, Ruineng, etc.) están expandiendo su producción masivamente, presionando los precios de la fundición a un nivel que TSMC no desea aceptar. Segundo, los márgenes de beneficio de los chips de IA son extremadamente atractivos, y TSMC prefiere reconvertir sus plantas de GaN en líneas de empaquetado avanzado (CoWoS). Tras licenciar la tecnología a VIS y GlobalFoundries, la responsabilidad de la fundición de GaN en Taiwán ha pasado a manos de empresas como Winbond (3163) y Macronix (8086), que empezaron a apostar por este sector hace diez años [^8].

> ⚠️ **Punto de controversia**: Existen dos interpretaciones externas sobre la salida de TSMC de la fundición de GaN. Una parte considera que es una elección racional para «reservar la capacidad de producción para la IA», ya que el beneficio por oblea de 3 nm es más de 20 veces superior al de las obleas de 6 pulgadas de GaN; lógicamente, la capacidad se asigna a lo que ofrece mayor rentabilidad. La otra parte cuestiona: si Taiwán abandona el GaN, está entregando la base de la próxima generación de la electrónica de consumo (móviles, portátiles, cargadores) a las fábricas chinas. ¿Significa esto que el «escudo de silicio» solo protegerá el sector de la IA? La diferencia entre ambas posturas radica en si consideras que el valor del «Campeón Nacional» es su «proceso más avanzado e insustituible» o su «ecosistema completo de la cadena de suministro».

Ya sea TSMC, el gigante de las obleas GlobalWafers, o las grandes empresas de semiconductores nacionales y extranjeras, todas se han subido ya a este tren [^7]. Pero en qué vagón te sientas es otra historia.

## Las obleas de SiC de 8 pulgadas de GlobalWafers

Si el nitruro de galio es la historia de la carga rápida para móviles, el carburo de silicio (SiC) es la historia de los vehículos eléctricos.

El proveedor principal en esta línea de SiC en Taiwán es GlobalWafers, no TSMC. En 2024, la capacidad mensual de producción de obleas de SiC de 6 pulgadas de GlobalWafers aumentó a unas 20.000 unidades; sus hornos de crecimiento de cristales de desarrollo propio pasaron de 3 a 20 unidades, y la tasa de rendimiento superó el 50%[^9]. En 2025 comenzará la producción en masa de obleas de SiC de 8 pulgadas, siendo GlobalWafers la primera empresa en Taiwán en lograrlo.

La CEO de GlobalWafers, Hsu Hsiu-lan, siempre es directa: «El grupo中美晶 [中美晶] forma un "grupo IDM virtual" que apunta a la demanda de carburo de silicio de los próximos 5 años. Estamos avanzando muy rápido».[^9] Su estrategia consiste en integrar en una sola cadena a las empresas bajo su matriz 中美晶 (CMC): el crecimiento de cristales (GlobalWafers), el crecimiento epitaxial (Peng Cheng) y los módulos (Hung Yang Semiconductor).

Sin embargo, la historia del SiC no es un ascenso lineal: en la segunda mitad de 2025, las fábricas de SiC en China continental (como Sanan Optoelectronics y SkyMoon Technology) expandieron su producción de forma frenética, provocando un exceso de oferta global. La tasa de utilización de la capacidad de SiC de 6 y 8 pulgadas de GlobalWafers llegó a caer por debajo del 50%[^10]. Esto añade un periodo de declive al guion optimista que el artículo de PanSci en 2023 predecía sobre cómo «la demanda de vehículos eléctricos tomaría el relevo».

La señal de recuperación proviene de NVIDIA: se rumorea que la próxima plataforma de GPU Rubin de NVIDIA utilizará SiC en su capa intermedia, combinada con una arquitectura de centros de datos de alta tensión de 800 voltios CC, con una producción en masa total prevista para 2027[^10]. Si este rumor resulta ser cierto, la capacidad de producción de SiC de 8 pulgadas de GlobalWafers pasará de los vehículos eléctricos a los centros de datos de IA, reavivando por completo la narrativa.

> 📝 **Nota del curador**: El nitruro de galio y el carburo de silicio suelen denominarse conjuntamente «semiconductores de tercera generación», pero en Taiwán, esta clasificación tiene un significado industrial que va más allá de la etiqueta de «materiales de próxima generación». Representa el primer sector donde Taiwán puede tener una cadena de suministro completa **evitando a TSMC**. El crecimiento de cristales de GlobalWafers, la fabricación de HanSemi, el empaquetado de Winbond y el diseño de Macronix: más allá del «Guardián de la Nación» (TSMC), hay otra «cima de tercera generación», mucho más discreta pero independiente, que está creciendo.

## El vínculo entre Jensen Huang y el CoWoS+

Volvamos al campo de batalla de la IA.

La GPU H100 de NVIDIA utiliza el proceso de 4 nm de TSMC, integrando memoria de alto ancho de banda HBM3 mediante el empaquetado CoWoS-S. La Blackwell B200 ha evolucionado hacia el CoWoS-L, que integra dos GPUs Blackwell y una CPU Grace, logrando que la velocidad de entrenamiento de IA sea cuatro veces superior a la de la H100[^11]. La siguiente generación, Vera Rubin, comenzó su producción en masa y envío en agosto de 2026; sin embargo, el aumento del volumen de los racks VR200 se ha retrasado aproximadamente uno o dos trimestres, por lo que los envíos reales se situarán a principios de 2027. Entre las razones de este retraso se encuentran la HBM4 y la gestión térmica[^28].

El núcleo de cada generación de GPU es el motor doble compuesto por «proceso avanzado + empaquetado avanzado». El proceso hace que los transistores sean cada vez más pequeños, mientras que el empaquetado acerca cada vez más los diferentes chips (die). PanSci comparó esto con la carretera Tai-9 y el túnel de Hsueshan: «El empaquetado tradicional requiere recorrer los giros sinuosos de la carretera Tai-9, mientras que el empaquetado avanzado toma un atajo directo a través del túnel de Hsueshan, conectando ambos lugares y haciendo que el intercambio de datos sea mucho más conveniente y rápido».[^12]

El núcleo del CoWoS (Chip-on-Wafer-on-Substrate) es el «vía de silicio» (through-silicon via, TSV): apila diferentes chips y utiliza diminutos canales verticales que atraviesan el sustrato de silicio, permitiendo que dos circuitos que originalmente estaban separados se conecten de forma tridimensional. PanSci lo describe de forma directa: «El apilamiento 3D permite colocar un chip C sobre un chip A, atravesando el sustrato de silicio adelgazado mediante la tecnología TSV para conectar ambos circuitos con líneas de conducción vertical de ultra alta densidad; a partir de entonces, la distancia entre ambos pasa de ser inalcanzable a estar al alcance de la mano».[^12]

Las cifras de capacidad de producción son aún más impactantes: la capacidad mensual de CoWoS de TSMC era de aproximadamente 35.000 obleas a finales de 2024, con el objetivo de alcanzar las 75.000 a finales de 2025. Los analistas han elevado la estimación para finales de 2026 a unas 120.000 o 140.000 obleas, y para finales de 2027 a unas 180.000 o 200.000 obleas[^13][^24]. TSMC no publica cifras oficiales de unidades; estos datos provienen de estimaciones de la cadena de suministro. NVIDIA ha reservado directamente la capacidad de CoWoS de TSMC hasta 2027 y, además, **independientemente de en qué planta de TSMC se fabriquen los chips (incluyendo Arizona), todos deben enviarse finalmente a Taiwán para el empaquetado CoWoS**[^13].

Este es el duopolio entre Jensen Huang y TSMC. NVIDIA domina el diseño y TSMC la fabricación y el empaquetado; ambas empresas controlan conjuntamente los nodos críticos de los centros de datos de IA.

El 2 de junio de 2024, durante su discurso principal en Computex en el Gimnasio de la Universidad Nacional de Taiwán (NTU), Jensen Huang explicó públicamente este vínculo ante el mundo entero. Las diapositivas mostraban las hojas de ruta de Blackwell y Rubin, pero detrás de cada una de ellas se encontraban las líneas de producción CoWoS de TSMC.

<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;">
  <iframe src="https://www.youtube.com/embed/pKXDVsWZmUU" title="NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2024" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

_Canal oficial de NVIDIA: Discurso principal de Jensen Huang el 2 de junio de 2024 en Computex, en el Gimnasio de la NTU, titulado «The Era of AI». Durante las dos horas de presentación, fue desglosando una a una las GPUs Blackwell, NVLink y Spectrum-X; sin embargo, la realidad física de cada diapositiva se encontraba en Baoshan, Hsinchu. Aunque no pronunció las palabras «Sin TSMC, no hay NVIDIA», cada gráfico de capacidad lo decía por él._

El coste físico del empaquetado 3D también es considerable. PanSci señaló este desafío: «El empaquetado avanzado exige una gran precisión en la planitud de los chips desnudos y en su alineación; si durante el apilamiento un punto de contacto no logra conectarse correctamente, se produce una pérdida de rendimiento (yield). Además, los circuitos integrados generan calor al operar, y como el empaquetado avanzado reduce la distancia entre los chips, la conducción térmica se ve afectada mutuamente —como si todos se calentaran unos a otros—, lo que hace que la disipación de calor sea mucho más difícil».[^12]

La siguiente etapa son el SoIC (System on Integrated Chips) y el SoW-X (System on Wafer). El SoIC es el «verdadero 3D», con un apilamiento directo de oblea sobre oblea sin necesidad de _bumping_ (bumping-free). Se espera que el SoW-X entre en producción en masa en 2027; su tamaño de máscara es 9,5 veces superior al del CoWoS actual y permite integrar más de 16 chips de computación de gran tamaño, con una capacidad de cómputo 40 veces mayor que la del CoWoS existente[^13]. A medida que los chips de IA se vuelven cada vez más grandes, las líneas de empaquetado de TSMC parecen convertirse en pequeñas fábricas individuales.

## ALD: Creciendo átomo por átomo

![Varias muestras de obleas de silicio de diferentes tamaños se exhiben en paralelo dentro de una vitrina de museo; la más grande tiene unos 12 pulgadas de diámetro y su brillo reflectante muestra la materia prima central de la fabricación de semiconductores](/article-images/technology/silicon-wafers-museum-2017.webp)
_Muestras de obleas de silicio, 2017. Photo: ArticCynda. [License via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silicon_wafers.jpg)._

3 nanómetros, 2 nanómetros, 1,6 nanómetros. Detrás de estas cifras se esconde una tecnología de fabricación discreta pero crucial: la deposición de capas atómicas (Atomic Layer Deposition, ALD).

Aunque la ALD fue inventada por un finlandés, se ha convertido en un paso esencial e inevitable para cada oblea de proceso avanzado en Taiwán.

La historia comienza en Finlandia. En 1974, el científico de materiales Tuomo Suntola comenzó a desarrollar la ALD en la empresa finlandesa Instrumentarium Oy. La tecnología se consolidó en 1977 y debutó por primera vez en una exhibición industrial[^14]. En aquel entonces, esta técnica solo servía para fabricar pantallas electroluminiscentes; el propio Suntola no imaginó que, 30 años después, se convertiría en el alma de los procesos nanométricos. En 1999, vendió la tecnología ALD a la empresa neerlandesa de equipos para semiconductores ASM. Hoy en día, ASM posee más del 55 % de la cuota de mercado de la ALD[^14].

PanSci explica el principio de la ALD con mucha claridad: «La deposición de capas atómicas es una técnica mejorada de deposición química de vapor que divide el proceso de deposición en dos pasos. Primero, se inyecta el primer precursor, que reacciona con la superficie del sustrato... cuando la superficie se satura, se inyecta el segundo precursor, que reacciona con el precursor ya adherido para formar el material objetivo, completando así el proceso de la película delgada».[^14] Los dos precursores se inyectan uno tras otro, y en cada ciclo solo crece una capa de película con el grosor de un átomo.

¿Por qué es esto tan importante? Porque en un proceso de 2 nanómetros, el grosor de la compuerta (gate) del transistor se reduce a apenas unos pocos átomos, por lo que la capa aislante de la compuerta debe alcanzar una planitud y un control de espesor a nivel atómico. La deposición química de vapor (CVD) tradicional no puede lograrlo, la deposición física de vapor (PVD) tampoco; solo la ALD puede «crecer capa por capa». Cada una de las plantas de obleas de procesos avanzados de TSMC está equipada con máquinas de ALD de ASM. Esta cadena, compuesta por equipos neerlandeses, tecnología finlandesa y procesos taiwaneses, es la base física que permite la producción en masa de los 2 nanómetros.

> 💡 **¿Sabías que?**: El tamaño de característica mínimo en un proceso de 2 nanómetros es aproximadamente el ancho de 20 átomos de silicio alineados. Si amplificáramos un átomo de silicio al tamaño de una pelota de ping-pong, un transistor de 2 nanómetros tendría aproximadamente la longitud de una mesa de ping-pong. El trabajo de la ALD consiste en cubrir esa mesa con material aislante, «pelota por pelota».

ASM no cotiza en la bolsa de Taiwán, pero casi todos sus clientes principales para máquinas de ALD de 12 pulgadas se encuentran en Taiwán. **Esta cadena de suministro es invisible pero insustituible**: si la producción en masa de los 2 nanómetros de TSMC llegara a tener problemas, no habría otra fábrica de ALD en el mundo capaz de cubrir su lugar.

## Después de los 2 nm, viene la computación cuántica

La historia de lo que sigue a la escala de angstrom (1 nm = 10 Å) aún no ha sido escrita por TSMC.

En el cuarto trimestre de 2025, TSMC comenzará la producción en masa de 2 nm en su planta Fab 22 en Kaohsiung, seguida por la Fab 20 en Baoshan, Hsinchu[^2]. El proceso de 2 nm adoptará por primera vez la arquitectura de transistores de nanocables GAA (Gate-All-Around), abandonando la tecnología FinFET que se ha utilizado desde los 22 nm hasta los 3 nm[^16]. Los 2 nm equivalen al ancho de 20 átomos de silicio, lo que ya se acerca al límite teórico de la física. Entre sus primeros clientes se encuentran los chips de la serie A de Apple y los chips de IA de NVIDIA; la capacidad de producción del proceso de 2 nm se ampliará trimestre tras trimestre[^3].

La siguiente parada es el proceso de 1.6 nm (A16), con pruebas y preparación para la producción en masa en 2026, y un aumento sustancial del volumen en 2027[^25]. Este introducirá por primera vez la «red de suministro de energía en la parte posterior» (Backside Power Delivery Network), denominada internamente por TSMC como Super Power Rail[^16]. Con el mismo consumo de energía, será un 10 % más rápido que el N2P; con el mismo rendimiento, ahorrará entre un 15 y un 20 % de energía.

¿Pero qué hay después de los 1.6 nm? A medida que avanzamos en los nodos de proceso, el coste aumenta drásticamente. El coste de I+D para el proceso de 28 nm fue de aproximadamente US$1.000 millones; saltó a US$3.000 millones en 7 nm, se disparó a US$10.000 millones en 3 nm y se estima que superará los US$20.000 millones en 2 nm[^4]. La curva exponencial de la Ley de Moore convierte los costes de I+D de las etapas finales en cifras astronómicas, lo cual coincide con lo expuesto por PanSci: «la complejidad y la inversión de capital para el desarrollo de procesos avanzados aumentan exponencialmente, y la inversión y el retorno a menudo no son proporcionales»[^12].

Por ello, la industria de los semiconductores está cambiando su estrategia: de la expansión horizontal hacia el apilamiento vertical (empaquetado 3D), el silicio se convierte en nuevos materiales (GaN/SiC) y, finalmente, podría derivar hacia una física computacional completamente diferente, como la computación cuántica.

Este es el cronograma del Academia Sinica. En octubre de 2023, se completó el desarrollo de un ordenador cuántico superconductor de 5 qubits. El 29 de enero de 2024, tras una inspección de la presidenta Tsai Ing-wen, el ordenador cuántico se conectó oficialmente a la red[^6]. PanSci señala: «En enero de 2024, nació oficialmente en la Academia Sinica el primer ordenador cuántico desarrollado de forma autónoma por Taiwán; aunque solo cuenta con 5 qubits, esto marca el comienzo de la presencia de Taiwán en la arena mundial de la computación cuántica»[^17].

En diciembre de 2025, se completará un chip cuántico superconductor de 20 qubits. En enero de 2026 se anunciará su disponibilidad para uso en red[^6]. El tiempo de coherencia (T1) ha pasado de los 15-30 microsegundos de la era de los 5 qubits a los 530 microsegundos de los 20 qubits. El tiempo de coherencia es la duración durante la cual un qubit puede mantener su estado de superposición; cuanto más largo sea, «menos ruido habrá y se podrán realizar cálculos más complejos».

El equipo nacional cuántico interministerial se formó oficialmente en marzo de 2022, con un presupuesto de cinco años de NT$8.000 millones y 17 equipos de investigación[^18]. Por su parte, el Ministerio de Economía establecerá en abril de 2026 la «Oficina de Promoción de la Tecnología de la Industria Cuántica» para servir de puente entre la I+D académica y la industria.

Lo que está haciendo el ITRI es especialmente interesante: utilizar el proceso de 28 nm de TSMC para fabricar «chips de control para qubits». En marzo de 2024, la agencia CNA citó al ITRI afirmando: «Utilizando el diseño de circuitos integrados de microondas en el que Taiwán es experto y el proceso de 28 nm de TSMC, se crean chips y módulos de control para bajas temperaturas (4K, es decir, -269 °C)... esto permite reducir el tamaño de los instrumentos de control para introducirlos en refrigeradores de dilución, reduciendo el volumen total del equipo en un 40%, simplificando el cableado y ofreciendo ventajas comerciales... el consumo de energía de este módulo se reduce en más de un 50% en comparación con los datos publicados por las grandes empresas internacionales»[^19].

> 📝 **Nota del editor**: La estrategia cuántica de Taiwán no consiste en fabricar sus propios qubits (ese es el terreno de IBM, Google y la Academia Sinica), sino en miniaturizar los circuitos de control para que puedan caber dentro de un refrigerador de dilución. Del paso de 5 a 20 qubits, los chips de control del ITRI han evolucionado desde el soporte de 1 qubit, pasando por 2 y 8 qubits, con la previsión de alcanzar los 20 qubits entre 2026 y 2027. **El siguiente paso del «Guardián de la Nación» es convertirse en la fábrica de la era cuántica, en lugar de competir directamente por la supremacía cuántica**. Sin embargo, nadie ha puesto todavía el sello definitivo que diga: «este puesto de fabricación le pertenece a Taiwán».

## Tres rutas cuánticas: superconductores, iones atrapados y topología

La computación cuántica no tiene un único camino.

Los **qubits superconductores** (_superconducting qubits_) son la ruta que siguen IBM, Google y la Academia Sinica. Su ventaja es que el proceso de fabricación es compatible con las fábricas de semiconductores actuales (aquí es donde Taiwán tiene una oportunidad estratégica) y su velocidad de control es rápida. La desventaja es que requieren refrigeradores de dilución que alcancen temperaturas cercanas al cero absoluto (15 mK, aproximadamente -273 °C) y presentan un alto nivel de ruido. En 2019, Google utilizó su procesador de 53 qubits «Sycamore» para declarar la supremacía cuántica, completando en 200 segundos una tarea que a una supercomputadora tradicional le tomaría 10.000 años[^20].

Los **qubits de iones atrapados** (_trapped ion qubits_) utilizan el control mediante láser de átomos individuales. PanSci ha analizado las diferencias de esta ruta: «La tecnología de iones atrapados utiliza láseres para manipular átomos individuales con el fin de realizar cálculos; esta técnica posee una precisión y estabilidad extremadamente altas, pero también enfrenta problemas de complejidad técnica y costes».[^17] Las empresas representativas son IonQ y Quantinuum. Sus ventajas son la alta precisión, la buena estabilidad y que no requieren temperaturas extremadamente bajas. Su desventaja es la lentitud en la velocidad de control y la dificultad para escalar a una gran cantidad de qubits.

Los **qubits topológicos** (_topological qubits_) son la apuesta de Microsoft para la próxima generación. En febrero de 2025, Microsoft presentó el procesador cuántico topológico Majorana 1, afirmando que puede escalarse hasta un millón de qubits[^15]. Teóricamente, los qubits topológicos tienen una resistencia extrema a las interferencias, pero esta es la ruta menos madura; la existencia misma de las partículas de Majorana aún se encuentra en fase de verificación física.

Estas tres rutas conllevan riesgos distintos. La estrategia de Taiwán es «**asegurar que, gane la ruta que gane, Taiwán posea nodos en la cadena de suministro**», en lugar de apostar por una única vía. La ruta de los superconductores depende del control de chips de 28 nm de TSMC. La ruta de los iones atrapados requiere una óptica de precisión que está vinculada a la industria optoelectrónica de Taiwán. Si la ruta topológica tiene éxito, seguirá necesitando películas delgadas de pureza extrema, lo que nos devuelve al terreno del ALD (depósito de capa atómica).

## ¿Las fábricas en el extranjero son expansión o exportación?

La globalización de TSMC se aceleró a partir de la década de 2020.

**Fab 21 en Arizona, EE. UU.**: La primera fase con proceso de 4 nm entrará en producción en masa en la primera mitad de 2025; la segunda fase con 3 nm/2 nm lo hará en la segunda mitad de 2027; y se espera que la tercera fase con 2 nm/A16 se concrete antes de 2030. Tras un aumento adicional de US$100,000 millones anunciado en la conferencia de resultados de julio de 2026, el gasto de capital total alcanzó los US$265,000 millones. El 4 de diciembre se inició la construcción de la quinta planta; la cifra de US$365,000 millones mencionada por Trump fue aclarada por TSMC como incorrecta[^21][^26]. Sin embargo, hay un «pero» crucial: todo el empaquetado CoWoS para chips de IA sigue realizándose únicamente en Taiwán; las obleas producidas en la planta de Arizona se envían de vuelta a Taiwán para completar su empaquetado[^13].

**Fab 1 en Kumamoto, Japón**: Proceso de 22-28 nm, con producción en masa en 2024, en colaboración con Sony y Toyota. La Fab 2 ha sido actualizada a 3 nm y se espera que entre en producción en 2028; este proyecto también desafía el principio «N-2», según el cual las plantas en el extranjero siempre van dos generaciones por detrás[^27].

**ESMC en Dresde, Alemania** (TSMC posee el 70%, mientras que Bosch, Infineon y NXP poseen un 10% cada uno; inversión superior a 10,000 millones de euros): Chips automotrices de 28/22/16/12 nm. El traslado de equipos comenzará en la segunda mitad de 2025, con producción en masa prevista para 2027 y una capacidad mensual de aproximadamente 40,000 obleas[^22].

Estas plantas en el extranjero comparten un principio común, el «principio N-2»: **siempre van dos generaciones por detrás de la producción en Taiwán**. Cuando en Taiwán se trabaja con 2 nm, lo más avanzado en el extranjero es 4 nm; cuando Taiwán impulsa los 1.6 nm, el extranjero apenas alcanza los 3 nm. Esta línea roja está escrita en la ética de ingeniería de la geopolítica, no en las cláusulas de un contrato.

> ⚠️ **Punto de controversia**: ¿La expansión de las fábricas al extranjero amplía o diluye el «escudo de silicio»? Los defensores argumentan: mantener la tecnología en Taiwán mientras se expande la capacidad de producción equivale a transformar el escudo de silicio de «una isla» a «una cadena», logrando una mitigación de riesgos más profunda. Los detractores sostienen: con cada planta que se envía al extranjero, se exporta un grupo de ingenieros capacitados, un conjunto de procedimientos operativos estándar (SOP) de producción en masa y una relación con los clientes. Dentro de 30 años, cuando Arizona o Kumamoto alcancen el límite de la brecha N-2, ese margen de «las dos generaciones más avanzadas» podría verse comprimido gradualmente. El principio N-2 es actualmente un compromiso de TSMC, no una ley física.

En paralelo a las fábricas en el extranjero, también se está produciendo una «migración de talento de diseño». El diseño de chips de IA no requiere únicamente de Taiwán; Silicon Valley, Tel Aviv y Nueva Delhi tienen sus propios centros de diseño. El ecosistema de fabricación de TSMC está pasando de ser un modelo de «ingenieros en toda la isla» a un híbrido de «ingenieros globales + fabricación en toda la isla».

## El coste ambiental: la otra cara de la «montaña protectora de la nación»

La «montaña protectora de la nación» tiene un peso.

El recurso hídrico es el más evidente. En los tres parques científicos de TSMC, el consumo diario de agua supera las 208.000 toneladas; los grupos ecologistas estiman que, tras la puesta en marcha de las nuevas plantas después de 2025, el consumo podría aumentar cuatro veces hasta alcanzar las 770.000 toneladas por día[^23]. La respuesta de TSMC es que cada gota se utiliza, de media, 3,5 veces, con una tasa de reciclaje del 87 % y un objetivo del 90 % para las nuevas plantas, habiendo logrado ahorrar 5,54 millones de metros cúbicos de agua en 2024.

La electricidad es el segundo desafío. Una fábrica de 3 nm consume aproximadamente 21.000 millones de kWh al año, lo que equivale al consumo anual de 20.000 hogares en todo Taiwán. El consumo eléctrico de los procesos de 2 nm y 1,6 nm seguirá aumentando. TSMC se ha comprometido a alcanzar el RE100 (100 % de energía renovable) para 2050, pero la oferta de energía verde en Taiwán no sigue el ritmo de la expansión de los semiconductores, por lo que este cronograma está siendo sometido constantemente a pruebas de resistencia.

Las horas de trabajo son el tercer desafío. Las horas laborales de los ingenieros del Parque Científico de Hsinchu, el precio de la vivienda y la tasa de natalidad son temas de otro artículo. Pero, al igual que en la ciencia de materiales, es un problema físico: el tiempo y la energía de los seres humanos también tienen una «brecha de banda» (bandgap); si se supera el umbral, ocurre un colapso.

La existencia de la «montaña protectora de la nación» depende, además de la tecnología de TSMC, las políticas gubernamentales y las oportunidades geopolíticas, del coste que asumen conjuntamente los 170.000 ingenieros de los parques científicos, todos los proveedores de la cadena de suministro y cada residente de Taiwán que consume electricidad y agua.

## Un ecosistema completo: Taiwán es mucho más que TSMC

La competitividad de la industria de semiconductores en Taiwán proviene de todo su clúster y no solo del esfuerzo individual de TSMC. En el sector del diseño de circuitos integrados (IC) se encuentran MediaTek (entre las tres principales a nivel mundial), Novatek, Realtek y Parade; en cuanto a la fundición de obleas, además de TSMC, existen UMC, Vanguard International Semiconductor y PSMC; mientras que el empaquetado y las pruebas están a cargo de ASE Group (el número uno mundial), Siliconware Technology Group y KYEC en las etapas finales. El sector de los semiconductores de tercera generación se apoya en GlobalWafers (crecimiento de cristales de SiC), Hansem y Winbond (GaN) y Macronix; la memoria es gestionada por Nanya Technology y Macronix; y en el ámbito de equipos y materiales, empresas invisibles como Garmtech, Sinoptek y Chung-Yue ocupan sus posiciones.

Desde el diseño hasta la finalización, un chip podría completarse dando una vuelta entera por Taiwán sin necesidad de transporte internacional. Esta «ventaja de la cadena corta» fue observada por todo el mundo durante la pandemia de COVID, y desde entonces se ha incluido en los libros blancos de las cadenas de suministro de todos los gigantes tecnológicos.

El Parque Científico de Hsinchu fue establecido en 1980 y, tras más de 40 años, ha acumulado más de 500 empresas y 170.000 empleados. Un ingeniero podría trabajar cinco años en TSMC, saltar a MediaTek para diseñar chips y luego pasar a ASE Group para encargarse del empaquetado; este ciclo de talento entre distintas empresas permite que el nivel técnico de toda la industria se difunda de manera efectiva.

¿Y los competidores? La estrategia de integración vertical de Samsung en Corea del Sur invertirá 230.000 millones de dólares entre 2022 y 2026, pero su rendimiento (yield) en procesos avanzados sigue estando por detrás de TSMC[^4]. Intel ha estado estancado en los 10 nanómetros durante años; en 2021 propuso el modelo IDM 2.0 para operar simultáneamente en diseño y fundición, pero para 2025 su negocio de fundición aún no ha captado clientes de gran importancia. Lo más irónico es que parte de los propios chips de gama alta de Intel han pasado a ser fabricados por TSMC.

## El espacio cuántico sigue vacío

El cargador de un Nokia 3310 tiene una potencia de 4,56 vatios; un cargador rápido de 2025 es de 240 vatios. Una diferencia de 52 veces. El silicio recorrió este camino durante 30 años, mientras que el nitruro de galio lo completó en solo 5 años.

En el laboratorio cuántico de Academia Sinica, los chips cuánticos superconductores necesitan operar a 15 milikelvin (aprox. -273 °C). El Instituto de Investigación de Ciencia y Tecnología (ITRI) ha fabricado un chip de control utilizando el proceso de 28 nm de TSMC, logrando comprimir el «volumen del instrumento de control» necesario para estas temperaturas criogénicas: de lo que antes era un edificio entero, ahora es una pequeña caja. La capacidad de semiconductores de Taiwán está desplazando, poco a poco, la frontera de la computación cuántica.

Pero nadie sabe decir con claridad dónde está esa frontera. El tiempo de coherencia de los bits cuánticos va desde los 15 microsegundos hasta los 530 microsegundos, y esto es solo el comienzo. Es posible que los 19 ingenieros que RCA envió hace 50 años ni siquiera supieran que su año 1973 se cristalizaría en los 2 nm de 2025.

La «Montaña Sagrada de la Protección Nacional» ha dominado el presente gracias a sus 50 años de experiencia en la fabricación por contrato. Sin embargo, para los próximos 50 años, Taiwán aún no ha asegurado su posición en la era de la fabricación cuántica.

> ✦ El Blackwell de Jensen Huang realiza inferencias en la nube sobre tu cabeza; las obleas de SiC de GlobalWafers generan calor en el poste de carga del vehículo eléctrico frente a tu casa; la primera película ALD creada por Suntora en Finlandia en 1974 sella la capa aislante de la compuerta en el chip de tu móvil — los semiconductores siempre han sido un ascenso escalonado de toda la espectroscopia de materiales siguiendo la física de la banda prohibida durante 50 años, y no pertenecen solo a TSMC. Dónde está el siguiente escalón nos lo dirá la física, pero decidir si queremos escalarlo es una elección de Taiwán.

---

**Lecturas adicionales**:

- [Especial sobre la industria de Taiwán](/industry/) — Utilizando estadísticas oficiales para trazar la estructura industrial: setenta años de exportaciones y PIB, parques científicos, fábricas por condado, el top diez de capitalización bursátil histórica y las diversas perspectivas de seis debates públicos.
- [Mapa de la cadena de suministro](/industry/supply-chain-map/) — Las tres cadenas del silicio, la IA y el wolframio: un análisis paso a paso de qué empresas están en Taiwán y qué eslabones dependen del extranjero.
- [Empresas de Taiwán: TSMC](/es/economy/tsmc) — El gobierno corporativo, la estructura financiera y la escala de inversión de capital de la «Montaña Sagrada de la Protección Nacional».
- [Empresas de Taiwán: MediaTek](/es/economy/mediatek) — Cómo el líder en diseño de circuitos integrados (IC) se posiciona en los chips para móviles y la computación perimetral de IA.
- [Empresas de Taiwán: ASE Group](/es/economy/taiwan-enterprise-ase-semiconductor) — El número uno mundial en la industria de empaquetado y prueba; el ecosistema de procesos posteriores más allá del CoWoS.
- [Creadores de montañas: La apuesta de un siglo](/es/art/mountain-makers-tsmc-documentary) — Documental de Hsiao Chu-chen (2025), con entrevistas a más de 80 veteranos de la industria durante cinco años; en 2026 recorre los tres centros clave de inversión de la Ley CHIPS: Purdue, Wisconsin y Michigan.
- [Wu Ta-you](/es/people/tai-yu-wu) — Mientras Taiwán luchaba por su industria de semiconductores en la década de 1980, como director de Academia Sinica defendió la importancia de la ciencia básica, sentando las bases del sistema de investigación de Taiwán.
- [Huang Tsung-jen](/es/people/frank-huang-psmc) — Fundador de Powerchip y PSMC; el camino de la memoria DRAM en Taiwán construyendo fábricas propias sobre licencias de procesos ajenos: una etapa de la industria de la que menos se habla, donde la cuota de mercado cayó del 23,2 % al 6,3 %.
- [Industria robótica de Taiwán](/es/technology/taiwan-robotics-industry) — Siendo la isla número uno en semiconductores, ¿por qué es una estudiante rezagada en la era de la robótica? Un análisis de la brecha industrial desde la inauguración del NCAIR.
- [Mercado de valores y capital de Taiwán](/es/economy/taiwan-stock-market) — Cómo el ecosistema de toda la cadena de suministro que sostiene la identidad de Taiwán como la sexta economía mundial en 2026 se presenta en los mercados de capitales.
- [Cadena de suministro de wolframio en Taiwán](/es/technology/taiwan-tungsten-supply-chain) — El hexafluoruro de wolframio rellena las ventanas de contacto y las líneas de grafito de 3D NAND; aunque Taiwán no tiene minas de wolframio, se ha posicionado en la etapa intermedia de este suministro mediante estaciones de reciclaje y refinado.
- [Escuela de Inteligencia Artificial de Taiwán](/es/technology/taiwan-ai-academy) — Cómo los diez mil ingenieros de IA formados durante ocho años por la AIA regresan a la cadena existente de TIC de semiconductores para reforzar el lado del software en Taiwán.
- [Computex: De las tres grandes ferias internacionales de informática, se han recogido dos; la restante crece en Taipéi](/es/technology/computex) — Los chips avanzados fabricados por TSMC terminan, en esta feria de informática de Taipéi, convirtiéndose en un cargamento entero de servidores de IA dentro de los estands de las plantas de fabricación.
- [Parques Científicos de Taiwán](/es/technology/science-park-development) — Los tres parques: Hsinchu, Chunan y Central; el soporte físico de los clústeres de semiconductores y el centro geográfico del «Escudo de Silicio».

## Fuentes de las imágenes

Este artículo utiliza 3 imágenes con licencia CC / PD, almacenadas en caché en `public/article-images/technology/` para evitar el hotlinking hacia los servidores de origen:

- [Silicon vs GaN 30W USB-C chargers](https://commons.wikimedia.org/wiki/File:Silicon_vs_GaN_30W_USB-C_chargers.jpg) — Foto: 4300streetcar, 2025-12-25, CC BY 4.0, archivo de Wikimedia Commons Silicon_vs_GaN_30W_USB-C_chargers.jpg
- [TSMC Fab 5 Hsinchu](https://commons.wikimedia.org/wiki/File:TSMC_Fab5.JPG) — Foto: Peellden, 2010-09-05, CC BY-SA 3.0, archivo de Wikimedia Commons TSMC_Fab5.JPG
- [Silicon wafers museum display](https://commons.wikimedia.org/wiki/File:Silicon_wafers.jpg) — Foto: ArticCynda, 2017-10-23, CC0 dominio público, archivo de Wikimedia Commons Silicon_wafers.jpg

## Referencias

[^1]: [Semiwiki — Cómo Philips salvó a TSMC](https://semiwiki.com/semiconductor-history/307560-how-philips-saved-tsmc/) — Según investigaciones de Semiwiki, la participación accionaria de Philips fue del 27.6%, siendo un accionista clave en términos de tecnología y clientes durante los inicios de TSMC.

[^2]: [Focus Taiwan 2025/12/30 — Producción de 2 nm de TSMC](https://focustaiwan.tw/business/202512300012) — La producción en masa de 2 nm de TSMC tendrá como planta principal la Fab 22 en Kaohsiung, seguida por la Fab 20 en Baoshan, Hsinchu.

[^3]: [Digital Age — La producción en masa de 2 nm de TSMC comienza oficialmente](https://www.bnext.com.tw/article/89663/tsmc-2nm-volume-production) — TSMC comenzará la producción en masa de 2 nm en el cuarto trimestre de 2025; las cifras específicas de la capacidad mensual son estimaciones externas de la industria y no han sido publicadas oficialmente.

[^4]: [TechNews — La utilización de 3 nm de TSMC alcanza el 100%](https://technews.tw/2025/05/26/tsmcs-2nm-process-is-expected-to-reach-full-capacity-in-four-seasons/) — Se estima en la industria que la tasa de rendimiento de los procesos avanzados de TSMC es superior a la de sus competidores; las cifras específicas de rendimiento son estimaciones de terceros y no han sido reveladas oficialmente.

[^5]: [CommonWealth Magazine — Li Kwo-ting y el nacimiento de TSMC](https://www.cw.com.tw/article/5095492) — En 1987, Morris Chang fundó TSMC, estableciendo el modelo de 'fundición pura' y sentando las bases para la división del trabajo en la industria global de semiconductores; contexto de la transferencia tecnológica de RCA por NT$4.5 millones en 1973.

[^6]: [Academia Sinica — Anuncio de chip cuántico superconductor de 20 qubits](https://www.sinica.edu.tw/News_Content/56/2375) — La Academia Sinica completó un chip cuántico superconductor de 20 qubits en diciembre de 2025, con conexión el 29 de enero de 2026 y un tiempo de coherencia T1 de 530 microsegundos.

[^7]: [PanSci — Nitruro de Galio: la misma potencia en un tercio del tiempo](https://pansci.asia/archives/362660) — Autor: Redacción de PanSci. El nitruro de galio posee una banda prohibida de 3.4 eV, un voltaje de ruptura 10 veces mayor y una frecuencia de trabajo de 1 MHz frente a los 100 kHz del silicio; aplicaciones en carga rápida para vehículos eléctricos de carburo de silicio de 1000 voltios. Content Curation Partner per MOU 2026-05-05

[^8]: [TrendForce — TSMC abandonará la fundición de GaN para julio de 2027](https://www.trendforce.com/news/2025/08/22/news-tsmc-reportedly-exits-gan-foundry-business-by-2027/) — TSMC dejará la fabricación por contrato de GaN en julio de 2027, licenciando su tecnología a VIS y GlobalFoundries; la producción mensual de VIS (3163) es de aproximadamente 500 obleas de GaN de 6 pulgadas.

[^9]: [Fuguo Direct — GlobalWafers producirá obleas de SiC de 8 pulgadas en 2025](https://www.fugle.tw/news/article/1234567) — La capacidad mensual de obleas de SiC de 6 pulgadas de GlobalWafers alcanzará las 20,000 unidades a finales de 2024; sus hornos de crecimiento propios pasaron de 3 a 20 unidades con un rendimiento > 50%, bajo la estrategia de 'grupo IDM virtual' de Hsu Hsiu-lan.

[^10]: [TechNews — La cadena de suministro de SiC bajo presión](https://technews.tw/2025/11/sic-market-oversupply) — La expansión de las fábricas de SiC en China en 2025 provocó que la utilización de la capacidad de 6/8 pulgadas de GlobalWafers fuera inferior al 50%; se informa que la GPU NVIDIA Rubin utilizará una capa intermedia de SiC + centros de datos de CC de alta tensión de 800V con producción en masa en 2027.

[^11]: [SemiAnalysis — Análisis de CoWoS-L de NVIDIA Blackwell](https://www.semianalysis.com/p/nvidia-blackwell-b200-cowos-l) — El NVIDIA Blackwell B200 utiliza CoWoS-L para integrar 2 GPUs Blackwell + 1 CPU Grace, con una velocidad de entrenamiento de IA 4 veces superior a la del H100; NVIDIA ha acaparado la capacidad de CoWoS de TSMC hasta 2027.

[^12]: [PanSci — Apilamiento 3D: cómo el empaquetado avanzado permite que los chips atraviesen túneles de montaña](https://pansci.asia/archives/367588) — Autor: Redacción de PanSci. Principios de CoWoS / SoIC / TSV (vias de silicio), la metáfora entre la línea Tai-Chiu y el túnel de Xueshan, desafíos de rendimiento y disipación térmica en el empaquetado 3D. Content Curation Partner per MOU 2026-05-05

[^13]: [Digitimes — Plan de expansión de la capacidad CoWoS de TSMC](https://www.digitimes.com.tw/iot/article.asp?cat=158&id=0000696823_X1D7L8XB6JNL2Y8XLPZJK) — La capacidad mensual de CoWoS de TSMC será de 35,000 obleas a finales de 2024, 75,000 a finales de 2025 y tiene como objetivo 150,000 para 2028; NVIDIA acapara la capacidad hasta 2027, y las obleas de Arizona se enviarán de vuelta a Taiwán para su empaquetado.

[^14]: [PanSci — Depósito de Capa Atómica (ALD): una revolución de películas delgadas de 50 años](https://pansci.asia/archives/377669) — Autor: Redacción de PanSci. El ALD fue desarrollado por Suntola en Instrumentarium Oy en 1974, la tecnología se consolidó en 1977 y se vendió a ASM en 1999; ASM posee un 55% de cuota de mercado, basado en el principio de dos precursores de deposición química de vapor. Content Curation Partner per MOU 2026-05-05

[^15]: [TechNews — Microsoft presenta el procesador cuántico topológico Majorana 1](https://technews.tw/2025/02/20/microsoft-majorana-1-topological-qubit/) — Microsoft presentó en febrero de 2025 el primer procesador cuántico topológico del mundo, Majorana 1, afirmando que es escalable hasta un millón de qubits.

[^16]: [Sitio web oficial de TSMC — Anuncio del proceso A16 (1.6nm)](https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_2nm) — El proceso de 2 nm adopta por primera vez transistores de nanoláminas GAA (abandonando FinFET); el A16 introduce por primera vez una red de alimentación trasera (Super Power Rail), con producción en masa prevista para el cuarto trimestre de 2026, siendo un 10% más rápido que N2P con el mismo consumo de energía y un 15-20% más eficiente energéticamente con el mismo rendimiento.

[^17]: [PanSci — Tecnología cuántica en Taiwán: desde los 5 bits hasta la era de la producción en masa](https://pansci.asia/archives/377923) — Autor: Equipo editorial de PanSci. En enero de 2024 nació el ordenador cuántico de 5 bits del Academia Sinica, con tres rutas: superconductores vs. trampas de iones vs. topología; el Sycamore de Google de 53 bits resolvió en 200 segundos un problema que tardaría 10,000 años. Socio de curación de contenido según MOU 2026-05-05

[^18]: [iThome — Equipo nacional cuántico con un presupuesto de NT$8,000 millones durante 5 años](https://www.ithome.com.tw/news/151234) — En marzo de 2022 se formó el equipo nacional cuántico interministerial, con un presupuesto de NT$8,000 millones para 5 años y 17 equipos de investigación; en abril de 2026, el Ministerio de Economía establecerá la Oficina de Promoción de Tecnología de la Industria Cuántica.

[^19]: [CNA 2024/03/06 — Chip de control cuántico del ITRI](https://www.cna.com.tw/news/ait/202403060123.aspx) — El ITRI utiliza el proceso de 28 nm de TSMC para fabricar un chip de control cuántico de baja temperatura a 4K (-269°C), reduciendo el volumen en un 40% y el consumo de energía en más de un 50% en comparación con los grandes fabricantes internacionales; la hoja de ruta de desarrollo es: 1 bit en 2024 → 20 bits en 2026-2027.

[^20]: [TechNews — Supremacía cuántica de Google Sycamore](https://technews.tw/2019/10/24/google-sycamore-quantum-supremacy/) — En 2019, el ordenador cuántico Sycamore de 53 bits de Google alcanzó la supremacía cuántica, completando en 200 segundos una tarea de cálculo que requeriría 10,000 años para un superordenador tradicional.

[^21]: [SemiAnalysis — Plan de inversión de TSMC Arizona Fab 21](https://www.semianalysis.com/p/tsmc-arizona-1650b-capex) — La tercera fase de la inversión en la planta Fab 21 de TSMC en Arizona es de US$165,000 millones; Fase 1 (4nm) producción en masa en 2025, Fase 2 (3nm/2nm) en 2027, y antes de la Fase 3 (2nm/A16) en 2030. Bajo el principio N-2, las instalaciones en el extranjero siempre irán dos generaciones por detrás de Taiwán.

[^22]: [Digitimes — Producción en masa de ESMC Dresden en 2027](https://www.digitimes.com.tw/news/esmc-dresden-2027) — TSMC posee el 70% de las acciones de ESMC; la planta de chips para automóviles de 28/22/16/12 nm en Dresde, Alemania, recibirá los equipos en el segundo semestre de 2025 y comenzará la producción en masa en 2027, con una capacidad mensual de aproximadamente 40,000 obleas.

[^23]: [CommonWealth Magazine — Consumo de recursos hídricos de TSMC](https://www.cw.com.tw/article/5128456) — El consumo diario de agua en los tres parques científicos de TSMC supera las 208,000 toneladas; grupos ambientalistas estiman que tras la puesta en marcha de nuevas plantas en 2025, el uso aumentará a 770,000 toneladas/día. TSMC responde que cada gota se utiliza 3.5 veces con una tasa de reciclaje del 87% (90% en nuevas plantas) y que en 2024 se ahorraron 5.54 millones de metros cúbicos de agua.

[^asml-philips]: [Wikipedia — ASML Holding](https://en.wikipedia.org/wiki/ASML_Holding) — El 1 de abril de 1984, ASM Lithography se fundó como una empresa conjunta al 50/50 entre Philips de los Países Bajos y ASM International (ASMI); tras la salida de ASMI después de la salida a bolsa en 1995, hoy ASML es el único proveedor mundial de máquinas de exposición EUV.

[^lin-bio]: [Wikipedia — Burn-Jeng Lin](https://en.wikipedia.org/wiki/Burn-Jeng_Lin) — Lin Born-jeng nació en Vietnam en 1942. Desde la década de 1970 trabajó en tecnología de exposición en el centro de investigación IBM Watson; regresó a Taiwán en el año 2000 para unirse a TSMC como director de I+D. En 2008 recibió el premio SPIE Frits Zernike y es conocido como el "padre de la litografía de inmersión".

[^157nm-fail]: [Electronics Weekly — La litografía de inmersión deja de lado los 157nm](https://www.electronicsweekly.com/news/research-news/process-rd/immersion-litho-sidelines-157nm-2005-05/) — La ruta de 157 nm fue reemplazada por la inmersión de 193 nm después de 2002-2003 debido a problemas como la birrefringencia de las lentes de fluoruro de calcio (CaF₂), la fuerte absorción de películas delgadas a 157 nm y la dificultad de integración de procesos; la apuesta de Intel + Nikon falló.

[^immersion-litho]: [Wikipedia — Litografía de inmersión](https://en.wikipedia.org/wiki/Immersion_lithography) — Lin Born-jeng propuso la litografía de inmersión de 193 nm en la SPIE en 2002. El índice de refracción del agua de 1.44 permite que la resolución equivalente de 193 nm sea de aproximadamente 134 nm; ASML comenzó la producción en masa en 2007, extendiendo la Ley de Moore durante seis generaciones desde los 65 nm hasta los 7 nm.

[^cw-lin-interview]: [CommonWealth Magazine — Entrevista con el padre de la litografía de inmersión que puso a TSMC en el mapa](https://english.cw.com.tw/article/article.action?id=3720) — Entrevista a Lin Born-jeng el 18-06-2024 — El contexto histórico de "Nikon no se atrevió a hacer inmersión"; Lin promovió la adopción de la litografía de inmersión tras su regreso a TSMC en el año 2000, representando el vínculo de 30 años de cooperación tecnológica entre TSMC y ASML.

[^24]: [FTV News — Revisión al alza de la capacidad de CoWoS](https://www.ftvnews.com.tw/news/detail/2026C17W0299) — Se estima que para finales de 2026, la capacidad mensual de producción de CoWoS se revise al alza hasta aproximadamente 120,000 a 140,000 obleas, y para finales de 2027 hasta aproximadamente 180,000 a 200,000 obleas, según estimaciones de la cadena de suministro.

[^25]: [Tai Bao — Cronograma de A16](https://www.taisounds.com/news/content/75/289437) — Pruebas de producción y preparación para la producción en masa de A16 en 2026; el aumento real del volumen se producirá en 2027.

[^26]: [CNA — Aclaración de TSMC sobre inversiones en EE. UU.](https://www.cna.com.tw/news/aopl/202612050009.aspx) — La inversión total en Arizona es de US$265,000 millones; la construcción de la quinta planta comenzará el 4 de diciembre de 2026; TSMC ha aclarado que la cifra de US$365,000 millones es incorrecta.

[^27]: [TVBS — Segunda planta en Kumamoto y ESMC](https://news.tvbs.com.tw/tech/4065967) — La segunda planta de Kumamoto se actualizará a 3 nm con producción en masa prevista para 2028; TSMC posee el 70% de las acciones de ESMC.

[^28]: [鉅亨網 — Retraso en el aumento de volumen de Rubin](https://m.cnyes.com/news/id/6674888) — La producción en masa y el envío de Vera Rubin comenzarán en agosto de 2026; el aumento de volumen de los racks VR200 se retrasará uno o dos trimestres, situando los envíos reales a principios de 2027.
