---
title: 'Taiwans Open-Source-Geist — Entwickler, die aus Idealismus arbeiten'
description: 'Taiwans Open-Source-Kultur wird von einer Gruppe Entwickler getragen, die aus Idealismus arbeiten: 2012 gründete Kao Chia-liang g0v, nachdem er eine 40-sekündige Regierungsanzeige gesehen hatte; es fanden insgesamt mehr als 70 Hackathons statt. 2020 entstand innerhalb von 72 Stunden nach Einführung der Masken-Namensregistrierung eine Maskenkarte, innerhalb einer Woche gab es mehr als 100 zugehörige Anwendungen und fast tausend beteiligte Entwickler. Das von Internist Hong Jen-yu geschriebene LXDE läuft auf Linux-Maschinen weltweit, und Huang Ching-chun bietet an der Nationalen Cheng-Kung-Universität Taiwans einzigen universitären Kurs an, der den neuesten Linux-Kernel systematisch auseinander nimmt. Die staatlich geförderte Free Software Forge wurde eingestellt, doch das Ökosystem brach nicht zusammen — Taiwan mangelt es nicht an Weekend-Hackern, sondern an Vollzeitstellen für Open-Source-Arbeit.'
date: 2026-03-29
category: 'Technology'
tags: ['Open Source', 'g0v', 'COSCUP', 'GitHub', 'Civic Tech', 'Freie Software']
subcategory: '社群與數位文化'
author: 'p3nchan'
featured: false
lastVerified: 2026-03-29
lastHumanReview: false
readingTime: 8
curation: 'incubating'
curationReason: 'unverified'
translatedFrom: 'Technology/台灣開源精神.md'
sourceCommitSha: '2456494561'
sourceContentHash: 'sha256:8cc121a9cccbf90a'
sourceBodyHash: 'sha256:98feb4bab36f053f'
translatedAt: '2026-12-16T23:12:36.049584+00:00'
---

> Die Größe der Softwareindustrie in Taiwan ist nicht weltweit führend, aber über 44.000 Nutzer markieren Taiwan auf GitHub; die Community-Hackathons haben kumulativ mehr als 70 Veranstaltungen und Tausende von Beitragenden gesehen – fast alle sind Privatentwickler, die nach Feierabend aus eigener Tasche zahlen. Dieser Artikel beleuchtet nicht nur „g0v“, sondern zeichnet eine vollständige Landkarte der Open-Source-Kultur Taiwans aus den vier Blickwinkeln: Mensch, Gemeinschaft, Bildung und Industrie.

---

## Ein Hackathon ausgelöst durch eine Werbung

Im Oktober 2012 zeigte die Exekutive im Fernsehen eine 40-sekündige Werbung zur „Wirtschaftsanreizprogramm“. Die Werbung enthielt nur einen Satz: „Dieses Programm ist sehr komplex und kann nicht mit einfachen Worten erklärt werden.“

Gao Jialang (clkao), ein Absolvent der Informatik an der National Taiwan University, sah die Werbung und öffnete seinen Computer. Er nahm zusammen mit einigen Freunden am Yahoo! Open Hack Day teil, änderte das Thema spontan und entwickelte innerhalb von drei Tagen das Projekt „Visualisierung des zentralen Regierungsbudgets“, welches einen Preis gewann. Zwei Monate später registrierte Gao Jialang g0v.tw und organisierte den „Nullten Mobilisierungs-Hackathon“ mit dem Gewinn.

Der Name g0v ist eine direkte Umwandlung von gov (Regierung), wobei das O durch die Null ersetzt wurde. Die Bedeutung ist sehr direkt: Ihr schafft es nicht, wir machen es.

Dies ist keine Organisation. g0v hat kein Büro, keinen Vorstand und keine Vollzeitangestellten. Es ist eine dezentralisierte Gemeinschaft, die durch monatliche Hackathons am Leben erhalten wird. Bis Ende 2025 wurden über 70 Hackathons veranstaltet, Slack beherbergt mehr als 8.000 Mitglieder und HackMD hat über 4.500 kollaborative Notizen gesammelt.

---

## 100 Apps in 72 Stunden

Der international bekannteste Moment von g0v war im Jahr 2020.

Zu Beginn der COVID-19-Pandemie führte Taiwan ein Namensregistrierungssystem für Masken ein. Das Gesundheitsministerium veröffentlichte eine öffentliche API mit dem Lagerbestand an Apothekenmasken, woraufhin die digitale Regierungsbeauftragte Tang Feng (Audrey Tang) in einem g0v-Chatkanal eine Nachricht verbreitete. In den darauffolgenden 72 Stunden brach in der taiwanesischen Entwicklergemeinschaft eine beispiellose Kooperationsenergie aus: Jiang Mingzong (kiang) erstellte eine Karte mit Maskenbeständen in Apotheken, Jarvis Lin entwickelte eine Android-App und ein LINE-Chatbot wurde am selben Tag online gestellt.

Innerhalb einer Woche wurden über 100 Anwendungen zur Maskensuche entwickelt. Schätzungsweise fast tausend Ingenieure nahmen an der Entwicklung teil.

Die Zeitschrift _Foreign Affairs_ veröffentlichte einen Sonderartikel mit dem Titel _Civic Technology Can Help Stop a Pandemic_, welcher Taiwan als eine dritte Möglichkeit beschrieb – weder chinesische Überwachung noch westliche Tech-Giganten, sondern demokratische Innovation, angetrieben durch Civic Tech (Bürgertechnologie). Ein Bericht des Stanford Medical Center dokumentierte 124 unabhängige Interventionen, die während der Pandemie in Taiwan implementiert wurden. NPR, MIT Technology Review und Harvard Business Review berichteten alle ausführlich darüber.

Dies ist nicht die Leistung der Regierung und auch nicht nur Tang Fengs. Dies sind Ingenieure ohne Gehalt, die am Wochenende ihren Laptop benutzt haben.

---

## Vor Tang Feng: Die Wurzeln des Open Source in Taiwan

Der Grund, warum g0v 2012 schnell entstehen konnte, liegt darin, dass Taiwan bereits über zwanzig Jahre eine Open-Source-Bodenfrucht hatte.

Tang Feng (Audrey Tang) lernte mit 12 Jahren Perl und brach mit 14 Jahren die Schule ab, um ein Unternehmen zu gründen. Bevor sie in den öffentlichen Dienst eintrat, startete sie über 100 Projekte auf CPAN (der Perl-Modulplattform) und leitete Pugs – die erste funktionierende Version von Perl 6 in Haskell implementierte und entwickelte gemeinsam mit Dan Bricklin, dem Vater der Tabellenkalkulation, EtherCalc. Sie war eine anerkannte Führungspersönlichkeit in den Perl- und Haskell-Communities und hatte einen Einfluss im internationalen Open-Source-Kreis lange vor ihrer politischen Karriere.

Hong Renyu (PCMan) ist eine weitere repräsentative Figur. Er ist ein Internist, der während seiner Highschool Programmierung selbst lernte und die BBS-Konnektivitätssoftware PCMan schrieb. 2006 startete er das LXDE-Projekt – eine leichte Linux-Desktopumgebung. LXDE war einst eine der populärsten Desktopumgebungen mit dem geringsten Speicherverbrauch weltweit und wurde von Distributionen wie Knoppix und Lubuntu verwendet. Eine vom taiwanesischen Arzt entwickelte Desktopumgebung, die auf allen weltweiten Linux-Maschinen lief. Hong Renyu arbeitete später bei Google, aber die Geschichte von LXDE zeigt ein typisches Merkmal der Open-Source-Beitragenden in Taiwan: Ihr Hauptberuf ist nicht Software, sondern sie erbringen internationale Projekte in ihrer Freizeit.

Jsery (jserv) folgte einem anderen Weg. Er war an der Systemsoftwareentwicklung für Unternehmen wie MediaTek und Andes Technology beteiligt und lehrte später am Informatikfachbereich der National Cheng Kung University, wo er den Kurs „Linux Kernel Design“ eröffnete – ein einzigartiger universitäre Kurs in Taiwan, der den neuesten Linux-Kernel systematisch zerlegt. Seine Studenten reichten direkt Patches für Linux, glibc, GCC und LLVM ein. Er referierte mehrmals bei COSCUP und FOSDEM in Europa. Jserv repräsentiert nicht den „Genie“-Beitragenden, sondern einen Versuch, Open-Source-Praktiken in das Bildungssystem zu integrieren.

---

## Die Community-Ökologie: Nicht nur COSCUP

Die Dichte der Open-Source-Community in Taiwan ist in Asien außergewöhnlich hoch.

**COSCUP** (Conference for Open Source Coders, Users and Promoters) ist seit 2006 die größte Open-Source-Konferenz Taiwans. Bis 2024 nahmen über 2.800 Teilnehmer teil, mit mehr als 40 Community Tracks, die Themen wie Kubernetes, PostgreSQL, Ruby, Python und Blockchain abdecken. Jeder Track hat etwa sechs Stunden Programmzeit, das von den jeweiligen Communities selbst geplant wird. COSCUP ist kostenlos. Über hundert Freiwillige arbeiten alle unentgeltlich. Die 20. Ausgabe von COSCUP ist im Jahr 2025 geplant.

**SITCON** (Students' Information Technology Conference) wurde seit 2013 vollständig von Studenten initiiert und organisiert. Ihr Sinn besteht darin, jungen Highschoolern zu zeigen, dass man nicht warten muss, bis man fertig ist, um an Open Source teilzunehmen. SITCON veranstaltet jährlich im März eine Konferenz, ergänzt durch HackGen in der Semesterzeit, Sommercamps und wöchentliche Treffen.

**PyCon TW** ist die jährliche Konferenz der Python-Community und versammelt Python-Nutzer aus verschiedenen Bereichen. **MozTW** ist die Freiwilligen-Community von Mozilla in Taiwan, die seit 2004 die traditionelle chinesische Version von Firefox pflegt und das Campus Ambassador Program sowie Übersetzungsgruppen betreibt. Der Community-Raum „Mozilla Workshop“ in Taipeh funktionierte von 2014 bis 2023 und wurde nach dem Ende der Mozilla-Sponsoring durch lokale Spenden am Laufen gehalten.

Diese Communities interagieren stark miteinander. Dieselbe Person kann Sprecher bei COSCUP, Beitragender bei g0v und Freiwilliger bei PyCon TW sein. Der Open-Source-Kreis Taiwans ist klein, aber dicht.

---

## Das Erbe und der Bruch des Systems

Taiwan hatte Versuche mit staatlich gefördertem Open Source.

Im Jahr 2003 gründete das Institute of Information Science der Academia Sinica (OSSF, Open Source Software Foundry) unter der Förderung des Industrial Bureau des Ministeriums für Wirtschaft. OSSF bot Projekt-Hosting, Rechtsberatung und E-Mail-Verbreitung und förderte die lokale Open-Source-Community über mehr als ein Jahrzehnt. 2015 beschloss das Ministerium für Technologie, keine weitere Förderung zu leisten, woraufhin OSSF eingestellt wurde und die Website bis Ende 2021 geschlossen wurde.

Der Niedergang von OSSF führte nicht zum Rückgang der Open-Source-Aktivitäten in Taiwan – dies zeigt gerade, dass die Energie Taiwans nie von der Regierung abhing. Was das Ökosystem wirklich am Leben hielt, war die „Open Culture Foundation“ (OCF), die 2014 gegründet wurde. OCF wurde von mehreren Open-Source-Communities gemeinsam ins Leben gerufen und ist eine gemeinnützige Stiftung, die die finanzielle Verwaltung der Community übernimmt: Sie erstellt Rechnungen für COSCUP, hilft Projekten bei Spendenabwicklung und bietet Rechtsberatung zu Open-Source-Lizenzen. OCF arbeitet auch mit internationalen Organisationen wie AIT und der britischen Botschaft in Taiwan sowie der Weltbank zusammen, um die Erfahrungen von Civic Tech Taiwans international zu exportieren.

Dieses System ist interessant: Das staatliche Projekt endete, aber die zivilgesellschaftliche Stiftung übernahm. Das System wuchs von unten nach oben heran.

---

## Die strukturellen Gründe für „Leidenschafts-Strom“

Die Open-Source-Beitragenden in Taiwan sind fast alle Privatpersonen. Es gibt keine Unternehmen auf Red-Hat-Niveau, und es gibt keine Unternehmenssponsoring-Programme im Umfang von Google Summer of Code; der Einsatz von Technologieunternehmen ist meistens die „Erlaubnis, dass Mitarbeiter in ihrer Freizeit arbeiten“, anstatt „Open Source als KPI zu behandeln“.

Warum?

Die taiwanesische Technologieindustrie basiert auf Auftragsfertigung und IC-Design. Die Geschäftsmodelle von TSMC, MediaTek und Foxconn basieren auf Fertigungsfähigkeiten und Patentbarrieren, nicht auf Open Source. Software ist in diesem Ökosystem oft ein „Zusatzprodukt zur Hardware“ und kein eigenständige Einnahmequelle. Von den Tausenden von Softwaredienstleistern entwickeln neunzig Prozent Systemintegrationen für den Binnenmarkt.

Das Ergebnis: Es gibt viele Programmierer, aber fast niemanden, der seinen Lebensunterhalt vom Open Source verdient. Open Source ist etwas für nach Feierabend, ein Thema bei Community-Treffen oder beim Hackathon am Samstag. Auf der Sponsorenliste von COSCUP findet man mehr ausländische Unternehmen (Google, LINE, Trend Micro) als lokale Firmen.

Das ist nicht gänzlich schlecht. Gerade weil Open Source kein KPI ist, sind die Motivationen der Teilnehmer reiner. Der Maskenkarten-Crash von g0v in 72 Stunden geschah nicht, weil jemand eine Arbeitsanweisung erteilen musste, sondern weil tausend Ingenieure dachten: „Das muss gemacht werden.“

Aber dieses Modell hat seine Grenzen. Ohne kontinuierliche Unternehmensbeteiligung stagniert das Projekt oft nach dem Burnout der Kernpfleger. Taiwan braucht keine Wochenend-Hacker; es braucht Stellen, die sich vollständig Open Source widmen können.

---

## Die stille Kraft von 44.000 Menschen

Es gibt 44.408 Nutzer, die Taiwan auf GitHub markieren (Stand März 2026). Man benötigt mindestens 67 Follower, um in der Rangliste von committers.top für Taiwan aufzutauchen. Angesichts der Bevölkerung Taiwans von 23 Millionen bedeutet diese Zahl, dass ein aktives GitHub-Konto etwa alle 500 Einwohner Taiwans existiert. Im Vergleich zu Japan, Singapur und Hongkong gehört die pro Kopf Aktivität der taiwanesischen Entwickler zu den führenden in Asien.

Was noch wichtiger ist als die Zahl, ist die Art des Beitrags. Die Rolle der taiwanesischen Entwickler in internationalen Projekten ist oft die „unsichtbare Infrastruktur“: Kernel-Patches, Compiler-Optimierungen, Lokalisierungsübersetzungen, Dokumentationserstellung. Studenten der National Cheng Kung University haben direkt Patches für den Linux-Kernel eingereicht. MozTW pflegt seit zwanzig Jahren die chinesische Version von Firefox. Diese Beiträge werden nicht in den Nachrichten erwähnt, aber ohne sie wäre die Software nutzlos.

Die taiwanesische Open-Source-Community hat noch ein seltenes asiatisches Merkmal: g0v wendet Open-Source-Methodik auf öffentliche Politik an. Die Plattform vTaiwan nutzt Polis-Technologie für Online-Konsultationen und hat über 30 Themen wie die Regulierung von Uber oder Fintech behandelt. _MIT Technology Review_ bezeichnet dies als „ein einfaches, aber geniales System Taiwans zur Bürger-Outsourcing von Gesetzen“. Dies ist nicht mehr nur eine Frage des Programmierens; es ist die Anwendung der Open-Source-Kooperationslogik auf die demokratische Regierungsführung.

Open Source in Taiwan ist nie nur ein Thema für technische Communities gewesen. Es ist eine Haltung: Ein Problem sehen, den Editor öffnen und anfangen zu schreiben.

---

## Referenzen

1. [g0v Civic Tech Projekt- und Communityhandbuch](https://g0v.hackmd.io/@jothon/ctpbook) (Primärquelle)
2. [Ein turbulentisches Jahr 2020 – g0vs Beitrag ist mehr als nur „Maskenkarten“](https://www.gvm.com.tw/article/76428) — _Far-Sight Magazine_
3. [Civic Technology Can Help Stop a Pandemic](https://www.foreignaffairs.com/articles/asia/2020-03-20/how-civic-technology-can-help-stop-pandemic) — Foreign Affairs (Englische Quelle)
4. [Civic Hacker Power g0v Zero Government](https://www.taiwan-panorama.com/Articles/Details?Guid=61281c3d-f79c-4db7-93d9-d18b29f90ba0) — Taiwan Guanghua Magazine
5. [Internationale Open-Source-Führerin Tang Feng: Open Source als neues Austauschmodell](https://www.ithome.com.tw/news/93603) — iThome
6. [Hong Renyu – Wikipedia](https://zh.wikipedia.org/zh-tw/%E6%B4%AA%E4%BB%BB%E8%AB%AD)
7. [Jsery – Wikipedia](https://zh.wikipedia.org/zh-tw/%E9%BB%83%E6%95%AC%E7%BE%A4)
8. [Open Source Software Foundry – Wikipedia](https://zh.wikipedia.org/zh-tw/%E8%87%AA%E7%94%B1%E8%BB%9F%E9%AB%94%E9%91%84%E9%80%A0%E5%A0%B4)
9. [Über OCF – Open Culture Foundation](https://ocf.tw/en/p/what_is_ocf_en.html)
10. [committers.top – Die aktivsten GitHub-Nutzer in Taiwan](https://committers.top/taiwan.html)
11. [COSCUP – Wikipedia](https://en.wikipedia.org/wiki/COSCUP)
12. [The simple but ingenious system Taiwan uses to crowdsource its laws](https://www.technologyreview.com/2018/08/21/240284/the-simple-but-ingenious-system-taiwan-uses-to-crowdsource-its-laws/) — MIT Technology Review

---

## Weiterführende Lektüre

- [Open Source Community und g0v](/de/technology/open-source-and-g0v) — Die kollektive Erzählung der Regierung „forken“
- [Geschichte der taiwanesischen Netzgemeinschaften](/de/technology/taiwan-online-community-migration) — Von BBS zu Discord: Eine Generationengeschichte
- [Mini Taiwan Pulse](/de/technology/mini-taiwan-pulse-civic-tech) — Individuelle Open Source Praktiken des Civic Techs, 193 Commits in sechs Wochen machen Open Data zu Lichtbahnen
- [Dayu Shuangjian](/de/technology/softstar-twin-classics) — Eine weitere taiwanesische Geschichte vom „Leidenschaftliche Schaffen jenseits der Größe“ (RPG aus dem Guanghua Shopping Center)
- [Nicht im Keller schlafen können](/de/technology/into-the-cellar-taiwan-game-podcast) — Die Community von 6 Millionen Mitgliedern, die in einem College-Wohnheim entstanden ist
