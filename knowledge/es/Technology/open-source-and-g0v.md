---
title: 'Comunidades de código abierto y g0v'
description: 'El 2 de febrero de 2020, el ingeniero Wu Chan-wei lanzó el mapa de mascarillas en tiendas de conveniencia; el 6 de febrero comenzó el sistema de registro nominal y se lanzó el mapa de farmacias, con más de 140 versiones posteriores. Todo empezó en octubre de 2012, cuando Kao Chia-liang, indignado por un vídeo promocional del gobierno que costó más de NT$40 millones, cambió la "o" de gov.tw por un "0". Sin jefes, presupuesto ni oficina, g0v pasó de visualizar presupuestos de 500 páginas a realizar transmisiones en directo ininterrumpidas durante los 24 días del movimiento estudiantil del 318. La conclusión de este experimento es: hacer un *fork* al gobierno no es derrocarlo, sino demostrar que existen mejores posibilidades.'
date: 2026-03-23
category: 'Technology'
tags:
  ['Tecnología', 'Comunidades de código abierto', 'g0v', 'Tecnología ciudadana']
subcategory: '開源社群'
author: 'Taiwan.md'
featured: false
lastVerified: 2026-12-30
lastHumanReview: true
readingTime: 8
translatedFrom: 'Technology/開源社群與g0v.md'
sourceCommitSha: '1b8aee2ab6'
sourceContentHash: 'sha256:f8a81f63a14fbffb'
sourceBodyHash: 'sha256:0247040afa5d5a23'
translatedAt: '2026-12-31T13:41:41+08:00'
translatedBy: 'ollama:gemma4:26b'
---

# Comunidades de código abierto y g0v

> **Resumen en 30 segundos:** En 2012, debido a que el gobierno gastó una gran suma de dinero en un anuncio sin contenido, un grupo de ingenieros decidió hacer un "fork al gobierno": cambiaron gov.tw por g0v.tw para rediseñar cómo debería ser el Estado. Ocho años después, con la explosión de la pandemia de COVID-19, este grupo de programadores "aficionados" construyó un mapa de mascarillas en solo 72 horas, permitiendo que todos los habitantes de Taiwán consultaran en tiempo real el inventario de mascarillas en las farmacias locales. Esto no fue un logro gubernamental, sino una victoria ciudadana.

Una noche de octubre de 2012, Kao Chia-liang (高嘉良) estaba sentado frente al ordenador viendo un anuncio del "Plan de Impulso del Dinamismo Económico" del gobierno, y cada vez se sentía más indignado. El gobierno había gastado más de NT$40 millones en producir ese vídeo promocional, pero el contenido era tan vacío que hacía dudar: ¿no sería más útil tirar ese dinero directamente a la basura?

Esa noche, tomó una decisión que cambiaría Taiwán: **si el gobierno no lo hace bien, lo haremos nosotros.**

Cambió la "o" del dominio gubernamental gov.tw por un "0", convirtiéndolo en g0v.tw[^1]. Este sencillo juego de palabras simbolizaba un concepto totalmente nuevo: **fork the government** (hacer un _fork_ al gobierno). Al igual que con el software de código abierto, si la versión original tiene problemas, se crea una bifurcación (_fork_) para escribir una versión mejor por cuenta propia.

## Hacer un _fork_ al gobierno: un experimento ciudadano en la era digital

g0v no busca derrocar al gobierno, sino crear un gobierno "paralelo": utilizar la colaboración de código abierto para reimaginar cómo deberían ser los servicios públicos.

En **diciembre de 2012**, se celebró el primer _hackathon_ de g0v en la Academia Sinica, con la participación de más de 40 personas. El primer proyecto consistió en rescatar el "Presupuesto General del Gobierno Central" del "infierno de los PDF" para convertirlo en un sitio web de visualización interactiva.

Originalmente, el presupuesto gubernamental era un PDF de más de 500 páginas, lleno de números y tablas densas que el ciudadano común no podía entender. Los voluntarios de g0v reorganizaron estos datos y crearon gráficos interactivos: **con un solo clic, podías ver exactamente en qué se gastaba tu dinero de los impuestos.**

> **📝 Nota del curador**
> No fue coincidencia que el primer proyecto de g0v fuera la visualización del presupuesto gubernamental. El presupuesto es el núcleo de la política democrática: el pueblo tiene derecho a saber en qué utiliza el gobierno su dinero. Sin embargo, los documentos presupuestarios tradicionales están diseñados precisamente para que no se entiendan. g0v utilizó la tecnología para romper esa "opacidad deliberada".

Este pequeño experimento demostró una cosa: **que el gobierno no lo haga no significa que sea imposible; simplemente es que nadie lo estaba haciendo.**

## El movimiento 318: una exhibición de tecnología ciudadana

La noche del 18 de marzo de 2014, los estudiantes ocuparon el Legislativo. A la mañana siguiente, los voluntarios de g0v ya estaban allí, no para protestar, sino para "instalar infraestructura".

**Sin organizadores ni mandos.** Los participantes de la comunidad g0v actuaron de forma espontánea realizando lo siguiente:

- **Transmisiones en directo**: Instalación de sistemas de streaming con múltiples cámaras para que el mundo entero pudiera ver lo que ocurría dentro del parlamento.
- **Integración de información**: Creación de carpetas _hackfoldr_[^2] para recopilar, organizar y verificar información de la red en tiempo real.
- **Colaboración masiva**: Implementación de sistemas de edición colaborativa para que los ciudadanos que no estaban presentes pudieran participar en la recogida de datos y la verificación de hechos (_fact-checking_).
- **Conexión internacional**: Traducción simultánea en varios idiomas para que los medios internacionales comprendieran las demandas de la protesta al instante.

**Durante los 24 días de ocupación, hubo transmisiones en alta definición sin interrupciones.** En 2014, esto era un logro técnico increíble. Facebook Live aún no existía y las transmisiones en YouTube no eran comunes, pero los voluntarios de g0v construyeron con herramientas de código abierto un sistema de streaming más estable que el de los medios profesionales.

Más importante aún, demostraron el poder de la "transparencia". Gracias a la transmisión en directo, todos podían ver lo que ocurría dentro del parlamento, haciendo imposible que el gobierno distorsionara la realidad. Este modelo de "usar la tecnología para supervisar al gobierno" fue visto posteriormente en el extranjero como un posible referente; países como Corea del Sur, Tailandia, Japón y Alemania desarrollaron comunidades de tecnología ciudadana con características similares[^3].

## El mapa de mascarillas: un milagro de 72 horas

A principios de febrero de 2020, estalló la pandemia de COVID-19 en Taiwán. El gobierno anunció una política de registro nominal para las mascarillas, permitiendo la compra de dos unidades por persona a la semana. El problema era: ¿dónde comprarlas? ¿Qué farmacias tenían existencias?

El **2 de febrero**, el ingeniero Wu Chan-wei lanzó el mapa de mascarillas en tiendas de conveniencia[^9], basado en los informes manuales de los usuarios sobre el inventario[^10].

El **3 de febrero**, la ministra sin rango Audrey Tang (唐鳳) contactó con Wu Chan-wei y anunció en la plataforma de g0v que el gobierno liberaría datos sobre el mapa de farmacias del seguro de salud, la distribución de mascarillas y las cantidades en stock, esperando que la sociedad civil ayudara a desarrollar nuevas versiones del mapa[^4].

A las 10:00 AM del **6 de febrero**, se lanzó el mapa de mascarillas para farmacias, con más de 140 versiones diferentes posteriormente[^4].

Este no fue un proyecto adjudicado por el gobierno a una empresa de informática; fue el resultado de programadores de todo Taiwán "trabajando horas extra voluntariamente". **Cada persona quería contribuir a la prevención, y lo que los programadores podían hacer era escribir código.**

Las versiones más populares incluyeron:

- **Taiwan Mask Map** por Howard Wu: una interfaz de mapa sencilla y clara.
- **¿Quedan mascarillas? (還有口罩嗎)** por el usuario kiang: integraba reseñas de farmacias e información de horarios.
- **¿Dónde comprar mascarillas? (口罩哪裡買)** por Finjon Kiang: con soporte para consultas por voz.

En 72 horas, Taiwán contaba con el sistema de consulta de existencias de mascarillas más completo del mundo[^5]. **Mientras los ciudadanos de otros países hacían cola para intentar comprarlas, los taiwaneses ya podían consultar en su móvil cuántas mascarillas quedaban en la farmacia más cercana.**

> **⚠️ Punto de controversia**
> Algunos criticaron al gobierno por "externalizar su responsabilidad a los voluntarios", dejando que la sociedad civil hiciera sistemas gratuitos para el Estado. La respuesta de la comunidad g0v fue directa: no estamos siendo utilizados por el gobierno; hemos elegido activamente aportar nuestra profesionalidad a la sociedad. Además, los mapas de mascarillas de código abierto resultaron ser más útiles, innovadores y adaptados a las necesidades del usuario que los sistemas desarrollados por el propio gobierno.

## La magia de la colaboración abierta

El modelo de funcionamiento de g0v es muy simple: **sin jefes, sin empleados, sin presupuesto y sin oficina.** Solo hay un grupo de personas dispuestas a usar la tecnología para resolver problemas sociales y una cultura de colaboración de código abierto.

### Cultura de _hackathon_

Cada dos meses se celebra un "Gran Hack" (un _hackathon_ de gran escala), donde los participantes proponen ideas, forman equipos y ejecutan proyectos en el acto[^11]. El proceso es:

1. **Propuesta de tres minutos**: Cualquier persona puede subir al escenario a presentar una idea.
2. **Formación libre de equipos**: Los interesados pueden unirse al proyecto.
3. **Implementación inmediata**: Se empieza a trabajar ese mismo día.
4. **Presentación de resultados**: Por la tarde se comparten los avances logrados.

**Nadie es rechazado y ninguna idea es invalidada.** El único requisito es que el proyecto debe ser de código abierto para que otros puedan continuar mejorándolo.

### Herramientas de colaboración

- **Canales de Slack**: Para discusiones diarias e intercambio de información.
- **GitHub**: Gestión de código y control de versiones[^6].
- **HackMD**: Documentación colaborativa y actas de reuniones.
- **Trello**: Gestión de proyectos y seguimiento de progreso.

### Tres principios fundamentales

1. **Código abierto**: El código, los datos y la documentación de todos los proyectos son públicos.
2. **Descentralización**: No hay jerarquías; cualquier persona puede iniciar un proyecto.
3. **Primacía de la acción**: "_Talk is cheap, show me the code_" (Hablar es barato, muéstrame el código).

> **💡 ¿Sabías que...?**
> En el círculo de g0v, "松" (_song_) es la abreviatura de _hackathon_. Los grandes eventos bimestrales organizados por grupos de convocatoria se llaman "Gran Hack"; tras el evento, los participantes suelen organizar sus propios "Pequeños Hack" de menor escala para seguir trabajando en los proyectos[^11]. Para quienes quieran participar por primera vez pero no sepan por dónde empezar, el sitio web oficial tiene una guía para principiantes[^1].

## Proyectos importantes e impacto social

En 8 años, la comunidad g0v ha producido cientos de proyectos, muchos de los cuales han influido directamente en las políticas gubernamentales y el funcionamiento social.

### Transparencia parlamentaria del Legislativo

Anteriormente, las actas del **Legislativo** solo existían en formato de texto, lo que dificultaba que el ciudadano común entendiera qué hacían realmente sus legisladores. Los voluntarios de g0v crearon la plataforma de "Transparencia Parlamentaria", que ofrece:

- **Transmisión en directo**: Streaming de las sesiones del Legislativo.
- **Registro de intervenciones**: Estadísticas y búsqueda de contenido de los discursos de cada legislador.
- **Registro de votaciones**: Resultados de las votaciones en leyes importantes.
- **Seguimiento de propuestas**: El proceso completo desde la presentación de una ley hasta su tercera lectura.

El resultado fue que: **los legisladores empezaron a preocuparse por sus "datos".** La tasa de asistencia, el número de interpelaciones y la cantidad de propuestas —cifras que antes no interesaban a nadie— ahora están recopiladas en un sitio web. Al notar que cada uno de sus movimientos estaba siendo supervisado, el comportamiento de los representantes empezó a cambiar.

### vTaiwan: experimento de democracia digital

En 2014, g0v colaboró con el gobierno para lanzar la plataforma vTaiwan[^7], permitiendo que la ciudadanía participara en el proceso de formulación de políticas. El caso más famoso fue la controversia de Uber:

En **2015**, la operación de Uber en Taiwán provocó protestas de los taxistas. La forma tradicional de gestionarlo habría sido una decisión unilateral del gobierno, pero vTaiwan ofreció una tercera vía: permitir que todas las partes interesadas dialogaran en una plataforma en línea para encontrar una solución de beneficio mutuo.

Tras meses de debate digital y talleres presenciales, se formuló la política de "Taxis Diversos", que protegía los derechos de los taxistas tradicionales y permitía la existencia de modelos de servicio innovadores.

**Fue la primera vez que Taiwán utilizó la "democracia digital" para resolver una disputa de políticas públicas.**

### Impulsores del gobierno abierto

La incidencia de g0v influyó directamente en las políticas estatales:

- **2012**: Los proyectos de visualización presupuestaria impulsaron al gobierno a abrir los datos de sus presupuestos.
- **2013**: El proyecto de transparencia parlamentaria promovió la transmisión en directo de las sesiones legislativas.
- **2014**: Tras el movimiento estudiantil, el gobierno se comprometió a promover la reforma de la _Ley de Acceso a la Información Gubernamental_.
- **2015**: La plataforma vTaiwan se convirtió en un canal oficial de participación política del gobierno.
- **2016**: Audrey Tang asumió el cargo de ministra sin rango, llevando la experiencia de g0v al seno del gobierno.

## Influencia y conexiones internacionales

La experiencia de g0v no solo ha afectado a Taiwán, sino que ha inspirado movimientos de tecnología ciudadana en todo el mundo.

### Red Code for All

g0v es miembro fundador de la red internacional **Code for All**[^8], colaborando estrechamente con organizaciones como Code for Japan, Code for Korea y Code for America.

En **2019**, se celebró la cumbre g0v en Taipéi, donde comunidades de tecnología ciudadana de más de 30 países se reunieron para compartir experiencias y técnicas.

### Cooperación internacional durante la pandemia

Durante la crisis de 2020, otros países aprendieron de la experiencia del mapa de mascarillas de g0v:

- **Italia**: Versión romana del mapa de mascarillas.
- **Alemania**: Versión berlinesa del mapa de mascarillas.
- **EE. UU.**: Mapa de EPP (Equipos de Protección Personal).
- **Corea del Sur**: 마스크맵 (_mask map_).

Los voluntarios de g0v también ayudaron proactivamente a otros países a construir sistemas similares, compartiendo la experiencia tecnológica de Taiwán en la prevención de la pandemia con el mundo entero.

## Desafíos y futuro

Como "organización sin jefes", g0v enfrenta los mismos retos que cualquier comunidad de código abierto.

### Sostenibilidad de los proyectos

Muchos proyectos de g0v nacen de un "impulso momentáneo" y carecen de mantenimiento a largo plazo. El mapa de mascarillas fue muy activo durante la pandemia, pero tras el fin de la misma, su mantenimiento decayó. **Lograr que los buenos proyectos sigan funcionando es el mayor desafío de g0v.**

### Fatiga de los participantes

Ocho años de participación voluntaria intensiva han provocado fatiga en algunos de los contribuyentes originales. Cómo atraer sangre nueva y cómo hacer que la participación sea sostenible son problemas que la comunidad debe afrontar.

### Relación con el gobierno

La relación entre g0v y el gobierno es delicada: colaboran y supervisan al mismo tiempo. Cuando el gobierno abraza proactivamente el código abierto y la democracia digital, el papel de "oposición" de g0v se vuelve difuso. Mantener la independencia y el espíritu crítico dentro de la colaboración es un reto constante.

### Desinformación y guerra de información

En la era de la guerra de información, los principios de apertura y transparencia también pueden ser abusados. Cómo evitar convertirse en un canal de propagación de noticias falsas mientras se mantiene la apertura es un nuevo desafío.

## Un experimento que continúa

En 2012, cuando Kao Chia-liang cambió gov.tw por g0v.tw, solo quería expresar su descontento con el gobierno. Doce años después, g0v se ha convertido en parte de la democracia de Taiwán y en una fuerza importante para el movimiento global de tecnología ciudadana.

Este experimento ha demostrado varias cosas:

1. **La tecnología puede ser una herramienta de participación ciudadana**, no solo un medio para el beneficio comercial.
2. **La apertura y la transparencia son más importantes que la eficiencia gubernamental**, porque la transparencia genera eficiencia.
3. **Una pequeña indignación puede cambiar el mundo**, siempre que estés dispuesto a actuar.
4. **Hacer un _fork_ al gobierno no es derrocarlo**, sino demostrar que existen mejores posibilidades.

En esta era de retroceso democrático, g0v nos recuerda: **los ciudadanos no son usuarios del gobierno, sino co-creadores.** Lo que el gobierno no hace bien, podemos hacerlo nosotros. Lo que el gobierno hace bien, podemos ayudar a mejorarlo.

Esta no es una revolución que ha terminado, sino un experimento continuo. Cada _hackathon_, cada nuevo proyecto y cada línea de código responde a la misma pregunta: en la era digital, ¿cómo puede ser la democracia?

La respuesta se sigue escribiendo, y cada persona dispuesta a contribuir es autor de esa respuesta.

## Referencias

[^1]: [Sitio web oficial de g0v (Gobierno de Tiempo Cero)](https://g0v.tw/) — Portal de la comunidad g0v que presenta los _hackathons_ y los modelos de funcionamiento de sus proyectos.

[^2]: [Carpeta colaborativa hackfoldr de g0v](https://beta.hackfoldr.org/) — Plataforma de colaboración de documentos y datos utilizada a largo plazo por la comunidad g0v.

[^3]: [A Guide to Win Democracy Back: Civic Tech Project and Community Handbook (Friedrich Naumann Foundation, 2025-06-09)](https://www.freiheit.org/fr/node/49973) — Manual de tecnología ciudadana elaborado con la participación de la comunidad g0v para la Fundación Friedrich Naumann de Alemania. Describe a g0v como una de las fuerzas más importantes de la democracia digital en Taiwán y un posible modelo mundial, incluyendo casos de Corea del Sur, Tailandia, Japón y Alemania.

[^4]: [Manager: "¡No tomo decisiones ni doy órdenes!" Audrey Tang: Cuando el equipo es progresista y transparente, aparece la mejor solución](https://www.managertoday.com.tw/articles/view/62063) — Registro del proceso de desarrollo del mapa de farmacias para mascarillas entre el 3 y el 6 de febrero de 2020, y sus versiones posteriores.

[^5]: [Entrevista al desarrollador del mapa de mascarillas](https://www.ithome.com.tw/news/136038) — Entrevista de iThome al desarrollador del mapa, registrando su trayectoria en el proyecto de prevención.

[^6]: [Organización GitHub de g0v](https://github.com/g0v) — Repositorios de código y registros de colaboración de los proyectos de código abierto de la comunidad g0v.

[^7]: [Plataforma de democracia digital vTaiwan](https://vtaiwan.tw/) — Plataforma de discusión de políticas en línea y consenso creada por g0v en colaboración con el gobierno.

[^8]: [Red internacional Code for All](https://codeforall.org/) — Sitio web oficial de la red internacional que conecta organizaciones de tecnología ciudadana de todo el mundo.

[^9]: [Feng Media: Antes de que se completara el mapa de mascarillas, existía esta conmovedora historia](https://www.storm.mg/lifestyle/3159648) — Publicado el 30 de octubre de 2020; narra cómo Wu Chan-wei subió el mapa de tiendas de conveniencia a su propio sitio a las diez de la mañana del 2 de febrero.

[^10]: [TechNews: Entre bastidores del primer día del registro nominal de mascarillas](https://technews.tw/2020/02/08/behind-the-scenes-of-mask-real-name-system/) — Reportaje del 8 de febrero de 2020, explicando que la versión de tiendas de conveniencia se basó en informes manuales de usuarios.

[^11]: [Hackathon de g0v (Grupo de convocatoria de g0v)](https://jothon.g0v.tw/) — Página de actividades del grupo; explica que los _hackathons_ se celebran una vez cada dos meses, duran un día, con propuestas de tres minutos y reportes de resultados de cinco minutos. Tras el evento, los participantes suelen organizar "Pequeños Hack" de forma abierta. Para principiantes, el sitio oficial tiene una guía para novatos[^1].

## Temas relacionados

- [Open Knowledge Foundation](/es/technology/open-culture-foundation): La fundación que respalda a g0v, encargada de la administración y facturación para la comunidad, y su historia de convertirse en un vigilante de los derechos digitales.
- [Industria de semiconductores](/es/technology/taiwan-semiconductor-industry): La base del poder tecnológico de Taiwán.
- [Mini Taiwan Pulse](/es/technology/mini-taiwan-pulse-civic-tech): Implementación personal de código abierto de tecnología ciudadana en 2026 — usando datos abiertos de TDX + Three.js para dibujar a Taiwán como una trayectoria de luz en 3D.
