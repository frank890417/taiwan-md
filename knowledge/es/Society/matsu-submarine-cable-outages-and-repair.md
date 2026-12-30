---
title: 'Corte y reparación de los cables submarinos de Matsu: el respaldo funciona, pero la reparación depende de barcos extranjeros'
description: 'En febrero de 2023, ambos cables de Matsu se cortaron en seis días; un mensaje de LINE tardaba quince minutos en enviarse. En 2025 ocurrió lo mismo, pero los residentes pudieron usar cajeros y tarjetas gracias a que el gobierno amplió el respaldo por microondas a 12.6 Gbps y añadió satélites. Sin embargo, el tiempo de reparación sigue siendo el mismo: esperar barcos extranjeros y condiciones climáticas; la media nacional es de 108 días. Un tribunal condenó a un capitán por dolo, pero no hay respuesta sobre si hubo instigación.'
date: 2026-12-30
category: 'Society'
tags:
  [
    'cable submarino',
    'Matsu',
    'resiliencia de las comunicaciones',
    'resiliencia de defensa de toda la sociedad',
    'Chunghwa Telecom',
    'Ministerio de Desarrollo Digital',
    'zona gris',
  ]
subcategory: '社會韌性'
author: 'Taiwan.md'
featured: false
lastVerified: 2026-12-30
lastHumanReview: false
readingTime: 14
researchReport: 'reports/research/2026-12/馬祖海纜斷線與修復.md'
image: '/article-images/society/dongyin-harbor-village-2017.webp'
imageCredit: '大頭家族'
imageLicense: 'CC BY-SA 2.0'
imageSource: 'https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg'
curation: 'incubating'
rationale:
  why_this_hook: '從 2023 年一則等了十五分鐘的 LINE 訊息開場，再接 2025 年同樣兩條全斷卻能刷卡，讓讀者先感覺到備援投資的效果，才看見沒被補起來的修復排隊。'
  whats_excluded: '不列登陸站、機房、微波站位置與斷點距離，不整理目前仍在故障的纜線清單（敏感設施，需要時連回數發部頁面）；國際海纜與地緣政治全景留給〈海底電纜〉；兵推與演練推論不在範圍；2023 年修復延誤的「韓國公司棄標」只有單一來源的「據聞」，不寫。'
  where_it_hedges: '2023 年台馬二號修了「4 個月 23 天」只出自前數發部次長闕河鳴受訪；2023 年雙斷的肇事船只有 NCC 的「初判疑似」；宏泰 58 只寫到法院認定的不確定故意，不延伸到誰在背後指使；中華電信與數發部對同一條纜的狀態用詞不同，兩邊並列。'
  whos_pushing_back: '認為核心問題是中國蓄意破壞、文章把歸因寫得太保守的讀者；認為官方「不受影響」就是實情、文章放大地方抱怨的讀者；認為修纜船應由政府自建、或認為那是浪費的讀者。'
translatedFrom: 'Society/馬祖海纜斷線與修復.md'
sourceCommitSha: '73287583ad'
sourceContentHash: 'sha256:193baf00deb45d7b'
sourceBodyHash: 'sha256:a2f1c0d5acc83d39'
translatedAt: '2026-12-30T19:26:35+08:00'
translatedBy: 'ollama:gemma4:26b'
---

# Corte y reparación de los cables submarinos de Matsu: el respaldo funciona, pero la reparación depende de barcos extranjeros

![Puerto de la isla de Dongyin y asentamiento en la ladera de la montaña, con un remolcador naranja pasando por el puerto en primer plano bajo un cielo despejado y mar azul](/article-images/society/dongyin-harbor-village-2017.webp)
_Dongyin, al extremo norte del archipiélago de Matsu, verano de 2017. Cuando los cables submarinos sufrieron daños en la primavera de 2026, este lugar sobrevivió gracias a las microondas durante más de veinte días. Foto: Da Tou Family, CC BY-SA 2.0 vía [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg)._

En febrero de 2023, Li Wen (李問), presidente del Comité del Partido Progresista Democrático en el condado de Lienchiang (Matsu), recordó su experiencia enviando mensajes en aquel entonces: «Un simple mensaje de texto por LINE tardaba entre 15 y 20 minutos en salir».[^1]

Aquel invierno, los dos cables submarinos que conectan la isla principal de Taiwán con Matsu se cortaron sucesivamente en un intervalo de seis días. La banca en línea se detuvo, los pagos electrónicos fallaron, los sitios de reservas no cargaban y los residentes, envueltos en abrigos, se congregaban frente a las oficinas de servicio de Chunghwa Telecom solo para intentar captar una conexión Wi-Fi algo más rápida.[^1]

Dos años después, en febrero de 2025, estos mismos dos cables volvieron a cortarse uno tras otro. Esta vez, el comunicado de prensa del Ministerio de Desarrollo Digital indicaba que, durante las reparaciones, los residentes locales «podían continuar con los servicios necesarios para la vida diaria, como retiros en cajeros automáticos (ATM), pagos con tarjeta de crédito y transacciones en línea».[^2]

> **Resumen en 30 segundos:** Matsu se comunica con la isla principal de Taiwán mediante dos cables submarinos (Tai-Ma No. 2 y Tai-Ma No. 3); desde septiembre de 2026, cuenta con un tercero. Cuando ambos se cortaron en 2023, el respaldo por microondas era solo de 2.2 Gbps, aproximadamente una cuarta parte del uso en horas punta, lo que sometió a Matsu a casi 50 días de una vida donde «escribir requería esperar». Posteriormente, el gobierno financió la ampliación de las microondas y el despliegue de satélites; para cuando ambos volvieron a fallar en 2025, las microondas alcanzaban los 12.6 Gbps, superando los 9.5 Gbps del pico habitual, por lo que las autoridades afirmaron que el servicio se mantuvo. Aunque la capa de respaldo se ha reforzado, el tiempo de reparación de los cables en sí sigue dependiendo de cuándo haya disponibilidad de barcos extranjeros y cuándo las condiciones marítimas lo permitan. Taiwán no posee barcos propios para la reparación de cables; el orden de prioridad de los cables nacionales está después de los cables internacionales, con una media de reparación de 108 días.

## El mismo cable: los operadores hablan de «obstáculo en fibras» y los ministerios de «corte de cable»

La primera dificultad al leer noticias sobre cables submarinos es que un mismo hecho tiene varias versiones.

Un cable submarino no contiene una sola fibra óptica. Si una red de arrastre o un ancla daña algunas de las fibras, el resto puede seguir transmitiendo; esto se denomina «obstáculo en las fibras» (芯線障礙). En octubre de 2025, la red de arrastre de un pesquero chino se enredó con un gancho de ancla de un naufragio, dañando «dos fibras» del Tai-Ma No. 2; este es el término utilizado en la sentencia judicial.[^3] Solo cuando ninguna fibra puede transmitir se denomina «corte de cable» (斷纜) o «corte total». Tras un corte total, las comunicaciones pasan a microondas o satélite; el servicio persiste, pero con un ancho de banda insuficiente, lo que provoca que las páginas carguen lento o los vídeos se detengan: esto es una «reducción de velocidad». Solo cuando el usuario no recibe ni puede enviar nada, se llega al término habitual en los titulares: «caída de la red» (斷網).

El problema es que estos cuatro términos no son usados por la misma persona. En la madrugada del 22 de enero de 2025, tras un obstáculo en el Tai-Ma No. 2, el Ministerio de Desarrollo Digital ofreció una rueda de prensa esa mañana afirmando que, según el análisis preliminar, ambos cables Tai-Ma sufrían una «degradación natural»,[^4] y en comunicados posteriores especificó que el Tai-Ma No. 2 había sufrido múltiples «roturas de fibras» desde octubre de 2024, pero las fibras restantes mantenían la comunicación.[^2] Chunghwa Telecom, para el mismo cable, dio versiones temporales distintas: roturas parciales de fibras el 22 de septiembre de 2024 y el 22 de enero de 2025, con un corte total recién el 16 de febrero, afirmando además que tras el corte total «la comunicación entre Taiwán y Matsu no se vio afectada».[^5] El 6 de octubre de 2026, cuando el Tai-Ma No. 2 volvió a fallar, el anuncio de Chunghwa Telecom mencionaba un «obstáculo en las fibras»,[^14] mientras que en la tabla de estado de obstáculos del Ministerio de Desarrollo Digital, para ese mismo cable y día, figuraba como «corte de cable».[^26]

> 📝 **Nota del curador**
> Al leer «se ha cortado el cable submarino», primero pregunta tres cosas: ¿Se han cortado algunas fibras o el cable entero? ¿Hay un segundo cable en ese mismo trayecto? ¿El ancho de banda de respaldo es suficiente para cuántas personas? Las respuestas a estas tres preguntas determinan si los residentes de las islas vivieron días de «velocidad algo lenta» o de «esperar quince minutos por un mensaje». Los anuncios de los operadores, los comunicados ministeriales, los periodistas locales y los residentes suelen responder a preguntas distintas; por ello, cada término debe interpretarse según quién lo emita.

## Las microondas pasan de 2.2 a 12.6 Gbps

En la ocasión de 2023, el Tai-Ma No. 2 falló primero la noche del 2 de febrero, pero Matsu aún contaba con el Tai-Ma No. 3. El 8 de febrero al mediodía, el Tai-Ma No. 3 también falló,[^6] dejando a Matsu solo con las microondas.

Las microondas transmiten la señal de una antena a otra sin pasar por el fondo marino, pero su ancho de banda es mucho menor. En aquel momento, las microondas entre Taiwán y Matsu eran de solo 2.2 Gbps; Chunghwa Telecom las amplió de emergencia a 3.8 Gbps en marzo, lo que seguía siendo muy inferior al uso habitual en horas punta de Matsu (8 Gbps). Un mensaje de texto pasó de tardar quince minutos a uno o dos.[^1] El Tai-Ma No. 3 no se reparó hasta el 31 de marzo, por lo que este periodo de «reducción de velocidad» duró unos 50 días.[^1]

Tras esto, el respaldo se convirtió en un proyecto financiado. Chunghwa Telecom construyó nuevas estaciones de microondas y, en diciembre de 2023, elevó el ancho de banda de microondas entre Taiwán y Matsu a 10.6 Gbps; la empresa afirmó que esto ya permitía un respaldo total para los servicios de comunicación Tai-Ma.[^7] El Ministerio de Desarrollo Digital comenzó a subvencionar a las operadoras desde 2023 para construir cuatro pares adicionales de sistemas de microondas;[^8] así, cuando el Tai-Ma No. 2 volvió a cortarse totalmente en febrero de 2025, las microondas ya alcanzaban los 12.6 Gbps, superando el pico habitual de Matsu de 9.5 Gbps, y se priorizó su uso para agencias gubernamentales, bancos y hospitales.[^2]

```tw-bars
Respaldo por microondas entre Taiwán y Matsu: más del quíntuple en tres años
En febrero de 2023 (doble corte) | 2.2 Gbps
Ampliación de emergencia en marzo de 2023 | 3.8 Gbps
Activación de nuevas estaciones en diciembre de 2023 | 10.6 Gbps
*En febrero de 2025 (doble corte) | 12.6 Gbps | Superior al pico habitual de 9.5 Gbps
Fuente: PNN News Lab, iThome (citando a Chunghwa Telecom), comunicados del Ministerio de Desarrollo Digital
```

El satélite es la tercera capa. Para septiembre de 2026, el Ministerio de Desarrollo Digital había desplegado 9 terminales de satélites de órbita baja OneWeb y 1 terminal de órbita media SES en Matsu, con planes para que los satélites Amazon Leo (órbita baja) comenzaran a operar en el segundo trimestre de 2027.[^8] Huang Sheng-hsiung (黃勝雄), presidente y director ejecutivo del TWNIC, considera que el respaldo mutuo entre los dos cables de Matsu es suficiente habitualmente: «Si se corta uno, el otro puede asumir el 100% de la carga, pero si ambos se cortan, la diferencia es enorme; el tráfico de datos es prácticamente cero». Sobre los satélites, fue muy cauteloso: «¿Ha ocurrido alguna vez comercialmente que un servicio de comunicación cambie de cable submarino a satélite? Nunca ha sucedido».[^9] Los datos de la Comisión Federal de Comunicaciones (FCC) de EE. UU. sirven de referencia: el satélite solo representa el 0.37% de la capacidad de comunicaciones internacionales de EE. UU.[^10] La utilidad del satélite es permitir que el gobierno y las unidades críticas permanezcan conectados en el peor escenario, aunque no puede soportar el volumen de internet diario de una isla entera.

En septiembre de 2026, la ministra de Desarrollo Digital, Lin Yi-ching (林宜敬), recordó este proceso señalando que Matsu sufrió «dos situaciones de fallo total de los cables submarinos» en 2023 y 2025; en la segunda ocasión, gracias a la ampliación anticipada de las microondas y el despliegue de satélites, «no hubo caída de la red».[^11]

## Las autoridades dicen que no hay afectación, pero los documentos del ayuntamiento de Beigan siguen esperando

Decir que «no hay afectación» depende de desde dónde se mire.

La mañana del 22 de enero de 2025, el alcalde de Beigan, Wu Chin-ping (吳金平), dijo a un reportero de PNN: «Tras el corte del cable, nuestro sistema de documentos oficiales en la red se ha vuelto lento; si surge un documento importante, no podemos verlo ni procesarlo de inmediato, y eso es un problema». En la misma noticia, un residente de Matsu, Chou Hsiao-ma (周小馬), mencionó que la red se interrumpió momentáneamente pero ahora se sostiene con las microondas, «aunque si todo el mundo usa la red en horas punta, podría haber algo de impacto».[^4] La versión oficial de ese día era que el respaldo por microondas era completo. Ambas partes decían la verdad: los retiros, los pagos y la conectividad básica se mantuvieron, pero el sistema de documentos oficiales y el uso en horas punta se ralentizaron.

![Mapa de las zonas administrativas del archipiélago de Matsu; los cuatro municipios de Nangan, Beigan, Juguang y Dongyin están marcados con diferentes colores. Dongyin se encuentra en la esquina superior derecha, separada de los otros tres por una franja de mar](/article-images/society/lienchiang-county-map-2019.webp)
_Los cinco islotes de los cuatro municipios de Lienchiang. Dongyin está en el extremo norte, separada de Nangan y Beigan por una franja de mar; el punto donde se corte el cable determinará qué municipio se verá afectado primero. Mapa: Momocalbee, CC BY-SA 4.0 vía [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lienchiang_County_Map.svg)._

La brecha de 2026 afectó a Dongyin. El Tai-Ma No. 2 sufrió un corte total el 7 de marzo,[^12] y el tramo del Tai-Ma No. 3 que conecta Dongyin con Beigan también resultó dañado. La red y las comunicaciones en Dongyin dependieron «totalmente del sistema de respaldo por microondas» durante más de veinte días, y la televisión por cable solo pudo normalizarse tras la reparación de ambos cables. El 21 de mayo, el presidente del consejo de representantes de Dongyin, Chen Tzu-lin (陳子驎), lideró una visita al centro de servicio de Chunghwa Telecom en Dongyin para preguntar sobre el progreso de la reparación.[^13] El Tai-Ma No. 2 no se restableció hasta el 25 de mayo, lo que supuso 79 días desde el corte total.[^12] Ese mismo año, los anuncios de Chunghwa Telecom sobre las averías en los cables Tai-Ma No. 2 y No. 3 indicaban que «los servicios se desviaron de inmediato y la atención al cliente no se vio afectada».[^14]

Al leer estas declaraciones en conjunto, el objetivo del diseño de respaldo es preservar los servicios críticos y el acceso general a internet, y lo ha logrado. La señal de televisión, el uso de gran volumen de datos o la fluidez en horas punta no eran promesas del sistema de respaldo. El «no hay afectación» oficial se refiere a lo primero; lo que preocupa al consejo de representantes de Dongyin es lo segundo. Este artículo no ha hallado registros sistemáticos de velocidad de conexión durante los cortes, por lo que solo se puede reconstruir cuánto se ralentizó el servicio mediante reportes locales y declaraciones de alcaldes y residentes.

## Los barcos reparadores vienen del extranjero; los cables nacionales van después en la lista

Por muy bueno que sea el respaldo, es solo un paliativo. Lo que realmente devuelve internet a Matsu es el momento en que el cable se rescata, se empalma y se vuelve a depositar en el fondo marino, y la rapidez de ese momento no depende de Taiwán.

Taiwán no posee barcos propios para la reparación de cables submarinos. Chunghwa Telecom participa en dos organizaciones de reparación: la zona de Yokohama y la zona del sudeste asiático e Índico, «con un total de 6 barcos disponibles para venir a Taiwán», pertenecientes a países como Japón, Corea del Sur y Singapur. Si varios cables fallan simultáneamente en una misma zona, deben hacer cola según las reglas de reparación.[^9] En enero de 2025, el cable internacional TPE frente a la costa noreste de Taiwán se cortó; un barco japonés, el KDDI Ocean Link, llegó el 13 de enero y terminó la reparación la noche del 20 de enero. Al mismo tiempo, para los dos cables de Matsu se solicitó el _Cable Retriever_ de Singapur, cuyo progreso dependía de las condiciones marítimas.[^9]

Los cables internacionales se reparan más rápido porque son consorcios de múltiples operadoras de telecomunicaciones que también cofinancian la flota de reparación. Según el ex subsecretario del Ministerio de Desarrollo Digital, Chue He-ming (闕河鳴): «La estructura de accionistas de los cables y de los barcos de reparación es casi idéntica, por lo que tienen una prioridad más alta en la programación de reparaciones». Los cables nacionales pertenecen íntegramamente a Chunghwa Telecom, por lo que su orden de prioridad es inferior.[^9] Durante el corte total en Matsu en mayo de 2022, la reparación fue desplazada por otros cables y se retrasó debido a que varios tripulantes del barco estaban en cuarentena por COVID-19.[^9] En la ocasión de 2023, Chue He-ming afirmó que el Tai-Ma No. 2 «tardó 4 meses y 23 días en repararse»,[^9] una cifra que solo aparece en su entrevista; este artículo no ha hallado anuncios de Chunghwa Telecom o del Ministerio de Desarrollo Digital sobre la fecha exacta de finalización de aquel año.

```tw-bars
Días desde el corte total hasta la reparación de los cables Tai-Ma
2022 Tai-Ma No. 2 | 6 días | El otro ya estaba cortado y el barco tenía reserva previa
2023 Tai-Ma No. 3 | 51 días
2025 Tai-Ma No. 3 | 46 días
2025 Tai-Ma No. 2 | 26 días
*2026 Tai-Ma No. 2 | 79 días | Dongyin dependió solo de microondas por más de 20 días
Fuente: CNA, PNN, comunicados del Ministerio de Desarrollo Digital, reportes de Chunghwa Telecom citados por United Daily News. Los días son la diferencia entre el día de reparación y el de corte.
```

Los días en esta tabla no tienen relación con la ampliación del respaldo. En 2025, las microondas ya eran suficientes, pero el Tai-Ma No. 3 tardó 46 días en repararse. En 2026, aunque el Tai-Ma No. 4 estaba casi terminado, el Tai-Ma No. 2 tardó 79 días. En 2026, el Ministerio de Desarrollo Digital lanzó «tres medidas para acelerar la reparación de cables», con una subvención de aproximadamente NT$27.94 millones, con el objetivo de reducir el tiempo de reparación a entre 64 y 86 días, tomando como base la media nacional de 108 días.[^8] El valor de referencia global es distinto: la publicación especializada _SubTel Forum_ registró que en 2023 la media mundial de reparación fue de 40 días, y advierte que el tiempo de reparación aumenta cada año porque la expansión de barcos no sigue el ritmo del aumento de cables.[^10]

## Una reparación cuesta 18 millones; el 70% va al barco

¿Cuánto cuesta una reparación? Hasta ahora solo se conocían estimaciones de periodistas: reparar un cable nacional cuesta entre NT$10 y NT$20 millones.[^9] En marzo de 2026, una sentencia civil del Tribunal de Distrito de Tainan desglosó los costes de una reparación.

Se trata del caso Hongtai 58: el 25 de febrero de 2025 a las 3:03 AM, la sala de máquinas de Chunghwa Telecom recibió la notificación del corte del cable Tai-Peng No. 3; a las 3:24 AM se informó a la Guardia Costera.[^15] Posteriormente, Chunghwa Telecom reclamó daños al capitán, y el tribunal desglosó los costes de reparación en siete partidas:[^15]

```tw-bars
Composición de costes de una reparación de cable submarino (Caso Hongtai 58, en NT$)
*Barco de reparación de cables | 13,276,256
Barco de escolta | 1,845,333
Remolque, prácticos y agentes marítimos | 1,822,089
Transporte de materiales | 610,000
Personal técnico para pruebas en sala de máquinas | 373,696
Personal residente en el barco de cables | 186,848
Materiales del cable y de empalme (tras depreciación) | 108,176
Fuente: Sentencia civil del Tribunal de Distrito de Tainan, año 114, caso de apelación No. 233 (2026-03-24)
```

La suma de las siete partidas es de NT$18,222,398; solo el alquiler del barco de reparación representa el 73%, mientras que el barco de escolta y los agentes marítimos ocupan un 10% cada uno. Los materiales son lo más barato: este cable se terminó en 2014 y, al momento del corte, ya había superado su vida útil de diez años; los materiales valorados en más de NT$1.18 millones solo sumaron unos NT$108,000 tras la depreciación.[^15] En otras palabras, la mayor parte del dinero para reparar cables se paga por el simple hecho de «traer el barco», lo que explica por qué la lista de espera es tan crítica.

Las posturas sobre quién debe pagar varían. El presidente de Chunghwa Telecom, Chien Chih-cheng (簡志誠), ha afirmado que crear un equipo propio de reparación «probablemente no sea económicamente viable» y que la empresa espera que el gobierno subvencione los costes de reparación de los cables nacionales. La respuesta de Chue He-ming fue: «Las microondas y los satélites de respaldo son pagados al 100% por el gobierno. Pero los cables submarinos son negocios lucrativos; si el gobierno también financia su reparación, iría en contra de la privatización original de Chunghwa Telecom».[^9] Actualmente existen dos casos de indemnización por parte de los responsables: en el caso Hongtai 58, la indemnización fue dictada por el tribunal,[^15] y en el caso Min-Lian Yu 60138, el capitán llegó a un acuerdo de compensación con Chunghwa Telecom durante la investigación.[^3]

## El tribunal dictaminó dolo, pero no quién dio la orden

Cuando se corta un cable, lo que todos quieren saber es quién lo hizo. Los registros públicos pueden responder hasta cierto nivel, y cada caso es distinto.

El Hongtai 58 era un carguero con bandera de Togo, cuyo capitán y tripulación eran de nacionalidad china. El Tribunal de Distrito de Tainan determinó que la zona era una zona de advertencia de prohibición de anclaje y que las cartas náuticas electrónicas a bordo marcaban la posición del cable; aun así, el capitán ordenó echar el ancla, la cual no se fijó y el casco del barco «vaguó en zigzag», rompiendo el Tai-Peng No. 3 durante el proceso de expulsión por la Guardia Costera y levantamiento de anclas. El tribunal dictaminó que actuó con «dolo eventual para dañar el cable», condenándolo en junio de 2025 a tres años de prisión, sentencia confirmada tras desestimarse la apelación.[^16][^15] El capitán declaró ante el tribunal: «Cometí una negligencia, pero no tuve la intención de dañar el cable».[^16]

El fiscal Xu Shu-han (徐書翰), del Ministerio Público de Tainan encargado del caso, realizó pericias forenses en los móviles de la tripulación y no encontró conversaciones relacionadas con la seguridad nacional o la política. Sobre quiénes son los accionistas detrás del armador, afirmó: «No aparecerán en los registros de Taiwán».[^9] Por tanto, el tribunal confirmó que el capitán permitió el daño sabiendo que era posible; en cuanto a si hubo instigación, la justicia no llegó a ese punto.

![La estela de piedra "Frontera Norte de la Nación" en la plataforma de observación de la isla de Dongyin, situada junto al acantilado marino, con coordenadas de latitud y longitud marcadas en el suelo y el mar gris al fondo](/article-images/society/dongyin-northernmost-frontier-2019.webp)
_El monumento "Frontera Norte de la Nación" en Dongyin. El punto más septentrional de la jurisdicción efectiva de Taiwán, muy cerca de la costa de China; la atribución de los incidentes de cables submarinos suele ser objeto de debate en estas aguas. Foto: Viy4092, CC BY-SA 4.0 vía [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Northernmost_Frontier_20190425.jpg)._

El caso del pesquero chino Min-Lian Yu 60138, que dañó dos fibras del Tai-Ma No. 2 el 7 de octubre de 2025, tuvo un resultado distinto. El Tribunal de Distrito de Lienchiang determinó que el sistema de navegación marcaba el cable y que el capitán «no prestó la debida atención» durante la pesca; fue condenado por el delito de daño por negligencia a tres meses de prisión (convertibles en multa). El capitán admitió los hechos durante la investigación y llegó a un acuerdo de compensación con Chunghwa Telecom.[^3] En enero de 2026, el capitán fue expulsado del país. La Guardia Costera utilizó ambos casos para explicar que el principio judicial es «el dolo se trata como dolo y el accidente como accidente».[^17]

Otros casos se quedan en etapas más tempranas. Por ejemplo, tras el corte del cable internacional TPE por el carguero camerunés Shun Xing 39 el 3 de enero de 2025, el viceministro de Asuntos Continentales, Liang Wen-chieh (梁文傑), declaró: «Hay indicios de que podría ser este barco, pero según su trayectoria, aún no es posible confirmar su verdadera intención».[^18] En el doble corte de Matsu en 2023, la NCC, basándose en datos de Chunghwa Telecom, determinó preliminarmente que el Tai-Ma No. 2 pudo ser dañado por un pesquero chino y el Tai-Ma No. 3 por un carguero de nacionalidad china; Chunghwa Telecom denunció el hecho ante la Guardia Costera,[^6][^19] pero no se hallaron registros de procesos judiciales o sentencias posteriores en los datos públicos. Para determinar si hubo intervención externa, el Ministerio de Desarrollo Digital analiza la forma del corte en la sección recuperada, las imágenes del lugar y si la trayectoria del barco coincide con el punto de ruptura.[^20]

La controversia sobre la atribución se extiende a la política: tras el incidente del Shun Xing 39, el legislador del DPP, Chen Kuan-ting (陳冠廷), opinó que podría ser una «táctica de coacción gris de fuerzas externas», mientras que la legisladora del KMT, Chen Yu-chen (陳玉珍), sostuvo que no se deben hacer acusaciones infundadas antes de los resultados de la investigación para no generar pánico nacional.[^21] La Oficina de Asuntos de Taiwán y China continental (TAO) calificó el daño al cable como uno de los «incidentes marítimos comunes» que ocurren anualmente en todo el mundo, criticando al DPP por «imaginaciones infundadas».[^18] Tras la sentencia del Hongtai 58, la policía china y la TAO afirmaron que dos taiwaneses controlaban el barco para el contrabando y ofrecieron una recompensa; la Guardia Costera respondió que tanto el capitán como la tripulación eran de nacionalidad china y que la justicia ya había dictado una sentencia condenatoria.[^22] Las versiones chinas no presentaron pruebas en los procedimientos judiciales de Taiwán, y la sentencia no trató el tema del contrabando.

## Tras la conexión del tercer cable

El 18 de septiembre de 2026 se puso en marcha el Tai-Ma No. 4. Con una longitud de unos 294 km, su ruta evita deliberadamente las zonas de derechos de pesca y actividad pesquera; utiliza un cable de 24 fibras con doble armadura y fue instalado mediante técnica de arado a una profundidad objetivo de 2.5 metros. Fue la primera vez que un equipo local, Oriental Wind Power, se encargó de un proyecto de ingeniería marina de larga distancia.[^23] El coste total de construcción fue de aproximadamente NT$1,442 millones, con una subvención del Ministerio de Desarrollo Digital de unos NT$165 millones.[^11] La conexión entre Taiwán y Matsu pasó de dos cables a tres, elevando la capacidad a unos 1.9 Tbps.[^23]

La legislación también avanzó: en diciembre de 2025, el Legislativo aprobó en tercera lectura las «Siete Leyes de los Cables Submarinos», que permiten la confiscación inmediata de herramientas y barcos que dañen equipos de cables submarinos.[^24] En enero de 2026, los informes de investigación de los inspectores Ye Yi-chin (葉宜津) y Lai Ting-ming (賴鼎銘) elogiaron estas reformas, pero advirtieron que el mecanismo actual «se centra demasiado en el tratamiento posterior al corte» y que aún no se ha institucionalizado completamente la activación de alertas para barcos de alta amenaza «antes del corte»; también señalaron que los barcos de conveniencia y las «flotas en la sombra» que apagan o falsifican el sistema de identificación automática (AIS) dificultan la vigilancia marítima.[^25] La Agencia de Seguridad Nacional estimó que, en los últimos tres años, los cables alrededor de Taiwán han sufrido cortes con una media de 7 a 8 veces por año, debido a la degradación de fibras, dragados, redes de arrastre y anclas.[^9] Las estadísticas del Ministerio de Desarrollo Digital muestran una media similar de 7 a 8 incidentes anuales, atribuyéndolos mayoritariamente a factores humanos como daños por anclas o pesca de fondo.[^11]

Tres cables, dos capas de respaldo y un nuevo marco legal harán que el próximo corte no sea como el de 2023. Sin embargo, la programación de los barcos reparadores sigue sujeta a las zonas de operación extranjeras. Menos de tres semanas después de la puesta en marcha del Tai-Ma No. 4, el 6 de octubre de 2026, el Tai-Ma No. 2 volvió a fallar; Chunghwa Telecom anunció un obstáculo en las fibras sin afectación al servicio,[^14] pero la tabla de incidentes del Ministerio de Desarrollo Digital lo registró como un corte de cable.[^26]

En la tabla de estado de cables submarinos actualizada por el Ministerio el 24 de diciembre, todavía hay elementos pendientes de reparación entre Taiwán y Matsu, cada uno con una fecha estimada de reparación. Al final de la tabla aparece una nota: «Los tiempos estimados de reparación están sujetos a la disponibilidad de los barcos reparadores y a las condiciones meteorológicas».[^26]

Ese mensaje de LINE que tardó quince minutos en 2023, hoy probablemente se envíe en pocos segundos. Pero para el barco que traiga de vuelta el cable, Matsu tendrá que seguir esperando.

---

**Lecturas adicionales**:

- [Cables submarinos: el escudo de silicio es visible desde arriba, pero su arteria vital es invisible bajo el mar](/es/technology/submarine-cables-taiwan-lifeline) — Una visión de la red externa de Taiwán a través de los cables internacionales, los aterrizajes y la geopolítica; este artículo es el registro de servicio de la sección de las islas.
- [Resiliencia de defensa de toda la sociedad: un manual que llega a 9.8 millones de hogares](/es/society/whole-of-society-defense-resilience) — Los cables submarinos y las comunicaciones son parte del eje de «redes de información y finanzas» de la resiliencia nacional.
- [Resiliencia de la red eléctrica](/es/society/taiwan-grid-resilience) — Otra línea vital invisible: cómo se dividen el respaldo y la reparación durante un apagón.
- [Condado de Lienchiang](/es/geography/lienchiang-county) — Geografía, asentamientos e historia militar de los cuatro municipios y cinco islotes de Matsu; para entender por qué esta zona es la primera en sufrir cortes de cable.
- [Empresa taiwanesa: Chunghwa Telecom](/es/economy/taiwan-companies-chunghwa-telecom) — La compañía que posee todos los cables nacionales, desde su origen estatal hasta su privatización.

## Fuentes de las imágenes

Este artículo utiliza 3 imágenes con licencia Creative Commons, todas almacenadas en `public/article-images/society/` para evitar el hotlinking al servidor de origen.

- [Puerto y asentamiento de Dongyin](https://commons.wikimedia.org/wiki/File:2017-07-21_Dongyin,_Lienchiang.jpg) — Foto: Da Tou Family, 2017-07-21, CC BY-SA 2.0 (hero)
- [Mapa administrativo del condado de Lienchiang](https://commons.wikimedia.org/wiki/File:Lienchiang_County_Map.svg) — Mapa: Momocalbee, 2019-12-22, CC BY-SA 4.0
- [Monumento "Frontera Norte de la Nación" en Dongyin](https://commons.wikimedia.org/wiki/File:Northernmost_Frontier_20190425.jpg) — Foto: Viy4092, 2019-04-25, CC BY-SA 4.0

## Referencias

[^1]: [¿Crisis en el estrecho de Taiwán bajo la superficie? Cables submarinos: un nuevo capítulo en la estrategia de zona gris de China (PNN News Lab, 2023-07-30)](https://news.pts.org.tw/projects/taiwan-submarine-cable/) — Reportaje digital de PNN que registra los 50 días de desconexión en Matsu tras el fallo de los cables Tai-Ma No. 2 y No. 3 en febrero de 2023, incluyendo la entrevista a Li Wen y escenas de residentes buscando señal en las oficinas de Chunghwa Telecom, además del contraste entre las microondas (de 2.2 a 3.8 Gbps) y el pico habitual (8 Gbps).

[^2]: [Corte total del cable Tai-Ma No. 2: el Ministerio de Desarrollo Digital activa el respaldo por microondas y acelera las reparaciones (Ministerio de Desarrollo Digital, 2025-02-17)](https://moda.gov.tw/press/press-releases/15210) — Comunicado del Ministerio explicando el corte total del Tai-Ma No. 2 el 16 de febrero de 2025 tras dos reportes previos de rotura de fibras, y cómo las microondas de 12.6 Gbps (superiores al pico habitual de 9.5 Gbps) priorizan servicios gubernamentales, bancarios y hospitalarios para asegurar transacciones.

[^3]: [Sentencia penal del Tribunal de Distrito de Lianjiang, Fujian, año 114, caso No. 20 (2025-12-04)](https://data.judicial.gov.tw/opendl/JDocFile/LCDM/114%2c%e8%a8%b4%2c20%2c20251204%2c1.pdf) — Texto completo de la sentencia del caso Min-Lian Yu 60138, que determina que una red de arrastre se enredó con un ancla de un naufragio, dañando dos fibras del Tai-Ma No. 2 por negligencia del capitán, condenándolo a tres meses de prisión o multa, y registrando su confesión y acuerdo de compensación.

[^4]: [El corte del cable Tai-Ma se estima como degradación; el Ministerio de Desarrollo Digital prevé reparaciones para febrero (PNN News, 2025-01-22)](https://news.pts.org.tw/article/735009) — Reportaje de PNN sobre la rueda de prensa donde el Ministerio explica que los cables sufren degradación natural y activa el respaldo por microondas, entrevistando a Chou Hsiao-ma y al alcalde Wu Chin-ping sobre la lentitud del sistema.

[^5]: [Chunghwa Telecom: Reparación del segundo cable Tai-Ma restaura la comunicación de doble cable (CNA vía Yahoo Finance, 2025-03-14)](https://tw.stock.yahoo.com/news/%E4%B8%AD%E8%8F%AF%E9%9B%BB-%E5%8F%B0%E9%A6%AC%E7%AC%AC2%E6%B5%B7%E7%BA%9C%E4%BF%AE%E5%BE%A9-%E6%81%A2%E5%BE%A9%E9%9B%99%E6%B5%B7%E7%BA%9C%E9%80%9A%E4%BF%A1-110514829.html) — CNA cita comunicado de Chunghwa Telecom: el Tai-Ma No. 2 sufrió roturas parciales en septiembre de 2024 y enero de 2025, con corte total el 16 de febrero; un barco internacional reparó el Tai-Ma No. 3 el 2 de marzo y el Tai-Ma No. 2 el 14 de marzo.

[^6]: [Interrupción del cable Tai-Ma; la NCC determina que ambos fueron dañados por barcos chinos (TechNews, 2023-02-17)](https://technews.tw/2023/02/17/the-submarine-cable-was-damaged-suspected-to-be-caused-by-chinese-ship/) — Reporte sobre los cortes del Tai-Ma No. 2 y No. 3 en febrero de 2023, el impacto en Matsu y la consulta a barcos internacionales que podrían llegar a Taiwán a partir del 20 de abril.

[^7]: [Para evitar que se repita la desconexión en Matsu, Chunghwa Telecom refuerza la resiliencia mediante microondas como respaldo (iThome, 2023-12-26)](https://www.ithome.com.tw/news/160550) — iThome informa sobre la construcción de dos nuevas estaciones de microondas por parte de Chunghwa Telecom tras los cortes de 2023, elevando el ancho de banda a 10.6 Gbps en diciembre de 2023.

[^8]: [Los cables Tai-Peng No. 4 y Peng-Jin No. 4 se completarán a finales de año; el Ministerio de Desarrollo Digital crea respaldo terrestre, marítimo y aéreo (Economic Daily News, 2026-09-18)](https://money.udn.com/money/story/7307/9762604) — Resumen del plan de respaldo del Ministerio: subvenciones para acelerar reparaciones (objetivo 64-86 días frente a la media de 108), y despliegue de satélites OneWeb y SES en Matsu.

[^9]: [Ante la crisis de rotura de cables submarinos, los desafíos de Taiwán para mantener su «línea de vida digital» (The Reporter, 2025-02-12)](https://www.twreporter.org/a/damaged-undersea-cables-raises-alarm-in-taiwan) — Reportaje profundo que entrevista a expertos del TWNIC, exsubsecretarios y fiscales sobre la logística de reparación, costes, prioridades de los barcos y estadísticas de seguridad nacional.

[^10]: [Submarine Cables Face Increasing Threats Amid Geopolitical Tensions and Limited Repair Capacity (Recorded Future Insikt Group, 2025-07)](https://www.recordedfuture.com/research/submarine-cables-face-increasing-threats) — Informe de inteligencia que evalúa la capacidad global de reparación, citando datos de la FCC sobre satélites y estadísticas de SubTel Forum.

[^11]: [Finalización del cuarto cable Tai-Ma: mejora del respaldo (Commercial Times, 2026-09-19)](https://www.ctee.com.tw/news/20260919700063-439901) — Reporte sobre la inauguración del Tai-Ma No. 4, citando a la ministra Lin Yi-ching sobre los incidentes de 2023 y 2025 y el coste de construcción de NT$1,442 millones.

[^12]: [Corte total del Tai-Ma No. 2 en marzo; Chunghwa Telecom completa reparaciones el día 25 y Dongyin recupera la transmisión (United Daily News, 2026-05-26)](https://udn.com/news/story/7238/9527075) — Reporte sobre la reparación del Tai-Ma No. 2 tras su corte el 7 de marzo de 2026 y la situación en Dongyin.

[^13]: [Comunicación en Dongyin depende de microondas por más de 20 días; el segundo cable Tai-Ma se reparará a finales de mayo (Liberty Times, 2026-05-22)](https://news.ltn.com.tw/news/life/breakingnews/5445567) — Reporte local sobre la dependencia de las microondas en Dongyin y la visita de los representantes locales para consultar el progreso.

[^14]: [Explicación de avería en el segundo cable Tai-Ma (Chunghwa Telecom, 2026-10-06)](https://www.cht.com.tw/home/cht/messages/2026/msg-261006-025211) — Comunicado oficial indicando que hubo un obstáculo en las fibras pero el servicio no se vio afectado. El comunicado del Tai-Ma No. 3 de junio de ese año (https://www.cht.com.tw/home/cht/messages/2026/msg-260605-085608) usa términos similares.

[^15]: [Sentencia civil del Tribunal de Distrito de Tainan, año 114, caso de apelación No. 233 (2026-03-24)](https://data.judicial.gov.tw/opendl/JDocFile/TNDV/114%2c%e9%87%8d%e8%a8%b4%2c233%2c20260324%2c1.pdf) — Sentencia completa sobre la reclamación de Chunghwa Telecom al capitán del Hongtai 58, detallando los costes de reparación y depreciación de materiales.

[^16]: [Sentencia penal del Tribunal de Distrito de Tainan, año 114, caso No. 235 (2025-06-12)](https://data.judicial.gov.tw/opendl/JDocFile/TNDM/114%2c%e8%a8%b4%2c235%2c20250612%2c1.pdf) — Sentencia de primera instancia del caso Hongtai 58, que condena al capitán por dolo eventual tras anclar en zona prohibida.

[^17]: [¡El tribunal determina que el pesquero chino no actuó con dolo! El capitán es expulsado del país (Ettoday, 2026-01-09)](https://news.nextapple.com/local/20260109/34684A3CBB994492C868FBCBD5E46CD0) — Reporte sobre la expulsión del capitán del Min-Lian Yu 60138 y la explicación de la Guardia Costera sobre la distinción entre dolo y accidente.

[^18]: [Carguero daña cable submarino de Taiwán; la TAO lo llama «incidente marítimo común» (PNN News, 2025-01-09)](https://news.pts.org.tw/article/732998) — Reporte sobre las reacciones al incidente del Shun Xing 39, incluyendo la postura de la TAO y el viceministro Liang Wen-chieh.

[^19]: [Corte total de los dos cables Tai-Ma; la NCC sospecha daños por barcos chinos (PNN News, 2023-02-17)](https://news.pts.org.tw/article/623476) — Reporte sobre la evaluación preliminar de la NCC tras los cortes de febrero de 2023.

[^20]: [¡Llenando el vacío legal! El Ministerio de Desarrollo Digital establece estándares de identificación de daños para contrarrestar ataques en la zona gris (Liberty Times Finance, 2026-04-03)](https://ec.ltn.com.tw/article/breakingnews/5392164) — Entrevista sobre los criterios técnicos para determinar si un daño fue provocado por intervención externa.

[^21]: [El Shun Xing 39 corta nuestro cable submarino; el DPP teme guerra gris y el KMT pide no crear pánico (Xin Chuan Media, 2025-01-06)](https://www.cmmedia.com.tw/home/articles/51701) — Comparativa de las posturas políticas ante el incidente del Shun Xing 39.

[^22]: [Carguero chino Hongtai 58 daña cable Tai-Peng; la TAO contraataca alegando contrabando por taiwaneses (PNN News, 2025-12-24)](https://news.pts.org.tw/article/787318) — Reporte sobre las acusaciones de la TAO y la respuesta de la Guardia Costera.

[^23]: [Finalización e inauguración del cuarto cable Tai-Ma; la ruta evita zonas pesqueras para reducir riesgos (PNN News, 2026-09-18)](https://news.pts.org.tw/article/827628) — Detalles técnicos sobre el nuevo cable Tai-Ma No. 4 y su capacidad de 1.9 Tbps.

[^24]: [El Legislativo aprueba las «Siete Leyes de los Cables Submarinos»; se permite la confiscación de equipos que causen daños (Newtalk, 2025-12-16)](https://newtalk.tw/news/view/2025-12-16/1009964) — Reporte sobre las reformas legales para proteger la infraestructura de telecomunicaciones.

[^25]: [Inspectores: Se aprueban los avances legales, pero se sugiere reforzar las alertas antes del corte (CNA vía United Daily News, 2026-01-23)](https://udn.com/news/story/6656/9283970) — Reporte sobre el informe que analiza la eficacia de las nuevas leyes y los retos de la vigilancia.

[^26]: [Estado de averías en cables submarinos (Ministerio de Desarrollo Digital, datos al 24-12-2026)](https://moda.gov.tw/major-policies/subseacable/fault/1749) — Tabla pública del Ministerio con fechas de avería y reparación estimada.
