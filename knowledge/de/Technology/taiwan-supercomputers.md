---
title: 'Taiwans Supercomputer: Die schnellsten Chips der Welt bauen, aber fast keine eigene Rechenleistung haben'
description: 'Im Mai 2018 ging Taiwania 1 in einem 10 Ping (ca. 33 m²) großen Maschinenraum in Betrieb, mit 1,33 PFLOPS Rechenleistung und schaffte es in die globalen Top 100. Sieben Monate später erreichte Taiwania 2 mit 9 PFLOPS Platz 20. Sieben Jahre später erreichte Nano 4 von Jiguang 26 81,5 PFLOPS, und Taiwan verfügte endlich über Rechenleistung für große Modelle, doch Strom, Talente und Anwendungszwecke sind die nächste Hürde.'
date: 2026-12-11
category: 'Technology'
tags:
  [
    'Taiwans Supercomputer',
    'Taiwania',
    'Taiwania',
    'Nationales Zentrum für Hochleistungsrechnen',
    'TOP500',
    'Künstliche Intelligenz',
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
translatedAt: '2026-12-12T05:00:53+08:00'
---

# Taiwans Supercomputer: Die schnellsten Chips der Welt bauen, aber fast keine eigene Rechenleistung haben

> **30-Sekunden-Überblick:** Taiwan baut KI-Chips für die ganze Welt – TSMCs fortschrittliche Fertigungsverfahren, Foxconns und Quanta KI-Server stützen den Großteil der globalen KI-Hardware. Doch vor 2018 verfügte Taiwan nur über einen einzigen nationalen Supercomputer, den 177 TFLOPS starken „Fengfeng“, Forscher standen in der Warteschlange und mussten die Auflösung auf ein Minimum reduzieren. Sieben Jahre später erreichte Jiguang 26s Nano 4 mit 81,5 PFLOPS Platz 29 der TOP500-Weltrangliste, und Taiwan hatte endlich Rechenleistung für große Modelle.

![Taiwania 3 Supercomputer](/article-images/technology/taiwania-3-supercomputer.webp)

_Bildunterschrift: Taiwania 3 Supercomputer. Fotografie: National Applied Research Laboratories, veröffentlicht über Central News Agency Focus Taiwan, Wikimedia Commons, Government Open Data License Taiwan Version 1.0 (OGDL-Taiwan-1.0)._

Im November 2018 wurde die globale TOP500-Supercomputer-Rangliste veröffentlicht, und eine Maschine namens Taiwania 2 belegte Platz 20, in der Energieeffizienz-Rangliste Green500 Platz 10. Dies war das beste Ergebnis, das ein taiwanischer Supercomputer je erzielt hatte; vor ihm lagen nur USA, China, Schweiz, Japan, Deutschland, Südkorea, Italien und Frankreich.[^1]

Dieser Rang muss im Kontext einer anderen Tatsache gesehen werden: TSMCs Wafer, Quantas Server, Foxconns Montagelinien stützen die Hardware der globalen KI-Revolution, aber noch früher im selben Jahr mussten taiwanische Forscher für Klimasimulationen, Wirkstoffscreening und KI-Training erst in der Warteschlange auf eine einzige Maschine warten. Chips bauen zu können, bedeutet nicht unbedingt, Rechenleistung zu haben – das ist der Ausgangspunkt der Geschichte von Taiwans Supercomputern.

## 10 Ping großer Raum, 1,33 Quadrillionen Operationen pro Sekunde

Taiwania 1 ging im Mai 2018 in Betrieb, benannt nach der taiwanischen Endemitenart Taiwania (Taiwan-Zypresse). NCHC-Direktor Hsieh Shih-kung sagte bei der Inbetriebnahme, diese Maschine solle wie die Taiwania zum stabilen Fundament der taiwanischen Technologieforschung werden.[^2]

Ihre Rechenleistung beträgt 1,33 PFLOPS, also 1,33 Quadrillionen Gleitkommaoperationen pro Sekunde, in der TOP500 auf Platz 95 – Taiwans erster öffentlicher Hochleistungsrechner auf Peta-Ebene.[^2] Das System besteht aus 630 reinen CPU-Rechenknoten und 64 CPU-Plus-GPU-Knoten, verfügt über 25.200 Intel-CPU-Kerne, 256 NVIDIA P100 GPUs und 3,4 PB Speicherplatz, belegt dabei nur einen 10 Ping (ca. 33 m²) großen Maschinenraum und bietet etwa die 7-fache Leistung des Vorgängers Fengfeng.

Fengfeng ging 2011 in Betrieb mit nur 177 TFLOPS und war 2018 bereits voll ausgelastet. Forschungsprojekte standen in langen Schlangen, Wartezeiten zogen sich in die Länge, die Auflösung musste auf ein Minimum reduziert werden.[^2] Nach der Übernahme durch Taiwania 1 wurde der Zugang für Wissenschaft und Industrie geöffnet, die Gebühren betrugen nur ein Zehntel der Nutzungskosten; das NCHC schätzte, dass innerhalb von zwei Jahren 70 % der Kapazität genutzt würden, im dritten Jahr Vollauslastung herrschen würde.

Die Zahl „10 Ping“ verdeutlicht die damalige Situation. Taiwania 1 war kein Gebäude, kein ganzer Campus, sondern eine raumgroße Maschine, in die die wissenschaftlichen Rechenbedürfnisse einer ganzen Insel gepresst waren. Der Raum war klein, der Ehrgeiz groß.

## Sieben Monate, 9 PFLOPS auf Weltplatz 20

Taiwania 1 war für allgemeines wissenschaftliches Rechnen konzipiert, Taiwania 2 von Anfang an auf KI ausgerichtet. 2018 formierte das NCHC mit Quanta, ASUS und Taiwan Mobile ein „Nationalteam“ und baute Taiwania 2 in sieben Monaten: 9 PFLOPS, TOP500 Platz 20, Green500 Platz 10.[^1]

Die Architektur ist direkt: 252 Knoten, jeder mit 2 Intel Xeon Gold CPUs und 8 NVIDIA V100 GPUs, Energieeffizienz 11,285 GF/W, Stromverbrauch 798 kW.[^1] Ursprünglich waren nur 7 PFLOPS erwartet worden, durch Optimierung und Tuning steigerte das Team die Leistung auf 9 PFLOPS.

Die Ressourcenzuteilung war klar definiert: Die halbe Rechenkapazität für regierungsgeführte Vorwärtsprojekte und Wissenschaft – intelligente Robotik, Testfelder für autonomes Fahren, KI-Innovationsforschungszentren; die andere Hälfte für innovative Industrie – FinTech, Smart Manufacturing, Smart Healthcare, Smart Cities.[^1] Diese Maschine wurde später zu einer der wichtigsten Rechenquellen für Taiwans Training traditionell-chinesischer großer Sprachmodelle und andere KI-Projekte.

Der Zeitpunkt „sieben Monate“ ist ebenfalls bemerkenswert. Vom Design über Bauüberwachung und Montage bis zum Leistungstest brachte das Nationalteam in sieben Monaten eine Weltplatz-20-Maschine hervor, rechtzeitig zur halbjährlichen TOP500-Herausforderung. Die Geschwindigkeit selbst ist die erste Geschichte dieser Maschine.

| Hauptrechner      | Inbetriebnahme | Rechenleistung | Architektur           |
| ----------------- | -------------- | -------------- | --------------------- |
| Taiwania 1        | Mai 2018       | 1,33 PFLOPS    | CPU-Haupt, GPU-Zusatz |
| Taiwania 2        | Nov. 2018      | 9 PFLOPS       | GPU-Haupt, KI-Rechnen |
| Taiwania 3        | Nov. 2020      | 2,7 PFLOPS     | CPU Universal         |
| Taiwania 4        | 2024           | 3,53 PFLOPS    | CPU, Intel Xeon       |
| Jiguang 26 Nano 4 | 2025           | 81,5 PFLOPS    | GPU, H200             |

## CPU für Klima, GPU für Modelle

Taiwania 3 kam im November 2020 mit 900 Rechenknoten, insgesamt 50.400 Rechenkernen, Intel Xeon Platinum 8280 CPUs, gesamt 2,7 PFLOPS.[^6] Im Gegensatz zum GPU-Pfad von Taiwania 2 liegt die Stärke von Taiwania 3 in Physik, Chemie, Atmosphärenwissenschaften, Strömungsmechanik – Bereichen, die massives wissenschaftliches Rechnen erfordern. Betriebssystem CentOS, Job-Scheduler Slurm, Knoten verbunden über InfiniBand-Hochgeschwindigkeitsnetz.

Nach Taiwania 3 teilte sich die Taiwania-Reihe: eine Seite weiter CPU-Hosts für Grundlagenforschung, die andere GPU-Hosts für KI. Diese Teilung ist bei Taiwania 4 am deutlichsten sichtbar.

Taiwania 4 wurde von ASUS gebaut.[^6] Im Mai 2023 stellte NVIDIA zwei taiwanische Supercomputer vor und erwähnte, Taiwania 4 werde Grace CPU Superchip nutzen.[^3] In NCHC-Präsentationen heißt er Forerunner, in der TOP500 gelistet als Forerunner 1 mit Intel Xeon Prozessoren, insgesamt 62.496 Kerne.[^6][^10] Seine Leistung: 3,53 PFLOPS, TOP500 Platz 222 (Nov. 2023), Green500 Platz 92, Rechenzentrum-Energieeffizienz PUE 1,275.[^5]

Im April 2023 verbanden Medienberichte ihn mit TAIDE, Taiwans Dialog-Engine. Das NCHC veröffentlichte eigens eine Klarstellung: Taiwania 4 ist CPU-Architektur, löst Taiwania 1 ab, dient Hochleistungsrechnen – Klimavorhersage, Astrophysik-Simulation, Molekülmodellierung, Engineering-Design-Simulation –, nicht speziell für Dialog-Engine-Bau konzipiert.[^4] Nimmt man CPU-Hosts für KI-Training, liegt die Leistung weit unter GPU-Hosts.

> 📝 **Kuratorennotiz**
>
> Die gängige Rede ist „Rechenleistung gleich Nationalkraft“, Ranglistenplätze gleich Nationalkraft-Ranking. Erzählerisch griffig, aber kehrt die Kausalität zur Hälfte um. Taiwania 4 rangiert nur auf Platz 222, Nano 4 auf Platz 29 – keine der beiden Maschinen ist ein Verlierer, sie rechnen nur Unterschiedliches. CPU-Hosts rechnen Klima, Moleküle, GPU-Hosts trainieren Modelle, führen KI aus; die Rangliste misst mit demselben Lineal, die Aufgaben lagen nie auf derselben Linie.

Taiwania 1 wurde anschließend stillgelegt, von Taiwania 4 abgelöst.[^4] Zur selben Zeit hatte Taiwans KI-Rechenleistungshauptlast bereits an die nächste GPU-Host-Generation übergeben.

## Wohin nach 81,5 PFLOPS

Ab 2024 baut das NCHC im Rahmen des Jiguang-Projekts jährlich neue Supercomputer-Generationen.[^6] Am meisten Beachtung findet Jiguang 26s Nano 4: NVIDIA H200 GPUs, 81,5 PFLOPS, TOP500 Weltplatz 29 (Nov. 2025), Green500 Platz 73.[^6]

Dasselbe System umfasst Nano 5 mit 13 PFLOPS, H100 und H200 GPUs, TOP500 Platz 118 (Juni 2025).[^6] Zweck beider Maschinen klar definiert: Generative KI, Halbleiter-F&E, großskaliges wissenschaftliches Rechnen.

Die Regierungsplanung geht weiter. Laut Exekutiv-Yuans KI-Infrastrukturplan soll Taiwans Supercomputer-Rechenleistung 2029 480 PFLOPS erreichen, mit neuen Supercomputern und Rechenzentren in Shalun (Tainan) und Hsinchu Science Park.[^7]

Auch der Privatsektor geht eigene Wege. NVIDIA und Foxconn kündigten in Kaohsiung Taiwans größten KI-Supercomputer an: Blackwell-Architektur GB200 NVL72 Plattform, 64 Racks, 4.608 Tensor-Core-GPUs, KI-Leistung über 90 Exaflops, volle Inbetriebnahme 2026 geplant.[^8] 2025 kündigten Foxconn und NVIDIA erneut eine KI-Fabrik mit 10.000 Blackwell GPUs an.[^9]

Hier wartet eine Zahlenfalle: 90 Exaflops sind KI-Leistung, nicht die traditionelle TOP500 FP64-Doppelgenauigkeit – beide sind nicht direkt vergleichbar.[^8] Auch abzüglich dieses Unterschieds bleibt es der damals schnellste geplante KI-Supercomputer Taiwans.[^8]

Von Fengfengs 0,177 PFLOPS zu Nano 4s 81,5 PFLOPS wuchs Taiwans nationale Rechenleistung in fünfzehn Jahren um das 460-fache. Die Zahlen sind beeindruckend, aber der wahre Flaschenhals liegt nicht in den Maschinen, sondern dahinter. Erstens Strom: Supercomputer sind Stromfresser; Nano 4s PUE ca. 1,18, bereits sehr sparsam, doch KI-Fabrik-Rechenzentren brauchen weiterhin stabile Stromversorgung und Kühlung. Zweitens Talente: Leute, die HPC-Code schreiben, Modelle tunen, Cluster managen können, sind schwerer zu finden als Maschinen. Drittens Zweckbestimmung: Wenn Rechenleistung nur für Ranglisten und Rankings genutzt wird, bleibt sie Zahlenwerk; erst wenn sie zu täglichem Werkzeug für Klimavorhersage, Wirkstoffscreening, Halbleiter-F&E wird, entfaltet sie echte Wirkung.

Taiwans Vorteil: Es hat nicht nur Supercomputer, sondern die sie herstellende Industriekette – TSMC macht Chips, Quanta und ASUS Server, Foxconn Systemintegration. Dieser Vorteil lässt Taiwan im KI-Zeitalter gleichzeitig an Fertigungs- und Nutzungsende stehen.

Jener 10-Ping-Maschinenraum von 2018 ist längst stillgelegt. Ihm folgten immer größere Maschinen und immer größere Rechenzentren. Die Räume wurden größer, die Probleme auch: Taiwan brauchte acht Jahre für eigene Rechenleistung; die nächste Frage lautet: Wofür will man diese Rechenleistung einsetzen – was für ein Taiwan soll damit berechnet werden?

## Weiterführende Links

- [TAIDE](/technology/TAIDE) — NSTCs traditionell-chinesisches Sprachmodell, in der frühen Entwicklungsphase auf Taiwania 2s Rechenleistung trainiert.
- [NVIDIA in Taiwan](/de/technology/nvidia-in-taiwan) — Kooperationspartner und Industriekette hinter Kaohsiungs KI-Supercomputer.
- [Halbleiterindustrie](/de/technology/taiwan-semiconductor-industry) — Die andere Hälfte der Geschichte: Taiwan baut Chips für die Welt.
- [Taiwans KI-Entwicklung und Zukunftsstrategie](/de/technology/artificial-intelligence-development-strategy) — Jenseits der Rechenleistung: das Gesamtbrett von Taiwans KI-Strategie.

## Quellen

[^1]: [NSTC: Taiwans eigenständig entwickeltes KI-Supercomputer Taiwania 2 setzt neuen Rekord](https://www.nstc.gov.tw/nstc/attachments/9e8aaf91-8fcc-437f-9fad-8f380b15d212) — NSTC-Pressemitteilung, verkündet Taiwania 2: 9 PFLOPS, TOP500 Platz 20, Green500 Platz 10, 252-Knoten-Architektur und Ressourcenzuteilung.

[^2]: [NSTC: Alles für KI! Taiwans erster Peta-Supercomputer Taiwania geboren](https://digi.nstc.gov.tw/Page/1538F8CF7474AB4E/95d73a16-98eb-46ea-bf70-dbb49e04d41b) — NSTC-Nachricht, dokumentiert Taiwania 1 Inbetriebnahme 9. Mai 2018, 1,33 PFLOPS, TOP500 Platz 95, 25.200 CPU-Kerne und 3,4 PB Speicher.

[^3]: [HPCwire: Nvidia kündigt vier Supercomputer an, zwei in Taiwan](https://www.hpcwire.com/2023/05/29/nvidia-announces-four-supercomputers-with-two-in-taiwan/) — HPCwire-Englischbericht, erklärt Taiwania 4 von ASUS gebaut, nutzt Grace CPU Superchip, 44 Knoten, dient Klimasimulation etc.

[^4]: [NCHC: Taiwania 4 Supercomputer nicht für Bau der taiwanischen Dialog-Engine aufgerüstet](https://www.nchc.org.tw/Message/MessageView/3832?mid=46&page=1) — NCHC-Klarstellung: Taiwania 4 CPU-Host, löst Taiwania 1 ab, für Klima, Astrophysik, Engineering-Simulation, nicht speziell für Dialog-Engine.

[^5]: [Legislativ-Yuan: Abschlussrechnung 112. Jahr der Republik](https://ppg.ly.gov.tw/ppg/download/agenda1/02/agendaAnnex/11/01/16/110116371.pdf) — Legislativ-Yuan-Abschlussdokument, verzeichnet Taiwania 4: 3,53 PFLOPS, TOP500 Platz 222, Green500 Platz 92, PUE 1,275.

[^6]: [NCHC: NCHC Research Services Präsentation](https://indico4.twgrid.org/event/64/contributions/2929/attachments/1101/1517/20260318_ISGC_NCHC_final.pdf) — NCHC-Präsentation, listet Nano 4: 81,5 PFLOPS, TOP500 Platz 29; Nano 5: 13 PFLOPS; sowie Taiwania-Reihe Leistungsgeschichte.

[^7]: [Taipei Times: Kabinett wird großes KI-Programm ankündigen](https://www.taipeitimes.com/News/front/archives/2025/06/08/2003838233) — Taipei Times Englischbericht, erklärt Regierungs-Zehn-Punkte-KI-Infrastrukturplan, Supercomputer-Rechenleistung Ziel 480 PFLOPS bis 2029.

[^8]: [Data Center Dynamics: Nvidia und Foxconn bauen Taiwans schnellsten KI-Supercomputer](https://www.datacenterdynamics.com/en/news/nvidia-and-foxconn-to-build-taiwans-fastest-ai-supercomputer/) — Data Center Dynamics Englischbericht, dokumentiert Foxconn-NVIDIA Kaohsiung Blackwell-Supercomputer, KI-Leistung über 90 Exaflops.

[^9]: [NVIDIA: Foxconn baut KI-Fabrik in Partnerschaft mit Taiwan und NVIDIA](https://nvidianews.nvidia.com/news/foxconn-ai-factory-tsmc-taiwan-nvidia) — NVIDIA Mai 2025 Pressemitteilung, Foxconn und NVIDIA bauen KI-Fabrik-Supercomputer mit 10.000 Blackwell GPUs.

[^10]: [TOP500: Nov. 2023 Liste Plätze 201–300](https://www.top500.org/lists/top500/list/2023/11/?page=3) — Forerunner 1 NCHC-System, ASUS gebaut, Intel Xeon Platinum 8480+, 62.496 Kerne, Rmax 3,53 PFLOPS.

## Bildquellen

- **Taiwania 3 Supercomputer**: [Taiwania 3 Supercomputer](https://commons.wikimedia.org/wiki/File:Taiwania_3_Supercomputer.jpg) — Fotografie National Applied Research Laboratories, veröffentlicht über Central News Agency Focus Taiwan, Wikimedia Commons, Government Open Data License Taiwan Version 1.0 (OGDL-Taiwan-1.0). Dieser Artikel verwendet die auf `public/article-images/technology/taiwania-3-supercomputer.webp` gecachte Version.
