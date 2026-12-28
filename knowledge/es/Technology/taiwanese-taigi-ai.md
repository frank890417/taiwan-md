---
title: 'IA para el taiwanés: al transcribir la voz, la tasa de error ronda el 30 %'
description: 'En 2026, Breeze ASR 26 se entrenó con unas 10 000 horas de voz sintética y obtuvo un 30,13 % de error por caracteres en una prueba de sus desarrolladores, 0,57 puntos porcentuales menos que el sistema del Ministerio de Educación. Ese año, el Gobierno volvió a publicar el corpus de demostración de su modelo de cuatro lenguas tras aclarar de dónde procedían las grabaciones.'
date: 2026-12-18
category: 'Technology'
tags:
  [
    'Taigi',
    'Reconocimiento de voz',
    'Sintesis de voz',
    'Breeze ASR',
    'Taiwan Tongues',
    'Lenguas nacionales',
  ]
subcategory: '人工智慧'
author: '林思翰'
featured: false
lastVerified: 2026-12-24
lastHumanReview: false
readingTime: 7
curation: incubating
translatedFrom: 'Technology/台語AI.md'
sourceCommitSha: '2218542712'
sourceContentHash: 'sha256:a878c31a2f434c9b'
sourceBodyHash: 'sha256:71b29cfc23b33454'
translatedAt: '2026-12-27T13:39:56Z'
---

> **En 30 segundos:** En 2026, MediaTek y la Universidad Nacional Yang Ming Chiao Tung publicaron Breeze ASR 26, un modelo abierto de reconocimiento de voz para el taiwanés (_taigi_, una variedad del hokkien). El Ministerio de Asuntos Digitales también publicó un modelo abierto para mandarín, taiwanés, hakka e inglés. En la evaluación publicada por el propio equipo de Breeze, su tasa de error por caracteres (CER) fue del 30,13 %. El sistema de entrada del Ministerio de Educación obtuvo un 30,70 % y Gemini 3 Flash de Google, un 32,52 %. Las diferencias fueron pequeñas. La voz sintetizada puede sonar muy natural, pero en las pruebas de MediaTek su modelo solo pronunció correctamente en taiwanés el 59,2 % de los caracteres evaluados.

«¡Qué bonito es ese bolso! ¿Dónde lo compraste?». En el ejemplo original, la primera parte está en taiwanés e incluye la palabra _kha-bang_ (bolso). La pregunta final está en mandarín. MediaTek usó esa frase al presentar su modelo en febrero de 2026. Según la empresa, basta con abrir el micrófono en su cuenta oficial de LINE y decirla en voz alta para que el sistema la transcriba. La publicación reconoce que muchos de los principales modelos de reconocimiento de voz apenas entienden el taiwanés[^1].

## A partir de los 65 años, dos tercios usan principalmente el taiwanés. Entre los 6 y los 14, solo un 7,4 %

El censo de población y vivienda de 2020 preguntó a los habitantes qué lengua usaban principalmente. El 31,7 % respondió que el taiwanés y otro 54,3 % lo señaló como lengua secundaria. La diferencia entre generaciones es grande. Entre las personas de 65 años o más, el 65,9 % lo usaba como lengua principal, frente al 7,4 % entre quienes tenían de 6 a 14 años. Entre quienes usaban sobre todo el mandarín, el 35,2 % había aprendido primero el taiwanés en la infancia[^2].

El dictado por voz, los subtítulos y el doblaje forman parte de la vida cotidiana de los jóvenes. Cuando una máquina no entiende el taiwanés, la lengua pierde otro espacio de uso.

## Diez mil horas de taiwanés generadas por máquinas para entrenar a otras máquinas

Para entrenar un sistema de reconocimiento de voz se necesitan muchas grabaciones acompañadas de sus transcripciones, algo que escasea en taiwanés. El corpus de voz que el Ministerio de Educación puso a disposición bajo solicitud en 2024 contiene más de 26 000 frases escritas y 208 horas de audio. Desde noviembre de 2022, el ministerio encargó a la Universidad Nacional Yang Ming Chiao Tung un corpus más amplio, con una meta de 20 millones de caracteres escritos y 3000 horas de habla. Debía estar listo en octubre de 2026[^3]. En diciembre aún no se había encontrado un anuncio de finalización.

MediaTek Research y la universidad tomaron otro camino con Breeze ASR 26. A partir de Whisper, de OpenAI, entrenaron el modelo con unas 10 000 horas de voz sintética en taiwanés. Según MediaTek, ese audio se parece más a la conversación cotidiana que las grabaciones de lecturas en voz alta. Incluye variaciones en el ritmo y alternancia entre el mandarín y el taiwanés[^1]. El balance de la universidad al 21 de agosto de 2026 registró 12 564 descargas en Hugging Face durante el mes anterior. Ya lo usaban herramientas para aprender taiwanés y aplicaciones de reconocimiento de voz sin conexión[^4].

El método aporta volumen, pero queda por investigar qué variedades del taiwanés entiende mejor el sistema según las voces sintéticas con las que se lo entrenó. Los autores del estudio observaron que varios sistemas tropezaron con las mismas grabaciones y sugirieron que el acento o los nombres propios podrían explicarlo[^5].

## 30,13 % frente a 30,70 %: las pruebas las eligió el propio equipo desarrollador

El resultado más citado es una tasa de error por caracteres del 30,13 %, la más baja entre los cinco sistemas evaluados. La cifra procede de Breeze Taigi, una prueba cuyos autores investigan en MediaTek Research y en la Universidad Nacional Yang Ming Chiao Tung, las mismas instituciones que desarrollaron el modelo[^4][^5]. Las muestras y el método de puntuación son públicos, por lo que otros equipos pueden repetir la prueba. La clasificación citada sigue siendo la que publicó el propio equipo desarrollador.

| Sistema evaluado                                           | Tasa media de error por caracteres |
| ---------------------------------------------------------- | ---------------------------------- |
| Breeze ASR 26                                              | 30,13 %                            |
| Sistema de entrada de taiwanés del Ministerio de Educación | 30,70 %                            |
| Yating Transcription                                       | 32,11 %                            |
| Gemini 3 Flash                                             | 32,52 %                            |
| Breeze ASR 25                                              | 49,99 %                            |

Solo 0,57 puntos porcentuales separaron al primero del segundo. La prueba se basó en 30 grabaciones, todas de anuncios de servicio público del Yuan Ejecutivo y de unos 30 segundos cada una[^5]. Con una muestra tan pequeña, no se puede concluir que un sistema gane de forma constante.

También importa cómo se calculó la puntuación. Las transcripciones de referencia estaban escritas en caracteres chinos en mandarín. El sistema del ministerio y Gemini daban su resultado original en la ortografía del taiwanés, así que hubo que pasarlo al mandarín para compararlo. El estudio señala que ni siquiera un sistema que transcribiera el taiwanés a la perfección obtendría necesariamente un error del 0 % en esa prueba[^5]. Por eso, el comunicado de la universidad advierte que el 30,13 % no se puede convertir en un 69,87 % de aciertos ni comparar directamente con el resultado de otro conjunto de datos[^4].

La dificultad de puntuar remite a cómo se escribe el taiwanés. Una misma frase puede escribirse con caracteres propios del taiwanés, transcribirse en alfabeto latino o traducirse al mandarín. Quien necesita subtítulos quizá los prefiera en mandarín, mientras que quien estudia la escritura del taiwanés quiere ver la expresión original. La forma que entrega el sistema determina a quién le sirve mejor.

## Suena como una persona, pero solo pronuncia bien en taiwanés el 59,2 %

La síntesis de voz avanza de otra manera. BreezyVoice 26, el modelo de MediaTek, obtuvo la nota máxima de 5 sobre 5 en naturalidad en una evaluación humana. Ese fue el resultado que la empresa destacó en su presentación en chino[^1]. El mismo estudio publicó otra medida: el sistema solo pronunció correctamente en taiwanés el 59,2 % de los caracteres que debía pronunciar en esa lengua. Los dos sistemas de comparación lograron un 78,8 % y un 89,8 %. Los autores observaron que el modelo recurría con frecuencia a la pronunciación del mandarín al encontrarse con nombres propios o términos técnicos[^5].

Un estudiante que lo use para practicar puede tener dificultades para detectar una pronunciación incorrecta, porque también suena natural. El propio equipo desarrollador hizo esta evaluación con solo 20 fragmentos de texto y cinco evaluadores.

También hay productos comerciales. En la plataforma de doblaje VoAI, la empresa taiwanesa IQ Technology ofrece Mosa, un modelo de taiwanés en fase beta. El usuario puede pegar un guion en mandarín y obtener una locución en taiwanés[^6].

## Los internautas identificaron el origen del corpus de demostración del Gobierno

Taiwan Tongues ASR CE es un proyecto abierto de reconocimiento de voz de la Administración de Industrias Digitales, dependiente del Ministerio de Asuntos Digitales. Admite mandarín, taiwanés, hakka e inglés. Los desarrolladores pueden usarlo directamente o ajustarlo a sus necesidades[^7]. A principios de diciembre de 2026, unos internautas inspeccionaron los datos del proyecto en Hugging Face y vieron que las rutas de archivo conservaban el nombre de Common Voice, el corpus abierto de Mozilla. Entre los datos etiquetados como chino de Taiwán, encontraron además grabaciones etiquetadas como chino de China continental. Poco después se suspendió el acceso al conjunto de datos cuestionado[^8].

El 4 de diciembre, la administración confirmó que los corpus de demostración en mandarín, taiwanés e inglés procedían de Common Voice 22.0, mientras que el de hakka lo había sintetizado el propio proyecto. Según el organismo, esos datos solo servían para que los desarrolladores probaran el flujo de trabajo. No se habían utilizado para entrenar los modelos. Al día siguiente, los corpus volvieron a publicarse con la procedencia indicada, sin los audios etiquetados como chino de China continental y con licencia CC0[^9].

Common Voice ya utilizaba CC0, que no exige atribución[^8]. El problema era la falta de claridad en la comunicación del Gobierno. Como señaló iThome, el organismo todavía no había revelado qué corpus se usaron para entrenar los modelos de las cuatro lenguas ni cuál era su volumen[^9].

## La próxima ronda de grabaciones está prevista para 2027

La Ley de Desarrollo de las Lenguas Nacionales, en vigor desde 2019, reconoce como lenguas nacionales las lenguas naturales de los grupos históricos de Taiwán y la lengua de señas taiwanesa. Posteriormente, el Yuan Ejecutivo aprobó destinar 32 400 millones de dólares taiwaneses al plan de 2022 a 2026, que incluye la creación de corpus. Según la página del Ejecutivo, el taiwanés cuenta con 5,16 millones de caracteres de texto y 750 horas de habla. Para el hakka se enumeran 6,45 millones de caracteres de texto y 660 000 caracteres de corpus oral. Para las lenguas indígenas, el total es de 1295 registros[^10]. Las unidades no permiten ordenar directamente las lenguas por volumen, pero las cifras muestran puntos de partida distintos.

La controversia sobre el corpus de demostración impulsó una nueva iniciativa. El 6 de diciembre, la comunidad de Mozilla en Taiwán dijo que había alcanzado un acuerdo preliminar con la Open Source Foundation Taiwan y el equipo del proyecto. El plan para 2027 es incorporar más voces de Taiwán a Common Voice, incluidas nueve lenguas indígenas, entre ellas el amis, el saisiyat y el thao, y seis variedades de hakka[^9].

Esta vez serán voces de personas. Y cuando vuelvan a ponerle al sistema la frase del bolso, quizá pueda elegir las preguntas alguien que no haya participado en su desarrollo.

_Declaración de intereses: el autor presentó VoAI en su blog personal e incluyó un enlace de recomendación en esa entrada. Este artículo no cita dicha entrada._

## Lecturas relacionadas

- [Diversidad lingüística y cultura de las lenguas maternas](/es/culture/linguistic-diversity-and-mother-tongue-culture/) — Cómo pierden hablantes el taiwanés, el hakka y las lenguas indígenas, y quién trabaja para recuperarlas.
- [TAIDE](/es/technology/taide/) — Un gran modelo lingüístico entrenado en Taiwán que trabaja con texto.
- [El espíritu del código abierto en Taiwán](/es/technology/taiwan-open-source-spirit/) — Por qué alguien se puso a revisar las rutas de los archivos de un conjunto de datos del Gobierno.

## Referencias

[^1]: [MediaTek: presentación de MediaTek Research Breeze 3 para entender y hablar taiwanés](https://www.mediatek.com/zh-tw/tek-talk-blogs/mediatek-research-breeze-3?hs_amp=true) — Publicación oficial del 26 de febrero de 2026. Pone ejemplos y describe el entrenamiento y la evaluación de naturalidad desde la perspectiva del equipo desarrollador.

[^2]: [NCCU UONLINE NEWS: las clases particulares de taiwanés y los límites de la política lingüística](https://unews.nccu.edu.tw/unews/taiwanese-tutor-mothertongue/) — Reportaje de abril de 2026 que cita las cifras de uso por edad del censo de población y vivienda de 2020.

[^3]: [Ministerio de Educación: lanzamiento del sistema de consulta del corpus de taiwanés](https://www.moe.gov.tw/News_Content.aspx?n=9E7AC85F1954DDA8&s=2BF92E180FD68C1A) — Comunicado de 2024 que detalla el volumen del corpus disponible bajo solicitud, los objetivos de la ampliación y su fecha prevista de finalización.

[^4]: [Universidad Nacional Yang Ming Chiao Tung: Breeze-ASR-26 y el reconocimiento de voz en taiwanés](https://iais.nycu.edu.tw/news_detail210.html) — Comunicado universitario publicado el 7 de septiembre de 2026, con datos verificados al 21 de agosto. Indica la colaboración con MediaTek Research, las descargas y los límites de la evaluación.

[^5]: [Breeze Taigi: Benchmarks and Models for Taiwanese Hokkien Speech Recognition and Synthesis](https://arxiv.org/pdf/2603.19259) — Estudio de la Universidad Nacional Yang Ming Chiao Tung y MediaTek Research presentado en arXiv en febrero de 2026. Describe de dónde salieron las muestras, el método de puntuación y los resultados de reconocimiento y síntesis.

[^6]: [VoAI: sitio oficial](https://go.voai.ai/) — Página de IQ Technology que describe las funciones de su modelo Mosa en taiwanés, en fase beta.

[^7]: [Proyecto Taiwan Tongues ASR CE](https://github.com/adi-gov-tw/Taiwan-Tongues-ASR-CE) — Código y documentación de la Administración de Industrias Digitales en GitHub, con las lenguas compatibles, el origen de los corpus y sus licencias.

[^8]: [iThome: cuestionan el uso de Common Voice y la presencia de audios de chino continental](https://www.ithome.com.tw/news/181028) — Reportaje de diciembre de 2026 sobre las rutas de archivo, las etiquetas de idioma y las dudas por las licencias.

[^9]: [iThome: la Administración de Industrias Digitales aclara el origen de los datos y los publica con CC0](https://www.ithome.com.tw/news/181049) — Recoge los comunicados del 4 al 6 de diciembre, la reedición del conjunto de datos y la respuesta de la comunidad de Mozilla en Taiwán.

[^10]: [Yuan Ejecutivo: plan integral de desarrollo de las lenguas nacionales](https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/b6cf529e-a421-4f8d-9541-b7b0ef63f9cb) — Página oficial que enumera el presupuesto quinquenal y los avances en los corpus de distintas lenguas.
