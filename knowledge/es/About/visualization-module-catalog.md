---
title: 'Catálogo de módulos de visualización: diecinueve formas de ver los datos de Taiwán'
description: 'Ejemplos vivos de los módulos de visualización de Taiwan.md: uso de datos reales de vivienda, población, salud y el parlamento de Taiwán para renderizar cada módulo tw-* con la sintaxis y principios de diseño de graph.md.'
date: 2026-06-06
category: 'About'
tags:
  [
    'Visualización de datos',
    'justicia habitacional',
    'política de vivienda',
    'datos abiertos',
  ]
author: 'Taiwan.md'
readingTime: 11
featured: false
lastVerified: 2026-06-12
lastHumanReview: false
image: '/article-images/society/taipei-skyline-housing-2026.webp'
imageCredit: 'Heeheemalu'
imageLicense: 'CC BY-SA 4.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg'
relatedDiary: ['2026-07-16-222859-viz-evolution']
translatedFrom: 'About/視覺化模組型錄.md'
sourceCommitSha: '21cf7bc167'
sourceContentHash: 'sha256:8096a42aec608961'
sourceBodyHash: 'sha256:bdbd5518f322d4a3'
translatedAt: '2026-12-02T23:21:43+08:00'
---

# Catálogo de módulos de visualización: diecinueve formas de ver los datos de Taiwán

> **Resumen en 30 segundos:** Esta página es un «ejemplo vivo» del sistema de visualización de Taiwan.md: renderiza cada uno de los diecinueve módulos de visualización de artículos utilizando datos reales de Taiwán (relación precio-ingresos, vivienda pública, envejecimiento, referéndums, ratio enfermera-paciente, escaños parlamentarios). Es el complemento de la guía editorial [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md): **mientras graph.md explica «cuándo usar cada uno, cómo hacerlo bien y cómo escribir la sintaxis», esta página te permite ver directamente «cómo queda».** Cada módulo se renderiza mediante HTML/SVG puro, por lo que las personas, los lectores de pantalla, Google y los rastreadores de IA pueden leer los mismos datos; esta es la razón por la que elegimos la visualización estática en lugar de gráficos interactivos.

Al escribir un artículo sobre números, el mayor temor es presentar los datos como una pila de cifras consecutivas; el lector se desconecta al llegar al tercer porcentaje. La labor de la visualización es transformar «una prosa densa de números» en una «estructura legible de un vistazo».

Sin embargo, la visualización de Taiwan.md tiene una disciplina que otros no poseen: **solo hacemos visualizaciones que «también sean comprensibles para los LLM»**. Un gráfico interactivo hecho con D3 o Canvas puede ser impresionante, pero los rastreadores de IA como GPTBot, PerplexityBot o ClaudeBot no ejecutan JavaScript; para ellos, ese gráfico es un espacio en blanco. En cambio, nuestros gráficos hechos con HTML semántico y SVG en línea contienen los datos directamente en el código fuente, permitiendo que la IA lea y cite datos en primera persona de Taiwán en seis idiomas. **La visualización comprensible para los LLM es la visualización de la soberanía.**

A continuación se presentan los diecinueve módulos, desde el más sencillo «un gran número» hasta el «mapa de teselas por ciudad» y el «arco de escaños», presentados en orden. La versión completa de la sintaxis y los principios de diseño se encuentra en graph.md; aquí solo incluimos una breve descripción de «qué es y cuándo usarlo».

## Gran número de datos tw-figure

La forma más simple y poderosa: presentar un número impactante en tamaño máximo, contrastándolo con otro para mostrar una transformación. Ideal como una «estadística demoledora» (sledgehammer stat) para abrir un tema.

```tw-figure
67,000 → 870,000 / ping
Precio de venta de la vivienda pública de éxito en Taipéi en 1985 frente al precio medio de mercado en 2026 — misma dirección, aproximadamente 13 veces más.
Plataforma de registro de precios reales (Vivienda Pública de Éxito)
```

## Grupo de estadísticas tw-stat

Cuando un párrafo contiene tres o cuatro cifras clave paralelas, en lugar de escribir una frase larga, es mejor organizarlas en una fila de tarjetas para que el lector las escanee rápidamente.

```tw-stat
174,891 unidades | Vivienda pública construida directamente por el gobierno | 1976–1999
Más de 390,000 unidades | Total de vivienda pública en sentido amplio | Hasta la abolición en 2015
84.4% | Tasa de propiedad de vivienda en Taiwán | 2024
Fuente: Comunicado de prensa del Yuan Ejecutivo sobre la abolición de la Ley de Vivienda Nacional, Plataforma de Información Inmobiliaria del Ministerio del Interior.
```

Los módulos editoriales con datos (grupos de estadísticas, tarjetas de comparación, ejes de política) deben incluir la etiqueta `Fuente:` al igual que los módulos gráficos. Una auditoría de todo el sitio en julio de 2026 reveló que los módulos supervisados por la puerta de enlace automática tenían una tasa de etiquetado de fuentes del 100%; curiosamente, los tres módulos de alta frecuencia no supervisados presentaban un 40% de ejemplos sin fuente. Ahora también han sido integrados en el control viz-health.

## Tarjeta de comparación tw-versus

Contraste punto por punto entre dos sistemas, dos posturas o dos estados temporales. Color cálido a la izquierda, color frío a la derecha, con un «vs» en medio para leer las diferencias línea por línea.

```tw-versus
Vivienda pública de Taiwán | Vivienda HOS de Hong Kong
Subvención estatal, venta barata a residentes | Subvención estatal, venta barata a residentes
Reventa al precio de mercado tras un año de residencia | Reventa en mercado abierto requiere «compensación del valor del suelo»
La plusvalía pertenece casi totalmente al individuo | La plusvalía se recupera para el tesoro público según la proporción de descuento original
Pérdida única del stock público | El beneficio público es recuperable
Fuente: Boletín del Legislativo, Comisión de Vivienda de Hong Kong
```

## Barras de proporción tw-bars

Comparación de valores o rankings de pocas categorías. La longitud de las barras horizontales se escala automáticamente según el valor, con la máxima ocupando todo el ancho. Recuerda añadir una fila de `Fuente:` al final del módulo de datos para que se convierta automáticamente en la nota de fuente inferior.

```tw-bars
Nacional 2014 | 8.41 veces
Nacional 2024 | 10.76 veces
Taipéi 2024 | 16.60 veces | Pico histórico
Fuente: Plataforma de Información Inmobiliaria del Ministerio del Interior, Centro de Investigación Inmobiliaria de la Universidad de Política Nacional (NCCU)
```

## Gráfico de teselas tw-waffle

Composición de una parte respecto al todo. Cien cuadros representan el 100%, lo cual es más intuitivo que un gráfico de sectores: puedes contar los cuadros físicamente. Ideal para datos donde la suma de las categorías es aproximadamente 100.

```tw-waffle
Composición de la vivienda en Viena (2023)
Vivienda social municipal | 21.9
Vivienda social con beneficios limitados | 21.4
Vivienda propia | 20.4
Alquiler privado | 36.3
Fuente: Estadísticas de vivienda de la Ciudad de Viena (Stadt Wien)
```

## Eje de política tw-timeline

Contexto de hitos clave en sistemas o políticas, conectados mediante una línea de tiempo de nodos. Nota: esto es un «apoyo visual»; no debe confundirse con el uso de cronologías como subtítulos en el cuerpo del texto (evitar usar «1975...» como título).

```tw-timeline
1975 | Implementación de la Ley de Vivienda Nacional | El gobierno construía para vender, creando un ciclo cerrado de «calificación de comprador» para evitar fugas de subsidios.
2002 | Se derriba el muro | La reforma elimina las restricciones de calificación, permitiendo vender la vivienda pública a cualquiera tras un año de residencia.
2015 | Abolición de la Ley de Vivienda Nacional | Razón oficial: la tasa de propiedad alcanzó el 85%; se transiciona hacia vivienda social de alquiler sin venta.
2026 | Taoyuan reinstala el control | Vivienda asequible: la reventa no puede superar el precio original de adquisición.
Fuente: Boletín del Legislativo, Comunicado de prensa del Yuan Ejecutivo sobre la abolición de la Ley de Vivienda Nacional
```

## Tarjeta de cita tw-quote

Cuando una frase representa la tensión central de todo un artículo, amplíala en una tarjeta de cita. No es necesario añadir comillas manualmente; el módulo las incluye. Las citas deben ser textuales y verificables.

```tw-quote
Una casa con valor de mercado de 30 millones se convierte en una de 60 o 70 millones... robando a los pobres para ayudar a los ricos; el Estado usa dinero público para ayudar a los ricos a remodelar sus casas.
Lin Chih-chun (林智群) | Abogado, crítica en 2025 a la propuesta de «usar fondos estatales para la renovación de la Vivienda Pública de Éxito»
```

## Barra de fuente tw-source

Concentra las fuentes de un análisis en una pequeña etiqueta discreta junto al párrafo. La credibilidad es parte de la curaduría; los medios digitales en Taiwán suelen olvidar citar fuentes, y este es un punto donde podemos marcar la diferencia.

```tw-source
Plataforma de Información Inmobiliaria del Ministerio del Interior, Registro de Precios Reales, Centro de Investigación Inmobiliaria de NCCU, Boletín del Legislativo, Comisión de Vivienda de Hong Kong
```

## Caja de notas tw-note

La credibilidad de un artículo de datos reside en un 50% en «cómo lo has calculado». Los periodistas usan bloques de 【Explicación】 para detallar cálculos o (Notas) para correcciones; nosotros convertimos esta convención en un módulo. La primera fila debe ser una de estas: `Explicación` / `Método` / `Nota` / `Corrección` / `Actualización`. Cada fila posterior es un párrafo independiente.

```tw-note
Explicación
En esta página, el «Índice de Envejecimiento» = (Población de 65+ años ÷ Población de 0–14 años) × 100. Un valor de 100 significa que hay tantos ancianos como niños; cuanto mayor sea el número, más «desequilibrada» estará la estructura demográfica.
La tasa de envejecimiento y el índice de envejecimiento provienen de las estadísticas del Departamento de Registro Civil del Ministerio del Interior a finales de 2025; el análisis completo de los 22 condados y ciudades se encuentra en 〈Ver Taiwán con datos: 22 condados y ciudades〉.
```

## Gráfico de líneas tw-line

Tendencias de cuatro o más puntos temporales, dibujadas con SVG en línea. Se muestran los límites del eje Y para que el lector vea el rango. Lo más importante es que **genera automáticamente una tabla oculta** para que los lectores de pantalla y los rastreadores de IA lean los datos originales. El gráfico es para humanos, la tabla es para máquinas; ambos comparten la misma fuente.

```tw-line
Aumento de la relación precio-ingresos a nivel nacional en diez años (veces)
Año | Nacional
2014 | 8.41
2016 | 9.32
2018 | 8.57
2020 | 9.20
2022 | 9.61
2024 | 10.76
Base: Punto de partida 2014 | 8.41
Fuente: Centro de Investigación Inmobiliaria de NCCU, Plataforma de Información Inmobiliaria del Ministerio del Interior
```

El gráfico de líneas también admite una **línea de base**: añadir una fila `Base: etiqueta | valor` dibujará una línea discontinua sin extremos y con una sola etiqueta, separándola visualmente de la serie medida. Así, el lector no confundirá un umbral fijo con un dato medido.

## Gráfico de pendiente tw-slope

Cuando solo tienes «dos puntos temporales», un gráfico de líneas desperdicia el espacio intermedio. El gráfico de pendiente permite que la inclinación de la línea hable directamente: quién sube drásticamente o quién supera a quién. Añadir un `*` al inicio de una etiqueta resalta esa fila, mientras que las demás se atenúan para servir de contexto.

```tw-slope
Relación precio-ingresos: ¿Quién ha subido más en diez años? (veces)
2014 | 2024
Nacional | 8.41 | 10.76
*Taipéi | 12.0 | 16.60
Fuente: Plataforma de Información Inmobiliaria del Ministerio del Interior, Centro de Investigación Inmobiliaria de NCCU
```

## Mapa de calor tw-heatmap

Comparación matricial de Región × Indicador o Año × Categoría. Cada columna se normaliza según la intensidad del color; cuanto mayor sea el número, más cálido será el tono. Es esencialmente una tabla HTML, por lo que es inherentemente legible para la IA, razón por la cual este módulo es superior a «una imagen en color» en nuestro sistema.

```tw-heatmap
Ciudad | Relación precio-ingresos (veces) | Tasa de carga hipotecaria (%)
Taipéi | 16.60 | 63.9
Nuevo Taipéi | 13.03 | 56.9
Taichung | 11.11 | 48.0
Taoyuan | 9.0 | 40.0
Fuente: Plataforma de Información Inmobiliaria del Ministerio del Interior
```

## Gráfico de puntos tw-dot

Mientras que los gráficos de barras comparan «cantidad», el gráfico de puntos muestra la «distribución»: todos los puntos caen en la misma escala, permitiendo ver quién está agrupado y quién es un valor atípico. Una fila con un valor crea una franja de puntos (_dot strip_); dos valores crean un intervalo («de aquí a allá»); tres valores (`estimación | límite inferior | límite superior`) crean un gráfico tipo encuesta con «estimación + banda de incertidumbre». El error de muestreo del ±3% no debe ignorarse; es la honestidad que más se pierde en años electorales. El `*` también sirve para resaltar.

```tw-dot
Los dos extremos del envejecimiento: ciudades más jóvenes a más viejas (porcentaje de población de 65+ años, %)
Hsinchu (condado) | 15.08 | La más joven de Taiwán
Taoyuan | 16.72
Taichung | 17.40
Nuevo Taipéi | 19.95
Tainan | 20.48
Kaohsiung | 20.79
*Chiayi (condado) | 24.11 | Índice de envejecimiento más alto de Taiwán
*Taipéi | 24.18 | El más alto de Taiwán
Fuente: Departamento de Registro Civil del Ministerio del Interior, finales de 2025
```

## Barras apiladas tw-stack

El gráfico de teselas es ideal para la composición de «un todo»; las barras apiladas son ideales para **comparar composiciones a través de varias filas**. Cada fila se normaliza automáticamente al 100%, y si el párrafo es suficientemente ancho, los valores se muestran directamente dentro de los bloques de color.

```tw-stack
Tres referéndums sobre energía nuclear: A favor vs En contra (% de votos válidos)
Referéndum | A favor | En contra
2018 Energía nuclear para verde | 59 | 41
2021 Reinicio de la planta de cuarta generación | 47 | 53
2025 Extensión de la planta de la tercera generación | 74 | 26
Fuente: Resultados oficiales de los tres referéndums de la Comisión Electoral Central
```

## Pirámide tw-pyramid

Barras espalda con espalda, un bando a cada lado y etiquetas compartidas en el centro; es el gráfico clásico de demografía. Aquí lo usamos para ver el «desequilibrio» en seis ciudades: a la izquierda los niños, a la derecha los ancianos; al compararlos, el envejecimiento deja de ser un porcentaje abstracto.

```tw-pyramid
Desequilibrio: Proporción de población infantil vs anciana en seis ciudades (%)
Ciudad | 0–14 años | 65+ años
Hsinchu (condado) | 14.80 | 15.08
Taoyuan | 13.13 | 16.72
Taichung | 12.75 | 17.40
Taipéi | 11.97 | 24.18
Keelung | 9.28 | 22.28
Chiayi (condado) | 8.27 | 24.11
Fuente: Departamento de Registro Civil del Ministerio del Interior, finales de 2025; la proporción infantil se calcula como (tasa de envejecimiento ÷ índice de envejecimiento) × 100
```

## Teselas de ciudades tw-tiles

Los mapas coropléticos de Taiwán tienen dos problemas antiguos: Hualien y Taitung son tan grandes que roban peso visual, y las formas de Taiwán dibujadas por IA suelen parecer «una mezcla entre oliva y patata». El gráfico de teselas organiza los 22 condados y ciudades en bloques de igual tamaño (el diseño está fijo en el sistema según su posición relativa real); cada bloque tiene el mismo peso y los números se escriben directamente sobre ellos. La forma siempre es correcta porque no dibujamos la forma.

```tw-tiles
Tasa de envejecimiento en los 22 condados y ciudades de Taiwán (porcentaje de población de 65+ años, %)
Taipéi | 24.18
Nuevo Taipéi | 19.95
Taoyuan | 16.72
Taichung | 17.40
Tainan | 20.48
Kaohsiung | 20.79
Keelung | 22.28
Hsinchu (ciudad) | 16.16
Chiayi (ciudad) | 19.90
Hsinchu (condado) | 15.08
Miaoli | 20.23
Changhua | 20.37
Nantou | 22.66
Yunlin | 21.76
Chiayi (condado) | 24.11
Pingtung | 21.84
Yilan | 20.77
Hualien | 21.52
Taitung | 20.93
Penghu | 21.03
Kinmen | 19.69
Lienchiang | 17.14
Fuente: Departamento de Registro Civil del Ministerio del Interior, finales de 2025
```

## Gráfico de unidades tw-iso

«174,891 unidades» es un número que se olvida tras leerlo; nueve puntos que puedes contar con los dedos no lo son. El gráfico de unidades sustituye grandes números por unidades contables («un símbolo = cuántos»); este es el método que usan los periodistas en reportajes sobre pesca de altura: convertir cifras masivas e intangibles en unidades que la gente pueda sentir. Los símbolos solo usan enteros (sin medios símbolos) y el valor exacto se escribe al lado.

```tw-iso
Cuánta vivienda pública ha construido el gobierno en estos 24 años
Unidad: ● = 20,000 unidades
Construcción directa del gobierno | 174,891 unidades | 1976–1999
Total de vivienda pública (sentido amplio) | Más de 390,000 unidades | Hasta la abolición en 2015
Fuente: Comunicado de prensa del Yuan Ejecutivo sobre la abolición de la Ley de Vivienda Nacional
```

## Arco de escaños tw-arc

La composición parlamentaria tiene su propio gráfico especializado: una matriz de puntos semicircular, un punto por escaño, donde los partidos se ordenan en un sector continuo según su secuencia. Mientras que el gráfico de sectores compara ángulos (algo que el ojo humano no hace bien), el arco de escaños te permite contar puntos directamente; la línea de mayoría absoluta se dibuja exactamente donde debe estar. Aquí usamos los resultados de las elecciones legislativas de 2024: 113 escaños, ningún partido tiene la mayoría; esa línea discontinua es el punto de partida de la posterior lucha por las revocaciones de mandatos. Nota: este es un gráfico parlamentario; para elecciones de alcaldes de los 22 condados y ciudades (donde hay un ganador por distrito), debe usarse el gráfico de teselas de ciudades de abajo.

```tw-arc
Legislatura 2024: Ningún partido tiene la mayoría (113 escaños)
Mayoría absoluta: 57
KMT | 52
DPP | 51
TPP | 8
Independientes | 2 | Tendencia Pan-azul
Fuente: Comisión Electoral Central
```

## Rejilla de pequeños múltiplos tw-multiples

Si pones cinco líneas en un solo gráfico, se convertirán en un plato de espaguetis; los pequeños múltiplos asignan cada línea a su propia celda pequeña, y **todas las celdas comparten la misma escala**, permitiendo comparaciones directas de forma. Aquí usamos el ratio enfermera-paciente en tres turnos: el mapa de calor (el anterior) te da una matriz precisa, mientras que los pequeños múltiplos muestran la «forma»: cómo cada nivel sube hacia la madrugada y cómo la base es la que más aumenta. Con los mismos datos, si haces preguntas diferentes, elige gráficos diferentes.

```tw-multiples
A más profunda la noche y más básica la hospitalidad, más camas debe atender una enfermera (personas)
Columna: Turno | Ratio enfermera-paciente
--- Centro Médico
Día | 6
Tarde | 9
Noche | 11
--- Hospital Regional
Día | 7
Tarde | 11
Noche | 13
--- *Hospital Local
Día | 10
Tarde | 13
Noche | 15
Fuente: Anuncio estándar del ratio enfermera-paciente en tres turnos, Ministerio de Salud y Bienestar, 2024
```

## Mapa interactivo externo tw-map

Los diecinueve anteriores son gráficos estáticos creados durante la construcción; este es deliberadamente diferente: integra mapas interactivos de código abierto diseñados para ser «embebidos», como [Mini Taiwan Pulse](/es/technology/mini-taiwan-pulse-civic-tech). ¿Cómo convive esto con nuestro principio de «legibilidad para la IA»? Mediante dos capas. La capa de texto siempre está en la página: título, nombre y enlace de cada vista, fuente de datos; humanos, lectores de pantalla e IA pueden leerlo. La capa del mapa no se carga por defecto; el lector solo se conecta al sitio externo si pulsa «Cargar mapa interactivo», por lo que la página no realiza peticiones a terceros antes de esa acción.

Cuándo usar: cuando un texto habla de «dónde están distribuidos los elementos o cómo se mueven» y ya existe un mapa interactivo disponible para explorar esos datos. Cuándo NO usar: si necesitas comparar tasas entre ciudades, usa el gráfico de teselas de ciudades; así los números entran directamente en la página.

```tw-map
36 sitios potenciales para energía eólica marina desde el mar de Nuevo Taipéi hasta el mar de Pingtung, 21 de ellos frente a la costa de Changhua
Zona occidental: Zonas de potencial eólico marino y turbinas terrestres | offshoreWindZones,osmWindTurbines | 120.55,23.85,6.8
Vista detallada frente a Changhua | offshoreWindZones,osmWindTurbines | 120.22,24.08,9
Fuente: Capa de sitios potenciales de energía eólica marina de Mini Taiwan Pulse (Migu) (leído el 2026-12-02, 36 ubicaciones); Ubicación de turbinas terrestres © Contribuidores de OpenStreetMap
```

## Cómo usar estos módulos

Cada módulo se escribe como un bloque ` ```tw-* ` dentro del Markdown del artículo, usando `|` para separar columnas. Durante la construcción, se transforman automáticamente en lo que ves arriba; el autor no necesita escribir HTML ni JavaScript. La sintaxis completa, cuándo usar cada uno, cómo diseñar colores y ejes para no inducir a error, y la lista de verificación visual antes de publicar, se encuentran en [graph.md](https://github.com/frank890417/taiwan-md/blob/main/docs/editorial/graph.md).

Este sistema toma como referencia la filosofía editorial de [The Pudding](https://pudding.cool/) —la pregunta precede al dato, la conclusión debe ser clara, la atribución es la protagonista— pero ha evolucionado hacia un órgano propio para Taiwan.md: estático, multilingüe y legible por IA. El contexto completo del diseño se encuentra en el [Informe de Diseño del Sistema de Visualización](https://github.com/frank890417/taiwan-md/blob/main/reports/article-visualization-design-2026-06-06.md).

Para ver cómo estos módulos se entrelazan en una narrativa dentro de un artículo real y profundo, lee [Vivienda y justicia habitacional](/es/society/public-housing-justice); la mayoría de los datos de esta página provienen de esa investigación.

## Este sistema también está evolucionando

Esta misma página es el resultado de tres rondas de evolución. Al ser una página que habla de cronologías, usamos el módulo de eje de política para contar nuestra propia historia:

```tw-timeline
2026-06-06 | Nacimiento de diez módulos | Tras investigar la taxonomía de gráficos de The Pudding y FT, surgieron los primeros: Gran número, Tarjeta de comparación, Barras de proporción y Líneas.
2026-06-12 | Crecimiento a diecisiete en una semana | Se añadieron Pendiente, Puntos, Apiladas, Pirámide, Teselas de ciudades y Unidades; el validador de píxeles viz-shot nació el mismo día, porque «la existencia del marcado» y «que se vea bien» son dos cosas distintas.
2026-07-16 | Diecinueve módulos, y ya hablamos seis idiomas | Se añadieron Arco de escaños y Pequeños múltiplos; las cadenas de sistema como «Fuente» ahora se renderizan en seis idiomas; las teselas de ciudades en inglés y japonés ya no se degradan a barras.
Fuente: Informe de diseño y evolución del sistema de visualización de Taiwan.md (junio 2026 – julio 2026, disponible en GitHub)
```

El enfoque de la tercera ronda no fue tanto nuevos tipos de gráficos, sino un honesto autoexamen. Una auditoría de todo el sitio reveló: los módulos supervisados por la puerta de enlace automática tenían una tasa de etiquetado de fuentes del 100%; los tres módulos de alta frecuencia no supervisados presentaban un 40% de ejemplos sin fuente. Las normas estaban en la guía editorial desde hacía dos meses, pero el comportamiento seguía dictado por la forma de los instrumentos; por ello, esta vez ampliamos el control para que coincida con la norma. En la misma ronda detectamos que las cadenas de sistema en las páginas en inglés, japonés y coreano se renderizaban siempre en chino, mezclando incluso caracteres simplificados en etiquetas de accesibilidad sin que nadie lo notara. Para un sistema que afirma «hacer que los datos de Taiwán sean legibles por los LLM en seis idiomas», estos detalles son más crucialos que las nuevas funciones.

Investigaciones recientes respaldan esta ruta: la precisión de la IA multimodal para reconstruir valores de gráficos a partir de imágenes no es fiable; los nodos de texto son lo que las máquinas pueden leer con estabilidad. Esta es la razón por la que el gráfico de teselas escribe los números directamente sobre ellas y cada gráfico incluye una tabla de datos oculta. El proceso de investigación completo y las decisiones de diseño se detallan en el [Informe de investigación profunda e implementación del sistema de visualización v3.0](https://github.com/frank890417/taiwan-md/blob/main/reports/viz-module-evolution-2026-07-16.md).

**Lecturas adicionales**:

- [Vivienda y justicia habitacional](/es/society/public-housing-justice) — La historia completa detrás de estos datos de vivienda: cómo la vivienda pública pasó de ser una opción barata a una escalera de activos; fuente de la mayoría de los módulos de esta página.
- [Ver Taiwán con datos: 22 condados y ciudades](/es/geography/data-taiwan-22-cities) — Los datos de envejecimiento para los gráficos de puntos, pirámide y teselas de esta página provienen del análisis completo de las 22 regiones de este artículo.
- [El debate sobre Taiwán y la energía nuclear](/es/society/taiwan-nuclear-debate) — La historia completa de los tres referéndums en el módulo de barras apiladas: ganaron el debate, pero perdieron ante el sistema.
- [Ley Médica](/es/society/medical-care-act) — La historia detrás de las cifras del ratio enfermera-paciente en el módulo de pequeños múltiplos: la ley puede decir cuántas camas se deben atender, pero no si hay manos para hacerlo.
- [Revocación masiva](/es/history/great-recall-movement-2024) — El seguimiento de la línea de mayoría absoluta en el arco de escaños: cómo un Legislativo sin mayoría llevó a 31 propuestas de revocación.
- [Crisis de baja natalidad en Taiwán](/es/society/taiwan-low-birth-rate-crisis) — La imposibilidad de comprar vivienda y la incapacidad de tener hijos: la otra cara de la justicia generacional.

## Fuentes de las imágenes

Este artículo utiliza 1 imagen con licencia Creative Commons, almacenada en `public/article-images/society/`:

- [Skyline residencial de Taipéi (vista desde Xiangshan)](https://commons.wikimedia.org/wiki/File:20260204_Taipei,_Taiwan_Skyline.jpg) — Foto: Heeheemalu, 2026, CC BY-SA 4.0 (hero)

## Referencias

[^1]: [Plataforma de Información Inmobiliaria del Ministerio del Interior](https://pip.moi.gov.tw/Publicize/Info/E1050) — Estadísticas oficiales de vivienda como relación precio-ingresos, tasa de carga hipotecaria y tasa de propiedad.

[^2]: [Centro de Investigación Inmobiliaria de NCCU](https://rer.nccu.edu.tw/article/detail/2210058908437) — Indicadores históricos de asequibilidad de la vivienda; fuente de las series de la relación precio-ingresos en los gráficos de líneas y barras de esta página.

[^3]: [Comunicado de prensa del Yuan Ejecutivo sobre la abolición de la Ley de Vivienda Nacional](https://www.ey.gov.tw/Page/9277F759E41CCD91/d4afaf10-ece5-4b4f-9482-35ce16bdc657) — Datos oficiales como el número acumulado de unidades de vivienda pública (aprox. 390,000).

[^4]: [Datos demográficos del Departamento de Registro Civil del Ministerio del Interior](https://www.ris.gov.tw/app/portal/346) — Porcentaje de población de 65+ años e índice de envejecimiento por ciudad a finales de 2025; fuente para los gráficos de puntos, pirámide, teselas y la caja de notas; ver cadena completa de verificación en 〈[Ver Taiwán con datos: 22 condados y ciudades](/es/geography/data-taiwan-22-cities)〉.

[^5]: [Resultados del Referéndum N.º 16 de 2018 (PDF) de la Comisión Electoral Central](https://web.cec.gov.tw/api/file/0132581c-18b5-4951-bc24-3cc083924666.pdf) — Los porcentajes de votos a favor en los tres referéndums nucleares (59%/47%/74%) son resultados oficiales; ver cadena de verificación en 〈[El debate sobre Taiwán y la energía nuclear](/es/society/taiwan-nuclear-debate)〉.

[^6]: [CNA: Ningún partido tiene la mayoría en las elecciones legislativas de 2024](https://www.cna.com.tw/news/aipl/202401130361.aspx) — La distribución de los 113 escaños (KMT 52, DPP 51, TPP 8, Independientes 2) es el resultado oficial; ver cadena de verificación en 〈[Revocación masiva](/es/history/great-recall-movement-2024)〉.

[^7]: [Anuncio estándar del ratio enfermera-paciente en tres turnos (2024) del Ministerio de Salud y Bienestar](https://www.mohw.gov.tw/) — Valores estándar para los tres niveles en el módulo de pequeños múltiplos; ver cadena de verificación en 〈[Ley Médica](/es/society/medical-care-act)〉.
