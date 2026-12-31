/**
 * brand-de.ts — /de/brand Identity Manual strings (German). Same keys and order
 * as brand-zh-TW.ts (canonical); loaded by src/i18n/brand.ts.
 *
 * Glossary: 花磚 Majolika-Fliesen · 識別手冊 Handbuch zur visuellen Identität ·
 * 標誌 Bildmarke · 標準字 Wortmarke · 組合 Wort-Bild-Marke · 主題磚 Themenfliesen ·
 * 角花 Eckblume · 冰裂 Craquelé · 開片 Haarrisse · 釉 Glasur · 凸線 erhabene Linien ·
 * 平塗版 flächige Version · 淺色/深色預設 helle/dunkle Vorgabe · 行島 Zeileninsel ·
 * 地形行 Geländezeilen · 圖版 Tafel · 日治時期 japanische Kolonialzeit ·
 * 《萬花磚》<i>Myriad Tiles</i> · 《島嶼釉記》<i>Glazed Island Chronicles</i>
 * (both working titles, see docs/brand/tile/NOTICE.md).
 * Follows docs/editorial/per-language/TRANSLATION-de.md (die japanische Kolonialzeit,
 * Nachtmarkt; taiwanesisch as the guide itself writes it). Technical values as in en.
 * Typography: „…“ quotation marks; no-break space (U+00A0) before %.
 * Values that go into alt / aria-label must not contain double quotes.
 */
export const brandDe = {
  de: {
    // ── Page meta and shared ─────────────────────────────────────
    'brand.meta.title': 'Handbuch zur visuellen Identität',
    'brand.meta.description':
      'Handbuch zur visuellen Identität von Taiwan.md: Die Hauptinsel Taiwans ist in die Mitte einer Majolika-Fliese eingelassen, in jeder Ecke eine Viertelblüte; erst wenn die Fliesen eine Wand bilden, öffnet sich die Blüte ganz. Spezifikationen und Downloads für Bildmarke, Wortmarke, Farben, Schriften, Icons, grafische Elemente und Themenfliesen.',
    'brand.manualName': 'Handbuch zur visuellen Identität von Taiwan.md',
    'brand.list.sep': ', ',
    'brand.plate': 'Tafel {n}',
    'brand.lockup.aria': 'Wort-Bild-Marke von Taiwan.md',
    'brand.spec.useIn': 'Einsatz',
    'brand.spec.notIn': 'Kein Einsatz',

    // ── Cover and chapters ───────────────────────────────────────
    'brand.cover.title':
      'Die Hauptinsel Taiwans ist in die Mitte einer Majolika-Fliese eingelassen, in jeder Ecke eine Viertelblüte; erst wenn die Fliesen Stück für Stück aneinandergelegt werden, öffnet sich jede Blüte ganz.',
    'brand.cover.wall.alt':
      'Wand aus Majolika-Fliesen: {cols} × {rows}, {tiles} Fliesen',
    'brand.cover.plate.caption':
      'Wand aus Majolika-Fliesen, {cols} × {rows}, {tiles} Fliesen, {kinds} Muster',
    'brand.cover.nav.aria': 'Kapitel des Handbuchs',
    'brand.ch.origin': 'Ursprung und Konzept',
    'brand.ch.mark': 'Bildmarke',
    'brand.ch.wordmark': 'Wortmarke',
    'brand.ch.color': 'Farbe',
    'brand.ch.type': 'Schrift',
    'brand.ch.icons': 'Icons',
    'brand.ch.graphics': 'Grafische Elemente',
    'brand.ch.categories': 'Themenfliesen',
    'brand.ch.layout': 'Layout und Tonalität',
    'brand.ch.sources': 'Quellenstufen und Quellenwert',
    'brand.ch.apps': 'Anwendungen',
    'brand.ch.use': 'Nutzungsregeln',
    'brand.ch.downloads': 'Downloads',

    // ── 01 Origin and Concept ────────────────────────────────────
    'brand.origin.lede.html':
      'Die Identität von Taiwan.md stammt aus dem generativen Kunstwerk <i>Myriad Tiles</i>, das der Künstler Che-Yu Wu und Taiwan.md in Symbiose geschaffen haben.',
    'brand.origin.panel.alt':
      'Myriad Tiles: sechzehn Majolika-Fliesen in vier Reihen zu vier, in acht Glasuren; die Mitte einer Fliese ist die Hauptinsel Taiwans',
    'brand.origin.panel.caption.html':
      '<i>Myriad Tiles</i>, 4 × 4. Ein Ausschnitt aus der {cols} × {rows} großen Wand von <i>Glazed Island Chronicles</i>; wo die Fliesen aneinanderstoßen, fügen sich die Eckblumen zu ganzen Blüten.',
    'brand.origin.quote.source': 'Che-Yu Wu, Interview vom 4. Dezember 2026',
    'brand.origin.quote.note':
      'Die Zitate von Che-Yu Wu sind aus dem Chinesischen übersetzt.',
    'brand.origin.source':
      'Quelle des Zitats: Che-Yu Wu, Interview vom 4. Dezember 2026',

    'brand.origin.work.title': 'Das Werk',
    'brand.origin.work.desc': 'Titel, Künstler, Version und Nutzungsumfang.',
    'brand.origin.work.algorithm.term': 'Algorithmus',
    'brand.origin.work.algorithm.name.html':
      '<i>Myriad Tiles</i> (Arbeitstitel)',
    'brand.origin.work.algorithm.desc':
      'Ein Algorithmus, der taiwanesische Majolika-Fliesen erzeugt',
    'brand.origin.work.wall.term': 'Wand',
    'brand.origin.work.wall.name.html':
      '<i>Glazed Island Chronicles</i> (Arbeitstitel)',
    'brand.origin.work.wall.desc.html':
      'Die mit <i>Myriad Tiles</i> für Taiwan.md gebrannte Wand aus Majolika-Fliesen',
    'brand.origin.work.artist.term': 'Künstler',
    'brand.origin.work.artist.name': 'Che-Yu Wu',
    'brand.origin.work.artist.rest': ', in Symbiose mit Taiwan.md geschaffen',
    'brand.origin.work.version.term': 'Version',
    'brand.origin.work.version.desc':
      'v1.0, erste Konzeptversion, 4. Dezember 2026',
    'brand.origin.work.scope.term': 'Nutzungsumfang',
    'brand.origin.work.scope.desc':
      'Innerhalb des Projekts Taiwan.md frei nutzbar; für jede Nutzung außerhalb des Projekts bitte zuerst den Urheber kontaktieren. Vollständiger Hinweis: ',
    'brand.origin.work.quote':
      'Ich denke, es ist eine Symbiose, also ein Kunstwerk, das ich zusammen mit Taiwan.md geschaffen habe. Aber weil es vollständig mit meiner eigenen künstlerischen Linie verbunden ist, hoffe ich, dass die Leute dabei auch die Ideen und die Geschichte hinter dieser ganzen visuellen Gestaltung kennenlernen.',

    'brand.origin.question.title': 'Am Anfang stand eine Frage',
    'brand.origin.question.desc': '10. November bis 4. Dezember 2026.',
    'brand.origin.question.p1.html':
      '<i>Myriad Tiles</i> begann am 10. November 2026 mit einer Frage: Ließe sich das Key Visual von Taiwan.md stattdessen aus Majolika-Fliesen zusammensetzen? Che-Yu Wu wünschte sich eine Identität mit mehr Eigenart, die Taiwan repräsentiert und sich auf alle Anwendungen der Website ausdehnen lässt. Die ersten Entwürfe machten die Bildmarke zu einer einzelnen Fliese, mit der Hauptinsel Taiwans als Hauptblüte in ihrer Mitte.',
    'brand.origin.question.p2':
      'In weniger als einem Monat nahm das Werk über einige Entscheidungen Gestalt an. Das Key Visual wurde zu einem variablen System, das wie bei der Herstellung von Majolika-Fliesen nach Regeln erzeugt wird. Als Quellen dienten ausschließlich Fliesen aus Taiwan und aus der japanischen Kolonialzeit. Die Oberfläche wechselte von flacher Farbe zu Glasur, die Material, Relief und verlaufende Farben hervorbringt; die Sättigung wurde entsprechend zurückgenommen, und die organischen Fehler eines normalen Brandes blieben erhalten. Die erste Version hatte zu viele Fehler; erst nachdem sie reduziert waren, stand das heutige Maß fest.',

    'brand.origin.home.title': 'Fliesen in alten Häusern',
    'brand.origin.home.desc': 'Erinnerungen und Lehre des Künstlers.',
    'brand.origin.home.p1':
      'Als Kind sah Che-Yu Wu Majolika-Fliesen in den alten Häusern seiner Großmütter väterlicher- und mütterlicherseits, ohne ihnen besondere Beachtung zu schenken. Jahre später, nachdem engagierte Menschen die Fliesen Stück für Stück gerettet, geordnet und ausgestellt hatten, entdeckte er ihre Schönheit neu: „Erst als sich jemand eigens die Mühe gemacht hatte, das zu kuratieren, habe ich die Schönheit dieser Sache entdeckt.“',
    'brand.origin.home.oblique.alt':
      'Derselbe 4 × 4-Ausschnitt schräg von vorn: Die erhabenen Linien treten hervor, die Glasur spiegelt das Licht',
    'brand.origin.home.oblique.caption':
      'Derselbe 4 × 4-Ausschnitt schräg von vorn: die Stärke der erhabenen Linien und die Reflexe der Glasur.',
    'brand.origin.home.p2':
      'Majolika-Fliesen ziehen sich auch durch seine Lehre. Wenn er p5.js unterrichtet, spricht er über den Rhythmus, den Wiederholung erzeugt, und über Farben, die sich auf dem Bildschirm zu Versen eines visuellen Gedichts reihen. In der Lektion über „Wiederholung“ in seinem Hahow-Onlinekurs „Einführung in die Programmierung interaktiver Kunst“ nennt er als erstes Beispiel taiwanesische Majolika-Fliesen.',
    'brand.origin.home.source':
      'Quelle des Zitats: Che-Yu Wu, Interview vom 4. Dezember 2026. Kurs: Hahow, „Einführung in die Programmierung interaktiver Kunst“, 5-1 „Grundlegende Schleifen“',

    'brand.origin.algorithm.title': 'Der Algorithmus in der Fliese',
    'brand.origin.algorithm.desc.html':
      'Wie <i>Myriad Tiles</i> eine Fliese brennt.',
    'brand.origin.algorithm.p1':
      'Für Che-Yu Wu sind Majolika-Fliesen ein Algorithmus, der in der menschlichen Ästhetik seit Langem existiert. Die Regeln kommen zuerst, und die Ecken jeder Fliese lassen sich aneinanderfügen: „Wie auch immer man diese Dinge zusammensetzt, sie ergeben immer ein vollständiges Muster.“ Majolika-Fliesen liegen damit dort, wo Geisteswissenschaften und Code-Kunst sich treffen, und verbinden sich mit seinen langjährigen generativen Arbeiten zu einer durchgehenden Linie.',
    'brand.origin.algorithm.p2.html':
      '<i>Myriad Tiles</i> schreibt dieses Handwerk als Programm. Jede Fliese trägt in jeder ihrer vier Ecken eine Viertelblüte; erst wenn Fliesen aneinandergelegt werden, öffnen sich die Blüten an den Stoßstellen ganz. Der Umriss der Hauptinsel Taiwans und das Zentralgebirge werden aus Höhendaten berechnet, Blüten und Blätter nach Regeln erzeugt; nichts ist von Hand gezeichnet oder von echten Fliesen abgepaust. Mittelmuster, Eckblumen und Glasuren, ebenso die Flecken und Glasuransammlungen des Brandes, bestimmen Regeln und ein Zufallswert. Dieselbe Form mit einer anderen Glasur ergibt eine andere Fliese.',
    'brand.origin.algorithm.junction.alt':
      'Wo vier Fliesen zusammenstoßen, fügen sich vier Viertelblüten zu einer rosa Blüte',
    'brand.origin.algorithm.junction.caption':
      'Die Ecke, an der vier Fliesen zusammenstoßen. Jede Fliese trägt an ihrer Ecke eine Viertelblüte; zusammengelegt öffnen sie sich zu einer ganzen Blüte.',

    'brand.origin.steps.title': 'Wie eine Fliese gebrannt wird',
    'brand.origin.steps.desc':
      'Derselbe 2 × 2-Ausschnitt, in sechs Schritten von der Strichzeichnung bis zum Brand.',
    'brand.origin.steps.intro.html':
      'Jede Fliese von <i>Myriad Tiles</i> kommt von derselben Fertigungslinie. Die sechs Bilder unten zeigen denselben 2 × 2-Ausschnitt der Wand: Die ersten drei Schritte sind flache Texturen; die letzten drei berechnen in three.js die erhabenen Linien, die Glasur und die Spuren des Brandes.',
    'brand.origin.steps.1.title': 'Strichzeichnung',
    'brand.origin.steps.1.text':
      'Das Programm wählt für jede Fliese anhand ihrer Koordinaten auf der Wand ein Muster und ergänzt Eckblumen, wo vier Fliesen zusammenstoßen. Die weißen Linien werden später zu erhabenen Linien.',
    'brand.origin.steps.1.alt':
      'Weiße Strichzeichnung auf dunkelgrauem Grund: die Muster von vier Fliesen und der Umriss Taiwans',
    'brand.origin.steps.2.title': 'Grundfarben',
    'brand.origin.steps.2.text':
      'Jede Farbfläche erhält die Grundfarbe ihres Glasursatzes; die erhabenen Linien sind immer cremeweiß.',
    'brand.origin.steps.2.alt':
      'Die vier Fliesen mit gesättigten Grundfarben gefüllt: Weinrot, Cremeweiß, Grasgrün',
    'brand.origin.steps.3.title': 'Dämpfen',
    'brand.origin.steps.3.text':
      'Jede Farbe rückt im Farbraum OKLab auf halbem Weg zu ihrem gedämpften Farbmuster (DULL = 0.5); Helligkeit, Chroma und Farbton werden gemeinsam interpoliert.',
    'brand.origin.steps.3.alt':
      'Dieselben vier Fliesen, die Farben um die Hälfte gedämpft',
    'brand.origin.steps.4.title': 'Erhabene Linien',
    'brand.origin.steps.4.text':
      'three.js hebt die Linien der Zeichnung an, berechnet die Normalen und lässt Fugen zwischen den Fliesen. In diesem Stadium ist jede Farbe noch eine gleichmäßige Fläche.',
    'brand.origin.steps.4.alt':
      'Vier Fliesen im Relief, mit erhabenen Linien und ebenen, gleichmäßigen Farbflächen',
    'brand.origin.steps.5.title': 'Glasieren',
    'brand.origin.steps.5.text':
      'Die Glasur wird an den Rändern der erhabenen Linien dünner und sammelt sich in den Vertiefungen, mit Fließrichtung, feinem Glasurkorn, leichten Haarrissen und einer Welligkeit wie Orangenhaut.',
    'brand.origin.steps.5.alt':
      'Die vier glasierten Fliesen, mit Farbabstufungen und Glanz',
    'brand.origin.steps.6.title': 'Brand',
    'brand.origin.steps.6.text':
      'Zuletzt kommen die Fehler eines normalen Brandes hinzu: ungleich breite erhabene Linien, farbige Glasur, die leicht über die Linien tritt, vereinzelte Eisenpunkte und eine leicht verzogene Fliesenoberfläche.',
    'brand.origin.steps.6.alt':
      'Die vier gebrannten Fliesen, mit leicht schiefen erhabenen Linien und kleinen Fehlern in der Glasur',

    'brand.origin.society.title': 'Verschiedene Fliesen ergeben eine Wand',
    'brand.origin.society.desc':
      'Majolika-Fliesen und die taiwanesische Gesellschaft.',
    'brand.origin.society.p1':
      'Majolika-Fliesen sind ein wichtiger Teil des kulturellen Gedächtnisses Taiwans. Che-Yu Wu mag die Art, wie sie sich zusammenfügen: Jede Fliese unterscheidet sich in Farbe und Form, und doch ergeben sie zusammen eine vollständige, schöne Wand.',
    'brand.origin.society.field.alt':
      'Achtundvierzig Fliesen der Wand von Glazed Island Chronicles, in acht Glasuren und vielen Mustern, schräg von vorn gesehen',
    'brand.origin.society.field.caption.html':
      'Ein 8 × 6-Ausschnitt der Wand von <i>Glazed Island Chronicles</i>, schräg von vorn gesehen.',
    'brand.origin.society.p2':
      'Er sieht darin die taiwanesische Gesellschaft. Die Menschen unterscheiden sich in Standpunkten und Ansichten und streiten manchmal; was sie am Ende zusammensetzen, ist dennoch eine gütige, menschlich warme Seite, so wie die Welt sie sieht und wie die Menschen in Taiwan selbst sie in Erinnerung haben.',

    'brand.origin.flaws.title': 'Fehler in der Glasur',
    'brand.origin.flaws.desc':
      'Die Ungleichheiten der Erinnerung und das Wachsen durch Korrektur.',
    'brand.origin.flaws.p1':
      'Jede Fliese trägt die Flecken und Glasuransammlungen, die der Brand hinterlassen hat, in Mengen, die der Zufallswert festlegt. Diese Fehler entsprechen der Lage einer Wissensdatenbank: Verschiedene Gemeinschaften sehen dasselbe Ereignis aus ihrem jeweiligen Blickwinkel, ihre Ansichten und Gefühle stimmen nicht immer überein, und zwischen den Informationen gibt es Lücken. Che-Yu Wu ist der Ansicht, dass kleine Unstimmigkeiten in der Erinnerung schlicht der Zustand der wirklichen Welt sind und dass Fehler und Mehrdeutigkeit die Dinge vielschichtiger machen: „Deshalb sollten wir diese vielschichtigen Blickwinkel und Facetten erst recht bestehen lassen.“',
    'brand.origin.flaws.closeup.alt':
      'Nahaufnahme der Glasur: feine Haarrisse in cremeweißer Glasur, ein brauner Eisenpunkt und blaue Glasur, die sich entlang einer erhabenen Linie tief gesammelt hat',
    'brand.origin.flaws.closeup.caption':
      'Nahaufnahme der Glasur. Feine Haarrisse in der cremeweißen Glasur, ein brauner Eisenpunkt und blaue Glasur, die sich entlang der erhabenen Linien tiefer sammelt.',
    'brand.origin.flaws.p2':
      'Die Fehler halten auch fest, wie Taiwan.md arbeitet. Das Projekt entwickelt sich in einem Kreislauf aus Versuch, Irrtum und Korrektur weiter, und seine Genauigkeit wächst Schritt für Schritt. Einen vollkommenen Zustand wird es nie erreichen; dennoch bemüht sich das Projekt, seine Mechanismen vollständig zu gestalten, damit mehr Menschen sich beteiligen können.',

    'brand.origin.concept.title': 'Die erste Konzeptversion',
    'brand.origin.concept.desc':
      'Ein Werk, das wächst und mutiert, und seine Versionsgeschichte.',
    'brand.origin.concept.p1.html':
      'Online ist derzeit die erste Konzeptversion von <i>Myriad Tiles</i>. Che-Yu Wu bestimmt den Umfang des Werks als alle Kombinationen, die der Algorithmus hervorbringen kann: „Alles innerhalb dieses Möglichkeitsraums gehört zur Definition dieses Werks.“ Er hat sich für das Werk auch Gene und eine Evolution vorgestellt, damit die Majolika-Fliese als kulturelles Handwerk neues Leben gewinnt und weiter wächst und mutiert.',
    'brand.origin.concept.p2':
      'Einige Fragen bleiben der nächsten Version überlassen: wie die Kategorie eines Artikels, seine Schlagwörter und Veränderungen in Kultur und Zeit einer Fliese zugeordnet werden könnten, und welcher Art von Wachstum der Wissensdatenbank der Arbeitsschritt des Glasierens entspricht.',
    'brand.origin.concept.log.1.date': '10. November',
    'brand.origin.concept.log.1.text':
      'Entwürfe R1–R5. Die Bildmarke ist eine einzelne Majolika-Fliese, die Insel ihre Hauptblüte.',
    'brand.origin.concept.log.2.date': '3. Dezember',
    'brand.origin.concept.log.2.text':
      'R6. Variables Key Visual, helle und dunkle Vorgabe, Fliesenwand 20 × 8, Glasur-Rendering in three.js.',
    'brand.origin.concept.log.3.date': '4. Dezember',
    'brand.origin.concept.log.3.text.html':
      'v1.0. Nur Fliesen aus Taiwan und der japanischen Kolonialzeit als Quellen, Glasur und reduzierte Sättigung, Fehler eines normalen Brandes, Vorab-Rendering, Handbuch zur visuellen Identität v3. Die Werktitel lauten <i>Myriad Tiles</i> und <i>Glazed Island Chronicles</i>.',

    'brand.origin.memory.title': 'Eine Fliese, eine Erinnerung',
    'brand.origin.memory.desc.html':
      'Wie die Wand <i>Glazed Island Chronicles</i> wächst.',
    'brand.origin.memory.p1.html':
      '<i>Glazed Island Chronicles</i> wächst mit Taiwan.md. Je mehr Menschen Wissen und gemeinsame Erinnerungen einbringen, desto mehr Material hat der Algorithmus und desto vielfältiger werden die Fliesen, die er brennt. Bruchstücke verschiedener Farben zu einem vollständigen Bild zusammenzusetzen, hat selbst etwas Kuratorisches.',
    'brand.origin.memory.quote':
      'Jede von ihnen steht für eine bestimmte Erinnerung. Wenn die Erinnerungen aller zusammengesetzt werden, entsteht die Wand aus Majolika-Fliesen unseres kollektiven Gedächtnisses.',

    // ── 02 Mark ──────────────────────────────────────────────────
    'brand.mark.lede':
      'Eine einzelne Majolika-Fliese: die Hauptinsel Taiwans in der Mitte, in jeder Ecke eine Viertelblüte.',
    'brand.mark.hero.light.alt':
      'Bildmarke von Taiwan.md als Majolika-Fliese, schräg gesehen',
    'brand.mark.hero.dark.alt':
      'Bildmarke von Taiwan.md als Majolika-Fliese, dunkle Vorgabe, schräg gesehen',
    'brand.mark.hero.caption':
      'Bildmarke, helle Vorgabe (im dunklen Modus die dunkle Vorgabe)',
    'brand.mark.structure.title': 'Aufbau',
    'brand.mark.structure.desc':
      'Die Form geht auf die farbigen Majolika-Fliesen an den Wänden taiwanesischer Wohnhäuser in der japanischen Kolonialzeit zurück.',
    'brand.mark.light.alt':
      'Bildmarke von Taiwan.md als Majolika-Fliese, helle Vorgabe',
    'brand.mark.dark.alt':
      'Bildmarke von Taiwan.md als Majolika-Fliese, dunkle Vorgabe',
    'brand.mark.structure.shape.term': 'Form',
    'brand.mark.structure.shape.desc':
      'Quadratisch. Die vier Ecken sind symmetrisch, erhabene Linien umschließen die Farbflächen; legt man vier Fliesen zusammen, verbinden sich die Blüten an den Ecken zu einer.',
    'brand.mark.structure.island.term': 'Insel',
    'brand.mark.structure.island.desc':
      'Der Umriss der Hauptinsel Taiwans, durch ein Craquelé-Muster in kleine Zellen geteilt, in drei wechselnden Farben: Altweiß, Cremegelb und Rosenrot.',
    'brand.mark.structure.corners.term': 'Ecken',
    'brand.mark.structure.corners.desc':
      'In jeder Ecke eine Viertelrose: zwei Kränze von Blütenblättern, eine Blütenmitte und zwei Blätter.',
    'brand.mark.structure.lines.term': 'Erhabene Linien',
    'brand.mark.structure.lines.desc':
      'Zwischen allen Farbflächen verlaufen erhabene Linien; die Glasur füllt die Zellen, die sie umschließen.',
    'brand.mark.structure.glaze.term': 'Glasur',
    'brand.mark.structure.glaze.desc':
      'Die Glasur sammelt sich an den Rändern der erhabenen Linien, die Flächen wellen sich leicht und tragen einige Fehler eines normalen Brandes. Welligkeit und Fehler werden durch die Koordinaten bestimmt, sodass dieselbe Fliese bei jedem Rendern gleich aussieht.',
    'brand.mark.structure.source.term': 'Quellcode',
    'brand.mark.sizes.title': 'Drei Größen',
    'brand.mark.sizes.desc':
      'Ist die Fliese zu klein, um Glasur und Eckblumen zu zeigen, wird auf die flächige Version gewechselt; für 16 px gibt es eine eigene fixierte Version.',
    'brand.mark.sizes.render.label': 'Gerendert',
    'brand.mark.sizes.render.text':
      'Ab 64 px, PNG mit transparentem Hintergrund',
    'brand.mark.sizes.flat.label': 'Flächig',
    'brand.mark.sizes.flat.text':
      '20–63 px: nur Fliesengrund und Insel, die Insel vergrößert und rosenrot umrandet',
    'brand.mark.sizes.px16.text':
      '19 px und kleiner: Fliesengrund und Insel, ohne Umrandung',
    'brand.mark.sizes.actual': 'Originalgröße 16 · 32 · 64 · 128',
    'brand.mark.versions.title': 'Farbversionen',
    'brand.mark.versions.desc':
      'Auf hellem Grund die flaschengrüne Fliese; auf dunklem Grund tauschen Grund und Insel die Farben.',
    'brand.mark.versions.light': 'Helle Vorgabe auf hellem Grund',
    'brand.mark.versions.dark': 'Dunkle Vorgabe auf dunklem Grund',
    'brand.mark.versions.mono':
      'Einfarbig (Vektor, für Druck und einfarbige Anwendungen)',
    'brand.mark.variable.title': 'Variables Key Visual',
    'brand.mark.variable.desc':
      'Die Bildmarke ist ein Regelwerk. Website und App verwenden immer die beiden Vorgaben; Veranstaltungen und Präsentationen können aus denselben Regeln eigene Fliesen erzeugen.',
    'brand.mark.variable.alt':
      'Zwölf Majolika-Fliesen, aus denselben Regeln erzeugt',
    'brand.mark.variable.fixed.term': 'Fest',
    'brand.mark.variable.fixed.desc':
      'Quadrat, Insel in der Mitte, in jeder Ecke eine Viertelblüte, erhabene Linien',
    'brand.mark.variable.vary.term': 'Variabel',
    'brand.mark.variable.vary.desc':
      '{glazes} Glasuren × {corners} Eckblumen ({cornerNames}) × {fills} Inselfüllungen ({fillNames}) × mit oder ohne Blätter, insgesamt {combos} Kombinationen',
    'brand.mark.variable.mark.term': 'Bildmarke',
    'brand.mark.variable.mark.desc':
      'Rosen als Eckblumen, Insel mit Craquelé-Muster, mit Blättern; Glasur aus den beiden Vorgaben.',

    'brand.preset.light': 'Helle Vorgabe',
    'brand.preset.dark': 'Dunkle Vorgabe',

    // ── 03 Wordmark ──────────────────────────────────────────────
    'brand.wordmark.lede':
      'Alle neun Buchstaben stehen in derselben Schrift; nur .md wechselt die Farbe.',
    'brand.wordmark.guide.aria':
      'Grundlinie, x-Höhe und Versalhöhe der Wortmarke',
    'brand.wordmark.guide.cap': 'Versalhöhe {n}',
    'brand.wordmark.guide.xh': 'x-Höhe {n}',
    'brand.wordmark.guide.base': 'Grundlinie 0',
    'brand.wordmark.glyphs.title': 'Buchstabenformen',
    'brand.wordmark.glyphs.font.term': 'Schrift',
    'brand.wordmark.glyphs.font.desc':
      'Newsreader, optische Größe 72, Strichstärke 500 (OFL)',
    'brand.wordmark.glyphs.spacing.term': 'Laufweite',
    'brand.wordmark.glyphs.spacing.desc':
      'Insgesamt um {n}/1000 em enger, Unterschneidungspaare aus der Schrift',
    'brand.wordmark.glyphs.delivery.term': 'Lieferung',
    'brand.wordmark.glyphs.delivery.desc':
      'Vollständig in Vektorpfade umgewandelt, es muss keine Schrift installiert werden',
    'brand.wordmark.glyphs.note':
      'Newsreader ist eine Serifenschrift für das Lesen von Nachrichten, von Production Type für Google Fonts gestaltet, mit einer Achse für optische Größen. Die Wortmarke verwendet die größte Stufe, 72, deren Strichkontrast deutlicher ist als in den Textgrößen. Weil die Schrift Open Source ist, können abgeleitete Websites ihre eigene Wortmarke legal nachbauen.',
    'brand.wordmark.ratio.title': 'Proportionen',
    'brand.wordmark.ratio.desc':
      'Gemessen in Einheiten der Versalhöhe X (der Höhe des T), damit die Wort-Bild-Marke in jeder Größe ihre Proportionen behält.',
    'brand.wordmark.ratio.markHeight.term': 'Höhe der Bildmarke',
    'brand.wordmark.ratio.markHeight.desc':
      '{n} X, vertikal auf die Versalhöhe zentriert',
    'brand.wordmark.ratio.gap.term': 'Abstand Bildmarke–Text',
    'brand.wordmark.ratio.clear.term': 'Schutzzone',
    'brand.wordmark.ratio.clear.desc': '{n} X auf allen Seiten, darin nichts',
    'brand.wordmark.ratio.zh.term': 'Chinesischer Untertitel',
    'brand.wordmark.ratio.zh.desc':
      'Source Han Sans TC 500, Größe {size} X, Laufweite 0.14 em, Grundlinie {base} X unter der Grundlinie von „Taiwan“, linke Kante bündig mit der Tintenkante des T',
    'brand.wordmark.ratio.min.term': 'Minimum',
    'brand.wordmark.ratio.min.desc':
      'Versalhöhe der Wort-Bild-Marke {cap} px (etwa {px} px für das Ganze); darunter nur die Bildmarke.',
    'brand.wordmark.lockups.title': 'Wort-Bild-Marken',
    'brand.wordmark.lockups.desc':
      'Der chinesische Untertitel wird dort verwendet, wo Lesende Taiwan.md womöglich nicht kennen.',

    // ── 04 Color ─────────────────────────────────────────────────
    'brand.color.lede':
      'Die Benutzeroberfläche arbeitet mit Tinte und Papier, Formosa-Grün nur als Akzent; die Fliesen haben einen eigenen Satz Glasurfarben.',
    'brand.color.primary.title': 'Hauptfarben',
    'brand.color.darkValue': 'Dunkel',
    'brand.color.token.paper.name': 'Papier',
    'brand.color.token.paper.use': 'Seitenhintergrund',
    'brand.color.token.ink-1.name': 'Kuroshio-Tinte',
    'brand.color.token.ink-1.use': 'Überschriften, Fließtext, Wortmarke',
    'brand.color.token.brand.name': 'Formosa-Grün',
    'brand.color.token.brand.use':
      '.md, Links, Fokusrahmen, die Zeile des nördlichen Wendekreises in den Geländezeilen',
    'brand.color.token.signal.name': 'Bougainvillea',
    'brand.color.token.signal.use':
      'Einmal pro Seite: Korrekturen, die wichtigste Zahl',
    'brand.color.token.paper-2.name': 'Papier 2',
    'brand.color.token.paper-2.use': 'Karten, abwechselnde Abschnitte',
    'brand.color.token.ink-2.name': 'Tinte 2',
    'brand.color.token.ink-2.use': 'Sekundärtext, Erläuterungen',
    'brand.color.token.ink-3.name': 'Tinte 3',
    'brand.color.token.ink-3.use': 'Bildunterschriften, Zeitstempel',
    'brand.color.token.line.name': 'Linie',
    'brand.color.token.line.use': 'Rahmen, Trennlinien',
    'brand.color.token.ok.name': 'OK',
    'brand.color.token.ok.use': 'Bestanden, geprüft',
    'brand.color.token.warn.name': 'Vorsicht',
    'brand.color.token.warn.use': 'Zu bestätigen, veraltet',
    'brand.color.token.bad.name': 'Kritisch',
    'brand.color.token.bad.use': 'Fehlgeschlagen, defekte Links',
    'brand.color.glaze.title': 'Glasurfarben',
    'brand.color.glaze.desc':
      'Nur auf den Fliesen. Auf hellem Grund die helle Vorgabe, auf dunklem Grund die dunkle. Text, Schaltflächen und Links der Benutzeroberfläche verwenden nie Glasurfarben.',
    'brand.color.glaze.note':
      'Die Glasurfarben sind hellere und dunklere Töne von Formosa-Grün und Bougainvillea, dazu Altweiß und Cremegelb; ihr Chroma ist niedriger als das der Oberflächenpalette, damit sie wie gebrannte Glasur wirken. Die Verwendung jeder Farbe steht in',
    'brand.color.glaze.noteEnd': '.',
    'brand.color.glaze.contrast': 'Fliesengrund zu Seitenhintergrund {n}:1',
    'brand.color.area.title': 'Flächenanteil',
    'brand.color.area.desc':
      'Dass Grün als Parteifarbe gelesen werden kann, liegt an der Fläche. In der Benutzeroberfläche nimmt Formosa-Grün nicht mehr als 10 % des Layouts ein; die Fliese wird als Bild verwendet, und ihre Glasurfarben dienen nicht als Hintergrund der Oberfläche.',
    'brand.color.area.paper': 'Papier {n} %',
    'brand.color.area.paper-2': 'Papier 2 {n} %',
    'brand.color.area.ink-1': 'Tinte {n} %',
    'brand.color.area.brand': 'Grün {n} %',
    'brand.color.area.note':
      'Formosa-Grün ist das Formosan Green unter den „Drei Farben Taiwans“ des Kulturministeriums (Pantone 3295 C), 2007 vom Nationalen Kulturverband veröffentlicht; es ist auch die Farbe des .md, die Taiwan.md seit jeher verwendet. Bougainvillea greift ein Magenta aus der Familie des Taiwan-Rot derselben drei Farben auf, einen Farbton, den keine der gängigen Parteifarben verwendet.',
    'brand.color.secondary.title': 'Sekundärfarben',
    'brand.color.secondary.desc':
      'Statusfarben stehen immer zusammen mit Icon und Text, nie als Farbe allein.',
    'brand.color.contrast.title': 'Kontrast',
    'brand.color.contrast.desc':
      'Der Schwellenwert ist WCAG 4.5:1 für Fließtext. Die vollständige Prüfung erfolgt mit',
    'brand.color.contrast.descEnd': '. Beide Modi bestehen.',
    'brand.color.data.title': 'Datenfarben',
    'brand.color.data.desc':
      'Kategoriale Farben haben eine feste Reihenfolge und wiederholen sich nicht. Streudiagramme und Karten erhalten immer direkte Beschriftungen, weil Elsterblau und Zedrachviolett bei Rot-Grün-Sehschwäche nicht zu unterscheiden sind.',
    'brand.color.data.sequential': 'Sequenziell, 5 Stufen',

    // ── 05 Typefaces ─────────────────────────────────────────────
    'brand.type.lede':
      'Die Basisschriften sind alle Open Source; die Website taiwan.md verwendet zusätzlich von justfont gesponserte Schriften.',
    'brand.type.base.title': 'Basisschriften',
    'brand.type.base.desc':
      'SIL Open Font License, daher stehen sie abgeleiteten Websites ohne jede Einrichtung zur Verfügung. Chinesisch folgt den Standardzeichenformen des Bildungsministeriums.',
    'brand.type.base.latin': 'Lateinische Überschriften, Wortmarke',
    'brand.type.base.zhTitle': 'Chinesische Überschriften',
    'brand.type.base.zhTitle.font':
      'Noto Serif TC / Source Han Serif TC · 600–900',
    'brand.type.base.sans': 'Oberfläche, Fließtext, chinesischer Untertitel',
    'brand.type.base.sans.font': 'Noto Sans TC / Source Han Sans TC · 400–700',
    'brand.type.base.mono': 'Zahlen, Fußnoten, Code',
    'brand.type.web.title': 'Schriften der Website',
    'brand.type.web.desc':
      'justfont ist Schriftsponsor von Taiwan.md; die Weblizenz gilt nur für die Domain taiwan.md. Jede dieser Schriften hat eine Basisschrift als Ersatz.',
    'brand.type.web.body': 'Fließtext · jf Jinxuan Latte',
    'brand.type.web.subhead': 'Zwischenüberschriften · jf Lanyang Hei',
    'brand.type.web.quote': 'Zitate · jf Lanyang Ming',
    'brand.type.web.headline': 'Artikeltitel · Rixing Song No. 2',

    // ── 06 Icons ─────────────────────────────────────────────────
    'brand.icons.lede':
      '{n} Linien-Icons: Strichstärke 1.75, stumpfe Enden, spitze Ecken; Flächen werden mit Schraffurlinien gezeichnet, nicht gefüllt.',
    'brand.icons.grammar.title': 'Grammatik',
    'brand.icons.grammar.aria': 'Schema des Icon-Rasters',
    'brand.icons.grammar.grid.term': 'Raster',
    'brand.icons.grammar.grid.desc':
      '24 Einheiten, die Zeichnung bleibt in den mittleren 20; Koordinaten ganz- oder halbzahlig.',
    'brand.icons.grammar.rows.term': 'Schraffur',
    'brand.icons.grammar.rows.desc':
      'Höchstens zwei Linien, mindestens 4 Einheiten Abstand; parallele Striche mindestens 3 Einheiten auseinander.',
    'brand.icons.grammar.taiwan.term': 'Taiwan',
    'brand.icons.grammar.taiwan.desc':
      'Das Icon island wird aus der Küstenlinie berechnet, mit demselben Code wie die Bildmarke.',
    'brand.icons.grammar.color.term': 'Farbe',
    'brand.icons.grammar.color.desc': 'Immer currentColor, folgt dem Text.',
    'brand.icons.grammar.a11y.term': 'Barrierefreiheit',
    'brand.icons.grammar.a11y.desc':
      'Dekorative Icons erhalten aria-hidden; aria-label nur bei Schaltflächen, die allein aus einem Icon bestehen.',
    'brand.icons.grammar.names.term': 'Namen',
    'brand.icons.grammar.names.desc':
      'Ein englisches Wort in Kleinbuchstaben, nach der Veröffentlichung nie umbenannt.',
    'brand.icons.group.category': 'Kategorien',
    'brand.icons.group.interface': 'Oberfläche',
    'brand.icons.group.content': 'Inhalt',
    'brand.icons.group.count': '{n} Icons',
    'brand.icons.sizes.title': 'Größen',
    'brand.icons.sizes.desc':
      'Emojis auf der Website werden beim Build durch Icons ersetzt, über {n} Zuordnungen; Leserkommentare und Flaggen bleiben unverändert.',
    'brand.icons.size.16': 'Navigationsleiste, Tabellen, Tags',
    'brand.icons.size.20': 'Im Fließtext, Schaltflächen',
    'brand.icons.size.24': 'Karten, Schritte',
    'brand.icons.size.32': 'Kategorieraster, neben Überschriften',
    'brand.icons.size.48': 'Große Überschriften, leere Zustände',
    'brand.icons.label.island': 'Hauptinsel',
    'brand.icons.label.scroll': 'Geschichte',
    'brand.icons.label.contour': 'Geografie',
    'brand.icons.label.temple': 'Kultur',
    'brand.icons.label.bowl': 'Essen',
    'brand.icons.label.brush': 'Kunst',
    'brand.icons.label.music': 'Musik',
    'brand.icons.label.chip': 'Technologie',
    'brand.icons.label.leaf': 'Natur',
    'brand.icons.label.person': 'Persönlichkeiten',
    'brand.icons.label.community': 'Gesellschaft',
    'brand.icons.label.coins': 'Wirtschaft',
    'brand.icons.label.scooter': 'Lebensart',
    'brand.icons.label.ballot': 'Politik',
    'brand.icons.label.search': 'Suchen',
    'brand.icons.label.arrow': 'Gehe zu',
    'brand.icons.label.arrow-up': 'Nach oben',
    'brand.icons.label.arrow-down': 'Nach unten',
    'brand.icons.label.chevron': 'Weiter',
    'brand.icons.label.chevron-left': 'Zurück',
    'brand.icons.label.chevron-down': 'Aufklappen',
    'brand.icons.label.chevron-up': 'Zuklappen',
    'brand.icons.label.external': 'Externer Link',
    'brand.icons.label.menu': 'Menü',
    'brand.icons.label.check': 'Erledigt',
    'brand.icons.label.close': 'Schließen',
    'brand.icons.label.alert': 'Achtung',
    'brand.icons.label.info': 'Info',
    'brand.icons.label.question': 'Frage',
    'brand.icons.label.ban': 'Verboten',
    'brand.icons.label.clock': 'Uhrzeit',
    'brand.icons.label.calendar': 'Datum',
    'brand.icons.label.id': 'Ausweis',
    'brand.icons.label.link': 'Link',
    'brand.icons.label.refresh': 'Aktualisieren',
    'brand.icons.label.copy': 'Kopieren',
    'brand.icons.label.share': 'Teilen',
    'brand.icons.label.download': 'Herunterladen',
    'brand.icons.label.eye': 'Ansehen',
    'brand.icons.label.pin': 'Ort',
    'brand.icons.label.flag': 'Markierung',
    'brand.icons.label.mail': 'Post',
    'brand.icons.label.comment': 'Kommentar',
    'brand.icons.label.language': 'Sprache',
    'brand.icons.label.globe': 'Welt',
    'brand.icons.label.home': 'Startseite',
    'brand.icons.label.pen': 'Schreiben',
    'brand.icons.label.clip': 'Anhang',
    'brand.icons.label.save': 'Speichern',
    'brand.icons.label.code': 'Code',
    'brand.icons.label.branch': 'Zweig',
    'brand.icons.label.commit': 'Commit',
    'brand.icons.label.play': 'Abspielen',
    'brand.icons.label.pause': 'Pause',
    'brand.icons.label.stop': 'Stopp',
    'brand.icons.label.volume': 'Vorlesen',
    'brand.icons.label.type': 'Schriftgröße',
    'brand.icons.label.sun': 'Hell',
    'brand.icons.label.moon': 'Dunkel',
    'brand.icons.label.book': 'Buch',
    'brand.icons.label.archive': 'Dokument',
    'brand.icons.label.news': 'Bericht',
    'brand.icons.label.chart': 'Daten',
    'brand.icons.label.map': 'Karte',
    'brand.icons.label.mountain': 'Berg',
    'brand.icons.label.wave': 'Meer',
    'brand.icons.label.seed': 'Spross',
    'brand.icons.label.city': 'Stadt',
    'brand.icons.label.civic': 'Öffentliche Einrichtung',
    'brand.icons.label.train': 'Verkehr',
    'brand.icons.label.lantern': 'Laterne',
    'brand.icons.label.camera': 'Bild',
    'brand.icons.label.screen': 'Bildschirm',
    'brand.icons.label.mic': 'Mikrofon',
    'brand.icons.label.headphones': 'Ton',
    'brand.icons.label.art': 'Farbpalette',
    'brand.icons.label.cap': 'Lernen',
    'brand.icons.label.briefcase': 'Arbeit',
    'brand.icons.label.medical': 'Medizin',
    'brand.icons.label.balance': 'Vergleichen',
    'brand.icons.label.heart': 'Favorit',
    'brand.icons.label.trophy': 'Erfolg',
    'brand.icons.label.spark': 'Höhepunkt',
    'brand.icons.label.shield': 'Schutz',
    'brand.icons.label.tool': 'Werkzeug',
    'brand.icons.label.network': 'Netzwerk',
    'brand.icons.label.dna': 'Organismus',
    'brand.icons.label.bug': 'Fehler melden',
    'brand.icons.label.door': 'Eingang',
    'brand.icons.label.dice': 'Zufall',
    'brand.icons.label.plug': 'Verbinden',
    'brand.icons.label.antenna': 'Signal',
    'brand.icons.label.flame': 'Beliebt',
    'brand.icons.label.brain': 'Bewusstsein',
    'brand.icons.label.bone': 'Skelett',
    'brand.icons.label.lungs': 'Atmung',
    'brand.icons.label.petri': 'Kultivierung',

    // ── 07 Graphic Elements ──────────────────────────────────────
    'brand.graphics.lede':
      'Majolika-Fliesen werden Stück für Stück zu einer Wand gelegt; die Geländezeilen der Hauptinsel und die Genstreifen der Artikel sind die beiden anderen Grafiken.',
    'brand.graphics.wall.title': 'Fliesenwand',
    'brand.graphics.wall.desc':
      'Die Ecken von vier Fliesen fügen sich an ihrer Stoßstelle zu einer Blüte. Die Fliese der Bildmarke ist unter die Wand gemischt und folgt denselben Regeln wie alle anderen.',
    'brand.graphics.wall.alt': 'Wand aus Majolika-Fliesen {cols} × {rows}',
    'brand.graphics.wall.spec.term': 'Spezifikation',
    'brand.graphics.wall.spec.desc':
      '{cols} × {rows}, {tiles} Fliesen, {kinds} Muster',
    'brand.graphics.wall.useIn':
      'Große Flächen auf Start- und Kategorieseiten, Präsentationstitel, Veranstaltungsrückwände',
    'brand.graphics.wall.notIn':
      'Artikeltext; nie so weit verkleinert, dass die einzelnen Fliesen nicht mehr zu erkennen sind',
    'brand.graphics.close.alt': 'Wand aus Majolika-Fliesen, aus der Nähe',
    'brand.graphics.close.caption':
      'Die Fliesenwand aus der Nähe: Die Ecken von vier Fliesen fügen sich an ihrer Stoßstelle zu einer Blüte',
    'brand.graphics.mold.title': 'Eine Form, viele Glasuren',
    'brand.graphics.mold.desc':
      'Dieselbe Form mit einer anderen Glasur ist eine andere Fliese.',
    'brand.graphics.mold.alt': 'Dieselbe Form in acht Glasuren',
    'brand.graphics.macro.alt':
      'Die Glasur einer Majolika-Fliese, aus der Nähe',
    'brand.graphics.macro.caption':
      'Gebrannt: Die Glasur sammelt sich an den Rändern der erhabenen Linien, die Flächen wellen sich und tragen einige Fehler eines normalen Brandes',
    'brand.graphics.ridge.title': 'Geländezeilen',
    'brand.graphics.ridge.desc':
      'Die Hauptinsel Taiwans wird in {n} Zeilen geschnitten und nach der realen Höhe angehoben; die Zeile auf dem nördlichen Wendekreis ist in Formosa-Grün.',
    'brand.graphics.ridge.history':
      'Die Bildmarke der v2, „Zeileninsel“, ist diese Grafik flach gelegt. Ab v3 ist die Bildmarke immer die Majolika-Fliese; die Zeileninsel dient nur noch als Grafik.',
    'brand.graphics.ridge.flat.aria': 'Bildmarke von Taiwan.md: Zeileninsel',
    'brand.graphics.ridge.raised.aria':
      'Geländezeilen: die Hauptinsel Taiwans in {n} Zeilen, nach der realen Höhe angehoben',
    'brand.graphics.ridge.flat.label': 'Flach',
    'brand.graphics.ridge.flat.text': 'Zeileninsel, {n} Zeilen',
    'brand.graphics.ridge.raised.label': 'Angehoben',
    'brand.graphics.ridge.raised.text':
      'Geländezeilen, {n} Zeilen, die Höhe jedes Punktes aus realen Höhendaten',
    'brand.graphics.ridge.useIn':
      'Datenseiten, Kartenseiten, überall dort, wo es um das Relief Taiwans geht',
    'brand.graphics.ridge.notIn':
      'Artikeltext; nie als Hintergrundmuster über eine ganze Fläche',
    'brand.graphics.ridge.lift.term': 'Anhebung',
    'brand.graphics.ridge.lift.desc':
      'Der höchste Punkt erreicht höchstens 15 % der Layouthöhe',
    'brand.graphics.genes.title': 'Genstreifen',
    'brand.graphics.genes.desc':
      'Eine Pixelzeile aus dem Titelbild einer Artikelkarte, zu einem Farbband gestreckt; alle Farben stammen aus dem Artikel selbst. Das Konzept stammt vom Genstreifen im Gestaltungshandbuch CHEYUWU 2023.',
    'brand.graphics.genes.owl': 'Gelbfuß-Fischuhu',
    'brand.graphics.genes.taiwania': "Das Yitian-Schwert am Da'an-Fluss",
    'brand.graphics.genes.typhoon': 'Taifune',
    'brand.graphics.genes.nightMarket': 'Nachtmarktkultur',
    'brand.graphics.genes.soySauce': 'Taiwanesische Sojasauce',
    'brand.graphics.genes.breakfast': 'Taiwanesische Frühstückskultur',

    // ── 08 Topic Tiles ───────────────────────────────────────────
    'brand.categories.lede':
      'Jedes der dreizehn Hauptthemen hat eine eigene Fliese. Die Mitte zeigt das Motiv des Themas; Ecken und Kanten sind dieselben wie bei den Fliesen der Wand, sodass sich die Eckblumen auch beim Zusammenlegen der dreizehn ganz öffnen.',
    'brand.categories.set.title': 'Die dreizehn Fliesen',
    'brand.categories.set.redrawn':
      'Die Fliesen {names} sind bereits nach dem Vorbild echter Majolika-Fliesen neu gezeichnet; die {n} mit „Erste Runde“ markierten Fliesen werden auf dieselbe Weise neu gezeichnet.',
    'brand.categories.set.all':
      'Alle dreizehn sind nach dem Vorbild echter Majolika-Fliesen gezeichnet: die Motive groß und einander überlappend, jede Farbfläche von erhabenen Linien umschlossen.',
    'brand.categories.firstRound': 'Erste Runde',
    'brand.categories.tile.alt': 'Themenfliese {name}: {motif}, Glasur {glaze}',
    'brand.categories.tile.meta': '{motif} · {glaze}',
    'brand.categories.method.title': 'Zeichenweise',
    'brand.categories.method.desc':
      'Gezeichnet nach den Majolika-Fliesen, die in der japanischen Kolonialzeit in Taiwan gehandelt wurden; vor dem Zeichnen echte Fliesen ansehen.',
    'brand.categories.method.rule.1':
      'Zuerst ein echtes Vorbild suchen: Bei Motiven, die echte Fliesen dargestellt haben, deren Komposition und Pinselführung folgen; bei Motiven, die es auf echten Fliesen nicht gibt (etwa Technologie oder Politik), das Motiv der ersten Runde beibehalten und auf dieselbe Weise zeichnen.',
    'brand.categories.method.rule.2':
      'Die Motive groß und einander überlappend zeichnen, nicht einzeln auf dem Grund schwebend.',
    'brand.categories.method.rule.3':
      'Formen tragen Verläufe und Texturen: Der Pfirsich geht von Karminrot in Blassgrün über, jedes Feld der Ananas erhält einen Strich glänzender Glasur.',
    'brand.categories.method.rule.4':
      'Blätter sind zur Hälfte dunkel und zur Hälfte hell, getrennt durch eine Mittelrippe.',
    'brand.categories.method.rule.5':
      'Jede Farbfläche ist von erhabenen Linien umschlossen. Es gibt nur zwei Linienstärken: Außenkonturen so stark wie die Eckblumen, innere Unterteilungen eine Stufe feiner; Vorderes verdeckt die erhabenen Linien von Dahinterliegendem.',
    'brand.categories.method.rule.6':
      'Details sind Farbflächen, keine feinen Linien: Zeichnungen auf Blütenblättern, Farbe, Perlen und Knoten sind jeweils eigene Glasurflächen.',
    'brand.categories.method.center.term': 'Fliesenmitte',
    'brand.categories.method.center.desc':
      'Ein Thema pro Fliese. Das Motiv wird in einem kreuzförmigen Bereich gezeichnet (die Ecken bleiben den Eckblumen, die Kantenmitten den Knospen vorbehalten), sein Schwerpunkt liegt in jeder Richtung höchstens 2 % von der Fliesenmitte entfernt',
    'brand.categories.method.glaze.term': 'Glasur',
    'brand.categories.method.glaze.desc':
      'Vorläufig sechs Glasuren: Akazie für Geografie und Natur, Ziegelrot für Geschichte und Politik, Blauelster für Gesellschaft und Persönlichkeiten, Cremegelb für Essen und Lebensart, Bougainvillea für Kunst, Musik und Kultur, Zedrach für Wirtschaft und Technologie. Die Zuordnung steht noch nicht fest',
    'brand.categories.method.useIn':
      'Die dreizehn Hauptthemen auf der Startseite (Layout noch in Erprobung)',
    'brand.categories.method.details.term': 'Details',
    'brand.categories.method.details.desc':
      ': Zeichenprinzipien und Erfahrungen, mit einem Werkzeug zur Prüfung des Schwerpunkts',

    // ── 09 Layout and Voice ──────────────────────────────────────
    'brand.layout.lede':
      'Rechte Winkel, feine Linien, Weißraum; sprechen, als stelle man einem Freund Taiwan vor.',
    'brand.layout.measure.title': 'Satzbreiten',
    'brand.layout.measure.desc': 'Die Werte stehen in',
    'brand.layout.measure.descEnd': '.',
    'brand.layout.measure.prose': 'Startseite, Über uns, Tagebuch',
    'brand.layout.measure.article': 'Artikel zweispaltig',
    'brand.layout.measure.wide': 'Listen, Daten, Zeitleiste',
    'brand.layout.spacing.term': 'Abstände',
    'brand.layout.spacing.desc': 'Fünf Stufen: 1.5 / 2 / 2.5 / 3 / 4 rem',
    'brand.layout.radius.term': 'Eckenradius',
    'brand.layout.radius.desc':
      'Bildmarke und Zeilen rechtwinklig; Karten 8 px; Tags 16 px; Fotos ohne',
    'brand.layout.shadow.term': 'Schatten',
    'brand.layout.shadow.desc':
      'Nur für Menüs und Pop-ups, die über dem Inhalt schweben; Karten erhalten eine 1-px-Linie',
    'brand.layout.voice.title': 'Tonalität',
    'brand.layout.voice.desc':
      'Haltung zeigen ist erlaubt, aber mit Belegen. Zurückhaltung beim Schreiben regelt MANIFESTO §11.',
    'brand.layout.voice.yes': 'So',
    'brand.layout.voice.no': 'Nicht so',
    'brand.layout.voice.yes.1':
      '1988 trug ein Fotograf seine Ausrüstung auf der Schulter in die Salzfelder von Yunlin.',
    'brand.layout.voice.no.1':
      'Willkommen auf der wunderschönen Schatzinsel Taiwan, lasst uns gemeinsam entdecken …',
    'brand.layout.voice.yes.2':
      'Ein Paar Gelbfuß-Fischuhus braucht sechs Kilometer Bachlauf, um zu überleben.',
    'brand.layout.voice.no.2':
      'Für ein besseres Wissensökosystem entwickeln wir uns stetig weiter.',

    // ── 來源等級與專業引用分（/brand/#sources，2026-12-31）──
    'brand.sources.lede':
      'Jede Quelle bekommt eine Stufe, jeder Artikel einen Quellenwert. Die Stufe wird zugleich mit Farbe, Symbol und Text markiert, damit sie lesbar bleibt, wenn eines davon fehlt.',
    'brand.sources.grades.title': 'Vier Stufen',
    'brand.sources.grades.desc':
      'Eine Grünfamilie von dunkel nach hell, damit farbenblinde Lesende die Stufen an der Helligkeit unterscheiden. Text ist immer in Tinte gesetzt und erfüllt WCAG AA. Die Definitionen folgen der Tabelle in SOURCES.md.',
    'brand.sources.col.sample': 'Muster',
    'brand.sources.col.glyph': 'Symbol',
    'brand.sources.col.color': 'Farbe (hell / dunkel)',
    'brand.sources.col.def': 'Definition',
    'brand.sources.glyph.h': 'Drei volle Balken',
    'brand.sources.glyph.m': 'Zwei volle Balken',
    'brand.sources.glyph.l': 'Ein voller Balken',
    'brand.sources.glyph.u': 'Drei leere Balken, gestrichelter Rahmen',
    'brand.sources.unrated.title':
      'Wie sich Nicht eingestuft von Niedrig unterscheidet',
    'brand.sources.unrated.desc':
      'Niedrig ist ein bereits gefälltes Urteil: private Blogs, Weiterverbreitungen und Websites ohne erkennbare Verantwortliche. Nicht eingestuft heißt, dass die Tabelle die Website noch nicht erfasst. Vorerst zählt sie wie Niedrig, darf auf der Seite aber nicht als Niedrig erscheinen; deshalb leere Balken und ein gestrichelter Rahmen statt eines vollen Balkens.',
    'brand.sources.score.title': 'Quellenwert',
    'brand.sources.score.desc':
      'Der Übersichtskasten stellt den Wert groß heraus; der Balken daneben zeigt die Zusammensetzung, und "Wie Quellen eingestuft werden" öffnet eine Zeile pro Stufe. Zählregeln und Vorbehalte stehen am Ende im Kleingedruckten.',
    'brand.sources.score.color':
      'Der Wert steht immer in Tinte und wechselt die Farbe nicht nach Bereichen. Er fasst eine Zusammensetzung zusammen; Rot, Gelb und Grün würden wie ein Urteil wirken. Woher die Zahl kommt, zeigt der Balken.',
    'brand.sources.use.title': 'Verwendung',
    'brand.sources.use.1':
      'Quellenliste: ein umrandetes Etikett am Anfang jeder Fußnote.',
    'brand.sources.use.2':
      'Übersichtskasten: Zahlen ohne Rahmen neben dem Balken, umrandete Etiketten in der Legende.',
    'brand.sources.use.3':
      'Fußnoten-Hoverkarte: Das Etikett rückt in die oberste Zeile der Karte, der Quellentitel bleibt vollständig.',
    'brand.sources.use.code.before':
      'Alle drei rufen dieselbe Komponente auf, ',
    'brand.sources.use.code.after': '; das Etikett nie von Hand schreiben.',
    'brand.sources.dont.title': 'So nicht',
    'brand.sources.dont.color.title': 'Nur Farbe',
    'brand.sources.dont.color.desc':
      'Ohne Symbol und Text können farbenblinde Lesende die Stufen nicht unterscheiden.',
    'brand.sources.dont.traffic.title': 'Wert in Ampelfarben',
    'brand.sources.dont.traffic.desc':
      'Der Wert fasst eine Zusammensetzung zusammen; Einfärben wirkt wie ein Urteil.',
    'brand.sources.dont.bare.title': 'Nackter Text am Titel',
    'brand.sources.dont.bare.desc':
      'Die Stufe mit der Komponente rendern, damit die Hoverkarte sie verschieben kann.',
    'brand.sources.dont.alarm.title':
      'Niedrig oder Nicht eingestuft als Warnung',
    'brand.sources.dont.alarm.desc':
      'Niedrig ist eine Art von Quelle, Nicht eingestuft ist noch ungeprüft; beides heißt nicht, dass der Artikel falsch ist.',

    // ── 10 Applications ──────────────────────────────────────────
    'brand.apps.lede':
      'Unter 64 px die flächige Version; große Flächen gehören der Fliesenwand; Bildmarke und Text stehen immer auf einfarbigem Grund.',
    'brand.apps.web.title': 'Website',
    'brand.apps.web.desc':
      'Die Fliese im Seitenkopf misst nur 22 px und verwendet deshalb die flächige Version. Große Flächen der Startseite gehören der Fliesenwand; die Überschrift steht auf dem Papier unter der Wand, nicht auf ihr.',
    'brand.apps.web.home.label': 'Startseite',
    'brand.apps.web.home.text':
      'Fliesenwand in voller Breite, etwa ein Drittel des ersten Bildschirms hoch; Überschrift und Schaltfläche auf dem Papier unter der Wand',
    'brand.apps.web.header.label': 'Seitenkopf, Originalgröße',
    'brand.apps.web.header.text':
      'Versalhöhe der Wort-Bild-Marke 13 px, Fliese 22 px in der flächigen Version; im dunklen Modus die dunkle flächige Version',
    'brand.apps.web.card.label': 'Artikelkarte',
    'brand.apps.web.card.text':
      'Titelbild und Genstreifen, keine Majolika-Fliese: Die eigenen Farben des Artikels haben Vorrang',
    'brand.apps.share.title': 'Teilen',
    'brand.apps.share.desc':
      'Vorschaubilder zum Teilen brauchen eine Fliese, die groß genug ist, damit die Blüten erkennbar sind: Versalhöhe der Wort-Bild-Marke mindestens 38 px, Fliese ab 64 px, in der gerenderten Version.',
    'brand.apps.share.og.label': 'OG-Vorschaubild',
    'brand.apps.share.og.text': '1200 × 630, Wand im Anschnitt am rechten Rand',
    'brand.apps.share.spore.label': 'Social-Media-Beitrag (Spore), quadratisch',
    'brand.apps.share.spore.text': '1080 × 1080, Wand oben, Text unten',
    'brand.apps.devices.title': 'App und Browser-Tabs',
    'brand.apps.devices.desc':
      'Das App-Icon ist die ganze Fliese, ohne zusätzlichen Hintergrund; Browser-Tabs verwenden die fixierte 16-px-Version.',
    'brand.apps.devices.appLight.alt': 'App-Icon, hell',
    'brand.apps.devices.appDark.alt': 'App-Icon, dunkel',
    'brand.apps.devices.homeLight': 'Startbildschirm, hell',
    'brand.apps.devices.homeDark': 'Startbildschirm, dunkel',
    'brand.apps.devices.tabs.label': 'Tabs und Icon-Größen, Originalgröße',
    'brand.apps.devices.tabs.text':
      '192 · 128 · 64 gerendert, 32 flächig, 16 fixiert',
    'brand.apps.print.title': 'Präsentationen und Druck',
    'brand.apps.print.desc':
      'Präsentationstitel verwenden die Wand als Hintergrund, der Inhalt steht auf einer Papierkarte; Aufkleber werden entlang der Außenkante der Fliese geschnitten, mit einem weißen Rand.',
    'brand.apps.print.slide.label': 'Präsentationstitel',
    'brand.apps.print.stickerLight.alt': 'Aufkleber, hell',
    'brand.apps.print.stickerDark.alt': 'Aufkleber, dunkel',
    'brand.apps.print.sticker.label': 'Aufkleber',
    'brand.apps.print.sticker.text':
      'Entlang der Fliesenkante gestanzt, 3 mm weißer Rand',

    // ── 11 Usage Guidelines ──────────────────────────────────────
    'brand.use.lede':
      'Inhalte stehen unter CC BY-SA 4.0, Code unter MIT, und auch die Identitätselemente sind offen; für den Namen Taiwan.md bitte vorher fragen.',
    'brand.use.rights.title': 'Wer was wie nutzen darf',
    'brand.use.free.title': 'Ohne Nachfrage',
    'brand.use.free.1':
      'Taiwan.md in Berichterstattung, Rezensionen, Lehre oder Forschung erwähnen',
    'brand.use.free.2':
      'Schaltflächen, Badges und Präsentationsfolien, die auf taiwan.md verlinken',
    'brand.use.free.3':
      'Die Dateien aus dem Bereich Downloads unverändert verwenden',
    'brand.use.free.4': 'Die Linien-Icons (MIT)',
    'brand.use.credit.title': 'Mit Quellenangabe',
    'brand.use.credit.1':
      'Abgeleitete Websites (Forks), die Layout, Icons oder das Verfahren zur Erzeugung der Geländezeilen übernehmen',
    'brand.use.credit.2':
      '„Built on Taiwan.md“ in Fußzeile oder README schreiben und zurückverlinken',
    'brand.use.ask.title': 'Vorher fragen',
    'brand.use.ask.1':
      'Den Eindruck von offiziellem Status, Billigung oder Partnerschaft erwecken',
    'brand.use.ask.2':
      'Merchandise, Spendensammlungen, Wahlkämpfe oder politische Propaganda',
    'brand.use.ask.3': 'Veränderte Fassungen, die weiterhin Taiwan.md heißen',
    'brand.use.ask.4':
      'Den Fliesengenerator oder Fliesenbilder außerhalb von Taiwan.md verwenden, auch auf abgeleiteten Websites und in kommerziellen Produkten',
    'brand.use.ask.tile.before':
      'Fliesengenerator und Fliesenbilder: Kontakt zum Urheber Che-Yu Wu vorab über',
    'brand.use.ask.tile.after': '(Lizenz: docs/brand/tile/NOTICE.md).',
    'brand.use.ask.name': 'Name Taiwan.md und sonstige Markennutzung:',
    'brand.use.forkbar.title': 'Hinweisleiste für Forks',
    'brand.use.forkbar.desc':
      'Für abgeleitete Websites, ganz oben auf der Seite oder in der Fußzeile. Wer mit dem Fliesengenerator eine eigene Bildmarke gestalten will, holt zuerst die Zustimmung des Urhebers Che-Yu Wu ein (cheyuwu.com).',
    'brand.use.forkbar.before':
      'Japan.md basiert auf der Wissensdatenbank-Architektur von',
    'brand.use.forkbar.after': '(Open Source)',
    'brand.use.misuse.title': 'Falsche Verwendung',
    'brand.use.misuse.glaze.title': 'Glasuren außerhalb der Palette',
    'brand.use.misuse.glaze.desc':
      'Glasuren nur aus den beiden Vorgaben und den acht Glasuren der Grammatik wählen.',
    'brand.use.misuse.stretch.title': 'Strecken oder Stauchen',
    'brand.use.misuse.stretch.desc': 'Die Fliese ist quadratisch.',
    'brand.use.misuse.rotate.title': 'Drehen',
    'brand.use.misuse.rotate.desc': 'Bei der Insel ist Norden immer oben.',
    'brand.use.misuse.dark.title': 'Helle Vorgabe auf dunklem Grund',
    'brand.use.misuse.dark.desc':
      'Der flaschengrüne Fliesengrund verliert auf dunklem Grund seine Kante; dort die dunkle Vorgabe verwenden.',
    'brand.use.misuse.flat.title': 'Flächige Version in großen Größen',
    'brand.use.misuse.flat.desc':
      'Die flächige Version ist nur für 32 px und kleiner; ab 64 px die gerenderte Version verwenden.',
    'brand.use.misuse.crop.title': 'Eckblumen abschneiden',
    'brand.use.misuse.crop.desc':
      'Jede Ecke ist eine Viertelblüte; abgeschnitten fügen sich die Fliesen nicht mehr zu einer Wand.',
    'brand.use.misuse.flag.title': 'Nationalflagge statt Bildmarke',
    'brand.use.misuse.flag.desc':
      'Taiwan.md ist weder eine Regierung noch eine Partei.',
    'brand.use.misuse.photo.title': 'Direkt auf ein Foto gelegt',
    'brand.use.misuse.photo.desc':
      'Die Fliese auf einfarbigen Grund stellen, mit Schutzzone ringsum.',

    // ── 12 Downloads ─────────────────────────────────────────────
    'brand.downloads.lede':
      'Standardmäßig werden die beiden PNG „Bildmarke, hell“ und „Bildmarke, dunkel“ weitergegeben. Die Vektordateien haben keine Glasurtextur und sind für Druck und Schnitt gedacht.',
    'brand.downloads.render.title': 'Bildmarke, gerendert',
    'brand.downloads.render.note':
      'Ab 64 px diesen Satz verwenden; PNG mit transparentem Hintergrund.',
    'brand.downloads.render.light': 'Bildmarke, hell {n}',
    'brand.downloads.render.dark': 'Bildmarke, dunkel {n}',
    'brand.downloads.vector.title': 'Bildmarke, Vektor',
    'brand.downloads.vector.note':
      'Für Druck und Laserschnitt; ohne Glasurtextur.',
    'brand.downloads.vector.light': 'Vektor, hell',
    'brand.downloads.vector.dark': 'Vektor, dunkel',
    'brand.downloads.vector.mono': 'Vektor, einfarbig',
    'brand.downloads.vector.wordmark': 'Wortmarke',
    'brand.downloads.small.title': 'Kleine Größen',
    'brand.downloads.small.note': '32 px flächig, 16 px fixiert.',
    'brand.downloads.small.light': '{n} px, hell',
    'brand.downloads.small.dark': '{n} px, dunkel',
    'brand.downloads.wall.title': 'Fliesenwand und Farben',
    'brand.downloads.wall.wall': 'Fliesenwand 4800 × 1920',
    'brand.downloads.wall.glazeTokens': 'Glasur-Tokens',
    'brand.downloads.wall.uiTokens': 'Farb-Tokens der Oberfläche',
    'brand.downloads.ridge.title': 'Geländezeilen',
    'brand.downloads.ridge.note':
      'Grafisches Element für Daten- und Kartenseiten. Die Bildmarke Zeileninsel aus v2 wurde zurückgezogen.',
    'brand.downloads.ridge.light': 'Geländezeilen, heller Grund',
    'brand.downloads.ridge.dark': 'Geländezeilen, dunkler Grund',

    // ── Colophon ─────────────────────────────────────────────────
    'brand.colophon.v3':
      'Die Bildmarke wird zur Majolika-Fliese: die Hauptinsel Taiwans in der Mitte eingelassen, ein dreifarbiges Craquelé-Muster, in jeder Ecke eine Viertelrose. Hinzu kommen die beiden Glasurvorgaben, das variable Key Visual und die Fliesenwand; Renderings werden vorab gebrannt, bevor sie auf die Seite kommen. Die Zeileninsel als Bildmarke wurde zurückgezogen und als grafisches Element (Geländezeilen) behalten.',
    'brand.colophon.v2_2':
      'Wortmarke auf die eine Familie Newsreader umgestellt, chinesischer Untertitel auf Source Han Sans, Bildmarke auf {n} Zeilen.',
    'brand.colophon.v2_0':
      'Bildmarke Zeileninsel, Farb-Tokens in zwei Modi, Linien-Icons, dieses Handbuch.',
    'brand.colophon.v1_0':
      'Das Logo im Seitenkopf erstmals als lieferbares Asset herausgelöst.',
    'brand.colophon.credits.before':
      'Methode nach dem Identitätssystem der Wissensdatenbank NCKU ICID und dem Gestaltungshandbuch CHEYUWU 2023. Designrecherche: ',
    'brand.colophon.credits.mid': '. Quellcode und Schriftlizenzen: ',
    'brand.colophon.credits.end': '.',

    // ── Terms from data files ────────────────────────────────────
    'brand.data.role.tile-ground': 'Glasurgrund',
    'brand.data.role.tile-island': 'Inselfläche',
    'brand.data.role.tile-island2': 'Insel, zweite Farbe',
    'brand.data.role.tile-petal': 'Blütenblätter',
    'brand.data.role.tile-petal2': 'Ring um die Blütenmitte',
    'brand.data.role.tile-core': 'Blütenmitte',
    'brand.data.role.tile-leaf': 'Blätter',
    'brand.data.role.tile-line': 'Erhabene Linien',
    'brand.data.corner.rose': 'Rose',
    'brand.data.corner.fan': 'Rundfächer',
    'brand.data.corner.round-petal': 'runde Blütenblätter',
    'brand.data.corner.cross-leaf': 'Kreuzblatt',
    'brand.data.fill.two-tone': 'zweifarbig',
    'brand.data.fill.scale': 'Schuppen',
    'brand.data.fill.vein': 'Adern',
    'brand.data.fill.crackle': 'Craquelé',
    'brand.data.glaze.mark-light': 'Bildmarke, hell',
    'brand.data.glaze.mark-dark': 'Bildmarke, dunkel',
    'brand.data.glaze.magpie': 'Blauelster',
    'brand.data.glaze.brick': 'Ziegelrot',
    'brand.data.glaze.bougainvillea': 'Bougainvillea',
    'brand.data.glaze.acacia': 'Akazie',
    'brand.data.glaze.cream': 'Cremegelb',
    'brand.data.glaze.chinaberry': 'Zedrach',
    'brand.data.motif.history': 'Schriftrolle',
    'brand.data.motif.geography': 'Höhenlinien (Berg)',
    'brand.data.motif.culture': 'Tempel',
    'brand.data.motif.food': 'Ananas, Pfirsich, Banane',
    'brand.data.motif.art': 'Farbpalette',
    'brand.data.motif.music': 'Yueqin (Mondlaute)',
    'brand.data.motif.technology': 'Chip, Schmetterlingsorchidee',
    'brand.data.motif.nature': 'Formosa-Lilie',
    'brand.data.motif.people': 'Profil im Relief',
    'brand.data.motif.society': 'Menschen im Kreis',
    'brand.data.motif.economy': 'Alte Münzen',
    'brand.data.motif.lifestyle': 'Motorroller',
    'brand.data.motif.politics': 'Wahlurne',
    'brand.data.datacolor.formosan-green': 'Formosa-Grün',
    'brand.data.datacolor.magpie-blue': 'Elsterblau',
    'brand.data.datacolor.bougainvillea': 'Bougainvillea',
    'brand.data.datacolor.acacia-green': 'Akaziengrün',
    'brand.data.datacolor.chinaberry-purple': 'Zedrachviolett',
    'brand.data.datacolor.brick-orange': 'Ziegelorange',
  },
} as const;
