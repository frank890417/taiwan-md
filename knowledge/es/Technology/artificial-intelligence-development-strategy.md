---
title: 'Desarrollo de la inteligencia artificial en Taiwán y estrategias futuras: el boleto al hardware ya está asegurado, ¿cuál es la próxima batalla?'
description: 'El 8 de octubre de 2024, el Premio Nobel de Física fue otorgado a Hopfield y Hinton; al día siguiente, el de Química a los tres integrantes de AlphaFold. El 29 de mayo de ese mismo año, Jensen Huang comió ostras con Morris Chang en el mercado nocturno de Ningxia en Taipéi. Taiwán fabrica el 90% de los servidores de IA y el 72% de los semiconductores avanzados del mundo, pero ha estado ausente en las soluciones a los enigmas de las redes neuronales de 42 años y el plegamiento de proteínas de 50 años. Desde Taiwan AI Labs, fundada por Du Yi-chin (fundador de PTT), hasta TAIDE, el modelo de lenguaje extenso en chino tradicional respaldado por la Academia de Ciencias de Investigación Nacional, ¿es suficiente para esta isla ser solo una fábrica de ensamblaje?'
date: 2026-03-19
category: 'Technology'
tags:
  [
    'inteligencia artificial',
    'IA',
    'semiconductores',
    'política tecnológica',
    'transformación digital',
    'Premio Nobel',
    'AlphaFold',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md'
difficulty: 'advanced'
readingTime: 18
featured: true
lastVerified: 2026-05-19
lastHumanReview: true
image: '/article-images/technology/alphafold-cbln1-structure-2025.webp'
imageCredit: 'BQUB25-UPoch (own work, AlphaFold + PyMOL)'
imageLicense: 'CC BY 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:Estructura_tridimensional_de_la_prote%C3%AFna_CBLN1_per_AlphaFold_amb_codificaci%C3%B3_rainbow.png'
translatedFrom: 'Technology/台灣人工智慧發展與未來策略.md'
sourceCommitSha: 'ad004df091'
sourceContentHash: 'sha256:7fd5cd0f429011a8'
sourceBodyHash: 'sha256:281cd71fd1a0becd'
translatedAt: '2026-12-24T18:45:42.641329+00:00'
---

# Desarrollo de la inteligencia artificial en Taiwán y su estrategia futura: ya se tiene el billete para el hardware, ¿dónde está la próxima batalla?

> **Resumen en 30 segundos:** El 8 de octubre de 2024, el Premio Nobel de Física fue otorgado al físico que escribió la Red de Hopfield y al científico cognitivo que desarrolló la retropropagación (backpropagation)[^N1]. Al día siguiente, el 9 de octubre, el Premio Nobel de Química fue para tres investigadores que utilizaron la IA para resolver el enigma del plegamiento de proteínas de cincuenta años[^N2]. El 29 de mayo de ese mismo año, el CEO de NVIDIA, Jensen Huang, apareció en el mercado nocturno de Ningxia en Taipéi comiendo oajien (tortilla de ostras) con Morris Chang, Byron Lee y Tsai Li-hsing. TSMC se ha adjudicado el 72 % de los ingresos del mercado mundial de fundición de semiconductores, mientras que Foxconn, Quanta y Wistron producen en conjunto el 90 % de los servidores de IA del mundo. Sin embargo, en este ritual científico de dos días consecutivos que otorgó legitimidad a los cuarenta y dos años de historia de las redes neuronales, ningún nombre proviene de Taiwán. Desde el Taiwan AI Labs, fundado por el creador de PTT, Du Yi-chin, hasta TAIDE, el modelo de lenguaje de gran tamaño en chino tradicional en el que el gobierno está apostando, se está llevando a cabo una apuesta para pasar de «fabricar IA» a «convertirse en IA».

---

## La validación de 42 años: dos Premios Nobel consecutivos en 2024

Estocolmo, mañana del 8 de octubre de 2024. La Real Academia de las Ciencias de Suecia ha anunciado que el Premio Nobel de Física de este año se concede a dos científicos de la IA: John J. Hopfield, profesor emérito de Princeton de 91 años, y Geoffrey Hinton, de 76 años, quien dejó Google hace apenas cinco meses. El premio es de 11 millones de coronas suecas, repartido a partes iguales entre ambos[^N1].

La razón otorgada por el comité de selección es «por los descubrimientos e invenciones fundamentales que permiten el aprendizaje automático con redes neuronales artificiales» (for foundational discoveries and inventions that enable machine learning with artificial neural networks) [^N1]. Esta es la primera vez en la historia del Premio Nobel de Física que el galardón se otorga directamente al campo de las redes neuronales.

Al día siguiente, el 9 de octubre, llegó el Premio Nobel de Química. Los tres ganadores son: David Baker, de la Universidad de Washington, junto con dos integrantes de DeepMind, Demis Hassabis y John Jumper. Baker recibe la mitad del premio, mientras que Hassass y Jumper comparten la otra mitad[^N2]. La justificación del premio se divide en dos partes: la primera para Baker por el «diseño computacional de proteínas» y la segunda para Hassabis y Jumper por la «predicción de la estructura de las proteínas».

Dos días, dos Nobeles, y ambos están relacionados con la IA. Esto no tiene precedentes en la historia de los Premios Nobel.

Si comparamos la cronología: cuando Hopfield publicó en 1982 su artículo titulado 《Neural networks and physical systems with emergent collective computational abilities》 en las _Proceedings of the National Academy of Sciences_ (PNAS), acababa de saltar de la física de la materia condensada a la neurociencia[^N3]. De 1982 a 2024 han pasado exactamente 42 años. El artículo de 1986[^N4] en el que Hinton y Rumelhart convirtieron el algoritmo de _backpropagation_ en una herramienta utilizable tardó 38 años desde su publicación hasta la obtención del premio. AlphaFold, por su parte, pasó de su debut en CASP13 en 2018 a ganar el Nobel en 2024 en solo 6 años.

En última instancia, los destinatarios de estos dos Nobeles no han sido ChatGPT, sino aquellos artículos de hace treinta o cuarenta años que nadie entendía. La brecha temporal entre la investigación básica y la aplicación industrial siempre ha sido así.

![Retrato oficial de Geoffrey E. Hinton durante una entrevista en la Semana Nobel de Estocolmo el 8 de diciembre de 2024, con traje oscuro, cabello blanco y expresión tranquila ante la cámara](/article-images/technology/hinton-nobel-2024.webp)
_Geoffrey Hinton, ganador del Premio Nobel de Física 2024, Semana Nobel de Estocolmo. Photo: Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>)._

## Una cena de billones de dólares en el mercado nocturno de Ningxia

Al atardecer del 29 de mayo de 2024, en vísperas de la inauguración de Computex, un grupo inusual de comensales apareció en el mercado nocturno de Ningxia, en Taipéi. Jensen Huang, CEO de NVIDIA, junto al fundador de TSMC, Morris Chang, el presidente de Quanta, Jason Lin, y el CEO de MediaTek, Rick Tsai, se amontonaban ante un puesto para comer oajien (tortilla de ostra) [^1]. En cuanto los transeúntes reconocieron a Jensen Huang, fue rodeado instantáneamente por fans y periodistas, en una escena comparable al encuentro con una estrella de pop.

El valor de mercado combinado de las empresas representadas por estas personas supera los billones de dólares. Sin embargo, la verdadera historia no ocurre en la mesa, sino en la cadena de suministro que hay detrás: las compañías de estos individuos sostienen la base física de la computación de IA a nivel mundial. Durante ese viaje a Taiwán, Jensen Huang declaró públicamente: «Taiwán es uno de los países más importantes del mundo». [^2] No fueron palabras de cortesía. Sin Taiwán, la base de hardware de la revolución de la IA no existiría.

Jensen Huang nació en Taipéi en 1963, pasó su infancia en Tainan y emigró a Estados Unidos a los nueve años [^3]. NVIDIA, que cofundó en 1993, es hoy sinónimo de chips de IA. Cada una de las GPU avanzadas diseñadas por NVIDIA, desde las A100 y H100 utilizadas para entrenar ChatGPT hasta la última serie Blackwell, se confía íntegramente a TSMC para su fabricación [^4].

En las dos listas de los Premios Nobel anunciadas cuatro meses después en Estocolmo, ningún nombre tenía relación con esta cena. Esta discrepancia no es una coincidencia, sino un hecho estructural.

---

## Hardware: una isla que sostiene toda la revolución de la IA

Decir que Taiwán tiene un papel «clave» en la cadena de suministro de hardware para la IA es quedarse corto.

En el eslabón de la fabricación de chips, en 2025, TSMC se adjudicó el 72 % de la cuota de ingresos del mercado mundial de fundición de semiconductores[^5]. En los procesos más avanzados, por debajo de los 7 nanómetros, la cuota de mercado de TSMC supera el noventa por ciento. NVIDIA posee aproximadamente el 86 % de la cuota en el mercado de GPUs para IA, y casi todas estas GPUs son fabricadas por TSMC[^6]. La gran mayoría de la capacidad de cómputo utilizada en todo el mundo para entrenar y ejecutar modelos de IA nace en las salas blancas de Taiwán.

Una vez fabricados los chips, deben ensamblarse en servidores para poder entrar en los centros de datos. Este eslabón también está dominado por Taiwán. Los tres grandes fabricantes ODM —Foxconn, Quanta y Wistron— producen conjuntamente cerca del noventa por ciento de los servidores de IA del mundo[^7]. En 2025, los ingresos anuales de estas tres empresas superaron cada una los NT$1 billón (aprox. US$32.000 millones), y en el segundo trimestre, los ingresos procedentes de servidores de IA superaron por primera vez a los de la electrónica de consumo[^8].

El rendimiento de los chips de IA no solo depende del miniaturizado del proceso, sino también de la tecnología de empaquetado. La tecnología de empaquetado avanzado CoWoS (_Chip on Wafer on Substrate_) de TSMC es fundamental para que las GPUs de gama alta de NVIDIA alcancen sus objetivos de rendimiento. En 2026, se estima que solo la demanda de obleas CoWoS por parte de NVIDIA alcanzará las 595.000 unidades, lo que representa el 60 % de la demanda mundial[^9].

Además, Foxconn colabora con NVIDIA y el gobierno de Taiwán para construir una supercomputadora de nivel de fábrica de IA de 100 megavatios (MW) en Kaohsiung, utilizando la última arquitectura Blackwell de NVIDIA[^10]. Taiwán está evolucionando de ser «el lugar donde se fabrican los chips de IA» a ser «el lugar donde se ejecuta la IA».

![Exterior de la planta Fab 5 de TSMC en el Parque Científico de Hsinchu, escena de la década de 2010, el lugar físico de la fabricación por fundición de obleas de semiconductores](/article-images/technology/tsmc-fab5-hsinchu-2010.webp)
_Planta Fab 5 de TSMC en Hsinchu, el lugar físico de la fabricación por contrato de chips de IA. Photo: Wikimedia Commons via [TSMC Fab 5 file](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg)._

El problema es este: el hardware ya tiene su entrada al juego; la próxima batalla se librará en otro lugar.

> 📝 **Nota del editor**
>
> La narrativa habitual es que «la "Montaña Protectora de la Nación" de Taiwán sostiene la revolución de la IA». Esta frase resulta cómoda narrativamente, pero invierte la causalidad a medias. Es la revolución de la IA la que necesita GPUs y por eso elige a TSMC; no es que TSMC haya crecido gracias a la revolución de la IA. La verdadera tensión reside en esto: cuando la GPU se convierte en un _commodity_, ¿hacia dónde se desplazará el valor en la siguiente etapa? Las dos respuestas de los Premios Nobel de 2024 apuntan al modelo en sí mismo: las 12 páginas que escribió Hopfield; la noche de 2012 en que Hinton y su alumno Krizhevsky lograron que AlexNet redujera la tasa de error de reconocimiento de imágenes en ImageNet del 26,2 % al 15,3 %[^N5]; y aquella tarde en la que el equipo de Hassabis consiguió que AlphaFold alcanzara una mediana de GDT de 92,4 en CASP14.

## Hopfield 1982: El modelo de memoria escrito por un físico

En 1982, el físico de la materia condensada de Princeton, John Hopfield, escribió un artículo de solo 12 páginas con un título muy largo: 《Neural networks and physical systems with emergent collective computational abilities》, publicado en las _Proceedings of the National Academy of Sciences_ [^N3].

Lo que hizo fue, esencialmente, traducir la «memoria» al lenguaje de la física.

En física existe un concepto llamado _spin glass_ (vidrio de espín): un conjunto de átomos magnéticos con direcciones de espín individuales que interactúan entre sí, haciendo que todo el sistema encuentre espontáneamente un punto de mínima energía. Hopfield trasladó este concepto a las neuronas: imaginó las neuronas como _spins_, la fuerza de sus conexiones como interacciones, y planteó que toda la red convergería espontáneamente hacia un estado estable de «mínimo de energía» (_energy minimum_) [^N3]. Cada mínimo de energía representa un recuerdo almacenado.

La elegancia de este modelo reside en que permite que la memoria se convierta en algo que puede describirse mediante el lenguaje físico. Ante una pista incompleta, la red encuentra por sí misma el punto de mínima energía más cercano, completando así todo el recuerdo. Este es el ancestro matemático de lo que hace actualmente la IA generativa.

En aquel 1982, en Taiwán, la industria electrónica apenas estaba comenzando y TSMC aún no se había fundado. Morris Chang tendría que esperar hasta 1987 para fundar la empresa que, 42 años después, se convertiría en la «montaña sagrada que protege la nación». Para el año 2026, las citas del artículo de Hopfield en Google Scholar ya superaban las 27.000 [^N6].

Aún más interesante es una frase que dijo Hopfield posteriormente. Dedicó toda su vida a la física de la materia condensada en Princeton, y cuando dio el salto a la neurociencia, sus colegas de la época lo vieron como un simple «pasatiempo». Hasta que se anunció la lista de los Premios Nobel en 2024; con 91 años, la Real Academia de las Ciencias de Suecia le preguntó por teléfono qué sentía al ganar el premio, y él respondió que le inquietaba que «nadie comprenda o controle el rumbo de la IA» [^N7].

La persona que escribió los fundamentos matemáticos de la IA moderna advirtió a todos que tuvieran cuidado el mismo día que recibió su galardón.

![Retrato de John J. Hopfield durante una entrevista en la Semana del Nobel en Estocolmo, el 8 de diciembre de 2024; viste traje oscuro, tiene el cabello blanco y una expresión serena](/article-images/technology/hopfield-nobel-2024.webp)
_John J. Hopfield, ganador del Premio Nobel de Física 2024, durante la Semana del Nobel en Estocolmo. Photo: Arthur Petron, 2024-12-08. [CC BY-SA 4.0 via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg\_

## Hinton: Aquel artículo de 1986 y su advertencia al dejar Google en 2023

Geoffrey Hinton, nacido en Wimbledon, Londres, en 1947, es otra persona a la que la historia tardó 38 años en reconocer[^N8].

En 1986, Hinton publicó junto a David Rumelhart y Ronald Williams un artículo sobre el _backpropagation_ (retropropagación) en 《Nature》[^N4]. El significado de este algoritmo es que, cuando una red neuronal comete un error, la señal de error puede transmitirse hacia atrás a través de cada capa, ajustando los pesos de las conexiones capa por capa. Esta es la forma en que todos los modelos de aprendizaje profundo (_deep learning_) actuales se entrenan a sí mismos.

Este algoritmo se escribió en 1986, pero tuvo que esperar a que coincidieran tres factores para explotar: potencia de cálculo lo suficientemente barata, una cantidad suficiente de datos y personas dispuestas a creer en este camino. Los dos primeros factores estuvieron listos a principios de la década de 2010; los representantes del tercero fueron Hinton y sus dos estudiantes, Alex Krizhevsky e Ilya Sutskever. En 2012, su red neuronal convolucional entrenada con GPU, AlexNet, logró una tasa de error del top-5 del 15,3 % en la competición de reconocimiento de imágenes ImageNet, dejando muy atrás el 26,2 % del segundo lugar[^N5]. En ese momento, toda la industria creyó que el _backpropagation_ realmente funcionaba.

En marzo de 2013, Google adquirió la pequeña empresa de Hinton, DNNresearch, por 44 millones de dólares, incorporando a él, de 65 años, a su equipo[^N8]. Durante los diez años siguientes, fue el académico de IA con mayor prestigio en Silicon Valley.

Entonces, el 1 de mayo de 2023, el 《The New York Times》 publicó una entrevista: Hinton dejaba Google.

El motivo de su salida no era la jubilación. En la entrevista, afirmó que quería «poder hablar libremente sobre los riesgos de la IA sin tener que considerar el impacto que esto tendría en Google»[^N9]. Entre las cosas sobre las que advirtió se encuentran que los sistemas de IA podrían volverse inteligentes más rápido que los humanos y que podrían ser utilizados por personas con malas intenciones para hacer daño, y que «es difícil ver qué método habría para evitarlo»[^N9]. Incluso llegó a decir que sentía «una parte de arrepentimiento» respecto al trabajo de toda su vida[^N9].

Cuando le otorgaron el Premio Nobel de Física en 2024, repitió su advertencia en una entrevista telefónica: hay que tener cuidado con la posibilidad de que la IA se descontrole[^N10].

La persona que escribió el algoritmo de entrenamiento del aprendizaje profundo y la persona que escribió los modelos de memoria se subieron simultáneamente al estrado de la Real Academia de las Ciencias de Suecia aquel día de octubre de 2024, para recordar a todos al mismo tiempo que esta tecnología podría ser más peligrosa de lo imaginado. Esta imagen tiene un aire de paralelismo con la expresión de Oppenheimer en el desierto de Nuevo México en 1945, mientras observaba el ascenso de la nube de hongo.

Dos meses después, el 8 de diciembre de 2024, Hinton pronunció su discurso del Nobel en el Aula Magna de la Universidad de Estocolmo. El título fue 〈Boltzmann Machines〉; se trata de su trabajo temprano, vinculado a la línea de investigación de Hopfield, que integra la distribución de probabilidad termodinámica en las redes neuronales. Tras escucharlo, se comprende que aquel artículo de _backpropagation_ de 1986 no fue una visión aislada, sino un conjunto de ideas surgidas en la intersección de la física y la ciencia cognitiva durante los años 80:

<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;">
  <iframe src="https://www.youtube.com/embed/iCS1ds0UDP8" title="Boltzmann Machines — Nobel Prize lecture by Geoffrey Hinton, Nobel Prize in Physics 2024" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

_Canal oficial de la Royal Swedish Academy of Sciences: Discurso de Geoffrey Hinton por el Premio Nobel de Física el 8 de diciembre de 2024, «Boltzmann Machines». Desde la década de 1980, cuando escribió las máquinas de Boltzmann junto a Sejnowski, pasando por el *backpropagation*, hasta los LLM actuales: cuarenta años enteros. En los últimos 5 minutos, volvió a expresar su preocupación por los riesgos de la IA, esta vez desde el estrado del Nobel._

---

## De PTT a los laboratorios de IA: las dos etapas emprendedoras de Du Yi-chin

De vuelta en la isla de Taiwán. En la misma época en que Hopfield escribía su modelo de memoria, Taiwán apenas comenzaba a tener departamentos de ciencias de la computación.

En 1995, Du Yi-chin, entonces estudiante de segundo año en el Departamento de Ciencias de la Computación de la Universidad Nacional de Taiwán, utilizó un ordenador 486 y software de código abierto para montar [PTT](/es/technology/ptt-bulletin-board-system/) desde su dormitorio; este se convertiría más tarde en el mayor tablón de anuncios electrónico de Taiwán. Treinta años después, PTT sigue teniendo cientos de miles de usuarios conectados cada día, siendo un fósil viviente de la cultura de internet en Taiwán.

Más tarde, Du Yi-chin se incorporó a Microsoft, donde participó en el desarrollo del asistente de voz Cortana. En abril de 2017, renunció a los altos salarios de Silicon Valley para regresar a Taiwán y fundar «Taiwan AI Labs» (Laboratorio de Inteligencia Artificial de Taiwán), la primera institución de investigación de IA sin ánimo de lucro y abierta en Asia[^11].

Su motivación fue muy directa: Taiwán cuenta con talento de software de clase mundial, pero ese talento se marcha a Silicon Valley. Su objetivo era construir una plataforma para que quienes quisieran regresar o permanecer en el país tuvieran un lugar donde realizar investigación en IA.

El producto más conocido de Taiwan AI Labs es «Yating Transcription», un sistema de reconocimiento de voz optimizado para el chino tradicional y los acentos de Taiwán. Durante la pandemia de COVID-19, el laboratorio también desarrolló herramientas de detección de noticias falsas e IA médica basada en aprendizaje federado[^12]. El denominador común de estos proyectos es que resuelven problemas locales de Taiwán utilizando datos locales, en lugar de simplemente traducir modelos estadounidenses para su uso.

La historia de Du Yi-chin, desde PTT hasta AI Labs, es, en cierto modo, un microcosmos del desarrollo del software en Taiwán: no falta capacidad técnica, lo que falta es el ecosistema que permita retener al talento.

> 💡 **¿Sabías que...?**
>
> En el año 1986, cuando Hinton publicó el _backpropagation_, el PIB de Taiwán era de aproximadamente 77.900 millones de dólares, el PIB per cápita era de unos 4.007 dólares y el Parque Científico de Hsinchu llevaba apenas seis años en funcionamiento[^N11]. Estos tres hechos ocurrieron simultáneamente en el mismo planeta, pero no sería hasta 26 años después, con el conjunto de datos ImageNet, cuando estas líneas históricas se cruzarían. La escala temporal de la investigación básica siempre parece más larga que la narrativa de la industria.

## AlphaFold: La otra mitad del Nobel para el enigma de 50 años del plegamiento de proteínas

La historia del Premio Nobel de Química 2024 comienza con un problema planteado en 1972.

Ese año, en su discurso de aceptación del Nobel de Química, el bioquímico estadounidense Christian Anfinsen propuso una hipótesis: la estructura de plegamiento tridimensional de una proteína está determinada enteramente por su secuencia de aminoácidos[^N12]. Si esta hipótesis fuera cierta, teóricamente bastaría con observar una secuencia de aminoácidos para calcular su estructura 3D correspondiente. Sin embargo, ese «debería» se mantuvo sin cumplirse durante medio siglo. El plegamiento de proteínas es considerado un _grand challenge_. La comunidad científica organiza cada dos años la competición CASP, donde se comparan los resultados de las predicciones con las estructuras experimentales; desde su inicio en 1994, tras 13 ediciones, nadie había logrado dar el salto definitivo[^N13].

No fue hasta el CASP13 en 2018 cuando DeepMind presentó la primera generación de AlphaFold, ganando la competición, aunque su precisión aún no era práctica. El verdadero punto de inflexión ocurrió el 30 de noviembre de 2020, en el CASP14: AlphaFold 2 alcanzó una mediana de GDT de 92,4[^N13]. Un GDT de 92,4 significa que, en más de la mitad de las predicciones, la desviación de la posición atómica respecto al valor experimental es inferior a un ángstrom, alcanzando un nivel de resolución experimental. El organizador de CASP, John Moult, afirmó ese día que «en gran medida, el problema ya ha sido resuelto»[^N13].

Un enigma sin resolver durante 50 años fue descifrado en apenas seis años por un equipo de investigación londinense.

A partir de ahí, todo se aceleró. En julio de 2021, se liberó el código fuente de AlphaFold 2; ese mismo año, DeepMind colaboró con el Instituto Europeo de Bioinformática (EMBL-EBI) para convertir las estructuras proteicas predichas por AlphaFold en una base de datos pública. En julio de 2022, esta base de datos ya cubría un millón de especies y aproximadamente doscientos millones de estructuras proteicas, lo que equivalía a poner a disposición de forma gratuita los modelos 3D de casi todas las proteínas conocidas en la Tierra[^N14].

El 8 de mayo de 2024, DeepMind publicó AlphaFold 3 en _Nature_, expandiendo su capacidad de predicción desde proteínas individuales hacia las interacciones entre proteínas y ADN, ARN, ligandos e iones[^N15]. Desde el desarrollo de nuevos fármacos y el diseño de vacunas hasta la ingeniería enzimática, todos los campos que requieren comprender cómo se ensamblan las moléculas han visto sus bases transformadas por esta herramienta.

Demis Hassabis, el creador de AlphaFold, no es un bioquímico tradicional. Empezó a jugar al ajedrez a los cuatro años y obtuvo el título de maestro a los 13; a los 17 años, desarrolló junto a Peter Molyneux el juego de simulación _Theme Park_, que vendió millones de copias[^N16]. En 2010, fundó DeepMind en Londres junto a Shane Legg y Mustafa Suleyman, y en 2014 fue adquirida por Google por 400 millones de libras esterlinas[^N16]. Entre el triunfo de AlphaGo sobre Lee Sedol en 2016, la llegada de AlphaFold 2 en 2020 y el Nobel de 2024, han pasado menos de diez años.

El hilo conductor es la misma apuesta: utilizar redes neuronales para resolver problemas que la mente humana no pudo descifrar en el pasado. El ajedrez tiene reglas cerradas; el plegamiento de proteínas tiene reglas abiertas pero con fuertes restricciones físicas. En ambos casos, Hassabis eligió el campo de batalla correcto.

En Taiwán, la investigación de glicomoléculas y proteínas establecida durante el mandato de la directora Weng Chi-hui en Academia Sinica (2006-2016) representa la inversión académica más cercana a este frente tecnológico[^N17]. Institutos como el Instituto de Bioingeniería Médica o el Instituto de Biología Química de Academia Sinica también cuentan con equipos que utilizan los pesos de código abierto de AlphaFold para investigaciones aplicadas. No obstante, Taiwán carece actualmente de una estructura institucional dedicada al desarrollo de modelos centrales del nivel de AlphaFold.

> ⚠️ **Punto de debate**
>
> El hecho de que AlphaFold recibiera el Nobel de Química ha generado controversia en la comunidad científica: una parte de los estructuralistas biológicos sostiene que este premio debería otorgarse a los académicos de la difracción de rayos X o la resonancia magnética nuclear que realizaron los primeros experimentos clave, en lugar de elevar una herramienta computacional al panteón de la química[^N18]. Otra parte considera que esta discusión es obsoleta: cuando un algoritmo puede ayudar a la humanidad a completar las estructuras 3D de casi todas las proteínas del planeta en cinco años, eso _es_ química. Tras octubre de 2024, el debate se ha inclinado gradualmente hacia esta última postura, pero la tensión subyacente persiste: a medida que las capacidades de la IA se expanden, ¿deberían redibujarse los límites de las disciplinas tradicionales?

## TAIDE: Por qué Taiwán necesita su propio modelo de lenguaje

En abril de 2023, seis meses después de que ChatGPT se extendiera por todo el mundo, el Consejo Nacional de Ciencia y Tecnología (NSTC) de Taiwán puso en marcha el proyecto «TAIDE», cuyo nombre completo es Trustworthy AI Dialogue Engine (Motor de Diálogo de IA Confiable) [^13].

¿Por qué un país insular de 23 millones de personas querría desarrollar su propio modelo de lenguaje de gran tamaño?

La razón no es solo la autonomía tecnológica. El chino tradicional tiene una representación extremadamente baja en los datos de entrenamiento de la IA a nivel mundial, ya que la mayor parte de los datos en chino provienen de sitios web en chino simplificado. Cuando los taiwaneses utilizan ChatGPT u otros modelos, las respuestas suelen incluir hábitos lingüísticos y presuposiciones de China continental. El uso de «視頻» (shìpín) en lugar de «影片» (yǐngpiàn), o «質量» (zhìliàng) en lugar de «品質» (pǐnzhì); estas diferencias, que parecen sutiles, esconden un problema de identidad cultural. _CommonWealth Magazine_ tituló directamente su reportaje sobre TAIDE como «Prevenir la invasión cultural de la IA china» [^14].

En abril de 2024, el equipo de TAIDE lanzó las versiones comerciales TAIDE-LX-7B y académicas TAIDE-LX-13B, las cuales muestran un buen rendimiento en tareas como redacción, traducción y resumen [^15]. El mismo mes, el día 19, Meta lanzó públicamente Llama 3; el equipo de TAIDE tardó solo cuatro días en desarrollar Llama 3-TAIDE-LX-8B-Chat-Alpha1, que fue publicado el 29 de abril [^16].

Aún más interesante es la proliferación de sus aplicaciones. La Universidad de Chung Hsing ha utilizado TAIDE para crear «Shennong TAIDE», un sistema de recuperación de conocimientos agrícolas; la Universidad Nacional de Tainan desarrolló un chatbot en taiwanés para la enseñanza del idioma taiwanés; y la Universidad de Yang-Ming Chiao Tung entrenó versiones de los modelos TAIDE en taiwanés y hakka [^17]. Estas aplicaciones confirman una realidad: un modelo de lenguaje es, simultáneamente, un producto tecnológico y un vehículo cultural. Una IA que no comprenda conceptos como «天穿日» (el día del agujero celestial) o las procesiones de «媽祖遶境» (Mazu) no puede servir verdaderamente a los taiwaneses.

Sin embargo, la escala de TAIDE sigue siendo pequeña: sus parámetros (8B para la versión comercial y 13B para la académica) están a más de dos órdenes de magnitud de diferencia respecto al nivel de GPT-4 de OpenAI (que se estima supera el billón de parámetros). Esta brecha responde a una cuestión de presupuesto para GPUs, no de capacidad. Entrenar un LLM de vanguardia requiere una potencia de cálculo cuyo coste se mide en cientos de millones de dólares, una cifra comparable al presupuesto anual de una institución de investigación de nivel nacional.

---

## La ciberseguridad de la IA nacida de los hackeos

Taiwán es uno de los países con mayor frecuencia de ataques cibernéticos en todo el mundo. Esta desafortunada realidad ha dado lugar, de forma inesperada, a una robusta industria de ciberseguridad basada en IA.

CyCraft, fundada a finales de 2017, fue la primera empresa de ciberseguridad en Taiwán en combinar la IA con la monitorización de puntos finales (_endpoints_). Su tecnología ha sido incluida en siete ocasiones en los informes de la firma de investigación global Gartner, y es el único proveedor taiwanés que ha superado tres veces las evaluaciones de autoridad de MITRE ATT&CK[^18]. En febrero de 2026, CyCraft debutó en la bolsa de valores de Taiwán en el mercado _Innovation Board_, convirtiéndose en la primera empresa taiwanesa de software de ciberseguridad con IA con capacidad de investigación y desarrollo propia de nivel internacional[^19].

Los clientes de CyCraft incluyen organismos gubernamentales de Taiwán, unidades de defensa, bancos y empresas de semiconductores; precisamente estos son los objetivos más frecuentes de los hackers de nivel estatal. La empresa cuenta con filiales en Japón y Singapur, y está exportando su «experiencia de combate real nacida de los hackeos» a toda la región de Asia-Pacífico.

Este caso demuestra una cosa: la ventaja de Taiwán en IA no proviene solo de los semiconductores, sino también de la capacidad práctica forjada por su situación geopolítica particular.

---

## Política: Del «año inaugural de la IA» al Ministerio de Desarrollo Digital

La evolución de la política de IA en Taiwán puede entenderse a través de tres hitos (los planes anuales, el presupuesto y los cinco campos principales se resumen en [〈El ascenso de la nación isla de la IA: El marco político de la inteligencia artificial en Taiwán〉](/es/technology/ai-development-in-taiwan)).

De 2017 a 2018 se produjo la fase inicial. El entonces ministro de Ciencia y Tecnología, Chen Liang-ji, proclamó que 2017 sería el «año inaugural de la IA» y propuso una «Gran estrategia para una pequeña nación de IA»[^21], reconociendo que el mercado de Taiwán es pequeño, pero enfatizando tres cartas ganadoras: la fabricación de semiconductores, la cadena de suministro TIC y el talento en ingeniería y ciencias. En 2018 se puso en marcha la primera fase del «Plan de Acción de IA de Taiwán», con una inversión superior a los NT$40.000 millones durante cuatro años, centrándose en la construcción de la infraestructura de computación de IA «Nube de IA de Taiwán» (TWCC)[^20].

En 2022 se avanzó hacia la institucionalización. Se creó el Ministerio de Desarrollo Digital (moda), que integró las funciones digitales que antes estaban dispersas entre los ministerios de Ciencia y Tecnología, de Economía y de Transporte. El significado de este paso radica en que la política de IA pasó de ser un «proyecto del Ministerio de Ciencia y Tecnología» a convertirse en una «estrategia nacional interministerial». Ese mismo año, el gobierno publicó las «Directrices para el desarrollo de la investigación científica en inteligencia artificial», enfatizando principios como el enfoque centrado en el ser humano, la transparencia, la explicabilidad y la equidad sin discriminación.

Desde 2023 hasta la actualidad, se ha producido un giro hacia la IA generativa. El impacto de ChatGPT provocó un cambio brusco en las políticas. Se puso en marcha el proyecto TAIDE, se aceleró la implementación de la IA en el sector público y la 《Ley Básica de Inteligencia Artificial》 fue aprobada en tercera lectura el 23 de diciembre de 2025, siendo el Consejo Nacional de Ciencia y Tecnología (NSTC) la autoridad competente[^22]. La estrategia de Taiwán es muy pragmática: no compite con EE. UU. o China en el número de artículos de investigación básica, sino que integra la IA con sus ventajas existentes en el sector manufacturero. La fabricación inteligente, las imágenes médicas y la predicción del rendimiento en semiconductores son campos donde Taiwán posee datos, escenarios aplicables y competitividad.

El problema es que, en los dos días de anuncios de los Premios Nobel de octubre de 2024, ninguno provenía de la trayectoria de la «fabricación inteligente».

## Ansiedad: La brecha de software en el imperio del hardware

Detrás de las cifras deslumbrantes, el desarrollo de la IA en Taiwán enfrenta un problema estructural: un grave desequilibrio entre el hardware y el software.

Taiwán produce el 90 % de los servidores de IA del mundo y la mayoría de los chips de IA, pero su presencia es mínima en los eslabones «blandos», como el desarrollo de modelos de IA, los ecosistemas de datos y el software de plataforma. Ninguno de los veinte modelos de IA más importantes del mundo —incluyendo GPT, Claude, Gemini o LLaMA— proviene de Taiwán. Si comparamos esto con los trabajos premiados en los dos Premios Nobel de 2024, desde la red de Hopfield y la retropropagación (_backpropagation_) hasta AlphaFold, estas tres líneas de investigación están muy alejadas de la industria taiwanesa.

La razón es una nueva versión de un viejo problema. Cuando el salario anual de un ingeniero de TSMC puede superar los NT$2 millones, a las _startups_ de software les resulta difícil atraer al talento de élite. Empresas como Google, Microsoft y NVIDIA tienen centros de investigación en Taiwán, y sus salarios y beneficios generan un poderoso efecto de succión. La primera opción de un graduado en Ingeniería Informática de la Universidad Nacional de Taiwán suele ser una empresa extranjera o el departamento de TI de TSMC, en lugar de unirse a una _startup_ local de IA.

El desafío más fundamental son los datos. El valor de un modelo de IA proviene de sus datos de entrenamiento, y la cantidad de datos de alta calidad en chino tradicional es insignificante en comparación con el inglés o el chino simplificado. El volumen de texto producido por la población de 23 millones de personas de Taiwán es, por naturaleza, inferior al del mundo angloparlante o al de China continental. El proyecto TAIDE intenta resolver este problema, pero la desventaja en la escala de los datos es estructural.

La verdadera apuesta de la IA en Taiwán reside en las aplicaciones verticales en lugar de en los modelos fundacionales: en vez de enfrentarse directamente a OpenAI o Google en el terreno de los modelos generales, Taiwán ha optado por encontrar posiciones insustituibles en áreas como la IA aplicada a procesos de semiconductores, la IA para imágenes médicas, la IA de ciberseguridad y el procesamiento de lenguaje natural (NLP) en chino tradicional. En estos campos, Taiwán posee ventajas únicas en cuanto a datos y escenarios que son difíciles de replicar por otros.

## La elección de IA de una isla

En 2026, Taiwán se encuentra en una posición única: nunca ha sido tan indispensable en la cadena de suministro de hardware de IA, pero sigue estando en la periferia del ecosistema de software de IA.

Esto no es del todo malo. Históricamente, el modelo de éxito de Taiwán ha sido «no ser la marca, sino la marca detrás de las marcas». El modelo de fabricación por contrato puro que Morris Chang adoptó al fundar TSMC en 1987 permitió que esta se convirtiera en una de las diez empresas con mayor capitalización bursátil del mundo. Hoy, la misma lógica se repite en la industria de los servidores de IA: Foxconn no desarrolla modelos de IA, pero todos los modelos de IA del mundo se ejecutan en servidores ensamblados por Foxconn.

Sin embargo, las reglas del juego en la era de la IA podrían ser distintas. Cuando el centro de valor se desplaza del hardware hacia el software y los datos, el margen de beneficio de dedicarse únicamente a la fabricación por contrato se verá comprimido. Los dos premios Nobel otorgados en 2024 pertenecieron íntegramente a personas de la capa de software. Hopfield escribió modelos matemáticos, Hinton escribió algoritmos de entrenamiento y Hassabis escribió métodos de resolución biológica. Todo este trabajo se ejecuta en hardware fabricado en Taiwán, pero el premio no es para el hardware.

Taiwán necesita desarrollar capacidades de software y datos sobre la base de su hegemonía en el hardware: el hardware sigue siendo el chasis, y las nuevas capas de valor se superponen a él. TAIDE es un intento, CyCraft es un intento y Taiwan AI Labs es un intento. Su punto en común es que no buscan crear «la IA más grande del mundo», sino «la IA que mejor entiende a Taiwán».

Hace 42 años, cuando Hopfield escribió aquellas 12 páginas en Princeton, nadie sabía que se convertirían en la base matemática de los modelos de memoria humana actuales. Hace 50 años, cuando Anfinsen propuso la hipótesis del plegamiento de proteínas en su discurso del Nobel, nadie previó que habría que esperar hasta aquella tarde de 2020 para que un grupo de personas en Londres lo resolviera. La escala temporal de la investigación básica es más larga que cualquier edición de Computex.

Esa cena en el mercado nocturno de Ningxia representa la posición acumulada por Taiwán durante estos 42 años. Dónde estará la próxima batalla no es frente a un puesto de _o-a-chien_ (tortilla de ostra), sino en si Taiwán tiene el valor de permitir que un estudiante que hoy programa en una residencia de la Universidad Nacional de Taiwán pueda, dentro de veinte o treinta años, recibir un Nobel que pertenezca a esta isla.

---

**Lecturas adicionales**:

- [El ascenso de la nación insular de la IA: El marco de políticas de la inteligencia artificial en Taiwán](/es/technology/ai-development-in-taiwan) — Resumen del marco de políticas: el plan de acción de IA en dos fases, los cinco campos estratégicos y la Ley Básica de Inteligencia Artificial que se someterá a tercera lectura a finales de 2025.
- [Industria de la inteligencia artificial](/es/technology/artificial-intelligence-industry) — El lado empresarial: cómo sectores como la medicina, la fabricación y las finanzas integran la IA en sus operaciones.
- [Taiwan AI Labs](/es/technology/taiwan-ai-labs) — La trayectoria completa de Yi-Chin Du, desde PTT hasta AI Labs, y el modelo de nivel empresarial en chino tradicional, FedGPT.
- [TAIDE: 70 mil millones de parámetros frente a 175 mil millones, ¿por qué Taiwán debe desarrollar sus propios modelos de lenguaje?](/es/technology/taide) — La versión completa de la sección sobre TAIDE de este artículo: cómo se puso en marcha el proyecto, la evolución de las versiones del modelo y los dos muros de la capacidad de cómputo y los datos.
- [Taiwan AI School](/es/technology/taiwan-ai-academy) — Aquella llamada que no terminó y la academia militar de IA establecida con una recaudación privada de NT$180 millones por Chen Sheng-wei: la historia de formación de talento con más de diez mil alumnos en ocho años.
- [El día a día de la IA en Taiwán](/es/technology/taiwan-ai-in-daily-life) — Crónica de la entrada de la IA generativa en la vida cotidiana de Taiwán, desde pedir comida en un _convenience store_ hasta las observaciones de nivel de escenario sobre las revisiones por lotes de la Autoridad de Salud de Taiwán.
- [Empresa taiwanesa: TSMC](/es/economy/tsmc) — El líder mundial en la fabricación de obleas, el núcleo de la producción de chips de IA; desde el modelo de fabricación pura de Morris Chang hasta la historia del empaquetado avanzado.
- [Industria de los semiconductores](/es/technology/taiwan-semiconductor-industry) — Desde el diseño de circuitos integrados (IC) hasta el ensamblaje y prueba, el panorama completo del ecosistema de semiconductores de Taiwán.
- [Desarrollo de la industria de ciberseguridad en Taiwán](/es/technology/taiwan-cybersecurity-industry-development) — Cómo las presiones geopolíticas han dado lugar a una industria de ciberseguridad de IA de nivel Asia-Pacífico.

---

## Fuentes de las imágenes

Este artículo utiliza 4 imágenes de dominio público / con licencia CC, todas almacenadas en caché en `public/article-images/technology/` para evitar el hotlinking desde los servidores de origen:

- [Estructura tridimensional de la proteína CBLN1 por AlphaFold con codificación rainbow](https://commons.wikimedia.org/wiki/File:Estructura_tridimensional_de_la_prote%C3%AFna_CBLN1_per_AlphaFold_amb_codificaci%C3%B3_rainbow.png) — hero, estructura predicha por AlphaFold de la proteína CBLN1, con codificación de colores rainbow del extremo N al C. Foto: BQUB25-UPoch (trabajo propio, AlphaFold + PyMOL), 2025-11-15, CC BY 4.0.
- [Geoffrey E. Hinton, laureado con el Premio Nobel de Física 2024 (recorte 3x4)](<https://commons.wikimedia.org/wiki/File:Geoffrey%5FE.%5FHinton,%5F2024%5FNobel%5FPrize%5FLaureate%5Fin%5FPhysics%5F(3x4%5Fcropped).jpg>) — inline, retrato oficial de Hinton durante la Semana del Nobel 2024. Foto: Arthur Petron, 2024-12-08, CC BY-SA 4.0.
- [John J. Hopfield, laureado con el Premio Nobel de Física 2024 1 (recortada)](<https://commons.wikimedia.org/wiki/File:John_J._Hopfield,_2024_Nobel_Prize_Laureate_in_Physics_1_(cropped).jpg>) — inline, retrato oficial de Hopfield durante la Semana del Nobel 2024. Foto: Arthur Petron, 2024-12-08, CC BY-SA 4.0.
- [TSMC Fab 5](https://commons.wikimedia.org/wiki/File:TSMC_Fab_5.jpg) — inline, instalaciones de la planta Fab 5 de TSMC en Hsinchu, el lugar físico de la fabricación por contrato de chips de IA. Foto: Wikimedia Commons (caché existente).

---

## Referencias

[^1]: [Tom's Hardware: Leyendas de los semiconductores pasean por un mercado nocturno taiwanés](https://www.tomshardware.com/tech-industry/semiconductor-legends-take-a-stroll-in-a-taiwanese-night-market-nvidia-tsmc-mediatek-and-quanta-heads-seen-eating-dinner) — Reportaje del mercado nocturno Ningxia el 29 de mayo de 2024, que registra la escena de Jensen Huang, Morris Chang, Byron Lee y Li-Cheng Tsai cenando juntos.

[^2]: [Taiwan News: El CEO de Nvidia califica a Taiwán como 'uno de los países más importantes del mundo'](https://www.taiwannews.com.tw/news/5880054) — Declaraciones públicas de Jensen Huang durante su visita a Taiwán el 30 de mayo de 2024.

[^3]: [Wikipedia: Jensen Huang](https://en.wikipedia.org/wiki/Jensen_Huang) — Datos biográficos sobre Jensen Huang, nacido en Taipei en 1963, con infancia en Tainan e inmigración a los Estados Unidos a los nueve años.

[^4]: [Klover.ai: TSMC AI Fabricating Dominance](https://www.klover.ai/tsmc-ai-fabricating-dominance-chip-manufacturing-leadership-ai-era/) — Todas las GPU avanzadas de NVIDIA (series A100, H100 y Blackwell) son fabricadas por TSMC. Consulte, un análisis industrial que cubre la relación de fabricación de toda la serie de GPU de IA de NVIDIA.

[^5]: [SQ Magazine: Estadísticas de chips de IA 2025](https://sqmagazine.co.uk/ai-chip-statistics/) — Fuente de datos sobre la cuota de mercado del 72% en los ingresos de fabricación de obleas de TSMC en 2025; véase también el informe de Motley Fool del mismo periodo.

[^6]: [PatentPC: La explosión del mercado de chips de IA](https://patentpc.com/blog/the-ai-chip-market-explosion-key-stats-on-nvidia-amd-and-intels-ai-dominance) — Fuente de los datos sobre la cuota de mercado del 86% de las GPU de IA de NVIDIA.

[^7]: [Tech-Now: Taiwán lidera el cambio global hacia servidores de IA, superando a los iPhones en 2025](https://tech-now.io/en/blogs/taiwans-ai-server-revolution-how-foxconn-and-odms-redefined-global-tech-leadership-in-2025) — Datos sobre el 90% de los envíos mundiales de servidores de IA por parte de Foxconn, Quanta y Wistron.

[^8]: [DigiTimes: Foxconn, Wistron y Quanta mantendrán ingresos de billones de dólares en servidores de IA para 2026](https://www.digitimes.com/news/a20260109PD249/revenue-ai-server-foxconn-wistron-quanta.html) — Informe de datos sobre los ingresos anuales de estos tres ODM superando el billón, con los servidores de IA superando a la electrónica de consumo.

[^9]: [36Kr: ¿Quién se repartirá la capacidad de producción de CoWoS en 2026?](https://eu.36kr.com/en/p/3580962946874242) — Datos sobre la demanda de NVIDIA de 595,000 obleas CoWoS, lo que representa el 60% del mercado mundial.

[^10]: [NVIDIA Newsroom: Foxconn construye una fábrica de IA en asociación con Taiwán y NVIDIA](https://nvidianews.nvidia.com/news/foxconn-builds-ai-factory-in-partnership-with-taiwan-and-nvidia) — Proyecto de colaboración para una fábrica de IA de 100 MW en Kaohsiung; véase también el informe de CNBC sobre la capacidad de potencia de 100 MW.

[^11]: [Sitio web oficial de Taiwan AI Labs - Sobre nosotros](https://ailabs.tw/zh/關於我們/) — Introducción oficial sobre Yi-Chin Du, quien fundó PTT en la Universidad Nacional de Taiwán en 1995 y regresó a Taiwán en abril de 2017 para fundar Taiwan AI Labs.

[^12]: [TechNews: Talento de IA en Taiwán, ¿deberían irse o quedarse? Entrevista con el fundador de Taiwan AI Labs, Yi-Chin Du](https://finance.technews.tw/2025/08/18/taiwan-ai-labs-ethan/) — Transcripción de la entrevista y presentación de proyectos centrales como el aprendizaje federado para IA médica.

[^13]: [Ejecutivo Yuan: Perfeccionando la infraestructura de IA en Taiwán — Creación del motor de diálogo de IA confiable TAIDE](https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/582206fe-26fc-4184-b911-aa6e4569ff3e) — Explicación oficial sobre el lanzamiento del proyecto TAIDE en abril de 2023.

[^14]: [天下雜誌 (CommonWealth Magazine): «Prevenir la invasión cultural de la IA china» ¿Qué puede hacer TAIDE, el primer gran modelo de lenguaje en chino tradicional de Taiwán?](https://www.cw.com.tw/article/5129076) — Reportaje temático sobre TAIDE y la fuente del discurso sobre la identidad cultural de los LLM en chino tradicional.

[^15]: [Comunicado de prensa de la NSTC: Éxito de TAIDE en un año, colaboración público-privada para impulsar modelos de lenguaje de gran tamaño con características taiwanesas](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — Lanzamiento de la versión comercial TAIDE-LX-7B y la versión académica/investigación 13B en abril de 2024.

[^16]: [NSTC: Éxito de TAIDE en un año, colaboración público-privada para impulsar modelos de lenguaje de gran tamaño con características taiwanesas](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — Presentación de resultados el 3 de mayo de 2024; Llama 3-TAIDE-LX-8B-Chat-Alpha1 se completó cuatro días después del lanzamiento de Llama 3 y fue publicado el 29 de abril.

[^17]: [NSTC: Éxito de TAIDE en un año, colaboración público-privada para impulsar modelos de lenguaje de gran tamaño con características taiwanesas](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=ch) — Casos de uso enumerados en la presentación de resultados del 3 de mayo de 2024: el sistema de recuperación de conocimientos agrícolas de la Universidad de Chung Hsing "Shennong TAIDE", el chatbot "Taiyu-English" de la Universidad Nacional de Tainan para la enseñanza del taiwanés en estudiantes de primaria y secundaria, y el modelo de lenguaje grande TAIDE con interfaz de IA de voz en Tai Ke (dialecto de Tainan) de la Universidad de Tecnología de Yang Ming Chiao Tung.

[^18]: [CIO Taiwan: Recorrido por las empresas de ciberseguridad de Taiwán — Aoyee Intelligence](https://www.cio.com.tw/taiwanese-ahn-an-smart-technology/) — Detalles sobre cómo Aoyee Intelligence ha sido incluida siete veces en Gartner y ha superado tres veces las evaluaciones de MITRE ATT&CK.

[^19]: [Sitio web oficial de Aoyee Intelligence: ¡El rey de la ciberseguridad con IA debuta en el mercado de innovación! Aoyee Cyber sale a bolsa hoy](https://www.cycraft.com/news/taiwans-first-ai-cybersecurity-stock-20260205) — Comunicado de prensa sobre su debut en el mercado de innovación el 5 de febrero de 2026.

[^20]: [NSTC: Estrategia de investigación científica de IA](https://www.nstc.gov.tw/folksonomy/detail/dbf8da09-22be-4ef1-8294-8832fc6e8a26?l=ch) — Marco de políticas que incluye un presupuesto de NT$40,000 millones para la primera fase del Plan de Acción de IA de Taiwán y el establecimiento de TWCC.

[^21]: [Semiconductores y gran arena tecnológica, Chen Liang-ji: NT$16,000 millones para impulsar la IA en Taiwán — Vista Insight, 2017](https://www.gvm.com.tw/article/39819) — El Ministro de Ciencia y Tecnología, Chen Liang-ji, declaró 2017 como el año de la IA y propuso a mediados de agosto una estrategia de "pequeña nación, gran guerra" para la IA.

[^22]: [El Legislativo aprueba en tercera lectura la Ley Básica de Inteligencia Artificial, el NSTC será la autoridad competente — TechNews, 2025-12-23](https://technews.tw/2025/12/23/artificial-intelligence-basic-law/) — La "Ley Básica de Inteligencia Artificial" fue aprobada en tercera lectura por el Legislativo el 23 de diciembre de 2025, siendo el NSTC la autoridad central supervisora.

[^N1]: [Comunicado de prensa del Premio Nobel de Física 2024](https://www.nobelprize.org/prizes/physics/2024/press-release/) — Anuncio oficial de la Real Academia Sueca de Ciencias el 8 de octubre de 2024. Texto original: "The Royal Swedish Academy of Sciences has decided to award the Nobel Prize in Physics 2024 to John J. Hopfield and Geoffrey Hinton 'for foundational discoveries and inventions that enable machine learning with artificial neural networks.'" El premio es de 11 millones de coronas suecas, repartido entre los dos.

[^N2]: [Comunicado de prensa del Premio Nobel de Química 2024](https://www.nobelprize.org/prizes/chemistry/2024/press-release/) — Anuncio el 9 de octubre de 2024. El premio es de 11 millones de coronas suecas; David Baker recibe la mitad "por el diseño computacional de proteínas", mientras que Demis Hassabis y John Jumper comparten la otra mitad "por la predicción de la estructura de las proteínas".

[^N3]: [PNAS, 79(8), 2554-2558](https://www.pnas.org/doi/10.1073/pnas.79.8.2554) — Hopfield, J. J. (1982). "Neural networks and physical systems with emergent collective computational abilities."

[^N4]: [Nature, 323, 533-536](https://www.nature.com/articles/323533a0) — Rumelhart, D. E., Hinton, G. E., & Williams, R. J. (1986). "Learning representations by back-propagating errors."

[^N5]: [NeurIPS 2012 / NIPS Proceedings](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) — Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). "ImageNet Classification with Deep Convolutional Neural Networks."

[^N6]: [PanSci: Premio Nobel de Física 2024 — Hopfield y Hinton iniciaron la era del aprendizaje automático con redes neuronales artificiales](https://pansci.asia/archives/378242) — Socio de curación de contenido según el MOU 2026-05-05. Cubre el trasfondo de la propuesta de la Red de Hopfield, la analogía con el vidrio de espín, la acumulación de citas del artículo y la conexión matemática con el aprendizaje profundo contemporáneo.

[^N7]: [The Guardian: El ganador del Premio Nobel de Física 2024, John Hopfield, advierte sobre los peligros de la IA](https://www.theguardian.com/science/2024/oct/08/nobel-prize-physics-2024-john-hopfield-geoffrey-hinton-ai-machine-learning) — Reportaje de entrevista telefónica del Premio Nobel de Física 2024 el 08-10-2024; Hopfield y Hinton presentaron advertencias sobre los riesgos de la IA el mismo día.

[^N8]: [Wikipedia: Geoffrey Hinton](https://en.wikipedia.org/wiki/Geoffrey_Hinton) — Hinton nació en Wimbledon, Londres, el 6 de diciembre de 1947; se unió a Google en 2013 tras la adquisición de DNNresearch por parte de Google por 44 millones de dólares.

[^N9]: [BBC News: El 'padrino' de la IA, Geoffrey Hinton, advierte sobre los peligros al dejar Google](https://www.bbc.com/news/world-us-canada-65452940) — El 01-05-2023, tras dejar Google, Hinton expresó su preocupación por los riesgos de la IA a la BBC. La cita original fue: "Me fui para poder hablar de los peligros de la IA sin tener que considerar cómo esto afecta a Google", "una parte de mí ahora se arrepiente del trabajo de mi vida". Los detalles de la entrevista simultánea con el NYT también se citan en este informe.

[^N10]: [Nature: El científico de IA Geoffrey Hinton gana el Premio Nobel de Física](https://www.nature.com/articles/d41586-024-03213-8) — Detalles de Nature sobre la ceremonia de entrega del Premio Nobel de Física 2024 y una entrevista telefónica con Hinton.

[^N11]: [Wikipedia: Historia económica de Taiwán](https://en.wikipedia.org/wiki/Economic_history_of_Taiwan) — Datos del PIB de Taiwán en 1986; el Parque Científico de Hsinchu se fundó en diciembre de 1980.

[^N12]: [Science, 181(4096), 223-230](https://www.science.org/doi/10.1126/science.181.4096.223) — Anfinsen, C. B. (1973). "Principles that govern the folding of protein chains."

[^N13]: [Nature: 'Lo cambiará todo': La IA de DeepMind da un salto gigantesco en la resolución de estructuras proteicas](https://www.nature.com/articles/d41586-020-03348-4) — Informe sobre los resultados publicados por CASP14 el 30 de noviembre de 2020; la mediana del GDT de AlphaFold 2 fue de 92.4, y el organizador de CASP, John Moult, comentó que "en cierto sentido, el problema está resuelto".

[^N14]: [DeepMind: AlphaFold revela la estructura del universo proteico](https://www.deepmind.com/blog/alphafold-reveals-the-structure-of-the-protein-universe) — Anuncio del 28 de julio de 2022 indicando que la Base de Datos de Estructuras de Proteínas de AlphaFold cubre 1 millón de especies y aproximadamente 200 millones de estructuras proteicas.

[^N15]: [Abramson, J., Adler, J., Dunger, J. et al. (2024). Accurate structure prediction of biomolecular interactions with AlphaFold 3. Nature 630, 493-500](https://www.nature.com/articles/s41586-024-07487-w) — Publicación de AlphaFold 3 el 8 de mayo de 2024, extendiendo la predicción a complejos de proteínas con ADN / ARN / ligandos / iones.

[^N16]: [Wikipedia: Demis Hassabis](https://en.wikipedia.org/wiki/Demis_Hassabis) — Hassabis empezó a jugar al ajedrez a los 4 años; a los 17 (1994) desarrolló junto a Peter Molyneux "Theme Park"; fundó DeepMind en Londres en 2010, y Google la adquirió en 2014 por aproximadamente 400 millones de libras esterlinas.

[^N17]: [Centro de Investigación Genómica de Academia Sinica](https://www.genomics.sinica.edu.tw/) — Centro de investigación de estructuras proteicas de moléculas de azúcar establecido durante el mandato de la directora Weng Chi-hui (2006-2016).

[^N18]: [PanSci: Premio Nobel de Química 2024 — David Baker, Demis Hassabis y John Jumper resuelven el enigma del plegamiento de proteínas](https://pansci.asia/archives/378388) — Socio de Curación de Contenidos según MOU 2026-05-05. Cubre la controversia del Nobel de Química por AlphaFold y la discusión sobre los límites disciplinarios entre la biología estructural y la química computacional.

[^N19]: [PanSci: AlphaFold 3 predice la interacción entre proteínas y otras moléculas, elevando el desarrollo de fármacos](https://pansci.asia/archives/377917) — Socio de Curación de Contenidos según MOU 2026-05-05. Análisis del impacto de AlphaFold 3 en las etapas posteriores del desarrollo de fármacos e ingeniería enzimática.

[^N20]: [PanSci: El «cerebro artificial» OI desafía a la IA: ¿pueden los tejidos cerebrales en una placa de Petri reemplazar los chips de silicio?](https://pansci.asia/archives/366027) — Socio de curación de contenido según el MOU 2026-05-05. La investigación sobre cerebros artificiales del equipo de Thomas Hartung en Johns Hopkins como una dirección de computación alternativa fuera de la ruta de la IA.
