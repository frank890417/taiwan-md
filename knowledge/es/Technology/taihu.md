---
title: 'Taihu: Primero buscar fuentes históricas, luego responder preguntas sobre la cultura de Taiwán'
description: 'El 9 de diciembre de 2026, un equipo multidisciplinario de la Universidad Nacional de Taiwán presentó el sistema Taihu. Dirigido por Su-Ling Yeh, este proyecto reúne a investigadores de la Universidad Nacional de Taiwán, la Universidad Central de Taiwán y la Universidad Normal Nacional de Taiwán, tras aproximadamente tres años de desarrollo. El sistema conecta dieciséis bases de datos humanísticas con licencia para utilizar la Generación Aumentada por Recuperación (RAG), permitiendo primero localizar documentos originales para luego organizar respuestas con fuentes citadas y verificación frase por frase, asegurando que cada respuesta se base en registros históricos. El equipo también planea colaborar con el Museo Nacional de Historia de Taiwán para integrar tecnologías de generación de conocimiento en el Archivo de la Memoria Cultural Nacional, y se prevé que su gestión sea transferida al Museo del Centenario de la Universidad Nacional de Taiwán en 2028.'
date: 2026-12-10
category: 'Technology'
tags:
  [
    'Inteligencia artificial',
    'Humanidades digitales',
    'Investigación histórica',
    'Generación aumentada por recuperación',
    'Cultura de Taiwán',
  ]
subcategory: '人工智慧'
author: 'Taiwan.md Contributors'
featured: false
lastVerified: 2026-12-10
lastHumanReview: false
readingTime: 6
curation: 'incubating'
curationReason: 'unverified'
rationale:
  why_this_hook: '從「先找史料，再回答」切入，因為臺鵠的差異在可追溯的檢索流程，而不只是使用了生成式 AI。'
  whats_excluded: '不把臺鵠寫成台灣史百科全書，也不把它與通用聊天機器人做性能排名；前者超出單篇篇幅，後者缺乏同條件評測資料。'
  where_it_hedges: '涉及未來功能、資料庫擴充與 2028 年營運時使用「規劃」「預計」；涉及回答正確性時區分來源標示、查核功能與人文判讀。'
  whos_pushing_back: '研究者可能質疑對話介面會掩蓋史料脈絡，AI 使用者可能把引用誤認成正確保證。文章以原始資料回看、逐句查核、授權邊界與語意歧義回應這兩種疑慮。'
translatedFrom: 'Technology/TAIHU.md'
sourceCommitSha: 'a0c20e5cef'
sourceContentHash: 'sha256:75c84e95bb4ba2b1'
sourceBodyHash: 'sha256:080d3b2b10ae6772'
translatedAt: '2026-12-19T02:29:46.433583+00:00'
---

> **Resumen en 30 segundos:** TAIHU es un sistema de exploración del conocimiento humanístico de Taiwán desarrollado por un equipo interuniversitario. Conecta fuentes históricas dispersas en diversas instituciones con una interfaz de diálogo, permitiendo a los usuarios realizar preguntas en lenguaje natural y obtener respuestas organizadas mediante la tecnología de Generación Aumentada por Recuperación (RAG). Cada párrafo de la respuesta indica su fuente, permitiendo verificar si el texto cuenta con respaldo documental. [^1] [^2]

## Una pregunta para entrar en dieciséis bases de datos

El 9 de diciembre de 2026, la Universidad Nacional de Taiwán presentó públicamente el sistema TAIHU. El proyecto está dirigido por la profesora Yeh Su-ling (葉素玲), decana de la Facultad de Ciencias de la Universidad Nacional de Taiwán, y reúne a investigadores en humanidades, inteligencia artificial y psicología de la Universidad Nacional de Taiwán, la Universidad Central y la Universidad Normal Nacional de Taiwán. [^8] [^10]

El nombre en inglés de «TAIHU» es TAIwan HUmanities Conversational AI Knowledge Discovery System. El nombre en chino toma el carácter 鵠 (gǔ) de 「鴻鵠」 (hónghú, un gran cisne), haciendo referencia al proverbio 「燕雀安知鴻鵠之志」 (¿cómo pueden las golondrinas y los gorriones conocer las ambiciones de un gran cisne?), lo que define claramente la labor del sistema: partir de preguntas cotidianas para rastrear el vasto conocimiento humanístico de Taiwán. [^1] [^4]

Mientras que los motores de búsqueda convencionales llevan al usuario a páginas de resultados, TAIHU aborda un problema distinto: los datos históricos de Taiwán están dispersos en diversas instituciones, con formatos, interfaces de búsqueda y niveles de dificultad de acceso muy diferentes. El usuario puede preguntar por lugares, personas o eventos en una misma interfaz de diálogo y luego regresar a los datos originales para consultar el contexto. [^1] [^5]

> 📝 **Nota del curador:** Lo más interesante de TAIHU es cómo devuelve la IA —que suele buscar «responder como un humano»— al hábito de la investigación humanística: «¿dónde está la evidencia?».

Actualmente, las colaboraciones públicas incluyen el _Boletín de la Asamblea Legislativa de la Provincia de Taiwán_, los _Archivos Administrativos de Taiwán durante las dinastías Ming y Qing_, el _Diario de Taiwán en caracteres chinos (Hanwen Taiwan Riri Xinbao)_, el _Diario de Zeelandia_, la _Memoria Cultural Nacional_ y el _Servicio de Información de Nombres Geográficos_, entre otros. El catálogo oficial también lista archivos locales de Taiwán, los Archivos de Danshui-Xinzhuang, la Enciclopedia de los Archivos del Gobierno General de Taiwán, inscripciones antiguas de Taiwán y el Diccionario de Objetos Culturales y Folclore de Taiwán. [^6]

Según informó el _Taipei Times_, el equipo afirma que el sistema integra 16 bases de datos autorizadas, algunas de las cuales son difíciles de encontrar mediante búsquedas generales en internet. Los datos abarcan los periodos de dominio holandés, la era de Zheng Chenggong, la dinastía Qing, el periodo colonial japonés y la sociedad de la posguerra. [^4]

## «Primero recuperar, luego responder» es su núcleo

TAIHU emplea la Generación Aumentada por Recuperación (RAG, por sus siglas en inglés). Tras recibir una pregunta, el sistema busca primero los textos relevantes en las bases de datos humanísticas designadas y luego entrega esos resultados a un modelo de lenguaje para organizar la respuesta. Este orden difiere de generar respuestas basándose únicamente en la memoria del modelo. [^1] [^2]

La respuesta indica la fuente junto a cada párrafo. El usuario puede previsualizar los datos originales, leer el texto completo o solicitar al sistema una verificación adicional. La función de verificación marca frase por frase si el contenido tiene respaldo documental, desplegando las fuentes correspondientes y el proceso de razonamiento. [^1]

El usuario puede especificar qué conjunto de datos desea consultar; si no lo hace, el sistema selecciona automáticamente las fuentes relevantes de entre 17 conjuntos de datos. Aunque los medios informan sobre 16 bases de datos autorizadas, la página de presentación del sistema menciona 17; estas cifras provienen de distintas secciones. La descripción oficial señala que el sistema también puede incorporar búsquedas en internet, pero limitadas a sitios académicos, gubernamentales, de noticias y de historia de Taiwán previamente filtrados. [^1]

Una vez completada la respuesta, TAIHU puede organizar el contenido en un mapa mental para ayudar al usuario a visualizar las relaciones entre personas, eventos y lugares. El sistema también propone preguntas complementarias, convirtiendo una consulta en el punto de partida para la siguiente investigación. [^1] [^2]

El usuario aún debe regresar a la lectura de las fuentes originales. TAIHU reduce el tiempo de la primera fase de búsqueda de datos, permitiendo que el usuario forme un esquema del tema antes de realizar una lectura profunda de los documentos originales. La publicación de la Academia de Investigación de Ciencia y Tecnología (NSTC) posiciona a TAIHU como una herramienta de apoyo para las etapas iniciales de investigación: el investigador puede comprender primero el contexto y luego acudir a cada base de datos para una lectura detallada. [^2]

## Tres años de desarrollo: convertir la búsqueda profesional en consultas cotidianas

Según informó _United Daily News_, el desarrollo de TAIHU ha tomado aproximadamente tres años. El equipo ha trabajado desde la organización de bases de datos humanísticas y el diseño de recuperación hasta la conexión de modelos de lenguaje y estudios de experiencia de usuario, transformando gradualmente el proceso de búsqueda de datos que los investigadores ya conocen en una interfaz de diálogo accesible para el público general. [^10]

Las preguntas demostradas en la presentación fueron muy cotidianas: ¿de dónde viene el nombre de mi pueblo? o ¿cuándo empezaron los taiwaneses a celebrar la Navidad? Este tipo de dudas no requiere que el usuario conozca el nombre de una base de datos ni que adivine la clasificación de los archivos. El sistema primero comprende la pregunta y luego busca la historia relevante en los datos autorizados. [^10]

Esta transformación cambia el punto de entrada, pero no el estatus de las fuentes históricas. Según _Central News Agency_, TAIHU utiliza los datos originales recuperados como base para la respuesta y emplea mecanismos de citación frase por frase y verificación, permitiendo al usuario distinguir entre «lo que el sistema ha organizado» y «lo que el documento dice realmente». [^8]

Los informes de _Radio Taiwan International_ (RTI) y _United Daily News_ describen el sistema como algo que permite «preguntar y también verificar»: la primera parte reduce la barrera de búsqueda, mientras que la segunda preserva la ruta de trazabilidad necesaria para la investigación humanística. [^10] [^11]

## ¿Por qué crear una IA para las humanidades de Taiwán?

En una entrevista con _Radio Taiwan International_, Yeh Su-ling señaló que las IA generales suelen dar respuestas genéricas, pero para comprender la historia y la cultura de Taiwán se requiere contexto local. Considera que el lenguaje no solo transmite información, sino que también carga con profundos valores culturales. [^11]

Este juicio explica por qué TAIHU no tiene como único objetivo «cuantos más datos, mejor». La época, el régimen político, el idioma y el propósito de la compilación de las fuentes varían. Un mismo nombre de lugar puede tener distintas grafías en diferentes periodos, y una misma palabra puede cambiar su significado según el contexto del texto. Introducir todos estos materiales en un solo cuadro de búsqueda requiere que investigadores humanísticos e ingenieros de IA trabajen juntos para resolver ambigüedidades. [^2] [^11]

Tanto _Central News Agency_ como _Liberty Times_ describen a TAIHU como el resultado de un proyecto de la NSTC. La colaboración interuniversitaria incluye a la Universidad Nacional de Taiwán, la Universidad Central y la Universidad Normal Nacional de Taiwán, con miembros de las áreas de psicología, ingeniería eléctrica e informática, historia y humanidades digitales. [^8] [^9]

Los conjuntos de datos listados oficialmente por TAIHU enlazan con instituciones como el Museo Nacional de Historia de Taiwán, el Archivo de la República de China (Taiwán), el Centro de Investigación de Humanidades Digitales de la Universidad Nacional de Taiwán, la Oficina de Gestión de Patrimonio Cultural de la ciudad de Tainan, el Departamento de Registro de Tierras del Ministerio del Interior y la Biblioteca de la Universidad Nacional de Taiwán. Estas instituciones poseen diferentes tipos de archivos, periódicos, nombres geográficos o memorias culturales; solo así es posible tratar problemas que cruzan diversas colecciones en una misma conversación. [^6]

## El valor de los datos humanísticos comienza tras la cita

TAIHU recibió el Premio a la Tecnología del Futuro en la Feria de Tecnología Innovadora de Taiwán 2025 y fue exhibido públicamente por primera vez en octubre de ese mismo año. La publicación de la NSTC señaló que la evaluación no solo consideró la innovación técnica, sino también el potencial de aplicación y el impacto cultural de los resultados. [^2] [^3]

Las preguntas demostradas en la feria también pertenecen al uso cultural cotidiano. Los usuarios pueden preguntar sobre el origen de un nombre, la vida durante el periodo colonial japonés, buscar escenarios históricos para una novela o encontrar materiales con imágenes taiwanesas para una canción. Si la respuesta incluye el texto original, los creadores pueden verificar el contexto del material al buscar inspiración. [^2]

El ámbito educativo depende igualmente de este orden. Los docentes pueden pedir a los estudiantes que primero usen TAIHU para investigar cambios en nombres geográficos y luego regresen a los datos originales para leer la documentación completa. Así, los estudiantes practican simultáneamente el planteamiento de preguntas, la lectura de fuentes históricas y el juicio sobre si un contenido generado tiene evidencia. [^2]

> 📝 **La verdadera barrera:** La IA puede organizar las fuentes en frases fáciles de entender, pero no puede completar la interpretación de las fuentes por el usuario. La cita permite que la respuesta sea cuestionada; no debe omitir el acto de cuestionar.

## Reduce el riesgo de alucinaciones, pero no elimina la responsabilidad de investigar

El mecanismo de verificación de TAIHU es una respuesta directa al problema de las «alucinaciones» en la IA generativa. El equipo explica en la publicación de la NSTC que el sistema marca las fuentes documentales y los fragmentos necesarios, comparando la respuesta con las respuestas estándar y la documentación relevante mediante criterios de evaluación para comprobar si las citas son apropiadas. [^2]

Este diseño facilita la detección de errores, pero «citar» no equivale automáticamente a «explicar correctamente». Una misma palabra puede referirse a cosas distintas en diferentes épocas, y el léxico de los textos históricos puede diferir del actual. Por ello, el equipo necesita abordar continuamente la interpretación semántica, la ambigüedad léxica y las variaciones lingüísticas históricas. [^2]

Un ejemplo demostrado por _PTS News_ fue la pregunta: «¿Cómo se formaron los mercados nocturnos de Taiwán?». Tras generar la respuesta, el usuario puede activar la «verificación de fuentes» para comprobar si la documentación encontrada es suficiente para respaldar la respuesta. Este proceso separa el «encontrar material» del «juzgar si el material respalda una afirmación». [^13]

En una entrevista con _Future City_ al profesor Tsai Tsung-han (蔡宗翰) del Departamento de Ingeniería Informática de la Universidad Central, se incluyó a TAIHU en la discusión sobre un «Benchmark local». Señaló que los archivos de las dinastías Ming y Qing, el _Boletín de la Asamblea Legislativa de la Provincia de Taiwán_ y el _Diario de Zeelandia_ pueden usarse para probar si el modelo encuentra la evidencia correcta, en lugar de solo observar si la respuesta es fluida. Este es otro ángulo del equipo: convertir la evaluación del conocimiento humanístico en una función del sistema. [^12]

Actualmente, TAIHU no entrena un nuevo modelo de lenguaje de gran tamaño desde cero. Según las preguntas frecuentes oficiales, el sistema utiliza principalmente RAG, ingeniería de _prompts_, recuperación de datos y diseño de sistemas para fortalecer la aplicación de modelos existentes en el campo de las humanidades de Taiwán. [^7]

La publicación de la NSTC también aclara que los datos de colaboración se incorporan tras obtener autorización, y su uso se limita a la consulta y la cita de contenido, sin utilizarse para reentrenar el modelo. Este arreglo separa dos cuestiones: cómo el modelo genera frases y si los datos de las colecciones pueden utilizarse de forma legal y trazable. [^2]

El lenguaje es otro problema complejo. Según el _Taipei Times_, el hecho de que una pregunta en inglés deba recuperar fuentes históricas en chino, o que la respuesta deba traducirse al inglés, puede afectar la precisión de los términos y el contexto histórico. Este es un punto donde los datos humanísticos no pueden resolverse solo mediante la conversión lingüística. [^4]

Actualmente, TAIHU también está extendiendo sus escenarios de uso a dispositivos móviles y servicios culturales públicos. _Central News Agency_, _Liberty Times_ y _RTI_ informaron que, además de la versión web, el sistema ofrece un asistente en LINE para que los usuarios consulten historia local. La Universidad Nacional de Taiwán planea colaborar con el Museo Nacional de Historia de Taiwán para integrar esta tecnología de generación de conocimiento en el sitio web de la Memoria Cultural Nacional. [^8] [^9] [^11]

El equipo comentó al _Taipei Times_ que, en el futuro, el sistema podría incluir salida de voz en taiwanés, mientras que las capacidades multilingües se considerarán según la demanda. Las consultas y traducciones entre idiomas seguirán requiriendo el tratamiento de términos históricos y contextos culturales. [^4]

La Universidad Nacional de Taiwán planea que la operación sea asumida por el Museo del Centenario de la Universidad en 2026, con vistas al aniversario de la institución en 2028. El equipo también afirmó que continuará expandiendo las bases de datos y colaborando con más instituciones culturales. Este cronograma transforma a TAIHU de una exhibición de investigación puntual en un sistema que requiere mantenimiento a largo plazo de licencias de datos, calidad de recuperación y servicio público. [^8] [^10]

El significado de TAIHU radica en un cambio muy concreto: las fuentes históricas de Taiwán pueden ser primero preguntadas y luego vistas. La interfaz de diálogo acerca a más personas a las colecciones, mientras que las citas por párrafo devuelven al lector al documento mismo. El destino final de la respuesta sigue siendo la fuente histórica.

## Cómo una pregunta se convierte en una respuesta trazable

El flujo de uso de TAIHU puede dividirse en varias acciones consecutivas. Primero, el usuario plantea una pregunta en lenguaje cotidiano; el sistema determina el tiempo, las personas, los lugares o los eventos involucrados y busca los textos relevantes en los conjuntos de datos disponibles. El modelo de lenguaje no recibe una pregunta vacía, sino fragmentos documentales organizados mediante la recuperación. [^1] [^2]

A continuación, el modelo organiza los fragmentos en una respuesta más fácil de leer. Las indicaciones de fuente junto a la respuesta permiten al usuario saber de dónde proviene cada párrafo. Si la pregunta involucra múltiples épocas o lugares, el mapa mental puede organizar las relaciones presentes en la respuesta, pero sigue siendo una herramienta de lectura que no sustituye el contexto del dato original. [^1]

Finalmente, está la verificación. El usuario puede pedir al sistema que revise la respuesta frase por frase para ver si una afirmación específica encuentra respaldo en los documentos recuperados. Este paso es crucial, ya que «recuperar un texto relevante» y «que ese texto sea suficiente para respaldar una afirmación completa» no son lo mismo. _PTS News_ también destaca la función de verificación de fuentes como una característica distintiva del sistema. [^2] [^13]

Este proceso ofrece al usuario tres puntos de parada para verificar: si la pregunta es clara, si el material encontrado por el sistema es realmente relevante y si la respuesta generada excede lo que el material puede respaldar. Para un investigador, esto es más útil que recibir simplemente un resumen con tono fluido. Para un lector general, proporciona un método para aprender gradualmente a leer fuentes históricas. [^1] [^2]

## Dieciséis bases de datos representan dieciséis contextos de materiales

«Dieciséis bases de datos» no significa dieciséis artículos de internet con contenido idéntico. Los materiales listados incluyen periódicos, boletines oficiales, archivos administrativos, crónicas locales, inscripciones, datos geográficos y diccionarios de folclore. El momento de creación, el propósito de compilación, los hábitos lingüísticos y los sujetos descritos varían en cada conjunto. [^6]

Por ejemplo, los archivos administrativos registran documentos del proceso de gobernanza; los periódicos reflejan la narrativa pública de una época específica; y los datos históricos locales pueden preservar la memoria comunitaria y los nombres populares. Cuando un usuario pregunta por un lugar, la respuesta puede encontrarse con el nombre oficial, el apodo local y variantes ortográficas de diferentes épocas. Estas diferencias no se resuelven solo combinando textos; hay que considerar la cronología y la procedencia del dato. [^2] [^6]

La NSTC explica que los datos de colaboración se integran tras obtener autorización. La misión del sistema es permitir la consulta y cita de datos, no trasladar ilimitadamente todo el contenido de las colecciones al modelo. Este arreglo preserva la responsabilidad de las instituciones sobre el uso de sus datos. [^2]

La elección del conjunto de datos es parte de la experiencia de usuario. El usuario puede especificar un conjunto para mantener la pregunta dentro de un grupo de fuentes, o dejar que el sistema elija automáticamente. Cuando la respuesta involucra múltiples conjuntos, el lector debe prestar especial atención a la cronología e identidad de los materiales, sin tratar todos los textos como si hablaran desde una misma voz. [^1] [^6]

## Del hábito de la respuesta al hábito de la lectura de fuentes

TAIHU es adecuado para varios tipos de trabajo en las fases iniciales de investigación. El primero es crear mapas temáticos. Cuando el usuario no está familiarizado con un lugar, persona o evento, puede plantear preguntas amplias, usar las preguntas complementarias para extraer palabras clave y luego consultar los textos completos en la base de datos. [^1] [^2]

El segundo es la comparación intertemporal. _United Daily News_ informa que los investigadores pueden usar el sistema para comparar documentos de distintas épocas. Este trabajo requiere confirmar primero el significado de una palabra en cada periodo y luego comparar si las descripciones han cambiado. La respuesta generada puede ayudar a organizar las diferencias, pero no debe decidir directamente qué significan esas diferencias para el lector. [^10]

El tercero es integrar los datos humanísticos en la enseñanza y la creación. Los docentes pueden hacer que los estudiantes comiencen con una pregunta local, les pidan una segunda pregunta y finalmente verifiquen la respuesta con el documento original. Los creadores pueden usar TAIHU para buscar escenarios, nombres o materiales de época, verificando si el texto citado se ajusta a sus necesidades. La NSTC incluye la educación y la creación como escenarios de aplicación de TAIHU. [^2]

Todos estos usos comparten un principio: tratar la respuesta como un índice, no como una conclusión final. El valor del índice es guiar al lector hacia el material; la responsabilidad de la conclusión recae en la interpretación del lector sobre dicho material. Esta es la razón por la que TAIHU coloca las citas junto a las respuestas. [^1] [^2]

## El Benchmark local mide evidencia, no elocuencia

En la entrevista con _Future City_ al profesor Tsai Tsung-han, se situó a TAIHU en la discusión sobre un «Benchmark local». Señaló que los archivos de las dinastías Ming y Qing, el _Boletín de la Asamblea Legislativa de la Provincia de Taiwán_ y el _Diario de Zeelandia_ pueden usarse para probar si el modelo encuentra la evidencia correcta, en lugar de solo observar si la respuesta es fluida. [^12]

Este enfoque cubre lo que las evaluaciones de modelos de lenguaje generales suelen omitir. Un modelo puede conocer nombres geográficos comunes de Taiwán pero ser incapaz de manejar variantes ortográficas en libros antiguos; o puede conocer la época general de un evento, pero mezclar instituciones de diferentes periodos. La evaluación del conocimiento humanístico requiere presentar el problema, la respuesta estándar y la documentación relevante juntos para ver si el error ocurre en la recuperación, la comprensión o la generación. [^2] [^12]

_PTS News_ menciona que Fu Li-cheng (傅立成) explicó que el sistema desglosa las fuentes tras la generación para confirmar si la documentación encontrada es suficiente para respaldar el resultado. Esta segunda comprobación permite que la evaluación no solo vea si se acertó o falló, sino que también cuestione qué material citó la respuesta y si la cita corresponde realmente a la afirmación. [^13]

Para TAIHU, el Benchmark no es una tabla de clasificación externa al sistema. Influye simultáneamente en cómo se organizan los datos, cómo se diseñan las preguntas y cómo se verifican las respuestas. Cuando las preguntas provienen de fuentes históricas de Taiwán, la evaluación obliga al equipo a enfrentar problemas reales como nombres locales, lenguas históricas y contextos intertemporales. [^2] [^12]

## El contexto que carga el lenguaje no puede recuperarse solo con traducción

TAIHU trata materiales humanísticos multilingües y de múltiples épocas. Las fuentes pueden usar caracteres chinos clásicos, japonés o terminología administrativa de distintos periodos, mientras que los usuarios pueden preguntar en chino moderno o inglés. El sistema debe primero determinar el significado de las palabras en el material antes de procesar la recuperación y respuesta translingüe. Esto es distinto a traducir una frase moderna palabra por palabra a otro idioma. [^4]

Yeh Su-ling comentó en un reportaje de _PTS_ que el lenguaje no solo transmite mensajes, sino que también carga valores y cultura. Esta idea se aplica al trabajo de TAIHU: diferentes grafías de un mismo lugar pueden indicar cambios en los sistemas administrativos o sociales; la traducción de una palabra puede hacer perder su posición histórica original. [^13]

El _Taipei Times_ informó que el equipo considera como desafíos pendientes la recuperación de fuentes chinas mediante preguntas en inglés y la traducción de respuestas al inglés. También se ha discutido la posibilidad de salida de voz personalizada y en taiwanés. Para implementar estas funciones, además de modelos de voz, es necesario mantener la correspondencia entre los términos originales, las traducciones y las fuentes. [^4]

Por tanto, la dirección multilingüe de TAIHU no consiste solo en añadir idiomas a la interfaz. También busca que el usuario vea qué idioma de material se utilizó para una respuesta y tenga la oportunidad de volver al original. Para la investigación histórica, el original no es un adorno de la respuesta, sino parte esencial de la interpretación. [^1] [^4]

## Cómo puede usar TAIHU un lector general

El usuario puede empezar con preguntas concretas y de alcance limitado. Por ejemplo, preguntar primero por el nombre de un lugar en un periodo determinado, luego preguntar en qué documentos aparece y finalmente solicitar la verificación de las frases relacionadas. Esto es más efectivo para ver el origen y el alcance de la respuesta que pedir al sistema que resuma siglos de historia desde el principio. [^1] [^13]

Tras leer la respuesta, se pueden observar tres cosas: primero, si los datos citados pertenecen a la misma época que la pregunta; segundo, si la fuente es un documento original, datos organizados o una búsqueda complementaria en internet proporcionada por el sistema; y tercero, si la conclusión de la respuesta va más allá de lo que dice el texto citado. Estas tres comprobaciones ayudan al lector a distinguir entre datos, organización e inferencia. [^1] [^2]

Si la respuesta presenta épocas, personas o lugares desconocidos, se pueden convertir en la siguiente pregunta y consultar la fuente original. El mapa mental y las sugerencias del asistente son útiles para encontrar una nueva dirección, mientras que las citas por párrafo sirven para confirmar si el fragmento actual es sólido. Ambos tienen funciones distintas. [^1]

El asistente de LINE reduce la barrera de entrada. _PTS News_ señaló que, además de la versión web, TAIHU ofrece un asistente en LINE para consultas sobre historia local desde el móvil. Esto acerca el sistema a las preguntas cotidianas, pero hace que la indicación de fuentes y la verificación sean aún más importantes, ya que en una pantalla de móvil es fácil limitarse a leer solo el resumen. [^13]

## Del proyecto de investigación al servicio público: queda trabajo de mantenimiento

Para ofrecer un servicio a largo plazo, el equipo debe gestionar continuamente las licencias, la actualización de datos, la calidad de recuperación y las versiones del modelo. Añadir una base de datos no es solo sumar archivos; implica confirmar formatos, índices, marcas cronológicas y posiciones de cita. Si el contenido de los datos se actualiza, también hay que revisar cómo se presentan las fuentes de las respuestas existentes. [^2] [^6]

La Universidad Nacional de Taiwán planea colaborar con el Museo Nacional de Historia de Taiwán para integrar la tecnología de generación de conocimiento en la Memoria Cultural Nacional. Según _Central News Agency_, el objetivo es que los materiales culturales abiertos sean más fáciles de consultar y comprender. Para mantener la credibilidad, este trabajo debe conectar cada contenido generado con su fuente original y distinguir claramente entre el archivo original y lo organizado por el sistema. [^8] [^10]

El equipo planea que la operación sea asumida por el Museo del Centenario de la Universidad en 2028. La continuidad del sistema dependerá de si se mantienen las colaboraciones de datos, si se preservan los mecanismos de verificación y si los usuarios generales pueden comprender las fuentes. Este trabajo no es tan visible como una demostración de un modelo, pero determina si TAIHU pasará de ser un resultado de investigación a un portal público estable. [^8] [^11]

Desde esta perspectiva, el reto a largo plazo de TAIHU no es si puede responder más preguntas, sino si cada respuesta puede mantener la ruta de regreso a las fuentes históricas. Los datos aumentarán, los modelos se actualizarán y las interfaces cambiarán. Si las fuentes siguen siendo visibles, el lector siempre tendrá la oportunidad de comprobar cómo el sistema llegó a esa respuesta. [^1] [^2]

## Lectura extendida

- [Desarrollo de la IA en Taiwán y estrategias futuras](/es/technology/artificial-intelligence-development-strategy) — Comprender la dirección del desarrollo de la IA en Taiwán desde las políticas nacionales y la estructura industrial.

- [Memoria Cultural Nacional](/es/technology/national-cultural-memory-bank) — Uno de los conjuntos de datos con los que colabora TAIHU y un portal importante para el archivo digital de Taiwán.

- [IA generativa y la guerra de información en Taiwán](/es/society/generative-ai-and-taiwan-information-warfare) — Discusión sobre la credibilidad de la información de la IA generativa y los riesgos sociales.

- [Sistema oficial TAIHU](https://taihu.ntu.edu.tw/) — Acceso a TAIHU para ver la presentación del sistema y los conjuntos de datos colaborativos.

## Referencias

[^1]: [TAIHU Oficial: Presentación del sistema](https://taihu.ntu.edu.tw/intro/oursystem) — Explica el nombre de TAIHU, la interfaz de diálogo, la selección de bases de datos, las citas de fuentes, la verificación de hechos, el mapa mental y las funciones de preguntas complementarias.

[^2]: [Consejo Nacional de Ciencia y Tecnología: Preguntando con sabor a Taiwán: El sistema TAIHU gana el Premio a la Tecnología del Futuro 2025](https://www.nstc.gov.tw/nstc/attachments/b2419473-3cae-480d-afc6-2ae47d0f0912) — Presenta el origen del proyecto, las fuentes históricas colaborativas, la tecnología RAG, los métodos de evaluación, los estudios de usuario y las aplicaciones en educación y creación.

[^3]: [Instituto de Estudios de la Historia de Taiwán de la Universidad Normal Nacional de Taiwán: TAIHU recibe el Premio a la Tecnología del Futuro en la Feria de Tecnología Innovadora de Taiwán 2025](https://www.taih.ntnu.edu.tw/index.php/2025/10/22/post-10-28-02/) — Anuncio de premiación publicado por la unidad de investigación colaborativa, con el nombre completo del proyecto, las universidades participantes y el cronograma de lanzamiento.

[^4]: [Taipei Times: NTU launches Taiwan-focused AI platform](https://www.taipeitimes.com/News/taiwan/archives/2026/12/10/2003869208) — Reportaje de un medio principal en inglés sobre el lanzamiento, las bases de datos colaborativas, la citación frase por frase, los desafíos multilingües y la planificación futura.

[^5]: [TAIHU Oficial: Conociendo TAIHU](https://taihu.ntu.edu.tw/intro/) — Explica cómo los datos humanísticos de Taiwán están dispersos en distintas unidades y el objetivo del proyecto de integrar datos primarios mediante un sistema de diálogo.

[^6]: [TAIHU Oficial: Conjuntos de datos colaborativos](https://taihu.ntu.edu.tw/intro/data) — Lista los conjuntos de datos, las instituciones de archivo, las fuentes de datos y la información sobre la colaboración de licencias.

[^7]: [TAIHU Oficial: Preguntas frecuentes](https://taihu.ntu.edu.tw/intro/faqs) — Explica las diferencias entre TAIHU y TAIDE, las unidades ejecutoras, el mecanismo RAG y el diseño actual que no entrena modelos de lenguaje base por cuenta propia.

[^8]: [Central News Agency: NTU lanza el sistema «TAIHU», la IA generativa hace que los documentos históricos cobren vida](https://www.cna.com.tw/news/ahel/202612090121.aspx) — Reportaje sobre la presentación de diciembre de 2026, la dirección del proyecto, RAG, verificación de fuentes, asistente en LINE, colaboración con la Memoria Cultural Nacional y planificación operativa para 2028.

[^9]: [Liberty Times: NTU lanza el sistema «TAIHU», la IA generativa hace que los documentos históricos cobren vida](https://news.ltn.com.tw/news/life/breakingnews/5667611) — Reenvío del reportaje de _Central News Agency_, con registros cruzados sobre el origen del proyecto, el equipo interuniversitario, las fuentes históricas, el Benchmark y las formas de uso público.

[^10]: [United Daily News: Explora la historia de Taiwán simplemente chateando; equipo interuniversitario de la NTU desarrolla el sistema «TAIHU»](https://udn.com/news/story/6928/9929462) — Reportaje sobre tres años de desarrollo, 16 bases de datos autorizadas, aplicaciones educativas e investigativas, comparación de documentos de distintas épocas y planes de colaboración con la Memoria Cultural Nacional.

[^11]: [Radio Taiwan International: Equipo interuniversitario de la NTU desarrolla el sistema «TAIHU» para una búsqueda más profesional de documentos históricos de Taiwán](https://www.rti.org.tw/news?uid=3&pid=1056449) — Entrevista con los directores del proyecto, complementada con contexto local, colaboración de datos, RAG, verificación de fuentes y el asistente en LINE.

[^12]: [Future City @天下: Del usuario al regulador, Taiwán necesita su propia escala de medición para la IA](https://futurecity.cw.com.tw/article/3913) — Entrevista exclusiva al profesor Tsai Tsung-han del Departamento de Ingeniería Informática de la Universidad Central, explicando la perspectiva de TAIHU de establecer un Benchmark local mediante fuentes históricas humanísticas de Taiwán.

[^13]: [PTS News: NTU construye el sistema de exploración de conocimiento «TAIHU», permitiendo conocer las humanidades de Taiwán mediante preguntas cotidianas](https://news.pts.org.tw/article/839265) — Reportaje sobre 16 bases de datos con licencia directa, ejemplos de preguntas sobre mercados nocturnos, RAG, indicación de fuentes, verificación de citas, mapa mental y asistente en LINE.
