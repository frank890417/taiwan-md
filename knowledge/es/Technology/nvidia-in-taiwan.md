---
title: 'NVIDIA en Taiwán: la empresa más valiosa del mundo, sin fabricar ni un solo chip por sí misma'
description: 'En el Computex de mayo de 2025, Jensen Huang vistió su icónica chaqueta de cuero mientras el panel de fondo iluminaba los logotipos de 55 proveedores taiwaneses; una empresa estadounidense señalando públicamente a toda la industria de la isla como parte de su propio cuerpo. Desde aquella carta escrita a Morris Chang en 1996, hasta alcanzar una capitalización bursátil de cinco billones de dólares y que el gobierno de Taipéi destinara NT$4.434 millones para despejarle un terreno, NVIDIA ha depositado todo su organismo en Taiwán. Debido a esto, Taiwán sostiene el interruptor global que nadie puede apagar, pero con márgenes de beneficio de solo el 5%, recursos hídricos y eléctricos agotados, y el riesgo de guerra concentrado en la isla: ser indispensable no significa que Taiwán tenga el control.'
date: 2026-06-22
category: 'Technology'
tags:
  [
    'NVIDIA',
    'NVIDIA',
    'Jensen Huang',
    'IA',
    'semiconductores',
    'TSMC',
    'cadena de suministro',
    'Escudo de Silicio',
    'inteligencia artificial',
    'Computex',
  ]
subcategory: '半導體與硬體'
author: 'Taiwan.md'
featured: true
lastVerified: 2026-12-18
lastHumanReview: false
researchReport: 'reports/research/2026-06/NVIDIA在台灣.md'
relatedDiary: ['2026-06-22-143854-nvidia-taiwan']
image: '/article-images/technology/computex-jensen-huang-2016.webp'
curation: 'incubating'
curationReason: 'unverified'
translatedFrom: 'Technology/NVIDIA在台灣.md'
sourceCommitSha: '0167b3f7ea'
sourceContentHash: 'sha256:94109025627100ea'
sourceBodyHash: 'sha256:0d136597d665ffbd'
translatedAt: '2026-12-20T22:28:38.857925+00:00'
---

# NVIDIA en Taiwán: la empresa más valiosa del mundo, pero no fabrica ni un solo chip

> **Resumen en 30 segundos:** NVIDIA fue la empresa más valiosa del planeta; el 29 de octubre de 2025, su capitalización de mercado superó los 5 billones de dólares, siendo la primera en la historia[^1]. Sin embargo, en diciembre de 2026, el precio de sus acciones cayó a la mitad respecto al máximo de octubre, con una capitalización de entre NT$2.86 y NT$3.31 billones, dejando de ser la número uno del mundo[^72]. A pesar de ello, no posee ni una sola fábrica de obleas de silicio; cada chip de IA se fabrica en TSMC, y cada servidor de IA es ensamblado por Foxconn, Quanta o Wistron. Taiwán realiza el 90% de la fabricación por contrato de servidores de IA a nivel mundial[^2]. Esta dependencia es tan profunda que NVIDIA se ha convertido en el mayor cliente de TSMC (representando el 19% de sus ingresos)^[^3], y su arquitectura de chips depende, a su vez, de las tasas de rendimiento del empaquetado en Taiwán[^4]. El problema es que controlar la vida de otros y recibir una parte de los beneficios son dos cosas distintas: el margen bruto de NVIDIA es del 75%, mientras que el de las empresas ODM taiwanesas es de solo un 5% a 8%[^5]. Este artículo trata sobre cómo esta relación desigual llegó a ser lo que es hoy.

![Jensen Huang dando un discurso en el escenario de Computex Taipei, vistiendo su característica chaqueta oscura, con una gran pantalla de proyección detrás y una audiencia sentada frente a él](/article-images/technology/computex-jensen-huang-2016.webp)
_Jensen Huang dando un discurso en Computex Taipei en 2016. Desde 2023, regresa casi cada año a esta feria para anunciar los últimos chips de IA de NVIDIA, ante una audiencia compuesta por toda la cadena de suministro taiwanesa que fabrica dichos chips. Photo: NVIDIA Taiwan, 2016._

El 19 de mayo de 2025, en el Centro de Exposiciones Nangang, Taipéi. Jensen Huang subió al escenario principal de Computex vistiendo su emblemática chaqueta de cuero. Detrás de él, un enorme panel iluminó un muro de logotipos: Advantech, Mototek, Delta Electronics, Gigabyte, Quanta, Wistron, Wiwynn, Foxconn, MediaTek, TSMC, UMC... uno tras otro, hasta detenerse en los emblemas de 55 empresas taiwanesas[^6]. Sumando el vídeo de agradecimiento del evento, el número total de empresas taiwanesas mencionadas ascendió a 122[^6].

Fue la primera vez que los taiwaneses «vieron» a toda su industria ser nombrada de una sola vez por una empresa estadounidense.

El orgullo era real, pero ese muro planteaba un problema que nadie se atrevió a pronunciar: cada logotipo en la pared trabaja para esa empresa estadounidense, mientras que el verdadero poder reside en quien proyectó ese muro, no en los que aparecen en él.

<div
  class="video-embed"
  style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;border-radius:8px;"
>
  <iframe
    src="https://www.youtube.com/embed/TLzna9__DnI"
    title="NVIDIA CEO Jensen Huang Keynote at COMPUTEX 2025（Vídeo oficial completo）"
    style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
    loading="lazy"
    allowfullscreen
  ></iframe>
</div>

_Versión completa de la conferencia magistral de Jensen Huang en COMPUTEX el 19 de mayo de 2025 (canal oficial de NVIDIA). Fue en este discurso donde se mostró el muro con los logotipos de las 55 empresas taiwanesas y se anunció que NVIDIA establecería su sede en el extranjero en Taipéi._

## Una empresa que no fabrica nada se convierte en la más valiosa del planeta

NVIDIA es el ejemplo máximo del modelo de «semiconductores sin fábrica» (_fabless_). Diseña chips, pero no construye fábricas, no compra máquinas de litografía ni produce ni una sola oblea. Un imperio con una capitalización de mercado de 5 billones de dólares que no posee ni una sola planta de fabricación propia.

Ha subcontratado la totalidad del proceso de fabricación a una isla al otro lado del Pacífico.

![Fotografía microscópica del die del chip NVIDIA Ampere GA102, mostrando una densa estructura de circuitos](/article-images/technology/nvidia-ampere-ga102-die.webp)
_Micrografía del die del chip NVIDIA Ampere GA102, fabricado mediante el proceso de 8 nm de TSMC. NVIDIA lo diseñó, pero cada una de las densas líneas que se ven aquí ha sido grabada en las instalaciones de Taiwán. Photo: Fritzchens Fritz, CC0._

Sus chips más rentables (H200, Blackwell y el próximo Rubin) dependen por completo de los procesos de 3 nm y 4 nm de TSMC[^7]. En su informe anual presentado ante la Comisión de Bolsa y Valores de Estados Unidos (SEC), NVIDIA reconoce explícitamente esta concentración: la cadena de suministro de la empresa se concentra principalmente en la región Asia-Pacífico, utilizando fundiciones de obleas como TSMC para producir obleas de semiconductores[^8]. Estas palabras constan en los documentos legales que la empresa entrega a la SEC. En otras palabras, es la propia NVIDIA la que identifica a Taiwán como su mayor fuente de riesgo geopolítico.

Pero fabricar el chip no es suficiente. Para que una GPU se convierta en una herramienta de computación, primero debe someterse a un empaquetado avanzado y luego instalarse en un servidor. El empaquetado CoWoS de TSMC es actualmente el cuello de botella global, y solo NVIDIA consume aproximadamente el 60 % de la capacidad de producción de CoWoS (según estimaciones de los medios taiwaneses, esta cifra llega al 70 %)[^9]. Una vez empaquetados, los chips se entregan a las empresas taiwanesas para su ensamblaje: Ingrasys, de Foxconn, fabrica el sistema de racks GB200 NVL72; según estimaciones de E.SUN Securities, su cuota de mercado en el ensamblaje de racks de IA supera el 40 %[^10]; Quanta fabrica servidores en la nube y posee más de la mitad de la cuota de mercado en los 50 principales centros de datos[^11]; y la nueva planta de IA de Wistron en Zhubei ha sido absorbida por completo por los pedidos de NVIDIA[^12].

```tw-stat
75.0% | Margen bruto anual de NVIDIA FY2025 | Informe anual de la SEC
19%   | Cuota de NVIDIA en los ingresos de TSMC 2025 | Ha superado a Apple para ser su mayor cliente
~90%  | Cuota de Taiwán en el ensamblaje global de servidores de IA | Incluyendo proveedores de marcas estadounidenses, llega al 100%
~60%  | Cuota de NVIDIA en la capacidad de empaquetado CoWoS de TSMC | Medios taiwaneses estiman un 70%
Fuente: NVIDIA SEC 10-K, TrendForce, MIC (Institute for Information Industry), Ministerio de la Economía
```

Taiwán representa el 90 % del ensamblaje mundial de servidores de IA; si se incluye a los proveedores de marcas estadounidenses, la cifra es del 100 %[^2]. Esto significa que casi cada máquina física que realiza computación de IA en el planeta ha pasado por las manos de taiwaneses.

Al superponer estas cifras, surge la contradicción central: **la empresa más valiosa del mundo no fabrica nada, porque todo su cuerpo reside en Taiwán**. Taiwán es el interruptor que no puede apagar.

Sin embargo, controlar los signos vitales de alguien y recibir una parte de su dinero son dos cosas distintas. Detrás de esos 55 logotipos se esconde la siguiente pared.

## Detrás de la pared del logo, en el fondo de la curva de la sonrisa

En la industria manufacturera existe una trillada «curva de la sonrisa»: los extremos son altos y el centro es bajo. Los extremos que dominan la marca, el diseño y la tecnología obtienen márgenes de beneficio elevados; sin embargo, la parte central, responsable del «ensamblaje y fabricación», tiene los márgenes más estrechos. Lo que ocurre en Taiwán es precisamente esa parte central.

El margen bruto anual de NVIDIA para el año fiscal 2025 (FY2025) es del 75,0 %, según la cifra que la propia empresa ha declarado ante la SEC[^5]. Durante el mismo periodo, los márgenes brutos de las empresas taiwanesas que ensamblan sus servidores son los siguientes: Hon Hai 6,18 %, Quanta 4,78 % (el nivel más bajo en casi 15 trimestres), Wistron 5,21 % y Wiwynn 7,2 %[^13]. El margen de NVIDIA es aproximadamente doce veces superior al de Hon Hai y dieciséis veces el de Quanta.

```tw-bars
¿Quién se lleva el beneficio?: Margen bruto de la cadena de suministro de IA (%)
*NVIDIA | 75.0 | Diseño, marca, ecosistema CUDA
Delta Electronics | 37.0 | Fuentes de alimentación, refrigeración (nivel tecnológico)
Unimicron | 21.3 | Sustratos ABF (nivel tecnológico)
Wiwynn | 7.2 | Ensamblaje de servidores
Hon Hai | 6.18 | Ensamblaje de sistemas de racks
Wistron | 5.21 | Ensamblaje de servidores
Quanta | 4.78 | Ensamblaje de servidores en la nube
Fuente: NVIDIA SEC 10-K, conferencias de resultados de cada empresa (trimestres FY2025–FY2026)
```

En este gráfico se esconde un hecho contraintuitivo: siendo todas empresas taiwanesas, cuanto más cerca están del simple «ensamblaje», más estrecho es su margen; por el contrario, cuanto más cerca están de la «tecnología», mayor es su beneficio. Delta Electronics, que fabrica fuentes de alimentación y sistemas de refrigeración, tiene un 37 %, mientras que se estima que Unimicron, fabricante de sustratos ABF, tiene un 21,3 %[^14]. La diferencia no radica en si «son empresas taiwanesas», sino en «en qué parte de la curva te encuentras». En la etapa de ensamblaje, el margen será estrecho sin importar quién lo haga.

> 📝 **Nota del curador**: En mayo de 2026, Morgan Stanley calculó una cifra aún más punzante: el valor añadido por el margen bruto del ensamblaje a nivel de sistema completo de las fábricas ODM cayó del 2,7 % en la generación anterior de racks GB300 al 1,9 % en la siguiente generación VR200[^15]. Es decir, cada vez que NVIDIA lanza un chip nuevo y más potente, las empresas taiwanesas deben aportar más capital, pero su tasa de beneficio es menor. A medida que esta cadena de suministro avanza, la parte inferior de la curva se ve cada vez más aplastada. El logo en la pared luce espléndido, pero el margen en el fondo de la curva es muy escaso; ambas cosas pueden ser ciertas al mismo tiempo.

El orgullo y el coste se disputan en la misma cadena. Debido a la explosión de la IA, la tasa de crecimiento económico de Taiwán en 2025 fue de aproximadamente un 7,37 %, la más rápida en quince años, situándose en los primeros puestos mundiales[^16]. Sin embargo, el académico Jiang Min-hua, que estudia la economía de Taiwán, señala una cifra fría: la mayoría de los taiwaneses no han sentido los beneficios de esta prosperidad económica[^16]. El 10 % con los ingresos más altos se lleva el 48 % de todos los ingresos de Taiwán, mientras que el 50 % de la base solo recibe el 12 %[^16]. Traducido, el ingreso per cápita del 10 % superior es veinte veces mayor que el del 50 % inferior.

Un artículo de opinión publicado por _The Reporter_ en junio de 2026 describe esta divergencia en forma de K de manera más concreta: la «población empleada directamente» en la principal cadena de crecimiento compuesta por IA, semiconductores y electrónica representa «menos del 10 % de la población activa total»[^17]. Una persona que trabaja en el sector de la restauración tiene un salario mensual total de NT$38,484, lo que supone solo el 34,6 % de lo que gana alguien en la industria de fabricación de componentes electrónicos[^17]. El dividendo de la IA es real, pero está concentrado en manos del capital y de unos pocos ingenieros; la mayoría observa la ola desde fuera.

Este es el primer significado de «ser indispensable no significa tener el control»: Taiwán tiene el interruptor, pero lo que recibe es solo ese 5 %.

## Taiwán una vez la sostuvo, pero también casi la destruye

Para entender cómo comenzó esta relación desigual, hay que retroceder a finales de la década de 1990, cuando NVIDIA aún corría una carrera contra la muerte.

NVIDIA fue fundada en 1993 y estuvo al borde de la quiebra en varias ocasiones durante sus primeros años. Cuando lanzó el chip gráfico RIVA 128 en agosto de 1997, la empresa «solo tenía para un mes de salarios»[^18]. Durante ese tiempo, Jensen Huang abría cada reunión mensual de la empresa con la misma frase en inglés: «Nuestra empresa está a solo treinta días de la quiebra»[^18]. Esta frase se convirtió más tarde en una creencia interna de NVIDIA, pero nunca fue una frase en chino.

Lo que realmente sacó a NVIDIA de aquella crisis fue una inversión de 5 millones de dólares de SEGA, no Taiwán[^19]. Es necesario aclarar este punto, porque la afirmación «Taiwán salvó a NVIDIA» suele contarse de forma demasiado romántica.

El papel de Taiwán fue otra cuestión: el sustento vital de su fabricación. Alrededor de 1996, un Jensen Huang de 32 años escribió una carta al fundador de TSMC, Morris Chang, preguntando si TSMC podía fabricar chips por contrato para NVIDIA[^20]. Mi Yu-chie, de TSMC, recordó en 2025 que esta «profunda cooperación comenzó en un momento crítico, en 1997», cuando «Morris Chang contactó personalmente con el fundador de NVIDIA, Jensen Huang, para responder a la solicitud de servicios de fabricación de NVIDIA»[^21]. En 1998, ambas partes firmaron formalmente el contrato y TSMC se convirtió en la principal fábrica de fundición de obleas para NVIDIA[^20]. Este modelo de división de tareas —«diseño en Silicon Valley, fabricación con TSMC»— conectó desde entonces el cuerpo físico de NVIDIA con esta isla.

> 💡 **¿Sabías que...?**: Según las versiones populares, cuando Jensen Huang recibió la llamada de Morris Chang, gritó emocionado a la gente que tenía al lado para que guardara silencio porque era Morris Chang quien llamaba[^22]. Esta escena es un relato de segunda mano y el tono puede no ser exacto, pero captura una realidad: en aquel entonces, esa pequeña empresa que estaba a punto de desaparecer vio en una llamada de TSMC una cuerda de salvación.

Sin embargo, esa misma cuerda casi se convierte en una soga: en 1998, un error en un proceso químico de TSMC provocó el desecho de un gran lote de chips de NVIDIA, lo que casi lleva a la empresa a la ruina nuevamente[^23]. Por tanto, una forma más honesta de decirlo es: Taiwán no fue el «salvador de la quiebra» de NVIDIA; Taiwán es su «sustento vital de fabricación». Es un vínculo bidireccional: Taiwán la sostuvo, pero también estuvo a punto de destruirla. La simbiosis nunca ha sido una gratitud unidireccional.

La historia que sigue es más conocida por todos. En 2006, NVIDIA lanzó CUDA, y en aquel momento casi todo el mundo pensó que era una decisión de locos. En 2012, el estudiante de posgrado Alex Krizhevsky utilizó dos tarjetas gráficas NVIDIA GTX 580 para entrenar AlexNet en el dormitorio de sus padres, reduciendo la tasa de error en el reconocimiento de imágenes de ImageNet del 26% al 15,3%[^24]. Ese momento demostró que la GPU era el motor del aprendizaje profundo (_deep learning_). En 2022, ChatGPT desató la sed mundial de capacidad de cómputo, y desde entonces la capitalización de mercado de NVIDIA ha subido como un cohete.

```tw-timeline
1993 | NVIDIA se funda en Silicon Valley | Jensen Huang y otros dos fundadores crean chips gráficos
1996 | Jensen Huang escribe a Morris Chang | Solicita fabricación a TSMC; firma oficial en 1998, conectando su producción con Taiwán
2006 | Lanzamiento de CUDA | Convierte la GPU en una plataforma de computación general; visto entonces como una decisión loca
2012 | AlexNet entrenado con dos GTX 580 | Demuestra que la GPU = motor de aprendizaje profundo
2022 | Aparición de ChatGPT | Explosión de la demanda global de cómputo; la capitalización de NVIDIA despega
2025 | Capitalización supera los 5 billones de dólares | La primera en la historia; ese mismo año anuncia la creación de su sede en el extranjero en Taiwán
Fuente: 《The Nvidia Way》, podcast Acquired, Wikipedia, CNBC
```

De ser una pequeña empresa a treinta días de la quiebra, a convertirse en la primera empresa de cinco billones de dólares de la historia: cada uno de los chips intermedios se ha fabricado en Taiwán.

![Jensen Huang sosteniendo un GPU RTX Blackwell durante su discurso principal en el CES 2025](/article-images/technology/jensen-huang-ces-2025-blackwell.webp)
_Jensen Huang sostiene en alto la nueva generación de GPUs Blackwell en el CES 2025. De ser un emprendedor que en cada reunión mensual decía «estamos a solo treinta días de la quiebra», a tener en sus manos este chip por el que todo el mundo compite; y sigue siendo algo que solo puede fabricarse en Taiwán. Photo: Pronoia, CC0._

## ¿Tiene un límite lo que es insustituible?

Esto nos lleva a una cuestión que debemos afrontar con honestidad: esta condición de "insustituible" de Taiwán, ¿es permanente o tiene un límite temporal?

A corto plazo, el límite es tan rígido que casi no presenta fisuras: entre 2025 y 2027, los chips GPU de IA más avanzados de NVIDIA, desde su fabricación hasta su empaquetado final, dependen al cien por cien de las líneas de producción CoWoS-L de TSMC dentro del territorio de Taiwán[^25]. TSMC controla aproximadamente entre el 90% y el 92% de los procesos avanzados por debajo de los 5 nm a nivel mundial, y su capacidad de empaquetado avanzado supera la suma de todos sus competidores[^26]. La investigación de Yuntsai Chou, profesora de la NTUST, es muy clara: diversificar la fabricación de TSMC en el corto plazo no es viable; construir una nueva fábrica de obleas de vanguardia requiere entre tres y cuatro años y más de NT$10.000 millones[^27].

La prueba de ingeniería más contundente no se encuentra en ningún informe, sino en el propio diseño de los productos de NVIDIA. La próxima generación, Rubin Ultra, estaba planeada originalmente con un empaquetado de "cuatro chiplets", pero TrendForce señaló en abril de 2026 que este diseño haría que el área del empaquetado se expandiera de 7,5 a 8 veces el límite de la retícula (reticle limit), lo que "afectaría gravemente al rendimiento y al coste"; por ello, el diseño "ha pasado ahora a una arquitectura de doble chiplet"[^4]. Esta frase debe leerse con detenimiento: es la limitación física del rendimiento de empaquetado en Taiwán la que, a la inversa, determina cómo debe ser el chip de NVIDIA. Incluso la empresa de diseño de chips más potente del mundo tiene que modificar sus diseños para adaptarse al rendimiento de Taiwán; esto ya es un punto de bloqueo a nivel físico, tan rígido que no deja margen de negociación.

Sin embargo, un "límite rígido a corto plazo" no significa "para siempre". Taiwán ya ha tenido experiencias pasadas muy dolorosas.

En 2002, Taiwán impulsó la política industrial de las «Dos Estrellas de los Dos Billones», donde los paneles y la DRAM (memoria) también fueron considerados el salvaguarda insustituible de la nación. ¿Cuál fue el resultado? Debido a la falta de tecnología central, la inversión en I+D fue solo del 6%, muy inferior al 10% al 21% de Corea, Japón, EE. UU. y Europa; estas dos industrias fueron desmanteladas gradualmente por Corea y China. Un repaso posterior de United Daily News fue demoledor: «Las fabricantes de paneles y las fábricas de memoria del sector de semiconductores que brillaron intensamente, sufrieron grandes pérdidas años después debido al exceso de oferta en el mercado internacional, siendo apodadas por los internautas como "Mao Shan Dao Shi" (un juego de palabras con _Mao San Dao Si_, que significa tener un margen bruto de solo el 3% o 4%), convirtiendo la “industria de las dos estrellas de los dos billones” en una “industria de los dos billones de tristezas”».[^28]

> ⚠️ **En qué se diferencia esto de los paneles y la DRAM**: Los paneles y la DRAM fueron desmantelados en su día porque Taiwán no controlaba la tecnología central, por lo que cualquiera podía alcanzarlos. El foso defensivo de la IA parece mucho más profundo esta vez: TSMC posee efectivamente la propiedad intelectual (IP) del proceso, y el rendimiento del empaquetado CoWoS junto con la cohesión de todo su ecosistema no es algo que se pueda replicar simplemente inyectando dinero durante tres o cinco años. Pero esto no es motivo para que Taiwán se relaje. SMIC ya ha anunciado la producción en masa de 5 nm, aunque su rendimiento es solo un tercio del de TSMC y sus costes son un 50% más altos, con un retraso de aproximadamente cinco años[^29]. Pero cinco años no son una eternidad en el sector tecnológico. Considerar la "dependencia profunda" como "seguridad eterna" es precisamente el error que cometieron aquellos en 2002.

Después de 2028, empezarán a aparecer grietas. En diciembre de 2025, NVIDIA invertirá unos 5.000 millones de dólares para adquirir una participación en Intel, con el objetivo real de "asegurar la obtención prioritaria de la capacidad de empaquetado avanzado de Intel en Estados Unidos", prevista para la arquitectura Feynman de 2028[^30]. Se espera que la planta de empaquetado AP1 de TSMC en Arizona entre en producción en masa en 2028[^31]. Por su parte, Powertech en Taiwán ha desarrollado el empaquetado PiFO para competir con CoWoS-L; con un coste de producción aproximadamente un 30% menor, "varios fabricantes de chips de IA estadounidenses" ya están buscando colaborar con ellos[^32]. Todos estos son signos reales de relajación, solo que todavía no han penetrado en la cadena de suministro principal de los GPU más avanzados de NVIDIA.

Hay una cifra que mejor explica la sutileza de la situación actual: TrendForce estima que el déficit de oferta y demanda de CoWoS se reducirá del actual 20% a aproximadamente un 10% para finales de 2026[^33]. Pero la forma en que se reduce este déficit es mediante la propia expansión de la capacidad de TSMC, no porque proveedores alternativos cubran el hueco[^33]. Es decir, hasta el día de hoy, este cuello de botella solo puede ser resuelto por Taiwán.

Ser insustituible es un hecho de ingeniería, pero tiene un límite rígido situado cerca de 2028. Las ventajas competitivas de Taiwán tienen fecha de caducidad.

## 44.3400 millones: una ciudad despeja un terreno para una empresa de billones

Si el margen bruto es una balanza abstracta de poder, lo ocurrido en la segunda mitad de 2025 en el Parque Tecnológico de Beitou-Shilin, en Taipéi, es la sección más afilada de dicha balanza.

La historia comienza en 2021: en aquel entonces, el Gobierno Municipal de Taipéi subastó dos terrenos en el parque (T17 y T18, con una superficie total de 3,89 hectáreas) mediante un derecho de superficie por 50 años; Shin Kong Life fue el único licitador y se adjudicó la propiedad por NT$4.400 millones[^34]. Durante los tres años siguientes, ese terreno permaneció desocupado y cubierto de maleza.

En mayo de 2025, Jensen Huang anunció en Computex que la sede internacional de NVIDIA, denominada «Constellation», tenía previsto establecerse en el Parque Tecnológico de Beitou-Shilin[^35]. Pero surgió un problema: el derecho de superficie de ese terreno aún pertenecía a Shin Kong Life, y los derechos de superficie gestionados por la administración pública no pueden transferirse directamente. NVIDIA, Shin Kong Life y el Gobierno Municipal de Taipéi estuvieron estancados durante cinco meses por este terreno[^36].

La solución final fue que el Gobierno Municipal de Taipéi pagara para que Shin Kong Life se retirara. El 12 de noviembre de 2025, el Concejo Municipal de Taipéi aprobó sin objeciones una indemnización por rescisión de NT$4.434 millones, que el gobierno municipal pagaría a Shin Kong Life para recuperar la tierra[^37]. La cifra exacta es: NT$4.434.064.085[^37].

```tw-figure
NT$4.434.064.085
Indemnización que el Gobierno Municipal de Taipéi pagará a Shin Kong Life para recuperar el terreno en Beitou-Shilin y entregárselo a NVIDIA (aprobado por el Concejo el 12/11/2025)
Concejo Municipal de Taipéi, CNA, iReally News
```

La factura de rescisión presentada por Shin Kong Life provocó una explosión en el concejo. La concejala del Kuomintang, You Shu-hui, escribió al recibir la factura: «Al ver que en las 8 páginas de la cuenta de Shin Kong Life se le pide al Gobierno Municipal de Taipéi que reembolse incluso gastos de desbroce, mantenimiento ambiental, ajustes de logotipo y honorarios de gestores, solo puedo sonreír con amargura. ¿No es el mantenimiento ambiental algo que debería hacer el inquilino? ¿Incluso los costes del ajuste del logotipo tras la fusión entre Taishin y Shin Kong Life deben ser pagados por el gobierno municipal? Es increíble... [suspiro de impotencia]»[^38]. Sin embargo, finalmente votó a favor y añadió una frase que representaba perfectamente el ambiente en la sala: «La factura de Shin Kong Life es inconcebible, pero lo importante es el bien común»[^38].

Ese día se produjo una escena inusual en el concejo: los partidos azul, verde y blanco mostraron una armonía poco común; incluso el grupo del Partido Progresista Democrático gritó: «¡Apoyemos a NVIDIA, firmemos el contrato cuanto antes!»[^39]. Un terreno y una empresa extranjera lograron que los partidos políticos, que normalmente se atacan entre sí, hablaran al unísono.

> 📝 **Nota del editor**: Vale la pena detenerse a observar esta estructura de poder. Para permitir que una empresa de billones de dólares se instale, el gobierno municipal y el concejo de una ciudad movilizan fondos públicos, cruzan líneas partidistas y superan todos los obstáculos para despejar un terreno que estaba ocupado por el inquilino anterior. NVIDIA no pagó estos NT$4.434 millones; este dinero lo adelantan primero los contribuyentes de Taipéi (de los cuales NT$1.441 millones corresponden a los costes propios y los impuestos ya pagados por Shin Kong Life, que finalmente serán absorbidos de forma generalizada por NVIDIA)[^40]. «No poder prescindir de alguien no significa que ese alguien tenga la última palabra» adquiere aquí su forma más concreta: cuando necesitas demasiado que alguien se quede, terminarás pagando las facturas que originalmente no te correspondían.

## ¿Es la sede una marca publicitaria o raíces profundamente asentadas?

¿Qué le ha dado NVIDIA a Taiwán? Para no equivocarse, hay que analizarlo desde dos perspectivas distintas.

Una es la «marca»: la sede Constellation imita el diseño de «nave estelar» de su sede en Estados Unidos y tendrá capacidad para unos 4.000 personas. El 3 de diciembre de 2026 se aprobó la revisión de los muros pantalla continuos subterráneos, y se prevé que las obras comiencen en 2027; el diseño de toda la zona se someterá a una revisión independiente[^41][^73]. Si solo miramos esto, cuestionar si «la sede es solo una operación de relaciones públicas» no carece de fundamento.

La otra son las «raíces que ya estaban asentadas». NVIDIA no llegó a Taiwán en 2025. Ya tenía oficinas en Neihu, Taipéi, con una plantilla actual de aproximadamente 1.800 empleados (cifra estimada por los medios, no oficial)[^42]. En 2021, el Ministerio de Economía ya aprobó su «Proyecto de Centro de Investigación y Desarrollo de Innovación en IA», con una inversión total de NT$24.300 millones y una subvención gubernamental de NT$6.700 millones, que contempla la contratación de un equipo de I+D de 1.000 personas entre 2022 y 2027[^43]. En noviembre de 2025, fundó 「Taiwan NVIDIA Classic Co., Ltd.」, aumentando su capital social de NT$1.000 millones a NT$3.300 millones; se trata de una entidad jurídica independiente que puede pagar impuestos y poseer activos de forma autónoma[^44].

Por tanto, la verdad sobre el «establecimiento de la sede» se encuentra en un punto intermedio: las raíces reales de investigación y desarrollo son una realidad y ya existe una filial con capacidad para tributar, pero esa tan mediática sede Constellation sigue siendo, por ahora, solo un plano sobre el papel. No se pueden contar solo una de las dos partes.

## La isla drenada por esta cadena de suministro

Más allá del aura y las facturas corporativas, hay otra cuenta que debe pagar cada persona que vive en esta isla: el agua, la electricidad, el aire y la vivienda inasequible.

![Exterior de la planta de TSMC en Taichung, con una fachada gris que muestra el logotipo de TSMC](/article-images/technology/tsmc-taichung-factory.webp)
_Planta de TSMC en Taichung. El cuerpo físico de cada generación de GPU de NVIDIA toma forma en este tipo de instalaciones, mientras que el agua y la electricidad que estas plantas consumen representan otra factura que Taiwán está pagando. Photo: Briáxis F. Mendes, CC BY-SA 4.0._

Primero, veamos la electricidad. En 2025, el consumo eléctrico global de TSMC fue de 28.770 millones de kWh; las plantas en Taiwán consumieron unos 25.800 millones de kWh, lo que representa aproximadamente el 9,1% del consumo total de Taiwán. Las energías renovables representaron el 11,4% del consumo eléctrico de las plantas en Taiwán; aquí es necesario distinguir entre la escala global y la de las plantas en Taiwán, no se puede dividir el volumen global por el total de Taiwán[^45][^74]. S&P predice que, para 2030, el consumo eléctrico de TSMC podría alcanzar el 23,7% del total de Taiwán[^45]. Es decir, para entonces, casi uno de cada cuatro kWh consumidos en toda Taiwán podría ser utilizado por esta única empresa.

```tw-line
Proporción del consumo de TSMC respecto al total de Taiwán: una sola empresa consume casi 1/4 de la electricidad de la isla (%)
Año | Porcentaje
2023 | 8,96
2030 | 23,7
Fuente: S&P, Informe CSR de TSMC
```

Las emisiones de carbono suben con ella: el informe de Greenpeace de abril de 2025, 《La sombra tras la gloria de los chips》, calcula que el consumo eléctrico para la fabricación mundial de chips de IA ha pasado de 218 GWh a 984 GWh, un aumento de más de 3,5 veces. Solo en Taiwán, el consumo se disparó hasta los 375,8 GWh, lo que «representa hasta el 38% del total mundial»[^46]. Debido a la alta dependencia de TSMC de los combustibles fósiles, sus emisiones de carbono por la fabricación de chips de IA alcanzan las 185.700 toneladas métricas de equivalente de CO2; Greenpeace señaló directamente que se ha convertido en el «campeón de las emisiones de carbono en la fabricación de chips de IA»[^46].

¿Y qué hay de NVIDIA? La calificación que le otorga Greenpeace es una F. El informe indica que las «emisiones de la cadena de suministro de NVIDIA casi se han duplicado en los últimos tres años, pasando de 3,51 millones de toneladas en 2022 a 6,91 millones en 2024», y que lo que hace es «simplemente trasladar las emisiones de carbono y la contaminación de su cadena de suministro al resto del mundo»[^46]. En otras palabras, la valoración y el prestigio figuran bajo el nombre de NVIDIA, pero las emisiones y la contaminación permanecen en el cielo de Taiwán.

Con el agua ocurre lo mismo: TSMC consume diariamente más de 200.000 toneladas de agua, y las 81.000 toneladas diarias que suministran las cuatro plantas de agua regenerada en Tainan se destinan «casi en su totalidad a TSMC»[^47]. El coste recae sobre los campos agrícolas: las tierras de cultivo de la región de Chia-Nan sufrieron dos paros de riego en 2021 y 2023 para ceder el agua a la industria de los semiconductores[^48]. La fabricación de una sola oblea de 12 pulgadas requiere 8.327 litros de agua[^49], y en esta isla, hubo agricultores que tuvieron que dejar de cultivar para que los chips tuvieran agua.

Luego está la vivienda. Tras el anuncio de NVIDIA de establecer su sede en el distrito de Beishi Science Park (Beishi Ke), los precios inmobiliarios de la zona comenzaron a moverse. La Oficina de Desarrollo Industrial de la ciudad de Taipéi estima que la población trabajadora residente en Beishi Ke podría alcanzar las 60.000 personas, pero según las estadísticas del 591, solo hay unos 1.476 hogares disponibles para la venta (el suelo residencial solo ocupa el 13,8% de toda la zona)[^50]. Que 60.000 personas compitan por 1.476 viviendas permite prever hacia dónde irán los precios: ya hay informes que indican que las transacciones de nuevos proyectos en las zonas centrales de Beishi Ke han superado el millón de NT$ por ping[^51].

Es necesario distinguir dos cuestiones para no errar en el cálculo de la ansiedad. En el registro de precios reales, la transacción más alta de edificios residenciales en el distrito de Shilin en 2025 fue de 570.400 NT$ por metro cuadrado, lo que equivale a unos 1,88 millones de NT$ por ping (en Jihe Rd., n.º 39, con un precio total de 447 millones de NT$)[^52]. Sin embargo, estas cifras astronómicas corresponden a mansiones en las zonas de Tianmu y el centro de Shilin, lo cual es algo distinto a Beishi Ke; los nuevos proyectos en Beishi Ke superando el millón de NT$ por ping son otra cifra reportada por los medios. No se deben confundir ambos datos. Pero sea cual sea, apuntan al mismo sentimiento: el crecimiento ocurre justo en mi calle, pero no puedo permitírmelo.

> ⚠️ **«¿Con qué derecho suben los precios si la empresa aún no ha empezado a construir?»**: La reacción de los residentes locales es muy real. Algunos agentes inmobiliarios comentan en privado que, debido a las deficientes infraestructuras y servicios de la zona, «muchos empleados no están dispuestos a mudarse... e incluso después de hacerlo, un tercio de ellos renuncia debido a las dificultades de transporte»[^53]. La opinión anónima en PTT es aún más directa: ya se agotó el tema de TSMC, ahora solo han cambiado la narrativa por la de NVIDIA[^54]. Una sede que ni siquiera ha comenzado su construcción ya ha disparado los precios de la vivienda para los locales; esta es la versión más cercana a la mesa del comedor de la divergencia en forma de K. Hay que ser honestos: es cierto que la IA hace que Taiwán sea vista por el mundo, pero también es cierto que el agua y la electricidad se están drenando y la vivienda es inasequible; ambas realidades deben incluirse.

## No solo Taiwán depende de ello

Si ampliamos la perspectiva, veremos algo mucho mayor: en esta relación entre NVIDIA y Taiwán, la «dependencia» es bidireccional, e incluso multidireccional. Incluso el otro lado del estrecho se encuentra atrapado en esta estructura.

![El recinto de Computex en el Taipei Nangang Exhibition Center, con amplios pasillos flanqueados por puestos de proveedores de información y multitudes congregadas](/article-images/technology/computex-nangang-floor-2015.webp)
_El recinto de Computex en el Taipei Nangang Exhibition Center. Cada junio, compradores de todo el mundo acuden a este pabellón para adquirir lo que produce la cadena de suministro de Taiwán; quienes dependen de ella nunca han sido solo Taiwán. Photo: NVIDIA Taiwan, CC BY 2.0._

Este es el concepto del «escudo de silicio»: Taiwán controla los chips que todo el mundo necesita y, por tanto, esta irreemplazabilidad se convierte en una capa de protección. Pero el escudo de silicio siempre tiene dos caras. Es tanto un amuleto de la suerte como un polvorín atado a la isla. En el ámbito académico, estas dos caras se denominan «escudo de silicio» (_Silicon Shield_) y «trampa de silicio» (_Silicon Trap_): el mismo nivel de concentración puede disuadir una agresión, pero también puede convertirse, por el contrario, en un incentivo para la misma o en un punto único de fallo[^55].

Un debate más agudo surgió en 2021 a raíz de un artículo del Colegio de Guerra del Ejército de los Estados Unidos, que defendía una estrategia extrema de «tierra quemada / destrucción de nidos»: si China invadiera Taiwán, no importaría destruir la industria de semiconductores para que el adversario no obtuviera ningún beneficio. Sin embargo, las voces opositoras fueron igualmente contundentes: incluso si se lograra disuadir a China a corto plazo, este daño económico autoinfligido podría simplemente posponer la agresión hasta el día en que China pueda producir sus propios semiconductores; además, es poco probable que la propia población de Taiwán considere que destruir su industria sea de su interés[^56]. Esta no es una pregunta que le corresponda responder a Taiwán, pero es una realidad que pende sobre cada debate acerca de si «Taiwán tiene capacidad de negociación».

El escudo de silicio incluso está siendo diluido por la propia TSMC. Para diversificar el riesgo geopolítico, TSMC ha invertido 165.000 millones de dólares en la expansión de sus plantas en Estados Unidos[^57]. Un titular de _MIT Technology Review_ de agosto de 2025 decía: «El escudo de silicio de Taiwán podría estar debilitándose»[^58]. La preocupación radica en que el traslado de la capacidad de producción diluirá la influencia de Taiwán en su propio territorio, haciendo que países como Estados Unidos sientan que Taiwán ya no es tan digno de ser defendido[^58]. No obstante, Bonnie Glaser, del instituto alemán Marshall Fund, también advierte que este ecosistema no es fácil de trasladar: el ecosistema creado por Taiwán es verdaderamente único, fruto de la combinación de su reserva de talento, su cultura y su marco legal, algo que no se puede replicar fácilmente en ningún otro lugar[^59]. Paul Triolo, investigador de tecnología china, es aún más directo: al hablar de la fabricación de vanguardia, Arizona está muy lejos de ese nivel y nunca lo alcanzará[^60].

Y el ejemplo que mejor ilustra cuán asimétrica es esta dependencia es un instante político.

El 29 de mayo de 2024, Jensen Huang dijo públicamente en Taiwán: «Taiwan is one of the most important countries in the world» (Taiwán es uno de los países más importantes del mundo)[^61]. Unos días después, el 2 de junio, durante un discurso en la Universidad Nacional de Taiwán (NTU), describió a «Taiwán como un héroe anónimo, pero como el pilar del mundo»[^62].

```tw-quote
Taiwán es un héroe anónimo, pero es el pilar del mundo.
Jensen Huang | CEO de NVIDIA, discurso en Computex en la NTU, 2024
```

Dieciocho días después, Chen Bin-hua, portavoz de la Oficina de Asuntos de Taiwán del Consejo de Estado de China, respondió: «Ante este tipo de declaraciones extremadamente erróneas, el pueblo y los internautas de China continental han expresado su fuerte descontento. Taiwán nunca ha sido un país... espero que se ponga al día con sus estudios»[^63].

Sin embargo, hay otro detalle intrigante: la agencia Central News Agency (CNA) observó en aquel momento que los medios financieros chinos realizaron numerosos reportajes sobre la visita de Jensen Huang a Taiwán, pero «no se mencionaba el hecho de que Jensen Huang afirmara que "Taiwán es un país importante", omitiendo aparentemente este tema sensible que suele considerarse de "máxima prioridad"»[^64]. Es decir, mientras el gobierno protestaba con dureza, los medios financieros optaron por silenciarlo.

> 📝 **Nota del editor**: Este silencio revela la verdadera ubicación del poder. China necesita los chips de NVIDIA y, por ello, aunque Jensen Huang diga las palabras que Pekín menos puede tolerar, los medios chinos prefieren no informar ni darle importancia para no dañar la relación con este «gurú de la IA». Hay una frase que circula mucho: «China necesita a NVIDIA, pero NVIDIA no necesita a China»[^65]. En esta relación, incluso el enorme mercado al otro lado del estrecho se encuentra, hasta cierto punto, con el cuello apretado por la cadena de suministro de una empresa estadounidense. Esta es precisamente la posición singular de la isla de Taiwán: todo el mundo, incluido aquel que más desea cambiar su estatus, depende de los chips fabricados aquí. Sin embargo, que «el mundo dependa de ti» y que «por ello seas seguro o tengas la última palabra» siguen siendo dos cosas muy distintas. El autor no dicta una conclusión política para Taiwán, pero esta tensión en sí misma merece que cada lector la sopesen por su cuenta.

## Ser indispensable no significa tener la última palabra

Volvamos al muro de logotipos de las 55 empresas.

Cada nombre en ese muro es real: son el cuerpo físico de la revolución de la IA en la Tierra; sin ellos, una NVIDIA con una capitalización de 5 billones de dólares no podría entregar ni un solo chip. Esta irreemplazabilidad es un hecho de ingeniería, no una figura retórica. Taiwán debería estar orgulloso de ello.

Sin embargo, al observar este recorrido, el aura, la valoración y el poder de decisión recaen en quienes construyeron ese muro; mientras que el margen de beneficio del 5%, el agotamiento de los recursos hídricos y eléctricos, el encarecimiento de la vivienda hasta niveles inasequibles y el riesgo de guerra que pesa sobre la isla, recaen sobre los nombres escritos en el muro. Taiwán sostiene el interruptor que el mundo entero no puede apagar, pero eso no significa que tenga la última palabra. Además, esta ventaja tiene una fecha de caducidad cercana al año 2028.

Taiwán no se ha quedado de brazos cruzados: Lai Ching-te propuso en 2025 convertir a Taiwán en uno de los «cinco principales centros de computación del mundo» y desarrollar la «IA soberana»[^66]; Foxconn está construyendo en Kaohsiung una supercomputadora nacional que utilizará 10.000 chips Blackwell[^67]; y el proyecto «Diez Nuevas Grandes Construcciones de IA» del Ejecutivo planea invertir más de NT$100.000 millones con el objetivo de alcanzar un valor de producción de NT$15 billones[^68]. Esto representa la ambición de pasar de «fabricar para otros» a «computar para sí mismo»: subir un escalón desde la base de la curva de sonreír.

Pero el camino aún es largo: el modelo de lenguaje propio de Taiwán, TAIDE, es descrito como un nivel de «estudiante de secundaria», mientras que las grandes empresas internacionales ya están al nivel de «estudiantes de posgrado»[^69]. Mientras el gobierno de Corea del Sur adquiere de golpe 260.000 GPUs, en Taiwán todavía se mantiene una lucha constante por un terreno o una indemnización por rescisión de contrato[^70]. Desde recibir una llamada de Morris Chang hasta recibir la capacidad de cómputo de todo el mundo, Taiwán ha tardado casi treinta años en llegar a ese muro. Pero estar frente al muro y tener la mano sobre el lápiz para escribir son dos cosas distintas.

Ese muro seguirá brillando: en la próxima Computex, habrá más logotipos en el panel de fondo de Jensen Huang. En 2026, él reveló que los gastos anuales de NVIDIA en Taiwán ya rondan los US$150.000 millones, cuando hace cinco años eran solo entre US$10.000 y US$15.000 millones[^71]. La pregunta de «si Taiwán es importante» ya tiene respuesta. Lo que Taiwán debe responder es la pregunta más difícil: cuando todo el mundo dependa de lo que tú haces, ¿cómo lograr que ese «depender» se convierta gradualmente en «tener la última palabra»?

Cada vez hay más nombres en el muro. Si la persona que sostiene el lápiz será Taiwán, es algo que apenas está empezando a intentar alcanzar.

---

**Lecturas adicionales**:

- [Jensen Huang: De un joven que limpiaba baños al líder de la chaqueta de cuero de un imperio de 5 billones de dólares](/es/people/jensen-huang) — La historia personal del fundador de NVIDIA; este artículo solo la menciona brevemente, su origen en Tainan y su historia de crecimiento están aquí.
- [Industria de semiconductores](/es/technology/taiwan-semiconductor-industry) — Por qué Taiwán pudo convertirse en el centro mundial de fabricación de chips; este artículo ofrece un contexto más completo sobre la cadena de suministro.
- [Empresas taiwanesas: TSMC](/es/economy/tsmc) — La «Montaña Protectora de la Nación» que fabrica cada chip para NVIDIA, y su otra cara: el agotamiento de recursos.
- [Morris Chang: El destinatario de aquella carta y el imperio de la fundición de semiconductores que construyó](/es/people/tsmc-morris-chang) — La persona que recibió aquella carta de Jensen Huang en 1996, el fundador de TSMC.
- [Computex: De las tres grandes ferias internacionales de informática, se han recogido dos; la otra nace en Taipéi](/es/technology/computex) — Antes, NVIDIA solo ocupaba un pequeño rincón en los estands de sus socios; las fábricas taiwanesas detrás de esos estands son las personas que los directores ejecutivos vienen a ver cada año a Taipéi.
- [Industria de la Inteligencia Artificial](/es/technology/artificial-intelligence-industry) — Desde la fabricación de chips de NVIDIA hasta la creación de un ecosistema de IA: la posición de Taiwán en la ola de la IA.
- [Desarrollo de la IA en Taiwán y estrategias futuras](/es/technology/artificial-intelligence-development-strategy) — IA soberana, TAIDE y la ambición nacional de Taiwán por ascender desde la fabricación por contrato.
- [Historias tecnológicas de Taiwán: Un chip de 100 puntos, un micrófono de 60 puntos](/es/technology/taiwan-tech-storytelling) — Dos formas de contar el mismo chip: cómo la tecnología taiwanesa puede aprender a capturar el valor añadido que NVIDIA obtiene de sus historias.
- [Empresas taiwanesas: Foxconn](/es/economy/foxconn-precision-industry) — El gigante de la fabricación que ensambla el 40% de los racks de IA del mundo, la mano más grande en la base de la curva de sonreír.

## Fuentes de las imágenes

- [Jensen Huang en Computex Taipei](https://commons.wikimedia.org/wiki/File:Jensen_Huang_at_Computex_Taipei_20160531c.jpg) — Foto: NVIDIA Taiwán, 2016, CC BY 2.0 (imagen principal, Jensen Huang dando un discurso en el escenario de Computex)
- [Matriz del GPU NVIDIA Ampere GA102](<https://commons.wikimedia.org/wiki/File:Nvidia@8nm@Ampere@GA102@GeForce_RTX_3090@S_TW_2032A1_SNNB9W.000_GA102-300-A1_DSC06025-DSC06107_(50740715646).jpg>) — Foto: Fritzchens Fritz, CC0 (micrografía del chip die)
- [Jensen Huang sosteniendo la RTX Blackwell en el CES 2025](<https://commons.wikimedia.org/wiki/File:Jensen_Huang_-_RTX_Blackwell_-_Nvidia_Keynote_-_CES_2025_Las_Vegas_(3).jpg>) — Foto: Pronoia, CC0
- [Fábrica de TSMC en Taichung](https://commons.wikimedia.org/wiki/File:TSMC_logo_on_Taichung_factory_building.jpg) — Foto: Briáxis F. Mendes, CC BY-SA 4.0
- [Computex Taipei en el Centro de Exposiciones Nangang de Taipéi](https://commons.wikimedia.org/wiki/File:Computex_Taipei_at_Taipei_Nangang_Exhibition_Center_20150602.jpg) — Foto: NVIDIA Taiwán, 2015, CC BY 2.0
- Vídeo: [Discurso del CEO de NVIDIA, Jensen Huang, en COMPUTEX 2025](https://www.youtube.com/watch?v=TLzna9__DnI) — Canal oficial de YouTube de NVIDIA

## Referencias

[^1]: [NVIDIA se convierte en la primera empresa en alcanzar una capitalización de mercado de 5 billones de dólares](https://www.cnbc.com/2025/10/29/nvidia-5-trillion-market-cap.html) — Reporte de CNBC el 29 de octubre de 2025: NVIDIA se convirtió en la primera empresa en la historia en superar los cinco billones de dólares en valor de mercado, impulsada por la demanda de capacidad de cómputo de IA.

[^2]: [Taiwán ocupa el 90% del mercado mundial de servidores de IA](https://technews.tw/) — Según datos del Ministerio de Economía y del MIC (Institute for Information Industry), los envíos de la industria de servidores de Taiwán representaban más del 80% a nivel mundial; la producción, ensamblaje y fabricación por contrato de servidores de IA ya ocupan el 90% global. Si se incluyen los proveedores de marcas estadounidenses, la cifra alcanza el 100%, debido a que los clientes estadounidenses exigen producción fuera de China.

[^3]: [TrendForce: NVIDIA se convierte en el mayor cliente de TSMC](https://www.trendforce.com/) — Datos de TrendForce del 1 de junio de 2026: la contribución de ingresos de "Cliente A" (NVIDIA) a TSMC aumentó del 12% en 2024 al 19% en 2025, superando a Apple (del 22% al 17%) para convertirse en su mayor cliente. Fuente primaria: Informe anual 2025 de TSMC (investor.tsmc.com).

[^4]: [TrendForce: Rubin Ultra adopta una arquitectura de doble chiplet](https://www.trendforce.com/news/) — Análisis de TrendForce del 1 de abril de 2026: el empaquetado de cuatro chiplets expandiría el área hasta 7.5–8 veces el límite de la retícula, lo que "afectaría gravemente al rendimiento y los costos". Por ello, el diseño cambió a doble chiplet; se espera que la IA ocupe el 36% de la capacidad de 3 nm en 2026, frente a solo el 5% en 2025. Las limitaciones físicas del rendimiento del empaquetado determinan directamente la arquitectura del chip.

[^5]: [NVIDIA FY2025 10-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581025000023/nvda-20250126.htm) — Informe anual del año fiscal 2025 presentado por NVIDIA ante la Comisión de Bolsa y Valores de EE. UU. (SEC), con un margen bruto GAAP anual del 75.0% (frente al 72.7% en el FY2024).

[^6]: [Resumen de la conferencia de Jensen Huang en Computex 2025: Muro de logotipos de 55 empresas taiwanesas](https://money.udn.com/money/story/5612/8750451) — Compilación de Economic Daily News que enumera textualmente las 55 empresas taiwanesas mencionadas en el fondo del escenario de Computex 2025 (Advantech, Mirets, Delta Electronics... TSMC, UMC, Unimicron, Wistron, Wiwynn, Chung Tai), informando además que, sumando el video de agradecimiento, el total fue de 122 empresas.

[^7]: [La dependencia de NVIDIA hacia los procesos de 3/4 nm de TSMC](https://www.ainvest.com/news/) — Análisis de la industria: los chips más rentables de NVIDIA (H200, Blackwell y Rubin) dependen totalmente de los procesos de 3 nm y 4 nm de TSMC, lo que constituye un cuello de botella tanto en fabricación como en empaquetado.

[^8]: [Divulgación de la concentración de la cadena de suministro en NVIDIA FY2025 10-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581025000023/nvda-20250126.htm) — Texto original del informe anual de NVIDIA: "Nuestra cadena de suministro está concentrada principalmente en la región Asia-Pacífico. Utilizamos fundiciones, como Taiwan Semiconductor Manufacturing Company Limited, o TSMC... para producir nuestras obleas de semiconductores". Los Factores de Riesgo enumeran la concentración geográfica de proveedores, fundición de obleas y pruebas/empaquetado como un riesgo geopolítico.

[^9]: [Capacidad de CoWoS de TSMC y participación de NVIDIA](https://www.financialcontent.com/article/tokenring-2025-12-26-tsmc-boosts-cowos-capacity) — Según datos de FinancialContent y SiliconAnalysts, NVIDIA ocupa aproximadamente el 60% de la capacidad CoWoS de TSMC (SiliconAnalysts estima unas 595,000 obleas); los medios taiwaneses afirman que alcanzará el 70% en 2025. Los tres principales clientes (NVIDIA, Broadcom y AMD) suman más del 85%.

[^10]: [Foxconn posee más del 40% de la cuota de mercado en ensamblaje de racks de IA](https://vocus.cc/) — Estimación de E.SUN Securities: Foxconn (Ingrasys) es responsable de los módulos GPU, placas de conmutación (switch boards), placas de cómputo y sistemas de racks para el GB200 NVL72, con una cuota de mercado superior al 40%. Su planta en Nanjing es la primera fábrica modelo de servidores de IA del mundo certificada por el Foro Económico Mundial (diciembre de 2023).

[^11]: [Quanta posee más de la mitad de la cuota de mercado en los 50 principales centros de datos](https://www.artificialintelligence-news.com/news/ai-servers-transform-taiwan-manufacturing-giants/) — Reporte de AI News: Quanta (QCT) es responsable de la integración L10 y L11, ocupando más del 50% de la cuota de mercado en los 50 principales centros de datos en la nube, siendo el segundo ensamblador de servidores más grande del mundo.

[^12]: [La nueva planta de IA de Wistron en Zhubei es absorbida por pedidos de NVIDIA](https://vocus.cc/) — Reporte industrial: Wistron es responsable de HGX/DGX, y su nueva planta en el parque industrial de IA de Zhubei "ha sido totalmente ocupada por la fuerte demanda de pedidos de NVIDIA".

[^13]: [Datos de las conferencias de resultados sobre márgenes de servidores de IA de empresas taiwanesas](https://www.cnyes.com/) — Conferencias trimestrales FY2025–FY2026: Foxconn Q1 FY2026 margen bruto del 6.18% (los servidores de IA superan el 50% de los ingresos en redes en la nube); Quanta 4.78% (caída trimestral de 1.54 puntos porcentuales, el nivel más bajo en casi 15 trimestres); Wistron 5.21%; Wiwynn 7.2% (frente al 9.4% del mismo periodo el año pasado).

[^14]: [Márgenes de las empresas taiwanesas en la cadena de suministro secundaria (E.SUN Securities)](https://vocus.cc/) — Las empresas taiwanesas más cercanas a la tecnología tienen márgenes más altos: Delta Electronics (fuentes/refrigeración) tiene una cuota de mercado superior al 60% en fuentes de alimentación para servidores de IA, con un margen bruto del 37% en el Q1 FY2026; Unimicron (sustratos ABF) tiene una cuota de mercado superior al 70% en sustratos para AI ASIC, siendo actualmente el único proveedor de placas CoWoP para NVIDIA, con un margen bruto estimado del 21.3%.

[^15]: [Morgan Stanley: El margen de beneficio del ensamblaje ODM disminuye](https://newtalk.tw/) — Newtalk cita un informe de Morgan Stanley del 22 de mayo de 2026, indicando que el margen de beneficio bruto del ensamblaje de sistemas completos ODM cayó del 2.7% en GB300 a aproximadamente un 1.9% en VR200; el valor añadido por rack de ODM aumentó de unos US$108,000 en GB300 a US$149,600 en VR200. Nota: este es el margen bruto del ensamblaje de sistemas completos, una dimensión distinta al margen bruto general de la empresa (5–7%).

[^16]: [Taiwan Insight: La próspera economía de Taiwán, la mayoría no siente sus beneficios](https://taiwaninsight.org/) — Min-Hua Chiang de la Universidad de Nottingham escribió el 12 de enero de 2026: "most people in Taiwan did not feel the benefits of the thriving economy." "The top 10% earners in Taiwan received 48% of total income, whereas the bottom 50% only received 12%." Se estima que la tasa de crecimiento económico en 2025 será del 7.37%, situándose entre los primeros niveles globales.

[^17]: [The Reporter: La divergencia en forma de K bajo el auge de la IA](https://www.twreporter.org/) — Columna de opinión de Wang Ying-da en The Reporter el 11 de junio de 2026: "La población empleada directamente en las principales cadenas de crecimiento de IA, semiconductores y suministros electrónicos representa menos del 10% del total de la población ocupada." "El salario mensual total por persona en el sector de restauración es de NT$38,484, lo que representa solo el 34.6% comparado con la industria de fabricación de componentes electrónicos." La proporción de la facturación de la industria manufacturera correspondiente a sectores relacionados con la electrónica aumentó del 58.0% al 64.7%.

[^18]: [“The Nvidia Way”: A solo treinta días de la quiebra](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — Obra de Tae Kim (2024) y podcast Acquired/Sequoia, mencionan el lema interno de NVIDIA: "Our company is thirty days from going out of business." (utilizado al inicio de las reuniones mensuales); en agosto de 1997, cuando se enviaron los RIVA 128, a la empresa solo le quedaba aproximadamente un mes de salarios. Este es un lema en inglés, sin una versión literal en chino.

[^19]: [5 millones de dólares de SEGA salvaron a NVIDIA](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — Podcast Acquired y archivos históricos tempranos de NVIDIA; lo que realmente sacó a NVIDIA de la crisis financiera a finales de la década de 1990 fue una suma de US$5 millones de SEGA, no Taiwán, aclarando la narrativa romántica de que "Taiwán salvó a NVIDIA".

[^20]: [Jensen Huang escribió una carta a Morris Chang solicitando fabricación](https://www.ettoday.net/) — ETtoday cita que Jensen Huang escribió aproximadamente en 1996 al fundador de TSMC, Morris Chang, preguntando si "TSMC podría fabricar el primer chip de NVIDIA". En 1998, ambas partes firmaron formalmente un contrato de cooperación, convirtiendo a TSMC en su principal fundición de obleas.

[^21]: [Mi Yu-chie de TSMC: La profunda cooperación comenzó en 1997](https://technews.tw/) — TechNews reportó el 19 de mayo de 2025 que Mi Yu-chie de TSMC recordó: "La profunda cooperación comenzó en un momento crítico, en 1997. El fundador de TSMC, Morris Chang, contactó personalmente al fundador de NVIDIA, Jensen Huang, para responder a la solicitud de servicios de fabricación de NVIDIA".

[^22]: [Escena de Jensen Huang recibiendo la llamada de Morris Chang (relato de segunda mano)](https://www.businessweekly.com.tw/) — Versión en manga de un extracto de Business Weekly relata que cuando Jensen Huang recibió la llamada de Morris Chang, gritó a los presentes: "¡Todos! ¡Bajen la voz! ¡Es Morris Chang quien llama!". Esto es un relato de segunda mano y el tono puede no ser exacto.

[^23]: [Un error en el proceso de TSMC en 1998 casi destruye a NVIDIA](https://www.acquired.fm/episodes/nvidia-the-gpu-company-1993-2006) — Podcast Acquired y archivos históricos tempranos de NVIDIA; en 1998, un error en un proceso químico de TSMC provocó el desecho de un gran lote de chips de NVIDIA, lo que casi vuelve a hundir a la empresa, validando el marco de simbiosis bidireccional donde "Taiwán es el núcleo de la fabricación, no el salvador de la quiebra".

[^24]: [AlexNet fue entrenado con dos GTX 580](https://en.wikipedia.org/wiki/AlexNet) — Wikipedia y Tom's Hardware; en 2012, Alex Krizhevsky utilizó dos tarjetas gráficas NVIDIA GTX 580 en el dormitorio de sus padres para entrenar AlexNet, reduciendo la tasa de error de reconocimiento de imágenes de ImageNet del 26% al 15.3%, superando al segundo lugar por 10.8 puntos porcentuales, demostrando que la GPU es el motor del aprendizaje profundo. CUDA se lanzó en 2006.

[^25]: [Blackwell/Rubin dependen al 100% de CoWoS-L en Taiwán](https://finance.biggo.com/news/) — Análisis industrial (citando Financial Times); entre 2025 y 2027, los GPUs de IA más avanzados de NVIDIA dependen totalmente de las líneas de producción CoWoS-L de TSMC dentro de Taiwán, desde la fabricación hasta el encapsulado final.

[^26]: [TSMC controla aproximadamente el 90–92% de los procesos avanzados globales](https://www.csis.org/analysis/countering-chinas-challenge-american-ai-leadership) — Análisis del CSIS; TSMC produce aproximadamente el 92% de los semiconductores más avanzados del mundo (por debajo de 5 nm), su capacidad de encapsulado avanzado supera la suma de todos sus competidores, y cerca del 90% de sus clientes dependen de Taiwán, incluyendo a Apple, Amazon, Google, NVIDIA y Qualcomm.

[^27]: [Yuntsai Chou de NTUST: Imposible diversificar la fabricación de TSMC a corto plazo](https://www.sciencedirect.com/) — Investigación de Yuntsai Chou (NTUST) en ScienceDirect, 2025: "Taiwan's supply chain would be particularly vulnerable to a quarantine initiated before 2027" "Diversifying TSMC foundries is not feasible in the short term. Building a new leading-edge fab takes 3–4 years and costs $10B+". El objetivo de producción en masa de 2 nm de TSMC en Arizona es para el año 2030.

[^28]: [United Daily News: Las 'Dos Estrellas de los Dos Billones' se convierten en una industria de pérdidas millonarias](https://udn.com/) — United Daily News analiza la política de las 'Dos Estrellas de los Dos Billones': "Las fábricas de paneles y las de memoria de semiconductores, que brillaron intensamente, sufrieron grandes pérdidas años después debido al exceso de oferta en el mercado internacional, siendo apodadas por internautas como 'Mao Shan Dao Shi' (un juego de palabras sobre márgenes de beneficio del 3% al 4%), convirtiendo la 'industria de las dos estrellas de los dos billones' en una 'industria de pérdidas millonarias'". Los sectores de paneles y DRAM se vieron mermados debido a que la inversión en I+D fue solo del 6% (muy inferior al 10-21% de Corea, Japón, EE. UU. y Europa).

[^29]: [El rendimiento de los 5 nm de SMIC es solo un tercio del de TSMC](https://technews.tw/2025/03/28/) — TechNews informa el 28 de marzo de 2025: "Los obleas de 5 nm de SMIC con el mismo proceso de fabricación tienen un precio un 50% más alto que las de TSMC, y su rendimiento es solo el 33% del de TSMC debido a que solo cuentan con equipos DUV". Se anunció la producción en masa para diciembre de 2025, con un retraso de aproximadamente cinco años.

[^30]: [NVIDIA invierte 5.000 millones de dólares en Intel para asegurar capacidad de empaquetado](https://www.intel.com/) — En diciembre de 2025, NVIDIA adquirió aproximadamente el 5% de las acciones de Intel con el objetivo real de "asegurar la obtención prioritaria de la capacidad de empaquetado avanzado de Intel en Estados Unidos", evaluando su uso para la arquitectura Feynman de 2028, como respuesta al cuello de botella de CoWoS de TSMC. Se trata de una cobertura a largo plazo, no de un sustituto a corto plazo.

[^31]: [La planta de empaquetado AP1 de TSMC en Arizona producirá en masa en 2028](https://www.tomshardware.com/) — Informes de la industria indican que las plantas de empaquetado AP1/AP2 de TSMC en Arizona comenzarán su construcción a principios de 2026, y se espera que AP1 entre en producción en masa en 2028. Actualmente, el 100% de los chips (incluidos los fabricados en Phoenix, Arizona) aún deben enviarse de vuelta a Taiwán para su empaquetado. La planta de Amkor en Arizona comenzará la producción en masa a principios de 2028.

[^32]: [El empaquetado PiFO de Powertech compite con CoWoS-L](https://www.trendforce.com/news/) — TrendForce, 10 de noviembre de 2025: "La tecnología de empaquetado avanzado PiFO —comparada con el CoWoS-L de TSMC— ha surgido como la principal alternativa de la industria". Los sustratos de vidrio ofrecen una mejor disipación térmica y un coste de producción aproximadamente un 30% menor; varios fabricantes de chips de IA en EE. UU. están solicitando su uso, con pedidos programados hasta 2027. Sin embargo, los clientes son "otros fabricantes de chips de IA en EE. UU.", no específicamente el GPU principal de NVIDIA.

[^33]: [TrendForce: La brecha de CoWoS se reduce gracias a la expansión de TSMC](https://www.trendforce.com/news/) — TrendForce, 15 de junio de 2026: "the CoWoS supply-demand gap is expected to narrow significantly from around 20% currently to about 10% by the end of 2026". La capacidad mensual podría alcanzar un récord de entre 120.000 y 140.000 obleas en 2026; la brecha se reduce mediante la propia expansión de TSMC, no por la entrada de proveedores alternativos.

[^34]: [Shin Kong Life ganó el derecho de superficie T17/T18 en el Parque Tecnológico de Beitou-Shilin en 2021](https://www.cna.com.tw/news/afe/202510035002.aspx) — CNA informa que en 2021, el gobierno municipal de Taipéi subastó los derechos de superficie de 50 años para T17 y T18 en Beitou-Shilin (un total de 3,89 hectáreas) sin requerir un plan de inversión. Shin Kong Life fue el único licitador y ganó con NT$2.8 mil millones por T17 y NT$1.6 mil millones por T18 (un total de NT$4.4 mil millones), permaneciendo el terreno inactivo durante tres años.

[^35]: [Jensen Huang anuncia en Computex 2025 que la sede de Constellation se establecerá en Beitou-Shilin](https://focustaiwan.tw/business/202505190009) — Focus Taiwan: En mayo de 2025, durante el Computex, Jensen Huang anunció que la sede internacional de NVIDIA, "Constellation", tiene como objetivo el Parque Tecnológico de Beitou-Shilin. La inversión superará los NT$40.000 millones, con inicio de obras en 2026, puesta en marcha en 2030 y la creación de más de 10.000 puestos de trabajo.

[^36]: [NVIDIA, Shin Kong Life y el Gobierno de Taipéi estancados durante cinco meses](https://news.pts.org.tw/article/777650) — PTS informa que debido a que los derechos de superficie de T17/T18 en Beitou-Shilin están en manos de Shin Kong Life y los derechos de superficie de uso público no pueden transferirse directamente, las tres partes estuvieron estancadas en la adquisición del terreno durante unos cinco meses.

[^37]: [El Concejo Municipal de Taipéi aprueba NT$4.434 millones para indemnización por rescisión](https://www.cna.com.tw/news/afe/202510035002.aspx) — CNA, 12 de noviembre de 2025: El Concejo Municipal de Taipéi aprobó sin objeciones una indemnización por rescisión de NT$4.434.064.085 para que el gobierno municipal se la pague a Shin Kong Life y recupere el terreno; la cancelación del derecho de superficie se realizará el 28 de diciembre.

[^38]: [You Shu-hui critica la factura de rescisión de Shin Kong Life](https://www.nextapple.com/) — EPl News (verificado vía WebFetch): La concejala del KMT, You Shu-hui, declaró textualmente: "Cuando veo que en la factura de 8 páginas de Shin Kong Life se le pide al gobierno municipal de Taipéi que pague incluso por el desbrozado, el mantenimiento ambiental, el ajuste del logotipo y los honorarios de los escribanos, solo puedo sonreír con amargura... ¿Incluso los gastos de ajuste del logotipo tras la fusión de Taishin y Shin Kong Life deben ser pagados por el gobierno municipal? Es realmente increíble..." Posteriormente añadió: "La factura presentada por Shin Kong Life es inconcebible, pero lo importante es el bien común".

[^39]: [Lenguaje jurídico sencillo: Los partidos del consejo aprobaron armoniosamente el caso de la rescisión del contrato](https://plainlaw.me/) — Movimiento de lenguaje jurídico sencillo: "El 12 de noviembre, el Consejo Municipal de Taipei aprobó el caso de la indemnización por rescisión de NT$4.434 millones; durante el proceso, los partidos actuaron en armonía e incluso el grupo del DPP exclamó 'apoyamos a NVIDIA, firmen el contrato lo antes posible'". El presidente Tai Hsi-chin "no presentó objeciones para su registro" y se escucharon aplausos en la sala.

[^40]: [Análisis de la composición de los NT$4.434 millones de indemnización por rescisión](https://www.nextapple.com/) — Tras el cálculo realizado por el portal de noticias Eslife y los contadores externos del gobierno municipal de Taipei, Shinju había pagado originalmente NT$3.000 millones (por 3 años sin obras), pero la factura de rescisión presentada fue de NT$4.470 millones (incluyendo gastos de desbroce, ajuste de logotipo y vallas). Los contadores ajustaron el contrato en NT$40 millones, fijándolo en NT$4.434 millones; de los cuales, los costos propios de Shinju y los impuestos ya pagados, que suman NT$1.410 millones, serán asumidos por NVIDIA.

[^41]: [El Comité de Planificación Urbana aprueba el diseño de la sede con forma de nave espacial 'Constellation'](https://www.cna.com.tw/news/) — Agencia Central de Noticias (CNA), 26 de enero de 2026: La fusión de T17 (2,29 hectáreas) y T18 (1,6 hectáreas) permitirá una tasa de cobertura del edificio del 50% al 70%, un ratio de volumen de 300% y una altura de 119,5 metros. El diseño imita la forma de 'Starship' de la sede estadounidense, con una tasa de cobertura vegetal del 80%, capacidad para aproximadamente 4.000 personas, inicio de obras a finales de 2026 y puesta en marcha en 2030.

[^42]: [NVIDIA cuenta actualmente con unos 1.800 empleados en Taiwán](https://www.digitimes.com/news/a20250519PD231/) — Medios como Digitimes estiman que la oficina de NVIDIA en Neihu, Taipei (No. 8, Jihu Rd.) cuenta con aproximadamente 1.800 empleados y dispone de tres sucursales; esta es una cifra estimada por los medios y no un dato oficial.

[^43]: [Plan del Centro de Investigación y Desarrollo de Innovación de IA de NVIDIA](https://focustaiwan.tw/business/202505190009) — Focus Taiwan y el Ministerio de Economía: En 2021, NVIDIA recibió la aprobación para el "Plan del Centro de Investigación y Desarrollo de Innovación de IA", con una inversión total de NT$24.300 millones y una subvención gubernamental de NT$6.700 millones, para contratar a un equipo de investigación de 1.000 personas entre 2022 y 2027.

[^44]: [Constitución de NVIDIA Taiwan Classic Co., Ltd.](https://www.cna.com.tw/news/afe/202510035002.aspx) — Agencia Central de Noticias (CNA): En noviembre de 2025, NVIDIA constituyó "NVIDIA Taiwan Classic Co., Ltd.", aumentando su capital social de NT$1.000 millones a NT$3.300 millones; actúa como una entidad legal independiente con capacidad para pagar impuestos y poseer activos de forma autónoma.

[^45]: [S&P: El consumo eléctrico de TSMC en 2030 podría alcanzar el 23,7% de Taiwán](https://theinitium.com/20250912-international-tsmc-energy-explainer/) — The Initium y Standard & Poor's: En 2023, el consumo eléctrico de TSMC fue de 24.775 millones de kWh, lo que representó el 8,96% de Taiwán (16,2% del sector industrial). En 2024, el consumo fue de 27.456 millones de kWh con solo un 14,1% de energía renovable; S&P predice que para 2030 su consumo podría alcanzar el 23,7% de Taiwán.

[^46]: [Greenpeace: "La sombra tras la gloria de los chips"](https://www.greenpeace.org/taiwan/press/44037/) — Informe de Greenpeace del 10 de abril de 2025 (transcripción literal): El consumo eléctrico mundial para la fabricación de chips de IA aumentó de 218 GWh a 984 GWh (un incremento de más de 3,5 veces anuales). El consumo eléctrico en Taiwán se disparó hasta los 375,8 GWh, "representando hasta el 38% del total mundial". Las emisiones de carbono de los chips de IA de TSMC alcanzaron las 185.700 toneladas métricas, convirtiéndola en la "campeona de las emisiones de carbono". NVIDIA recibió una calificación F; las emisiones de la cadena de suministro aumentaron de 3,51 millones de toneladas a 6,91 millones de toneladas en tres años, "simplemente trasladando las emisiones de carbono y la contaminación de la cadena de suministro al resto del mundo".

[^47]: [El agua regenerada de Tainan se destina casi por completo a TSMC](https://theinitium.com/20250912-international-tsmc-energy-explainer/) — The Initium: El consumo diario de agua de TSMC supera las 200.000 toneladas (56.000 en el Parque Científico de Hsinchu, 53.000 en el Parque Científico de Taichung y 99.000 en el Parque Científico de Tainan). Las cuatro plantas de agua regenerada de Tainan suministran 81.000 toneladas diarias, las cuales se destinan "casi por completo a TSMC".

[^48]: [Los campos agrícolas de Jialan suspendieron el riego en 2021 y 2023 para ceder agua a la industria de semiconductores](https://theinitium.com/) — Informes de The Initium y otros: Los campos agrícolas de la región de Jialan suspendieron el riego en dos ocasiones, en 2021 y 2023, para redirigir el agua de riego hacia la industria de los semiconductores.

[^49]: [Una oblea de 12 pulgadas requiere 8.327 litros de agua](https://www.greenpeace.org/taiwan/) — Greenpeace y datos industriales: La fabricación de una sola oblea de 12 pulgadas requiere aproximadamente 8.327 litros de agua.

[^50]: [60.000 empleos en el distrito de Beishi Ke compiten por solo 1.476 viviendas](https://house.udn.com/house/story/123590/8769929) — Economic Daily News Real Estate: La Oficina de Desarrollo Industrial de Taipei estima que la población laboral residente en Beishi Ke podría alcanzar los 60.000 habitantes, pero las estadísticas de 591 indican que solo hay unas 1.476 viviendas disponibles para la venta, y el suelo residencial representa solo el 13,8% de toda la zona.

[^51]: [Nuevos proyectos en zonas clave de Beishi Ke superan los NT$1,5 millones por ping](https://www.ctee.com.tw/news/20260603701575-430601) — Reportaje de Commercial Times de junio de 2026: El precio de cierre de un nuevo proyecto en una zona clave de Beishi Ke superó los NT$1,5 millones por ping, con "60.000 personas compitiendo por 1.500 viviendas". Los residentes locales temen congestiones similares a las de Neihu y cuestionan: "¿Cómo pueden subir los precios si la empresa aún no ha empezado a construir?".

[^52]: [Registro de precios reales: El precio máximo de vivienda en el distrito de Shilin es de NT$1,88 millones por ping](https://lvr.land.moi.gov.tw/) — Servicio de consulta de transacciones inmobiliarias del Ministerio del Interior: En 2025, el precio de cierre más alto para un edificio residencial en el distrito de Shilin fue de NT$570.400 por metro cuadrado (aproximadamente NT$1,88 millones por ping, en el No. 39 Jihu Rd., con un precio total de NT$447 millones); hubo múltiples registros que superaron los NT$1,5 millones por ping. Nota: Estos son lujosos edificios residenciales en Tianmu y el centro de Shilin, no pertenecen propiamente a Beishi Ke.

[^53]: [Empresarios: Las funciones de vida en el parque son deficientes, un tercio de los empleados renuncia](https://house.udn.com/house/story/123590/8769929) — United Daily News Real Estate cita a empresarios (anónimos): "Debido a las deficientes funciones de vida, muchos empleados no están dispuestos a mudarse al parque... incluso después de mudarse, un tercio de los empleados renuncian debido a la inconveniencia del transporte". El director de la Oficina de Transporte, Hsieh Ming-hung, declaró que se está evaluando añadir tres rutas operativas para Beishi Ke.

[^54]: [Opinión anónima en PTT: Cambiando el tema de TSMC por NVIDIA](https://www.ptt.cc/) — Discusiones anónimas en PTT (no rastreables individualmente, presentadas como opinión pública anónima): "Antes se cansaron del efecto TSMC, ahora solo han cambiado al tema de NVIDIA" "Muchos ingenieros en Neihu viven en otros condados; ¿creen que cuando venga NVIDIA todos se mudarán al distrito de Nangang (Nanshi Ke)? La lógica no tiene sentido".

[^55]: [El debate entre el Escudo de Silicio y la Trampa de Silicio](https://www.researchgate.net/) — Investigación de ResearchGate de 2025 titulada "¿Escudo de Silicio o Trampa de Silicio?", que explora la dualidad de la concentración de chips en Taiwán, que actúa simultáneamente como un elemento disuasorio de protección (escudo de silicio) y como un incentivo para la agresión o un punto único de fallo (trampa de silicio).

[^56]: [Contraargumentos a las estrategias de "Nido Roto" y "Tierra Quemada"](https://thenewslens.com/) — Discurso y contraargumentos sobre la estrategia "Broken Nest" en The News Lens y Parameters del US Army War College (McKinney & Harris, 2021): "El daño económico propio, incluso si logra disuadir a China a corto plazo, puede solo retrasar la agresión china hasta que esta pueda alcanzar sus objetivos de producción nacional de semiconductores" "es poco probable que el público taiwanés vea tal sabotaje como algo en beneficio de los propios intereses del país".

[^57]: [Expansión de TSMC en EE. UU. por 165.000 millones de dólares](https://www.foreignaffairs.com/) — TSMC anunció una inversión total de NT$165.000 millones (65.000 millones más 100.000 millones) para expandir sus instalaciones en Arizona, EE. UU., con el fin de diversificar los riesgos geopolíticos.

[^58]: [MIT Technology Review: El escudo de silicio de Taiwán podría estar debilitándose](https://www.technologyreview.com/) — MIT Technology Review, 15 de agosto de 2025, "Taiwan's silicon shield could be weakening": "Ahora algunos especialistas en Taiwán y algunos ciudadanos de la isla temen que este 'escudo de silicio', si es que alguna vez existió, se esté agrietando". Expresa la preocupación de que el traslado de la capacidad de producción diluya las ventajas estratégicas locales de Taiwán.

[^59]: [Bonnie Glaser: El ecosistema de Taiwán es difícil de replicar](https://www.technologyreview.com/) — MIT Technology Review cita a Bonnie Glaser, de la Fundación Marshall de Alemania: "El ecosistema que han creado es verdaderamente único. Es una función del flujo de talento, la cultura y las leyes en Taiwán; no se puede replicar fácilmente en ningún otro lugar".

[^60]: [Paul Triolo: Arizona nunca llegará a ese nivel](https://www.technologyreview.com/) — MIT Technology Review cita al experto en política tecnológica Paul Triolo al evaluar la planta de TSMC en Arizona: "Arizona aún no es eso, y nunca lo será".

[^61]: [Jensen Huang: Taiwán es uno de los países más importantes del mundo](https://www.cna.com.tw/) — Informes de diversas fuentes de la Agencia Central de Noticias (CNA); Jensen Huang declaró públicamente en Taiwán el 29 de mayo de 2024: "Taiwan is one of the most important countries in the world" (en inglés original).

[^62]: [Discurso en Computex 2024 en la Universidad Nacional de Taiwán: Taiwán es un héroe anónimo y el pilar del mundo](https://www.tbotaiwan.com/) — Transcripción completa del discurso de Jensen Huang en Computex 2024 en la NTU; transcripción del video final: "Taiwán es un héroe anónimo, pero es el pilar del mundo". "¡Gracias, Taiwán!". "Taiwán es el centro de nuestros socios más valiosos; todo en NVIDIA comienza aquí".

[^63]: [Chen Bin-hua de la Oficina de Asuntos de Taiwán, Fujian y Zhejiang responde a las declaraciones de Jensen Huang](https://zh.wikinews.org/) — Wiki News; el portavoz de la oficina de asuntos de Taiwán, Chen Bin-hua (18 días después del incidente): "Ante este tipo de declaraciones extremadamente erróneas, los ciudadanos y usuarios de internet en China continental han expresado su fuerte descontento. Taiwán nunca ha sido un país... espero que se ponga al día con sus estudios".

[^64]: [CNA: Medios chinos silencian la frase de Jensen Huang "Taiwán es un país importante"](https://www.cna.com.tw/) — Agencia Central de Noticias (CNA), 3 de junio de 2024: "Los medios económicos locales han realizado numerosos reportajes relacionados, pero no se menciona el hecho de que Jensen Huang dijera 'Taiwán es un país importante', lo que parece omitir un tema sensible que normalmente se considera de 'máxima prioridad'".

[^65]: [Experto: China necesita a NVIDIA, pero NVIDIA no necesita a China](https://www.voacantonese.com/a/china-s-media-turned-a-blind-eye-to-jensen-huang-s-statement-20240607/7646642.html) — Voice of America (VOD) cita comentarios de expertos analizando cómo el silencio de los medios financieros chinos ante las palabras de Jensen Huang sobre "Taiwán es un país importante" refleja la relación asimétrica de que "China necesita a NVIDIA, pero NVIDIA no necesita a China".

[^66]: [Lai Ching-te: Los cinco principales centros de computación globales y la IA soberana](https://www.bnext.com.tw/article/79391/sovereign-ai) — Digital Age; en octubre de 2025, Lai Ching-te propuso el objetivo de convertir a Taiwán en uno de los "cinco principales centros de computación del mundo" y desarrollar la "IA soberana".

[^67]: [Foxconn construirá una supercomputadora nacional con 10,000 chips Blackwell](https://blogs.nvidia.com.tw/blog/foxconn-ai-factory-tsmc-taiwan-nvidia/) — Blog de NVIDIA Taiwán; Foxconn (Big Innovation Company) construirá en Kaohsiung una supercomputadora nacional que utiliza 10,000 chips Blackwell y supera los 90 exaflops, colaborando con TSMC y el National Science and Technology Council para crear la primera fábrica de IA de Taiwán.

[^68]: [Las diez nuevas grandes construcciones de IA del Ejecutivo](https://iknow.stpi.niar.org.tw/post/Read.aspx?PostID=21832) — STPI iKnow; el plan de las "Diez Nuevas Grandes Construcciones de IA" del Yuan Ejecutivo prevé una inversión superior a NT$100.000 millones antes de 2040, con el objetivo de alcanzar un valor de producción de NT$15 billones.

[^69]: [TAIDE es como un estudiante de secundaria, las grandes empresas internacionales son como estudiantes de posgrado](https://www.cw.com.tw/article/5137534) — 天下雜誌 informa que el modelo de lenguaje local de Taiwán, TAIDE, es descrito "como un estudiante de secundaria, mientras que las grandes empresas internacionales ya están al nivel de estudiantes de posgrado". El presupuesto anual del proyecto TAIDE ni siquiera alcanza el coste de un único entrenamiento de los modelos internacionales; TAIDE comienza con 9 unidades (72 chips) H100.

[^70]: [El gobierno de Corea del Sur adquiere 260,000 GPUs](https://www.cw.com.tw/) — Informes de天下雜誌 y medios industriales indican que el gobierno de Corea del Sur adquirió directamente 260,000 GPUs, lo que contrasta con la relativa indecisión en la toma de decisiones políticas de Taiwán.

[^71]: [Jensen Huang en Computex 2026: El gasto anual en Taiwán es de aproximadamente NT$150,000 millones](https://cryptobriefing.com/nvidia-150b-taiwan-silicon-shield-ai/) — Cryptobriefing y Reuters informan que Jensen Huang reveló en el Computex 2026 que NVIDIA gasta anualmente unos NT$150,000 millones en Taiwán (frente a solo NT$10,000–15,000 millones hace cinco años). Los socios de la cadena de suministro de Vera Rubin se han duplicado e incluyen 150 empresas taiwanesas; TSMC produce aproximadamente el 90% de los procesos más avanzados del mundo.

[^72]: [CNA — Capitalización de mercado de NVIDIA](https://www.cna.com.tw/news/afe/202612160014.aspx) — En diciembre de 2026, la capitalización de mercado de NVIDIA oscila entre NT$2.86 y NT$3.31 billones de dólares, dejando de ser la número uno del mundo; el hito de los cinco billones ocurrió el 29 de octubre de 2025.

[^73]: [CNA — Revisión urbana de Beishi Science Park](https://www.cna.com.tw/news/afe/202612030153.aspx) — El 3 de diciembre de 2026, la revisión urbana aprobó la construcción de muros pantalla continuos; se estima que las obras comenzarán en 2027.

[^74]: [TechNews — Consumo eléctrico de TSMC](https://technews.tw/2026/08/24/tsmc-global-power-consumption-climbs-2025-28-8-billion-kwh-10-percent-taiwan-annual-total/) — En 2025, el consumo eléctrico mundial fue de 28,770 millones de kWh, y las plantas en Taiwán consumieron aproximadamente 25,800 millones de kWh, lo que representa cerca del 9.1% de todo Taiwán.
