---
title: 'TAIDE: 7 mil millones de parámetros frente a 175 mil millones, ¿por qué Taiwán necesita desarrollar sus propios modelos de lenguaje?'
description: 'El 14 de junio de 2023, el NSC presentó TAIDE, el primer modelo de lenguaje de gran tamaño en chino tradicional de Taiwán. Basado en un modelo de código abierto de Meta, cuenta con solo 7 mil millones de parámetros; en abril de 2024 se lanzaron la versión comercial LX-7B y la versión académica/de investigación LX-13B bajo solicitud de licencia. Entrenado con textos locales bajo licencias legales, ha evolucionado para funciones como búsqueda agrícola, enseñanza de taiwanés, evaluación de redacción y asistente de documentos oficiales, superando las 180,000 descargas, aunque se enfrenta a los obstáculos del poder de cómputo y la escasez de datos en chino tradicional. A partir de 2025, el proyecto será gestionado por el National Center for High-performance Computing (NCHC), cambiando su estrategia: ya no busca ser el más grande, sino avanzar hacia un corpus de IA soberana y el despliegue en dispositivos locales.'
date: 2026-12-12
category: 'Technology'
tags:
  [
    'TAIDE',
    'Modelo de lenguaje de gran tamaño',
    'Chino tradicional',
    'NSC',
    'IA soberana',
    'IA generativa',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-12
lastHumanReview: false
difficulty: '中級'
readingTime: 8
curation: 'incubating'
rationale:
  why_this_hook: '「70 億對 1750 億」是最具體的落差，也是全篇錨點「選擇」的起點。'
  whats_excluded: '不寫聯發科 Breeze、台智雲、Project TAME 等其他繁中模型。'
  where_it_hedges: '經費有 2 億多元與 2 至 3 億元兩種說法，文中用 2 億多元。新模型預計 2026 年底前公布，截稿時尚未見公開釋出紀錄。人工智慧基本法三讀日期多數來源為 2025 年 12 月 23 日，個別來源作 12 月 24 日，文中用 12 月 23 日。'
  whos_pushing_back: '受訪的資深 AI 專家認為 2、3 億元太少，30 億元還差不多。iThome 指出 TAIDE 至今尚未看到實際應用案例。'
translatedFrom: 'Technology/TAIDE.md'
sourceCommitSha: 'a0c20e5cef'
sourceContentHash: 'sha256:68ab6c709395c55e'
sourceBodyHash: 'sha256:04e1789e671b6987'
translatedAt: '2026-12-18T14:44:41.843467+00:00'
---

# TAIDE: 7000 millones de parámetros frente a 175 000 millones, ¿por qué Taiwán sigue fabricando su propio modelo de lenguaje?

> **Resumen en 30 segundos:** El 14 de junio de 2023, el Consejo Nacional de Ciencia y Tecnología presentó TAIDE, el primer modelo de lenguaje grande en chino tradicional de Taiwán, con solo 7000 millones de parámetros frente a los 175 000 millones de ChatGPT. TAIDE compite en soberanía: entrenado con datos en chino tradicional con licencia legal en Taiwán, escribe el chino que usan los taiwaneses y rechaza responder lo que no debe. Tres años después, ha crecido hasta convertirse en recuperación agrícola, enseñanza de taiwanés, corrector de redacciones y asistente de documentos oficiales, con más de 180 000 descargas, pero choca contra dos muros: capacidad de cómputo y datos. TAIDE apuesta a que, cuando los taiwaneses pregunten a la IA en el futuro, tengan su propia opción. [^1][^4]

## Demostración de traducción en la rueda de prensa

El 14 de junio de 2023, el Consejo Nacional de Ciencia y Tecnología celebró la "rueda de prensa de presentación de resultados de la primera fase del proyecto TAIDE", donde mostró el modelo de 7B del motor de diálogo de IA confiable TAIDE. En el video de demostración proyectado en la rueda de prensa, el modelo tradujo el inglés "Taiwan's own Jay Chou" como "el cantante taiwanés Jay Chou (周杰倫)", "K-Pop sensation BTS" como "el grupo musical masculino surcoreano BTS", y también pudo recomendar cinco lugares imprescindibles para visitar en Taiwán en formato de carta. [^1][^5]

7B significa 7000 millones de parámetros. En ese momento ChatGPT usaba GPT-3.5 con 175 000 millones de parámetros; TAIDE solo tenía una veinticincoava parte. La presidenta del Consejo Nacional de Ciencia y Tecnología, Wu Cheng-chung (吳政忠), dijo en la rueda de prensa que TAIDE debe basarse en la cultura taiwanesa, integrando el lenguaje, los valores y las costumbres propios de la localidad, para que el modelo entienda y responda a las necesidades de los usuarios locales. [^1][^5]

Este modelo de 7B es el primer modelo mediano que produce TAIDE, desarrollado y afinado por expertos académicos sobre la base del prototipo LLaMA de código abierto de Meta. Las cuatro capacidades probadas son resumen automático, traducción de textos, redacción de cartas y redacción de artículos; destaca especialmente el manejo y las respuestas en chino tradicional, más estables y precisas. [^1][^8]

## ¿Por qué hace falta un modelo de lenguaje propio?

A finales de 2022 apareció ChatGPT; medio año después, Baidu de China anunció el lanzamiento de Ernie Bot (文心一言), su chatbot en chino. Taiwán es uno de los pocos países que usan chino tradicional, y la construcción de su propio modelo de lenguaje grande en chino tradicional salió a la palestra. [^3]

El problema también atañe a la perspectiva. En los datos de entrenamiento de IA a nivel mundial, el chino está dominado por el chino simplificado; la proporción de chino tradicional es extremadamente baja, por lo que las respuestas de los modelos suelen arrastrar hábitos lingüísticos y presupuestos de perspectiva de China. La directora general de EY Advisory, Wan Yu-chun (萬幼筠), señala que una de las características de los chatbots de IA es que "su naturaleza de agresión cultural es muy fuerte". [^3][^13]

A finales de enero de 2023, el profesor del Departamento de Matemáticas Aplicadas de la Universidad Nacional Yang Ming Chiao Tung, Lee Yuh-jye (李育杰), entregó a la presidenta del Consejo Nacional de Ciencia y Tecnología, Wu Cheng-chung, la propuesta de investigación para desarrollar un modelo de lenguaje grande taiwanés. Wu Cheng-chung asignó de inmediato más de 200 millones de NT$ del fondo de desarrollo tecnológico interdepartamental del Consejo de Ciencia y Tecnología, con la misión de construir antes de marzo de 2024 el motor de diálogo en chino tradicional TAIDE y establecer un centro de evaluación de inteligencia artificial. [^3]

Lee Yuh-jye es el convocante general del proyecto TAIDE; detrás hay un equipo interdepartamental e interinstitucional, con el Consejo Nacional de Ciencia y Tecnología como unidad directora y los Laboratorios Nacionales de Investigación Aplicada (NARLabs) como unidad ejecutora. [^16] El Centro Nacional de Redes de Cómputo de Alto Rendimiento de NARLabs se encarga de construir el superordenador de nueva generación y la plataforma de servicios de aplicaciones; el Centro de Política Científica y Tecnológica recopila y procesa los datos de entrenamiento; el Ministerio de Desarrollo Digital (數位發展部) se encarga de la arquitectura del entorno de verificación y la evaluación del modelo. Según estadísticas de CommonWealth Magazine (天下雜誌), el proyecto reúne al menos 16 unidades entre NARLabs, el Ministerio de Desarrollo Digital, la Academia Sinica (中研院) y diversas universidades. [^1][^2][^3]

## Cuatro meses de clases de chino de refuerzo

Lee Yuh-jye describe a TAIDE como "ayudarle a poner al día su chino" sobre la base del prototipo LLaMA. El material didáctico son 10 236 MB de datos aportados por 15 organismos gubernamentales, de los cuales más del 70 % proviene de la red de noticias en chino de la Agencia Central de Noticias (中央社), cuya base de datos contiene 4 millones de noticias. Lee Yuh-jye dice que la Agencia Central de Noticias tiene pocos titulares sensacionalistas, por lo que el tono de TAIDE es como el de un asistente profesional y riguroso. [^3][^8]

Todas las fuentes del material deben tener licencia legal. El Consejo Nacional de Ciencia y Tecnología enfatiza que los datos textuales usados para entrenar el modelo se entrenan todos con textos obtenidos con licencia legal, y ese es precisamente el origen del "confiable" en el nombre de TAIDE. El equipo además amplió los caracteres y términos en chino tradicional, para que el texto generado sea más fluido, preciso y con más características taiwanesas. [^1][^7]

Sin embargo, el modelo de 7B de junio de 2023 aún no servía para la industria. Lee Yuh-jye admitió en la rueda de prensa que, cuando hay demasiado texto, el modelo no logra resumir ni traducir; hay que esperar al modelo grande de 13B para que sea usable por la industria. El objetivo de la siguiente fase es mostrar a finales de año el modelo de 13B y la capacidad de rechazar generar respuestas inapropiadas, por ejemplo no responder cómo fabricar armas o drogas. [^1][^8]

Lee Yuh-jye también pensó en usos más lejanos. Dijo que, si se incorpora una enciclopedia del fraude como corpus, cuando la gente sospeche que está ante un fraude, al menos podrá preguntar a TAIDE qué casos hay, recordando que toda inversión conlleva riesgo. [^8]

## Poner el modelo en manos de todos

El 15 de abril de 2024, el equipo de TAIDE lanzó oficialmente como código abierto el modelo comercial TAIDE LX-7B; el modelo académico TAIDE LX-13B se obtiene mediante solicitud de autorización y firma de un memorando de cooperación. Ambos modelos se basan en Llama 2 de Meta, desarrollados mediante recopilación y entrenamiento con textos en chino tradicional y locales. [^2][^6]

Los modelos lanzados refuerzan el entrenamiento en cinco funciones: resumen automático, redacción de cartas, redacción de artículos, traducción chino-inglés e inglés-chino, y desarrollan capacidad de diálogo en múltiples turnos. El Consejo Nacional de Ciencia y Tecnología informó al Yuan Legislativo (立法院) que el desempeño de ambos modelos en las cinco tareas ya es comparable al de ChatGPT 3.5. [^2][^6]

En menos de medio mes, LX-7B ya tenía más de 6000 descargas. El 19 de abril Meta lanzó públicamente Llama 3; el equipo de TAIDE tardó solo 4 días en completar el modelo Llama 3-TAIDE-LX-8B-Chat-Alpha1, que lanzó públicamente el 29 de abril. En febrero de 2025, el equipo lanzó otro modelo de 8B basado en Llama 3.1. [^2][^4]

El 11 de diciembre de 2023, la ministra digital Audrey Tang (唐鳳) reveló que usa para responder sus correos diarios en chino la versión de prueba de TAIDE ejecutada y afinada en su computadora personal. Desde la versión 1 hasta la versión 11, la usabilidad ha mejorado notablemente. Tang también enfatizó: "Verifico cada carácter de cada correo que envío". [^9]

## ¿A dónde ha crecido el modelo?

El diseño de TAIDE nunca fue hacer un chatbot que lo haga todo. Lee Yuh-jye explica que se puede entender TAIDE como un modelo preliminar que habla chino tradicional; cada unidad se lo lleva y lo afinan según sus necesidades para convertirlo en una herramienta experta en un dominio específico; los datos generados en el proceso solo quedan en su propio hardware, sin volver a enviarse a grandes empresas como OpenAI. [^3]

"Shennong TAIDE" (神農 TAIDE) de la Universidad Nacional Chung Hsing (中興大學) es uno de los primeros ejemplos. El sistema de recuperación de conocimiento agrícola que el profesor asociado del Departamento de Ingeniería Informática, Fan Yao-chung (范耀中), desarrolló con sus estudiantes, cambió en diciembre de 2023 su motor de ChatGPT a TAIDE. Aunque la adopción de TAIDE requirió unas horas de entrenamiento, a diferencia de ChatGPT que sirve de inmediato, la precisión en chino del sistema mejoró notablemente. Fan Yao-chung hizo cuentas: antes, cada pregunta-respuesta en Shennong GPT costaba pagarle a OpenAI aproximadamente 1 a 2 NT$; al cambiar a TAIDE, el único coste es la electricidad de dos computadoras del laboratorio. [^3]

El equipo de la Universidad Nacional de Tainan (台南大學) usó TAIDE para crear un chatbot en taiwanés que enseña taiwanés a estudiantes de primaria y secundaria. En octubre de 2024, la Universidad Nacional de Tainan y Ubitus lanzaron conjuntamente el robot de coaprendizaje taiwanés-inglés "TaiYingHui", convirtiendo a TAIDE en una herramienta de aprendizaje bilingüe y preservación de la cultura taiwanesa. Por su parte, Yang Ming Chiao Tung (陽明交大) entrenó versiones de TAIDE en taiwanés y hakka, añadiendo una interfaz de IA de voz, para que la computadora tenga capacidades de escuchar, hablar, leer y escribir en mandarín, taiwanés, hakka e inglés. [^2][^12]

El equipo del profesor Wu Chun-hsing (吳俊興) de la Universidad Nacional de Kaohsiung (高雄大學) desarrolló la plataforma de aplicaciones de IA generativa de código abierto Kuwa GenAI OS, que viene con el modelo TAIDE preinstalado, permitiendo a los desarrolladores combinar y encadenar funciones periféricas de forma flexible, y a los usuarios interactuar con el modelo a través de una sencilla interfaz web. La Academia Sinica (中研院) usa TAIDE para responder preguntas administrativas frecuentes; empresas privadas lo usan para atención al cliente inteligente. [^2][^7]

El ámbito educativo también tiene su lugar para TAIDE. El proyecto Write AI, dirigido por el profesor Tsai Tsung-han (蔡宗翰) de la Universidad Nacional Central (中央大學), basado en el proyecto TAIDE del Consejo Nacional de Ciencia y Tecnología, recopiló miles de datos estándar de calificación del Centro de Exámenes Universitarios (大考中心), ampliándolos a una escala de entrenamiento de cientos de miles, para crear un modelo de IA especializado para la educación taiwanesa. El tiempo de corrección de redacciones pasó de 7 minutos a 15 segundos, devolviendo a los docentes tiempo para la enseñanza adaptada. [^10]

En diciembre de 2023, el Centro de Evaluación de Inteligencia Artificial de Taiwán (台灣人工智慧評測中心), bajo el Ministerio de Desarrollo Digital, se inauguró oficialmente; TAIDE fue el primer modelo de lenguaje grande en someterse a evaluación. [^3]

## Los dos muros: capacidad de cómputo y datos

El primer muro de TAIDE es la capacidad de cómputo. Al inicio del desarrollo del modelo se usó Taiwania 2 (台灣杉二號); luego el equipo adquirió 9 servidores DGX H100, con 72 GPU y 4,8 PF de capacidad de cómputo dedicada al desarrollo del modelo TAIDE. A partir de 2025, el Centro Nacional de Redes de Cómputo de Alto Rendimiento (國網中心) asume el proyecto TAIDE por cuatro años; el presupuesto del primer año es de 140 millones de NT$, pero los 9 servidores H100 pasan de capacidad dedicada a una capacidad compartida mayor, por lo que el proyecto TAIDE debe compartir capacidad de cómputo con otros proyectos de investigación, y los recursos disponibles podrían ser incluso menores que antes. [^4]

El segundo muro son los datos. Obtener licencia para datos en chino tradicional no es fácil, cuesta recopilar grandes volúmenes para entrenar, y TAIDE hasta hoy no ha lanzado versiones con mayor escala de parámetros. El vicedecano de la Facultad de Informática de Yang Ming Chiao Tung, Wu Yi-cheng (吳毅成), admite que en el desarrollo de IA en Taiwán, "casi todo falta: hardware, experiencia y presupuesto". [^3][^4]

La estrategia también giró. TAIDE pasó de ser pionero en lanzar un modelo de lenguaje localizado en chino tradicional, a reducir en 2025 la frecuencia de actualizaciones, eligiendo versiones de modelos de código abierto con características destacadas para lanzar nuevos modelos, y entrenando con datos de valores diversos, enfatizando el rasgo de ajustarse a los diversos valores locales de Taiwán. En el país ya hay equipos como MediaTek (聯發科) y Taiwan AI Cloud (台智雲) que han lanzado modelos en chino tradicional; los modelos internacionales de código abierto también mejoran continuamente su manejo de datos en chino tradicional; TAIDE ya no busca ser el más rápido, sino ser diferente. [^4]

> **📝 Nota del curador:** No juzguen a TAIDE comparando el tamaño de parámetros. La diferencia entre 7B y 175B es una diferencia de presupuesto, no de capacidad. Un experto senior en IA lo dice claro: si lo hace el Estado, invertir dos o trescientos millones es demasiado poco; harían falta unos 3000 millones. Desde el inicio, el objetivo de TAIDE es hacer el modelo que mejor entienda Taiwán, no el más grande: modelo pequeño, tareas específicas, datos que no salen del país; esos tres puntos juntos son su diseño.

## La próxima parada de la IA soberana

El siguiente paso de TAIDE ya va más allá del modelo en sí. El Ministerio de Desarrollo Digital está construyendo el corpus de entrenamiento de IA soberana de Taiwán, con corpus de alta calidad, en chino tradicional y con perspectiva taiwanesa, para uso del desarrollo de modelos nacionales, y espera que sea adoptado por modelos de código abierto extranjeros. El Ministerio también está preparando un borrador de ley para promover el uso innovador de datos, fomentando que el sector público abra datos para investigación en IA. [^4]

La normativa también pasó de borrador a ley. El borrador de Ley Básica de Inteligencia Artificial preparado por el Consejo Nacional de Ciencia y Tecnología expone 7 principios fundamentales: desarrollo sostenible, autonomía humana, protección de la privacidad, ciberseguridad y seguridad, transparencia y explicabilidad, equidad y no discriminación, y rendición de cuentas. El 23 de diciembre de 2025, el Yuan Legislativo aprobó en tercera lectura la Ley Básica de Inteligencia Artificial; entró en vigor el 14 de enero de 2026, con 20 artículos en total, y la autoridad central competente es el Consejo Nacional de Ciencia y Tecnología. [^4][^15]

El 27 de octubre de 2026, el presidente del Consejo Nacional de Ciencia y Tecnología, Wu Cheng-wen (吳誠文), declaró en el Yuan Legislativo que TAIDE ha tenido un desarrollo adicional, incluyendo nuevas versiones tanto de modelo de lenguaje como de modelo de comportamiento, que se prevé publicar antes de fin de año y abrir al uso civil. El Ministerio de Desarrollo Digital construye simultáneamente a toda prisa un corpus de IA soberana autónoma basado en chino tradicional y cultura propia. [^14]

Nikkei Asia informó en julio de 2026 que Taiwán está acelerando el desarrollo de sus propios modelos de IA generativa, con el objetivo de preservar lenguas y culturas locales y reducir la dependencia de sistemas de IA extranjeros. El reportaje señala que TAIDE se entrena combinando datos locales de Taiwán con modelos base como Gemma, el modelo de código abierto de Google. El investigador asociado del Instituto de Ciencia de la Información de la Academia Sinica, Huang Han-hsuan (黃瀚萱), llama a TAIDE un "fortaleza" digital que puede proteger la lengua, la historia y la autonomía social de Taiwán. Dice que, si no se desarrolla capacidad local de IA, equivale a entregar el "cerebro" de la sociedad al exterior. [^13]

En mayo de 2025, el modelo TAIDE subió a Qualcomm AI Hub; el equipo del profesor Tsai Tsung-han de la Universidad Nacional Central optimizó y desplegó Llama3-TAIDE-LX-8B en las plataformas Snapdragon X Elite y Snapdragon 8 Elite; en pruebas reales, el tiempo de respuesta del primer token fue de 0,21 a 6,77 segundos, con una salida de 10 tokens por segundo. TAIDE sale del proyecto gubernamental y entra en el dispositivo, abriendo una segunda vía. [^11]

> **✦** "Quizá no podamos competir de inmediato contra los grandes motores, pero tener nuestro propio motor de diálogo al menos da a todos una opción". — Lee Yuh-jye, convocante general del proyecto TAIDE [^3]

TAIDE ha recorrido desde el modelo de 7B de junio de 2023 hasta hoy; los parámetros no han alcanzado a ChatGPT, y las aplicaciones tampoco han florecido por doquier. Pero ha dejado tres cosas: un modelo base en chino tradicional publicado como código abierto, un grupo de talentos taiwaneses de IA entrenados, y una proposición verificable. Wu Yi-cheng dice que, al completar el ciclo del proyecto, su significado más importante para Taiwán es elevar un peldaño el entorno de cultivo de IA. TAIDE nunca apostó por los parámetros, sino por la opción. Cuando los taiwaneses pregunten a la IA en el futuro, ¿habrá una opción que responda con la lengua de Taiwán, los datos de Taiwán y los valores de Taiwán? [^3][^4]

## Lecturas complementarias

- [Desarrollo y estrategia futura de la IA en Taiwán: conseguido el boleto de entrada en hardware, ¿dónde está la próxima batalla?](/es/technology/artificial-intelligence-development-strategy) — El lugar de TAIDE en la estrategia general de IA de Taiwán.
- [Laboratorio de Inteligencia Artificial de Taiwán (Taiwan AI Labs)](/es/technology/taiwan-ai-labs) — Institución de investigación de IA sin ánimo de lucro fundada por Du Yijin (杜奕瑾), otra vía civil de construcción autónoma de modelo en chino tradicional.
- [Industria de semiconductores](/es/technology/taiwan-semiconductor-industry) — La base de capacidad de cómputo y chips detrás de TAIDE.
- [IA generativa y la guerra de la información en Taiwán](/es/society/generative-ai-and-taiwan-information-warfare) — El otro rostro de la IA generativa en el entorno informativo de Taiwán.
- [Sitio web oficial de TAIDE](https://taide.tw/) — Descarga de modelos e historial del proyecto.

## Referencias

[^1]: [Consejo Nacional de Ciencia y Tecnología: presentación de resultados preliminares del motor de diálogo TAIDE, industria, gobierno y academia reunidos como testigos](https://www.nstc.gov.tw/folksonomy/detail/f094b57a-204e-4114-99d3-a9412ae42d7a?l=ch) — Rueda de prensa de resultados de la primera fase del 14 de junio de 2023, modelo 7B, cuatro capacidades y división interdepartamental.

[^2]: [Consejo Nacional de Ciencia y Tecnología: TAIDE tiene resultados en un año, sector público y privado impulsan conjuntamente un modelo de lenguaje grande con características taiwanesas](https://www.nstc.gov.tw/folksonomy/detail/dd2d9d72-8f7b-44dd-976c-438d5ce683af?l=en) — Presentación de resultados del 3 de mayo de 2024, LX-7B y LX-13B, 6000 descargas, lanzamiento de Llama 3 en cuatro días y aplicaciones diversas.

[^3]: [CommonWealth Magazine: "Prevenir la agresión cultural de la IA china" — el primer modelo de lenguaje grande en chino tradicional de Taiwán, TAIDE, ¿qué puede hacer?](https://www.cw.com.tw/article/5129076) — Agresión cultural, presupuesto de más de 200 millones, corpus de 4 millones de noticias de la Agencia Central de Noticias, Shennong TAIDE y valoraciones de expertos.

[^4]: [iThome: Del modelo soberano a la expansión de la capacidad de cómputo público y el corpus en chino tradicional — el siguiente paso de la estrategia de IA soberana de Taiwán](https://www.ithome.com.tw/news/168121) — 200 millones de presupuesto, 9 servidores H100, 180 000 descargas, giro estratégico y corpus soberano.

[^5]: [TechNews: El motor de diálogo de IA versión taiwanesa lanzará modelo grande a fin de año, sentando bases para versión comercial](https://technews.tw/2023/06/15/taide/) — Demostración de traducción en rueda de prensa, presupuesto de 200 a 300 millones y comparación de parámetros 175B vs 7B.

[^6]: [Comisión de Educación y Cultura del Yuan Legislativo: Situación actual y direcciones futuras del impulso de la inteligencia artificial (IA)](https://ppg.ly.gov.tw/ppg/SittingAttachment/download/2024053057/63610342094002090002.pdf) — Informe del Consejo Nacional de Ciencia y Tecnología al Yuan Legislativo sobre el progreso de TAIDE, cinco tareas comparables a ChatGPT 3.5, modo de licencia de la versión académica 13B y planificación de versión especializada futura.

[^7]: [iThome: ¡El Consejo Nacional de Ciencia y Tecnología lanza el modelo de lenguaje en chino tradicional TAIDE-LX-7B!](https://www.ithome.com.tw/news/162312) — Lanzamiento de LX-7B el 15 de abril de 2024, textos con licencia legal, plataforma Kuwa y casos de aplicación en diversos ámbitos.

[^8]: [Radio Taiwan International: Resultados preliminares del motor de diálogo de IA confiable versión taiwanesa — traduce, escribe cartas, resume automáticamente](https://www.rti.org.tw/news?uid=3&pid=59096) — Lee Yuh-jye "clases de chino de refuerzo", 7B aún no usable por la industria y concepto de enciclopedia del fraude.

[^9]: [Agencia Central de Noticias: Audrey Tang: motor de IA TAIDE versión de prueba 11, alta usabilidad para redacción de correos](https://www.cna.com.tw/news/aipl/202312110153.aspx) — 11 de diciembre de 2023, Audrey Tang usa versión de prueba de TAIDE para escribir correos, de la versión 1 a la 11.

[^10]: [Ciudad Futura @ CommonWealth: De TAIDE a Write AI: corrección de redacciones de 7 minutos a 15 segundos, liberando docentes para enseñanza adaptada](https://futurecity.cw.com.tw/article/3860) — Tsai Tsung-han habla de EDU TAIDE y Write AI, datos del Centro de Exámenes Universitarios y equipo del modelo.

[^11]: [Qualcomm: TAIDE models added to Qualcomm AI Hub](https://www.qualcomm.com/developer/blog/2025/05/taide-model-on-qualcomm-ai-hub) — TAIDE sube a Qualcomm AI Hub, equipo de la Universidad Nacional Central optimiza, resultados de prueba en plataforma Snapdragon.

[^12]: [Ubitus: Ubitus and Tainan University Launch TAIDE TaiYingHui Virtual Robot](https://ubitus.ai/taide/) — Lanzamiento en octubre de 2024 del robot de coaprendizaje taiwanés-inglés TaiYingHui.

[^13]: [Taiwan News: Taiwan develops AI model to protect language and culture](https://www.taiwannews.com.tw/news/6402476) — Nikkei Asia reporta TAIDE como fortaleza digital, Huang Han-hsuan habla del "cerebro" de la sociedad y modelo base Gemma.

[^14]: [Agencia Central de Noticias: Consejo Nacional de Ciencia y Tecnología: TAIDE ha avanzado más, publicará nuevos modelos antes de fin de año](https://www.cna.com.tw/news/aipl/202610270268.aspx) — 27 de octubre de 2026, Wu Cheng-wen anuncia publicación de nuevos modelos de lenguaje y comportamiento antes de fin de año y apertura a uso civil.

[^15]: [AI Policy Tracker: Taiwan's AI Basic Act is promulgated and takes effect](https://aipolicytracker.org/changes/2026-01-14-taiwan-ai-basic-act-promulgated) — Ley Básica de IA aprobada en tercera lectura el 23 de diciembre de 2025, promulgada el 14 de enero de 2026, Consejo Nacional de Ciencia y Tecnología como autoridad central competente.

[^16]: [Sitio web oficial de TAIDE](https://taide.stpi.niar.org.tw/) — Unidad directora: Consejo Nacional de Ciencia y Tecnología; unidad ejecutora: Laboratorios Nacionales de Investigación Aplicada; proyecto iniciado el 27 de abril de 2023.
