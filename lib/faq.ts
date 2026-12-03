// General IAB questions – written as self-contained answers (direct answer first, concrete
// numbers and § references) so search engines and AI answer engines can quote them.
// Rendered with FAQPage JSON-LD via components/Faq.tsx. Not tax advice; keep legally current.

export type FaqItem = { q: string; a: string }

/** intro: lead-in paragraphs on /ratgeber/iab-faq, inline marks as in lib/wissen.ts. Answers stay plain text (JSON-LD). */
export const IAB_FAQ: { group: string; intro: string[]; items: FaqItem[] }[] = [
  {
    group: 'Grundlagen',
    intro: [
      'Beim IAB ziehen Sie einen Teil einer künftigen Anschaffung schon heute von Ihrem Gewinn ab. Das senkt die Steuer, bevor Sie Geld ausgeben. Später wird der Abzug wieder hinzugerechnet, und die Abschreibung fällt kleiner aus. Der Vorteil besteht deshalb vor allem aus Zeit und Liquidität.',
      'Ein Beispiel: Sie planen eine Maschine für 60.000 € netto und ziehen 30.000 € ab. Bei einem Grenzsteuersatz von 42 % zahlen Sie zunächst rund **12.600 €** weniger Einkommensteuer. Kaufen Sie die Maschine rechtzeitig, läuft alles nach Plan. Kaufen Sie nicht, wird die Steuer nachgefordert. Die ganze Geschichte von der Bildung bis zur Abschreibung lesen Sie unter [Investitionsabzugsbetrag einfach erklärt](/investitionsabzugsbetrag).',
    ],
    items: [
      {
        q: 'Was ist ein Investitionsabzugsbetrag (IAB)?',
        a: 'Der Investitionsabzugsbetrag nach § 7g EStG erlaubt kleinen und mittleren Betrieben, bis zu 50 % der voraussichtlichen Anschaffungskosten eines künftigen beweglichen Wirtschaftsguts schon vor dem Kauf gewinnmindernd abzuziehen. So sinkt die Steuerlast im Jahr der Bildung. Im Gegenzug muss innerhalb von drei Jahren investiert werden. Wer nicht investiert, zahlt die gesparte Steuer nach.',
      },
      {
        q: 'Wer darf einen IAB bilden?',
        a: 'Gewerbetreibende, Freiberufler sowie Land- und Forstwirte, deren Gewinn im Jahr der Bildung 200.000 € nicht übersteigt. Das gilt seit 2020 einheitlich für alle Gewinnermittlungsarten, auch für Kapitalgesellschaften wie die GmbH. Private Vermieter mit Einkünften aus Vermietung und Verpachtung sind nicht berechtigt. Für die Gewinngrenze zählen nach der Rechtsprechung des Bundesfinanzhofs auch Korrekturen außerhalb der Bilanz, etwa für die nicht abziehbare Gewerbesteuer. Wer seinen Gewinn nach Durchschnittssätzen (§ 13a EStG) ermittelt, kann keinen IAB nutzen.',
      },
      {
        q: 'Wie hoch darf der IAB sein?',
        a: 'Bis zu 50 % der voraussichtlichen Anschaffungs- oder Herstellungskosten. Insgesamt dürfen die IAB eines Betriebs im Jahr der Bildung und in den drei Vorjahren zusammen höchstens 200.000 € betragen. Ein Beispiel: Für eine geplante Anschaffung von 80.000 € netto sind bis zu 40.000 € möglich. Bereits hinzugerechnete oder rückgängig gemachte Beträge zählen beim Höchstbetrag nicht mehr mit. Sie müssen den Rahmen nicht ausschöpfen, denn ein kleinerer Abzug passt oft besser zum tatsächlichen Bedarf.',
      },
      {
        q: 'Muss ich das Wirtschaftsgut bei der Bildung des IAB schon benennen?',
        a: 'Nein. Seit 2016 muss das geplante Wirtschaftsgut weder benannt noch seine Funktion beschrieben werden. Sie können den IAB später für jedes begünstigte bewegliche Wirtschaftsgut verwenden. Aus der geplanten Maschine darf also später ein Transporter werden. Gekauft werden muss aber in dem Betrieb, der den IAB abgezogen hat. Eine GmbH kann den IAB eines Einzelunternehmens nicht einfach verwenden.',
      },
    ],
  },
  {
    group: 'Frist und Folgen',
    intro: [
      'Die Frist ist der Punkt, an dem aus einem guten Plan Stress werden kann. Sie beginnt nicht mit dem Steuerbescheid, sondern mit dem Ende des Jahres, für das der IAB abgezogen wurde. Ein Betrag aus 2023 läuft am **31. Dezember 2026** aus, einer aus 2024 ein Jahr später.',
      'Schreiben Sie jeden offenen Betrag mit Jahr und Fristende auf. Mehrere Jahrgänge laufen unabhängig voneinander. Reicht Ihre Investition nicht für alle, ist es meist sinnvoll, zuerst den ältesten Betrag zu verwenden. Eine Tabelle und viele Beispiele finden Sie im Ratgeber zur [IAB-Frist](/ratgeber/iab-frist). Wenn keine Investition mehr passt, zeigt der Rechner unter [IAB auflösen](/iab-aufloesen) die ungefähre Nachzahlung.',
    ],
    items: [
      {
        q: 'Bis wann muss ich den IAB investieren?',
        a: 'Bis zum Ende des dritten Wirtschaftsjahres nach dem Jahr der Bildung. Ein IAB für das Wirtschaftsjahr 2023 muss also bis zum 31.12.2026 investiert sein, ein IAB für 2024 bis zum 31.12.2027 (bei kalendergleichem Wirtschaftsjahr). Für 2025 endet die Frist am 31.12.2028, für 2026 am 31.12.2029. Eine Verlängerung auf Antrag ist nicht vorgesehen. Bei einem abweichenden Wirtschaftsjahr, etwa in der Landwirtschaft, gilt dessen letzter Tag.',
      },
      {
        q: 'Was passiert, wenn ich die IAB-Frist verpasse?',
        a: 'Der IAB wird im Jahr seiner Bildung rückgängig gemacht. Der Steuerbescheid dieses Jahres wird geändert, die gesparte Steuer ist nachzuzahlen, und zusätzlich fallen Nachzahlungszinsen nach § 233a AO an (derzeit 0,15 % pro Monat). Beispiel: Bei 30.000 € IAB aus 2023 und 90.000 € zu versteuerndem Einkommen sind es für Ledige ohne Kirchensteuer rund 13.800 € Nachzahlung. Haben Sie nur einen Teil investiert, wird auch nur der offene Teil rückgängig gemacht.',
      },
      {
        q: 'Zählt bei der Frist die Bestellung oder die Lieferung?',
        a: 'Entscheidend ist in der Regel die Anschaffung, also der Übergang des wirtschaftlichen Eigentums mit Lieferung. Eine Bestellung oder Anzahlung allein reicht meist nicht. Planen Sie deshalb Lieferzeiten ein, besonders im Dezember. Schuldet der Verkäufer auch die Montage, kommt es meist auf die Abnahme an. Bewahren Sie Lieferschein, Übergabeprotokoll und Seriennummer auf.',
      },
      {
        q: 'Was passiert, wenn die Investition günstiger ausfällt als geplant?',
        a: 'Dann wird nur ein Teil des IAB verwendet. Der Rest bleibt bis zum Ende der Frist offen und kann für weitere begünstigte Wirtschaftsgüter genutzt werden. Erst wenn bis dahin nichts folgt, wird er im Jahr der Bildung rückgängig gemacht, mit Steuernachzahlung und Zinsen. Beispiel: Bei 25.000 € IAB und einem Kauf für 40.000 € sind 20.000 € verwendet und 5.000 € noch offen. Fällt die Investition teurer aus, ist das unschädlich.',
      },
    ],
  },
  {
    group: 'Begünstigte Investitionen',
    intro: [
      'Drei Fragen führen schnell zur Antwort. Ist der Gegenstand beweglich? Nutzt er sich ab? Bleibt er länger im Betrieb? Wenn Sie dreimal Ja sagen, ist ein IAB häufig möglich. Ob der Gegenstand neu oder gebraucht ist, spielt keine Rolle.',
      'Danach folgt die Nutzung. Vom Kauf bis zum Ende des folgenden Wirtschaftsjahres muss das Gut vermietet oder zu mindestens **90 %** betrieblich genutzt werden. Bei einer Drehbank ist das selten ein Problem. Bei einem Auto, einem Notebook oder einer Photovoltaikanlage am Wohnhaus lohnt sich ein genauer Blick. Eine lange Liste mit Grenzfällen steht unter [Bewegliche Wirtschaftsgüter für den IAB](/ratgeber/bewegliche-wirtschaftsgueter).',
      'Bei Sachwerten, die ein Betreiber vermietet oder nutzt, zählt außerdem der Vertrag. Es muss klar sein, welches Gut Ihnen gehört und wer die Risiken trägt. Steuerliche Eignung ist kein Beweis für eine gute Investition. Prüfen Sie deshalb immer auch Preis, Vertragspartner und mögliche Ausfälle.',
    ],
    items: [
      {
        q: 'Welche Wirtschaftsgüter sind für den IAB begünstigt?',
        a: 'Abnutzbare bewegliche Wirtschaftsgüter des Anlagevermögens, neu oder gebraucht. Sie müssen bis zum Ende des Jahres nach der Anschaffung vermietet oder zu mindestens 90 % betrieblich genutzt werden. Typische Beispiele sind Maschinen, Fahrzeuge, PV-Module, Batteriespeicher, Container, Ladesäulen oder mobile Tiny Houses. Auch geringwertige Wirtschaftsgüter sind möglich. Im Einzelfall entscheiden Bauweise, Nutzung und Vertrag, besonders bei großen Anlagen, die fest mit dem Boden verbunden sind.',
      },
      {
        q: 'Welche Investitionen sind nicht begünstigt?',
        a: 'Gebäude, Grundstücke und in der Regel auch fest mit Grund und Boden verbundene Bauten sowie immaterielle Wirtschaftsgüter wie Software. Eine Ausnahme gilt für sogenannte Trivialprogramme, zum Beispiel sehr günstige Software. Betriebsvorrichtungen können begünstigt sein, obwohl sie mit einem Gebäude verbunden sind. Wird ein nicht vermietetes Wirtschaftsgut zu mehr als 10 % privat genutzt, ist es ausgeschlossen. Aktien, Fonds und Gesellschaftsanteile sind ebenfalls keine begünstigten Wirtschaftsgüter.',
      },
      {
        q: 'Darf ich das Wirtschaftsgut vermieten?',
        a: 'Ja. Seit 2020 ist auch die Vermietung ausdrücklich begünstigt, auch die langfristige. Das macht Betreibermodelle möglich, bei denen Sie zum Beispiel PV-Module, Container oder Tiny Houses kaufen und über einen Betreiber vermieten lassen. Das Gut muss dabei weiter zum Betriebsvermögen gehören. Wer nur private Vermietungseinkünfte hat, kann keinen IAB bilden. Achten Sie außerdem auf Mietausfall, Wartung, Versicherung und den Zustand bei Vertragsende.',
      },
      {
        q: 'Kann ich IAB und Sonderabschreibung kombinieren?',
        a: 'Ja. Nach der Anschaffung kann zusätzlich zur regulären AfA eine Sonderabschreibung nach § 7g Abs. 5 EStG genutzt werden, verteilt auf das Jahr der Anschaffung und die vier Folgejahre. Für Wirtschaftsgüter, die nach dem 31.12.2023 angeschafft wurden, beträgt sie bis zu 40 % (vorher 20 %). Voraussetzung ist ein Gewinn von höchstens 200.000 € im Jahr vor der Anschaffung. Die 40 % werden von den Kosten berechnet, die nach einer Kürzung durch den IAB übrig bleiben. Bei 100.000 € Kaufpreis und 50.000 € IAB sind das höchstens 20.000 €.',
      },
      {
        q: 'Was passiert mit dem IAB im Jahr der Investition?',
        a: 'Der IAB wird dem Gewinn wieder hinzugerechnet. Gleichzeitig dürfen die Anschaffungskosten um bis zu 50 % gekürzt werden, was die Hinzurechnung ausgleicht. Die Abschreibung läuft dann von den gekürzten Anschaffungskosten. Die Kürzung ist ein Wahlrecht. Die Hinzurechnung muss in der Steuererklärung mit dem richtigen Abzugsjahr angegeben werden. Wird sie vergessen, kann der IAB trotz der Investition verloren gehen.',
      },
    ],
  },
  {
    group: 'Abschreibung und Steuern',
    intro: [
      'Nach dem Kauf spielen mehrere Bausteine zusammen. Zuerst kann der IAB die Anschaffungskosten kürzen. Danach kommen Sonderabschreibung und normale Abschreibung, die linear oder bei passenden Gütern degressiv verläuft.',
      'Nehmen wir eine Maschine für 100.000 €, die im Januar gekauft wird und zehn Jahre hält. Nach einem IAB von 50.000 € bleiben 50.000 €. Davon sind bis zu **20.000 €** Sonderabschreibung und linear 5.000 € im ersten Jahr möglich. Zusammen mit dem früheren IAB sind damit 75.000 € steuerlich abgezogen. In den Jahren danach wird der Abzug entsprechend kleiner.',
      'Ob der schnellste Weg auch der beste ist, hängt von Ihrem Einkommen ab. In einem schwachen Jahr kann es klüger sein, Abschreibung für später aufzuheben. Wie sich beide Instrumente verbinden lassen, erklärt der Artikel [IAB und Sonderabschreibung kombinieren](/ratgeber/iab-und-sonderabschreibung).',
    ],
    items: [
      {
        q: 'Gibt es 2026 eine degressive Abschreibung?',
        a: 'Ja. Für bewegliche Wirtschaftsgüter, die nach dem 30.6.2025 und vor dem 1.1.2028 angeschafft werden, ist eine degressive Abschreibung von bis zu dem Dreifachen des linearen Satzes, höchstens 30 %, möglich. Sie kann mit IAB und Sonderabschreibung kombiniert werden. Beispiel: Bei zehn Jahren Nutzungsdauer liegt der lineare Satz bei 10 %, degressiv sind also bis zu 30 % vom jeweiligen Restwert möglich. Im Jahr der Anschaffung zählt nur der Anteil ab dem Kaufmonat.',
      },
      {
        q: 'Mindert der IAB auch die Gewerbesteuer?',
        a: 'Ja. Der IAB mindert den Gewinn und damit auch den Gewerbeertrag. Bei Einzelunternehmern und Personengesellschaften wird die Gewerbesteuer zu einem großen Teil auf die Einkommensteuer angerechnet. Bei einer GmbH gibt es diese Anrechnung nicht, dort wirkt der geringere Gewerbeertrag unmittelbar. Freiberufler sowie Land- und Forstwirte zahlen grundsätzlich keine Gewerbesteuer. Auch bei einer späteren Rückgängigmachung wird die Gewerbesteuer neu berechnet.',
      },
      {
        q: 'Kann ich einen IAB auf mehrere Investitionen aufteilen?',
        a: 'Ja. Seit 2016 ist der IAB nicht mehr an ein bestimmtes Wirtschaftsgut gebunden. Sie können ihn auf mehrere begünstigte Investitionen verteilen, solange insgesamt höchstens 50 % der jeweiligen Anschaffungskosten hinzugerechnet werden. Beispiel: Ein Anhänger für 20.000 €, Werkzeug für 10.000 € und eine Maschine für 30.000 € decken zusammen einen IAB von 30.000 €. Umgekehrt können auch Beträge aus mehreren Jahren für ein einziges Gut verwendet werden.',
      },
      {
        q: 'Kann ich einen IAB vorzeitig freiwillig auflösen?',
        a: 'Ja. Wenn absehbar ist, dass keine Investition erfolgt, kann der IAB ganz oder teilweise freiwillig rückgängig gemacht werden. Dafür genügt in der Regel ein Schreiben oder eine geänderte Erklärung. Die Steuer wird nachgezahlt. Eine frühe Rücknahme kann Zinsen sparen, weil 0,15 % für jeden vollen Monat anfallen. Ob das sinnvoll ist, klären Sie mit Ihrem Steuerberater.',
      },
      {
        q: 'Sind die Preise auf iab.investments netto oder brutto?',
        a: 'Alle Preise und Einstiegsbeträge sind Nettobeträge. Für vorsteuerabzugsberechtigte Unternehmer ist die Umsatzsteuer ein durchlaufender Posten, und auch für die Berechnung des IAB zählen die Nettoanschaffungskosten. Wer keine Vorsteuer abziehen kann, sollte mit dem Bruttopreis planen und die steuerliche Behandlung vorher klären.',
      },
    ],
  },
  {
    group: 'iab.investments',
    intro: [
      'Diese Seite richtet sich an Unternehmer, die ihren IAB nutzen möchten und noch keine passende Investition haben. Sie können Kategorien vergleichen, Beträge berechnen und kostenlos Unterlagen anfordern. Den Vertrag schließen Sie immer direkt mit dem Anbieter.',
      'Nehmen Sie sich für die Auswahl Zeit, auch wenn die Frist näher rückt. Lassen Sie Vertrag und steuerliche Eignung von Ihrer Steuerkanzlei prüfen, bevor Sie unterschreiben. Wie eine Anfrage abläuft, sehen Sie unter [So funktioniert es](/so-funktionierts).',
    ],
    items: [
      {
        q: 'Was kostet mich iab.investments?',
        a: 'Nichts. Die Nutzung ist für Sie kostenlos und unverbindlich. Wir finanzieren uns über die Anbieter, an die wir Anfragen weitergeben.',
      },
      {
        q: 'Werde ich hier beraten?',
        a: 'Wir helfen Ihnen, die passende Kategorie für Ihren Betrag, Ihre Frist und Ihr Ziel zu finden, und stellen den Kontakt zu passenden Anbietern her. Zu konkreten Angeboten beraten wir nicht. Details und Konditionen erhalten Sie direkt vom Anbieter, mit dem Sie auch den Vertrag schließen. Eine Steuerberatung bieten wir nicht an.',
      },
      {
        q: 'Wie wählt iab.investments die Anbieter aus?',
        a: 'Wir zeigen nur Projekte von Anbietern, die wir kennen und die der Darstellung zugestimmt haben. Unsere Prüfkriterien (bewegliches Wirtschaftsgut, nachvollziehbares Vertragsmodell, Standort, Referenzen) sind auf der Anbieterseite offengelegt. Eine Empfehlung oder eine Prüfung der wirtschaftlichen Qualität eines Projekts ist das nicht.',
      },
      {
        q: 'An wen werden meine Daten weitergegeben?',
        a: 'An ausgewählte Anbieter der Kategorien, die Sie gewählt haben, bei einer Projektanfrage nur an dessen Anbieter. Das geschieht nur mit Ihrer ausdrücklichen Einwilligung und nach Bestätigung Ihrer E-Mail-Adresse. Die Einwilligung können Sie jederzeit per E-Mail widerrufen.',
      },
      {
        q: 'Muss ich mich registrieren?',
        a: 'Nein. Sie brauchen weder Konto noch Passwort. Nach Ihrer kostenlosen Anfrage sehen Sie die Details aller Projekte direkt in Ihrem Browser.',
      },
      {
        q: 'Wie schnell melden sich Anbieter?',
        a: 'In der Regel innerhalb weniger Werktage. Geben Sie Ihre Telefonnummer an, wenn es wegen einer nahen Frist schnell gehen muss.',
      },
    ],
  },
]

export const ALL_IAB_FAQ: FaqItem[] = IAB_FAQ.flatMap((g) => g.items)

/** Short selection for the home page; the full list lives on /ratgeber/iab-faq */
export const HOME_FAQ: FaqItem[] = [
  'Was ist ein Investitionsabzugsbetrag (IAB)?',
  'Bis wann muss ich den IAB investieren?',
  'Was passiert, wenn ich die IAB-Frist verpasse?',
  'Welche Wirtschaftsgüter sind für den IAB begünstigt?',
  'Darf ich das Wirtschaftsgut vermieten?',
  'Was kostet mich iab.investments?',
].map((q) => ALL_IAB_FAQ.find((f) => f.q === q)!)
