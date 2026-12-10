// Keyword pages added in December 2026 (second wave of the SEO plan). Same format and rules as lib/wissen.ts.
// Rule: one page per search intent. Each page below owns its cluster; neighbouring pages only link here
// and keep at most a short paragraph on the topic (noted per page as "Abgrenzung").

import type { Article } from './wissen'

export const MORE_ARTICLES: Article[] = [
  // ─────────────────────────────────────────────────────────────
  // Cluster „PKW“: investitionsabzugsbetrag pkw voraussetzungen · iab pkw · iab auto · iab firmenwagen ·
  // iab gebrauchtwagen · iab elektroauto. Abgrenzung: /iab-voraussetzungen keeps one paragraph on vehicles,
  // /investitionsbooster keeps the E-Auto-AfA itself.
  {
    slug: 'iab-pkw',
    path: '/iab-pkw',
    title: 'Investitionsabzugsbetrag für den Pkw: Voraussetzungen und Fallstricke',
    seoTitle: 'IAB für Pkw: Voraussetzungen, Fahrtenbuch, E-Auto',
    description:
      'IAB für ein Auto: Wann er beim Pkw möglich ist, warum die 1-%-Regel ihn meist kostet und was für Dienstwagen, Gebrauchtwagen, Leasing und E-Autos gilt.',
    teaser: 'Fahrtenbuch statt 1-%-Regel, Dienstwagen in der GmbH, Leasing und E-Auto: wann der IAB beim Firmenwagen hält.',
    icon: '🚗',
    categories: ['ladeinfrastruktur-iab', 'photovoltaik-iab', 'batteriespeicher-iab'],
    related: ['iab-voraussetzungen', 'investitionsbooster', 'iab-und-sonderabschreibung', 'iab-rueckgaengigmachung'],
    intro:
      'Der Firmenwagen ist der Klassiker unter den IAB-Investitionen. Ein Pkw ist ein bewegliches Wirtschaftsgut, der Investitionsabzugsbetrag ist also grundsätzlich möglich, auch für Gebrauchtwagen. Die Hürde ist eine andere: Das Fahrzeug muss im Jahr der Anschaffung und im Folgejahr **zu mindestens 90 % betrieblich** genutzt werden. Wer privat mehr als gelegentlich fährt oder die 1-%-Regel ohne weitere Nachweise anwendet, verliert den IAB in der Regel. Diese Seite zeigt, welche Konstellationen funktionieren und welche nicht.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Der Wagen muss über den gesamten Zeitraum zu **mindestens 90 % betrieblich** fahren.',
      'Mit der **1-%-Regel** geht das Finanzamt von einer schädlichen Nutzung aus, wenn keine eindeutigen Belege das Gegenteil zeigen.',
      'Fahrten zwischen **Wohnung und Betrieb** zählen beim IAB als betrieblich.',
      'Ein **Leasingwagen** hilft in der Regel nicht, ein finanzierter Kauf schon.',
      'Beim E-Auto schließen sich **75-%-Abschreibung und Sonderabschreibung** aus.',
    ],
    sections: [
      {
        h: 'Kurz: Wann der IAB beim Pkw möglich ist',
        p: ['Die allgemeinen Voraussetzungen erklärt die Seite [IAB-Voraussetzungen](/iab-voraussetzungen). Für Fahrzeuge kommt es vor allem auf die Art der Nutzung an:'],
        table: {
          head: ['Konstellation', 'IAB möglich?', 'Warum'],
          rows: [
            ['Pkw mit Fahrtenbuch, Privatanteil höchstens 10 %', 'Ja', 'Die 90-%-Grenze ist erfüllt und belegt.'],
            ['Pkw mit 1-%-Regel', 'Meist nein', 'Ohne zusätzliche Belege, die mindestens 90 % betriebliche Nutzung zweifelsfrei zeigen, gilt die Nutzung als schädlich.'],
            ['Dienstwagen, den die GmbH dem Geschäftsführer überlässt', 'Ja, für die GmbH', 'Die Überlassung an Arbeitnehmer gilt beim Arbeitgeber als betriebliche Nutzung.'],
            ['Gebrauchtwagen', 'Ja', 'Der IAB gilt für neue und gebrauchte Wirtschaftsgüter.'],
            ['Leasingfahrzeug', 'Nein', 'Der Leasingnehmer wird nicht Eigentümer, das Fahrzeug gehört dem Leasinggeber.'],
            ['Finanzierter Kauf oder Mietkauf', 'Ja', 'Sie werden (wirtschaftlicher) Eigentümer.'],
            ['Vermietetes Fahrzeug, z. B. an eine Vermietfirma', 'Ja', 'Vermietung ist seit 2020 ausdrücklich begünstigt.'],
          ],
          note: 'Vereinfachte Übersicht. Grenzfälle, etwa die Überlassung an Angehörige, klären Sie mit Ihrem Steuerberater.',
        },
        sub: [
          {
            h: 'Was bei Transportern und Nutzfahrzeugen leichter ist',
            p: [
              'Ein Werkstattwagen mit Regalen, Werkzeug und nur zwei Sitzen eignet sich kaum für den Familienausflug. Bei solchen Fahrzeugen ist die betriebliche Nutzung naheliegender als bei einer Limousine. Trotzdem sollten Sie Fahrten und Einsätze nachvollziehen können. Ein Transporter, der am Wochenende regelmäßig für private Umzüge verwendet wird, kann die Grenze ebenfalls überschreiten.',
              'Auch Anhänger, Baumaschinen mit Straßenzulassung und Lkw sind bewegliche Güter. Dort entsteht selten Streit um die private Nutzung. Wer einen IAB offen hat und den Aufwand eines Fahrtenbuchs scheut, findet in diesen Gruppen oft die unkompliziertere Investition.',
            ],
          },
        ],
      },
      {
        h: 'Die 90-%-Grenze und das Fahrtenbuch',
        p: [
          'Der IAB verlangt, dass das Wirtschaftsgut im Jahr der Anschaffung und im darauffolgenden Wirtschaftsjahr **ausschließlich oder fast ausschließlich betrieblich** genutzt wird. Fast ausschließlich heißt: Die private Nutzung darf **höchstens 10 %** betragen.',
          'Nachweisen lässt sich das bei einem Pkw praktisch nur mit einem **ordnungsgemäßen Fahrtenbuch**. Es muss zeitnah, lückenlos und unveränderbar geführt werden, mit Datum, Kilometerständen, Ziel, Zweck und aufgesuchten Geschäftspartnern. Elektronische Fahrtenbücher sind zulässig, wenn nachträgliche Änderungen ausgeschlossen oder dokumentiert sind. Ein Fahrtenbuch, das das Finanzamt verwirft, kostet in aller Regel auch den IAB.',
          'Fahrten zwischen Wohnung und Betriebsstätte zählen nach Auffassung der Finanzverwaltung für § 7g zur betrieblichen Nutzung. Wer also im Wesentlichen ins Büro und zu Kunden fährt und privat ein Zweitfahrzeug nutzt, kann die Grenze erreichen.',
        ],
        sub: [
          {
            h: 'Wie 10 % in Kilometern aussehen',
            p: [
              'Fahren Sie in der Bindungszeit insgesamt 40.000 km, dürfen höchstens 4.000 km privat sein. Das klingt nach viel, ist aber mit einer Urlaubsreise nach Italien und einigen Wochenendfahrten schnell verbraucht. Wer pro Jahr nur 10.000 km fährt, hat über zwei Jahre gerechnet gerade 2.000 private Kilometer übrig.',
              'Geprüft wird nach dem BMF-Schreiben der **gesamte Zeitraum** vom Kauf bis zum Ende des folgenden Wirtschaftsjahres. Ein etwas höherer Anteil im ersten Jahr kann also durch ein rein betriebliches zweites Jahr ausgeglichen werden. Sie sollten das als Sicherheitsnetz betrachten und nicht als Plan.',
            ],
          },
          {
            h: 'Ein Fahrtenbuch, das hält',
            p: [
              'Beginnen Sie am Tag der Übergabe. Notieren Sie für jede betriebliche Fahrt Datum, Kilometerstand am Anfang und Ende, Ziel, Zweck und besuchten Partner. Für private Fahrten reichen die Kilometer. Umwege müssen erkennbar sein. Vergleichen Sie einmal im Monat die Kilometerstände mit Tank- und Werkstattrechnungen. Widersprüche fallen so auf, solange sie sich noch erklären lassen.',
              'Eine nachträglich ausgefüllte Tabelle ist kein ordnungsgemäßes Fahrtenbuch. Auch lose Zettel oder eine frei veränderbare Datei genügen den Anforderungen meist nicht. Eine geeignete App spart Zeit, muss aber ebenfalls zeitnah gepflegt werden.',
            ],
          },
        ],
      },
      {
        h: 'Warum die 1-%-Regel den IAB meist ausschließt',
        p: [
          'Die pauschale 1-%-Regel ist bequem, weil kein Fahrtenbuch nötig ist. Für den IAB ist sie aber riskant. Die Finanzverwaltung geht bei ihrer Anwendung von einer **schädlichen Nutzung** aus, solange keine ergänzenden Belege zweifelsfrei das Gegenteil zeigen. Solche Unterlagen sind nach der Rechtsprechung des Bundesfinanzhofs möglich, in der Praxis aber schwer zu beschaffen, wenn kein Fahrtenbuch geführt wurde.',
          'Die Folge: Der IAB wird im Jahr seiner Bildung rückgängig gemacht, eine Sonderabschreibung entfällt, und es fallen Nachzahlungszinsen an. Wie das abläuft, beschreibt die Seite [Rückgängigmachung des IAB](/iab-rueckgaengigmachung).',
        ],
        sub: [
          {
            h: 'Welche Belege helfen könnten',
            p: [
              'Denkbar sind vollständige Einsatzpläne, Auftragslisten mit Entfernungen, Werkstattdaten oder elektronische Aufzeichnungen. Zusammen müssen sie ein eindeutiges Bild ergeben. Der Hinweis auf einen privaten Zweitwagen ist nützlich, beweist die 90 % aber nicht allein.',
              'Wer mit einem IAB plant, sollte sich deshalb vor dem Kauf entscheiden. Fahrtenbuch und weniger als 10 % private Nutzung passen zusammen. Bequemlichkeit und 1-%-Regel passen zu einem Wagen ohne IAB. Ein Wechsel mitten im Jahr ist für dasselbe Fahrzeug grundsätzlich nicht vorgesehen.',
            ],
          },
        ],
      },
      {
        h: 'Dienstwagen in der GmbH',
        p: [
          'Bei einer GmbH sieht es anders aus. Überlässt die GmbH ihrem Geschäftsführer oder einem Mitarbeiter einen Wagen auch zur privaten Nutzung, ist das bei der GmbH **betriebliche Nutzung**: Die Überlassung ist Teil des Arbeitslohns. Die GmbH kann deshalb einen IAB bilden, auch wenn der Arbeitnehmer den geldwerten Vorteil nach der 1-%-Regel versteuert.',
          'Voraussetzung ist eine klare arbeitsvertragliche Regelung. Nutzt der Gesellschafter-Geschäftsführer den Wagen privat ohne eine solche Vereinbarung, droht eine verdeckte Gewinnausschüttung. Wie sich der IAB je nach Rechtsform auswirkt, erklärt der Artikel [IAB für GmbH, Freiberufler und Einzelunternehmer](/ratgeber/iab-rechtsform-gmbh-freiberufler).',
        ],
        sub: [
          {
            h: 'Wenn der Geschäftsführer zugleich Gesellschafter ist',
            p: [
              'Die private Nutzung sollte ausdrücklich im Anstellungsvertrag stehen. Regeln Sie Umfang, Kostenübernahme und Besteuerung. Wird die Nutzung nur stillschweigend geduldet oder sogar verboten und trotzdem ausgeübt, kann eine verdeckte Gewinnausschüttung vorliegen. Dann ist die Frage nach dem IAB nur eines von mehreren Problemen.',
              'Prüfen Sie außerdem, ob ein teurer Wagen angemessen ist. Nicht jeder Sportwagen, den eine kleine Gesellschaft kauft, wird vollständig anerkannt. Das ist eine Frage des Einzelfalls. Ein sachlicher Grund und ein Vergleich mit ähnlichen Betrieben helfen.',
              'Bei Einzelunternehmern ist es anders: Überlassen sie den Wagen einem fremden Mitarbeiter auch privat, ist das ebenfalls betriebliche Nutzung. Fahren sie selbst privat, zählt jeder Kilometer gegen die Grenze. Bei angestellten Ehepartnern schaut das Finanzamt besonders genau hin, ob Vertrag und Vergütung fremdüblich sind.',
            ],
          },
        ],
      },
      {
        h: 'Leasing, Finanzierung und Gebrauchtwagen',
        p: [
          'Den IAB kann nur bilden, wer das Fahrzeug später **anschafft**, also Eigentümer wird. Beim klassischen Leasing ist das der Leasinggeber. Ein IAB für einen geplanten Leasingwagen wäre ein Versprechen, das sich nicht erfüllen lässt, und wird nach Ablauf der Frist rückgängig gemacht.',
          'Ein finanzierter Kauf ist dagegen kein Problem. Auch beim Mietkauf wird der Käufer in der Regel wirtschaftlicher Eigentümer. Gebrauchtwagen sind ausdrücklich begünstigt. Maßgeblich für die Höhe sind die **Netto-Anschaffungskosten**, sofern Sie zum Vorsteuerabzug berechtigt sind.',
        ],
        sub: [
          {
            h: 'Der Verkauf oder Tausch des alten Wagens',
            p: [
              'Wird der Altwagen in Zahlung gegeben, mindert das nicht die Anschaffungskosten des neuen. Kostet der neue Wagen 50.000 € netto und werden 15.000 € angerechnet, beträgt die Grundlage weiterhin 50.000 €. Der Verkauf des alten Fahrzeugs ist ein eigener Vorgang, bei dem ein Gewinn entstehen kann.',
              'Achten Sie auch beim neuen Wagen auf die Bindung. Wer ihn im Dezember 2026 kauft, sollte ihn mindestens bis zum 31. Dezember 2027 behalten. Ein Totalschaden oder Diebstahl ist nach der Verwaltungsauffassung anders zu beurteilen als ein freiwilliger Verkauf.',
            ],
          },
        ],
      },
      {
        h: 'E-Auto: IAB und Investitionsbooster',
        p: [
          'Für neu angeschaffte, rein elektrische Fahrzeuge gibt es seit dem [Investitionsbooster](/investitionsbooster) eine eigene, sehr hohe Abschreibung im Anschaffungsjahr (Anschaffungen vom 1.7.2025 bis 31.12.2027). Der IAB lässt sich auch für ein E-Auto bilden, die 90-%-Grenze gilt genauso.',
          'Die hohe E-Auto-Abschreibung nach § 7 Abs. 2a EStG ist nur erlaubt, wenn für das Fahrzeug **keine Sonderabschreibung** genommen wird. Wie sie mit der Kürzung durch den IAB zusammenspielt, ist im Einzelfall zu prüfen. Rechnen Sie die Varianten vor dem Kauf mit Ihrem Steuerberater durch. Wie IAB und Sonderabschreibung bei anderen Wirtschaftsgütern zusammenwirken, zeigt [IAB und Sonderabschreibung: Beispiel](/iab-und-sonderabschreibung).',
        ],
        sub: [
          {
            h: 'Zwei Wege im Vergleich',
            p: [
              'Nehmen wir ein Elektroauto für **60.000 € netto**, das sicher zu mindestens 90 % betrieblich genutzt wird und im Januar 2026 gekauft wird.',
              '**Weg 1:** Im Vorjahr werden 30.000 € IAB abgezogen. 2026 folgen nach der Kürzung 12.000 € Sonderabschreibung und 9.000 € degressive Abschreibung. Zusammen sind das 51.000 €, davon 30.000 € bereits ein Jahr früher.',
              '**Weg 2:** Es gibt keinen IAB. 2026 werden 75 % abgezogen, also 45.000 €. Der Rest verteilt sich auf fünf Jahre. Ein Fahrtenbuch zum Nachweis der 90 % ist dafür nicht nötig.',
              'Der Unterschied im ersten Schritt ist kleiner, als man erwartet. Für ein gemischt genutztes Auto ist der zweite Weg meistens einfacher. Haben Sie dagegen bereits einen IAB offen und nur wenige private Kilometer, spricht mehr für den ersten.',
            ],
          },
        ],
      },
      {
        h: 'Rechenbeispiel: Firmenwagen mit IAB',
        p: [
          'Ein Einzelunternehmer plant 2026 einen Firmenwagen für **60.000 € netto** und bildet für 2025 einen IAB von **30.000 €**. Er führt ein Fahrtenbuch, der Privatanteil liegt bei 6 %. Im Januar 2026 kauft er das Fahrzeug.',
        ],
        list: [
          '**2025:** Der IAB mindert den Gewinn um 30.000 €.',
          '**2026, Kürzung:** Der IAB wird hinzugerechnet, die Anschaffungskosten werden um 30.000 € gekürzt. Abschreibungsbasis: 30.000 €.',
          '**2026, Sonderabschreibung:** 40 % von 30.000 € = 12.000 €.',
          '**2026, reguläre AfA:** Bei sechs Jahren Nutzungsdauer degressiv 30 % = 9.000 € (linear wären es 5.000 €).',
        ],
        after: [
          'Bis Ende 2026 sind damit **51.000 € der 60.000 €** steuerlich wirksam, 30.000 € davon schon ein Jahr vor dem Kauf. Liegt der Privatanteil über den gesamten Zeitraum 2026 und 2027 bei mehr als 10 %, fällt diese Rechnung rückwirkend weg. Ihre eigenen Zahlen rechnen Sie im [AfA-Rechner](/afa-rechner) durch.',
          'Das Beispiel funktioniert nur, weil der geringe Privatanteil von Anfang an dokumentiert ist. Die privaten 6 % sind trotzdem als Entnahme zu versteuern. Auch das gehört in die Rechnung.',
        ],
      },
      {
        h: 'Was passiert, wenn die 90 % nicht erreicht werden',
        p: [
          'Stellt sich am Ende heraus, dass 18 % der Fahrten privat waren, werden die Vorteile zurückgenommen. Im Beispiel oben entfällt der IAB von 30.000 € im Jahr 2025. Auch Kürzung und Sonderabschreibung werden korrigiert. Das Fahrzeug bleibt dabei Betriebsvermögen. Es wird dann ganz normal über sechs Jahre oder degressiv von den vollen Anschaffungskosten abgeschrieben.',
          'Für 2025 entsteht eine Nachzahlung. Bei einem zu versteuernden Einkommen von 90.000 € und 30.000 € IAB liegt sie bei rund 13.300 € (ledig, mit Soli, ohne Kirchensteuer). Die Zinsen beginnen für dieses Jahr am 1. April 2027. Gleichzeitig kann die Steuer für 2026 und die Folgejahre niedriger werden, weil die normale Abschreibung auf einer höheren Grundlage läuft. Ein Teil gleicht sich also über die Zeit wieder aus.',
          'Prüfen Sie in dieser Situation zuerst, ob der IAB noch für etwas anderes verwendet werden kann. Ist die Frist nicht abgelaufen, kommt eine Ersatzinvestition in Betracht, zum Beispiel Geräte, Werkstattausstattung oder [Ladeinfrastruktur](/ladeinfrastruktur-iab) am Betrieb. Sprechen Sie das an, bevor die Korrektur erklärt wird.',
        ],
      },
      {
        h: 'Fahrräder, Wohnmobile und andere Sonderfälle',
        p: [
          '**E-Bikes und Lastenräder** sind bewegliche Güter und können begünstigt sein. Auch hier gilt die Nutzungspflicht. Ein Lastenrad für Auslieferungen ist unkompliziert. Ein Rad, mit dem der Inhaber am Wochenende Touren fährt, ist es nicht. Wird ein Rad einem Arbeitnehmer überlassen, gelten die Grundsätze zur Überlassung von Fahrzeugen entsprechend.',
          '**Wohnmobile** werden oft als Vermietobjekt gekauft. Die Vermietung ist grundsätzlich begünstigt. Eine eigene Urlaubsfahrt in der Bindungszeit kann dagegen zum Problem werden. Außerdem schaut das Finanzamt, ob ernsthaft vermietet wird und auf Dauer ein Gewinn zu erwarten ist. Anzeigen, Kalender, Verträge und Abrechnungen sollten lückenlos sein.',
          '**Oldtimer** sind schwierig. Manche verlieren kaum an Wert oder dienen erkennbar einem Hobby. Für einen Hochzeitsfahrdienst kann ein altes Auto Betriebsvermögen sein, für eine Steuerkanzlei ist das nur schwer zu begründen.',
          '**Motorräder** teilen das Schicksal des Pkw: Technisch beweglich, aber mit hohem Risiko privater Nutzung. Ein Kurierdienst kann das gut belegen. Wer bei schönem Wetter gelegentlich zu Kunden fährt, sollte lieber ein anderes Gut für den IAB wählen.',
        ],
      },
      {
        h: 'Entscheidungshilfe: Passt der IAB zu Ihrem Wagen?',
        p: [
          '**Ja, wahrscheinlich,** wenn Sie privat ein anderes Auto haben, überwiegend zu Kunden fahren und ein Fahrtenbuch nicht als Strafe empfinden. Auch ein Wagen, den ausschließlich Mitarbeiter nutzen, ist geeignet.',
          '**Vielleicht,** wenn der Wagen hauptsächlich zwischen Wohnung und Betrieb fährt. Diese Kilometer zählen beim IAB als betrieblich. Kommen aber Einkäufe, Sport und Familienbesuche hinzu, wird es eng. Führen Sie mit Ihrem jetzigen Auto drei Monate probeweise ein Fahrtenbuch. Danach wissen Sie, wie viel Sie wirklich privat fahren.',
          '**Eher nein,** wenn es das einzige Auto der Familie ist. In diesem Fall sollten Sie den IAB für ein anderes Gut verwenden und den Wagen ohne diesen Druck kaufen. Die Abschreibung über sechs Jahre bleibt Ihnen trotzdem.',
          '**Nein,** wenn Sie leasen oder den Wagen nach wenigen Monaten wieder verkaufen möchten. Eine Anschaffung und die Bindung bis zum Ende des Folgejahres sind unverzichtbar.',
          'Bedenken Sie auch die laufenden Kosten. Ein teurer Wagen verursacht Versicherung, Wartung und Wertverlust. Die steuerliche Wirkung deckt nur einen Teil davon. Wer 60.000 € ausgibt, obwohl ein Fahrzeug für 35.000 € genügt, hat am Ende trotz IAB weniger Geld.',
          'Wenn Sie nach diesem Abschnitt noch schwanken, ist das meist ein Zeichen für ein anderes Gut. Ein IAB lässt sich leicht auf Werkzeuge, Geräte oder Einrichtung verteilen. Ein Auto, das den Alltag der ganzen Familie trägt, lässt sich dagegen kaum in ein Fahrtenbuch pressen.',
        ],
        sub: [
          {
            h: 'Wenn mehrere Fahrzeuge im Betrieb sind',
            p: [
              'In einem Betrieb mit drei Autos können Sie das geeignetste auswählen. Der Transporter der Montagetruppe eignet sich meist besser als der Wagen des Inhabers. Es muss nicht das teuerste Fahrzeug sein. Wichtig ist, dass der Nachweis gelingt. Ordnen Sie Fahrtenbuch, Rechnung und Versicherung eindeutig dem einzelnen Kennzeichen zu.',
              'Tauschen Mitarbeiter ihre Fahrzeuge regelmäßig, sollte auch das festgehalten werden. Private Fahrten eines Mitarbeiters sind bei einer vereinbarten Überlassung für den Arbeitgeber betrieblich. Private Fahrten des Inhabers mit demselben Wagen sind es nicht. Trennen Sie beides klar.',
              'Für alle Sonderfälle gilt derselbe Rat: Klären Sie die Nutzung vor dem Kauf und halten Sie sie vom ersten Kilometer an fest. Nachträgliche Erklärungen überzeugen selten.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Kann ich einen IAB für einen Pkw bilden, den ich auch privat fahre?',
        a: 'Ja, aber nur wenn die private Nutzung im Jahr der Anschaffung und im Folgejahr höchstens 10 % beträgt. Das müssen Sie in der Regel mit einem ordnungsgemäßen Fahrtenbuch nachweisen.',
      },
      {
        q: 'Geht der IAB zusammen mit der 1-%-Regel?',
        a: 'Meist nicht. Ohne ergänzende Belege, die eine betriebliche Nutzung von mindestens 90 % zweifelsfrei zeigen, geht die Finanzverwaltung von einer schädlichen Nutzung aus. Der IAB wird dann rückgängig gemacht. Anders ist es bei einer GmbH, die den Wagen einem Arbeitnehmer überlässt.',
      },
      {
        q: 'Gibt es den IAB auch für ein Leasingfahrzeug?',
        a: 'Nein. Der IAB setzt eine Anschaffung voraus. Beim Leasing bleibt der Leasinggeber Eigentümer. Ein finanzierter Kauf oder Mietkauf ist dagegen möglich.',
      },
      {
        q: 'Gilt der IAB auch für Gebrauchtwagen?',
        a: 'Ja. Der Investitionsabzugsbetrag gilt für neue und gebrauchte bewegliche Wirtschaftsgüter. Maßgeblich sind die Netto-Anschaffungskosten.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 6 Abs. 1 Nr. 4 EStG', url: 'https://www.gesetze-im-internet.de/estg/__6.html' },
      { label: '§ 7 Abs. 2a EStG', url: 'https://www.gesetze-im-internet.de/estg/__7.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Cluster „buchen“: iab auflösen bei anschaffung buchen · auflösung iab bei anschaffung beispiel ·
  // investitionsabzugsbetrag buchen · iab buchung skr03/skr04. Abgrenzung: /iab-aufloesen covers lapsing without
  // investment (costs) and keeps one paragraph „Auflösung bei Anschaffung“ with a link here.
  {
    slug: 'iab-buchen',
    path: '/iab-buchen',
    title: 'IAB buchen: Auflösung bei Anschaffung mit Buchungssätzen',
    seoTitle: 'IAB buchen bei Anschaffung: Beispiel mit SKR03/SKR04',
    description:
      'Investitionsabzugsbetrag buchen: außerbilanzielle Bildung, Hinzurechnung und Kürzung bei Anschaffung. Mit Buchungsbeispiel für SKR03 und SKR04.',
    teaser: 'Was bei der Anschaffung gebucht wird und was nicht: Hinzurechnung, Kürzung und Sonder-AfA mit SKR03/SKR04-Beispiel.',
    icon: '📒',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'mietcontainer-iab'],
    related: ['iab-und-sonderabschreibung', 'investitionsabzugsbetrag-beispiel', 'iab-rueckgaengigmachung', '7g-estg'],
    intro:
      'Beim Investitionsabzugsbetrag wird weniger gebucht, als viele denken. Die Bildung des IAB und seine Hinzurechnung laufen **außerhalb der Buchführung**. Gebucht werden erst die Anschaffung, die Kürzung der Anschaffungskosten und die Abschreibungen. Diese Seite zeigt, was im Jahr der Anschaffung passiert, und gibt ein vollständiges Buchungsbeispiel für SKR03 und SKR04.',
    updated: 'Dezember 2026',
    keyFacts: [
      '**Bildung und Hinzurechnung** des IAB werden nicht gebucht.',
      'Gebucht werden **Anschaffung, Kürzung, Sonderabschreibung und AfA**.',
      'Hinzurechnung und Kürzung **gleichen sich aus**, wenn beide gleich hoch sind.',
      'Führen Sie eine **Nebenliste** mit Jahr, Betrag und Fristende.',
    ],
    sections: [
      {
        h: 'Was gebucht wird und was nicht',
        p: ['Ein IAB durchläuft drei Stationen. Nur die letzte berührt die Buchhaltung:'],
        table: {
          head: ['Vorgang', 'Wann', 'Wie erfasst'],
          rows: [
            ['Bildung des IAB', 'Jahr vor der Investition', 'Außerbilanziell: in der Steuererklärung bzw. Anlage EÜR, keine Buchung'],
            ['Hinzurechnung', 'Jahr der Anschaffung', 'Außerbilanziell: Gewinnerhöhung in der Steuererklärung, keine Buchung'],
            ['Kürzung der Anschaffungskosten', 'Jahr der Anschaffung', 'Gebucht: Aufwand an Anlagekonto'],
            ['Sonderabschreibung und AfA', 'Ab Anschaffung', 'Gebucht: Aufwand an Anlagekonto'],
          ],
        },
        after: [
          'Die Angaben zum IAB werden nach amtlichem Datensatz elektronisch übermittelt, bei Bilanzierern mit der E-Bilanz bzw. Steuererklärung, bei Einnahmen-Überschuss-Rechnern mit der Anlage EÜR.',
        ],
        sub: [
          {
            h: 'Warum der Abzug nicht in die Bücher gehört',
            p: [
              'Im Jahr der Bildung ist noch nichts gekauft. Es gibt weder eine Rechnung noch einen Vermögensgegenstand. Der Abzug ist eine rein steuerliche Vergünstigung. Deshalb verändert er die Handelsbilanz nicht, und auch das Bankkonto bleibt unberührt. Nur die spätere Steuerzahlung fällt niedriger aus.',
              'Für die Auswertung am Monatsende bedeutet das: Ihr betriebswirtschaftlicher Gewinn sieht genauso aus wie vorher. Wer sich nur daran orientiert, sieht die Steuerentlastung nicht. Umgekehrt erkennt man dort später auch die Hinzurechnung nicht. Planen Sie Steuern deshalb mit einer getrennten Rechnung.',
              'Bei Kapitalgesellschaften stellt sich zusätzlich die Frage nach latenten Steuern in der Handelsbilanz. Kleine Gesellschaften sind davon teilweise befreit. Ob und wie das in Ihrem Abschluss zu behandeln ist, entscheidet die Kanzlei.',
            ],
          },
        ],
      },
      {
        h: 'Die Auflösung bei Anschaffung in drei Schritten',
        p: ['Umgangssprachlich heißt es „der IAB wird bei Anschaffung aufgelöst“. Gesetzlich sind es zwei getrennte Wahlrechte aus [§ 7g Abs. 2 EStG](/7g-estg):'],
        list: [
          '**Hinzurechnung:** Der IAB wird dem Gewinn des Anschaffungsjahres hinzugerechnet, höchstens 50 % der tatsächlichen Anschaffungskosten. Seit 2016 ist das ein Wahlrecht: Sie können einen IAB auch für eine spätere Investition innerhalb der Frist aufheben.',
          '**Kürzung:** Gleichzeitig dürfen Sie die Anschaffungskosten um den hinzugerechneten Betrag, höchstens 50 %, gewinnmindernd kürzen. Hinzurechnung und Kürzung heben sich dann auf.',
          '**Abschreibung:** AfA und eine mögliche [Sonderabschreibung von 40 %](/sonderabschreibung-7g) laufen von den gekürzten Anschaffungskosten.',
        ],
        after: [
          'Ohne Kürzung würde die Hinzurechnung den Gewinn im Anschaffungsjahr voll erhöhen. Deshalb wird in der Praxis fast immer beides zusammen gewählt.',
        ],
        sub: [
          {
            h: 'Muss die volle Hinzurechnung gewählt werden?',
            p: [
              'Nein. Sie können auch einen Teil hinzurechnen und den Rest für eine andere Anschaffung aufheben. Hat ein Betrieb 40.000 € offen und kauft für 80.000 €, darf er zum Beispiel nur 25.000 € verwenden. Die übrigen 15.000 € bleiben bis zum Ende ihrer Frist verfügbar.',
              'Das ist nützlich, wenn kurz darauf ein weiteres Gut angeschafft wird. Es birgt aber ein Risiko: Kommt die zweite Investition nicht, wird der Rest rückgängig gemacht. Eine sichere Verwendung heute ist deshalb meist besser als eine ungewisse morgen.',
              'Die **Kürzung** darf nicht höher sein als die Hinzurechnung. Verzichtet man auf sie, steigt der Gewinn des Kaufjahres. Dafür bleibt eine höhere Grundlage für die Abschreibung. Das kann in einem schwachen Jahr einmal sinnvoll sein, ist aber die Ausnahme.',
            ],
          },
        ],
      },
      {
        h: 'Buchungsbeispiel mit SKR03 und SKR04',
        p: [
          'Ein Betrieb hat für 2024 einen IAB von **40.000 €** gebildet. Im März 2026 kauft er eine Maschine für **80.000 € netto** (Nutzungsdauer zehn Jahre) und wählt Kürzung, Sonderabschreibung und degressive AfA.',
        ],
        table: {
          head: ['Vorgang', 'Betrag', 'SKR03', 'SKR04'],
          rows: [
            ['Anschaffung der Maschine', '80.000 €', '0210 Maschinen an 1200 Bank', '0440 Maschinen an 1800 Bank'],
            ['Kürzung nach § 7g Abs. 2', '40.000 €', '4853 an 0210', '6243 an 0440'],
            ['Sonderabschreibung 40 % von 40.000 €', '16.000 €', '4851 an 0210', '6241 an 0440'],
            ['AfA degressiv 30 %, 10 von 12 Monaten', '10.000 €', '4830 an 0210', '6220 an 0440'],
            ['Hinzurechnung des IAB', '40.000 €', 'keine Buchung', 'keine Buchung'],
          ],
          note: 'Kontonummern nach DATEV-Standardkontenrahmen (Kfz haben eigene Konten, z. B. 4854/6244 für die Kürzung). Vorsteuer weggelassen. Kontenbezeichnungen ändern sich gelegentlich: Gleichen Sie sie mit Ihrem Kontenrahmen ab.',
        },
        after: [
          'Ergebnis Ende 2026: Die Maschine steht mit **14.000 €** in der Bilanz (80.000 − 40.000 − 16.000 − 10.000). Im Gewinn 2026 wirken +40.000 € Hinzurechnung und −66.000 € Aufwand, zusammen also **−26.000 €**. Die übrigen 40.000 € haben den Gewinn schon 2024 über den IAB gemindert.',
        ],
        sub: [
          {
            h: 'Die Buchungen in Worten',
            p: [
              '**Im März** kommt die Rechnung. Das Konto für Maschinen nimmt um 80.000 € zu, das Bankkonto nimmt ab. Die Umsatzsteuer wird getrennt als Vorsteuer erfasst und hat mit dem IAB nichts zu tun.',
              '**Am Jahresende** wird zuerst die Kürzung gebucht. Der Aufwand steigt um 40.000 €, der Buchwert sinkt auf 40.000 €. Danach folgt die Sonderabschreibung mit 16.000 €. Die degressive Abschreibung beträgt 30 % von 40.000 €, also 12.000 € für ein volles Jahr. Weil die Maschine im März kam, zählen zehn Monate und damit 10.000 €.',
              '**Außerhalb der Bücher** wird der IAB von 40.000 € hinzugerechnet. In der Steuererklärung steht dabei, dass er aus dem Jahr 2024 stammt. Ohne diese Angabe lässt sich der offene Betrag nicht eindeutig zuordnen.',
            ],
          },
          {
            h: 'Wie es in den Folgejahren weitergeht',
            p: [
              'Ende 2026 stehen noch 14.000 € in den Büchern. 2027 sind 30 % davon abzuschreiben, also 4.200 €. 2028 folgen 2.940 €, 2029 noch 2.058 €. Später wird zur linearen Methode gewechselt, sobald sie einen höheren Betrag ergibt. Die niedrigen Werte sind kein Buchungsfehler, sondern die Kehrseite des frühen Abzugs.',
            ],
          },
        ],
      },
      {
        h: 'Beispiel für geringwertige Wirtschaftsgüter',
        p: [
          'Ein Büro kauft fünf Schreibtische für jeweils **1.200 € netto** und hat noch einen IAB von 3.000 € offen. Für jeden Tisch werden 600 € hinzugerechnet. Nach der Kürzung hat ein Tisch noch Kosten von 600 €. Damit liegt er unter der Grenze von 800 € und kann als geringwertiges Wirtschaftsgut sofort vollständig abgezogen werden.',
        ],
        table: {
          head: ['Schritt', 'Je Tisch', 'Fünf Tische'],
          rows: [
            ['Anschaffung netto', '1.200 €', '6.000 €'],
            ['Hinzurechnung außerhalb der Bücher', '+ 600 €', '+ 3.000 €'],
            ['Kürzung der Anschaffungskosten', '− 600 €', '− 3.000 €'],
            ['Sofortabzug des Restes', '− 600 €', '− 3.000 €'],
            ['Wirkung auf den Gewinn im Kaufjahr', '− 600 €', '− 3.000 €'],
          ],
          note: 'Vereinfachtes Beispiel ohne Umsatzsteuer. Der IAB hat den Gewinn bereits im Bildungsjahr um 3.000 € gemindert.',
        },
        after: [
          'Ohne IAB müssten die Tische über 13 Jahre abgeschrieben werden, sofern kein Sammelposten gebildet wird. Durch die Kürzung sind am Ende des Kaufjahres alle 6.000 € steuerlich berücksichtigt. Der Fall zeigt, dass sich auch kleine Reste eines IAB gut verwenden lassen.',
          'Achten Sie darauf, dass jedes Gut für sich nutzbar ist. Ein Schreibtisch erfüllt das. Eine Tischplatte ohne Gestell erfüllt es nicht. Und für alle fünf Tische gilt weiterhin die Bindung bis zum Ende des Folgejahres.',
        ],
      },
      {
        h: 'Einnahmen-Überschuss-Rechnung',
        p: [
          'Wer seinen Gewinn per EÜR ermittelt, bucht nicht nach Konten im engeren Sinn, die Logik ist aber dieselbe. Die Bildung und die Hinzurechnung des IAB tragen Sie in den dafür vorgesehenen Zeilen der **Anlage EÜR** ein. Die Kürzung der Anschaffungskosten, die Sonderabschreibung und die AfA erscheinen als Betriebsausgaben, das Wirtschaftsgut im Anlageverzeichnis mit den gekürzten Kosten.',
        ],
        sub: [
          {
            h: 'Die Anlage EÜR sorgfältig ausfüllen',
            p: [
              'Prüfen Sie nach dem Ausfüllen drei Stellen. Steht die Hinzurechnung mit dem richtigen Abzugsjahr im Formular? Ist die Kürzung als Betriebsausgabe enthalten? Und zeigt das Anlagenverzeichnis den gekürzten Wert? Fehlt eine dieser Angaben, stimmt der Gewinn nicht.',
              'Formulare und Zeilennummern ändern sich regelmäßig. Orientieren Sie sich deshalb an der Bezeichnung und nicht an einer Zeilennummer aus dem Vorjahr. Viele Steuerprogramme fragen den IAB ab, übertragen aber keine alten Beträge, wenn im Vorjahr ein anderes Programm benutzt wurde. Vergleichen Sie die Werte mit der letzten übermittelten Erklärung.',
            ],
          },
        ],
      },
      {
        h: 'Wenn Anschaffung und IAB nicht zusammenpassen',
        p: ['Selten passt die Investition genau auf den gebildeten Betrag. Drei Fälle:'],
        list: [
          '**Investition teurer als geplant:** Hinzugerechnet werden kann höchstens der vorhandene IAB. Für den Rest bleibt es bei der normalen Abschreibung, die Sonder-AfA gibt es trotzdem.',
          '**Investition günstiger als geplant:** Hinzugerechnet werden höchstens 50 % der tatsächlichen Kosten. Der Rest des IAB bleibt offen und kann für ein weiteres Wirtschaftsgut innerhalb der Frist genutzt werden. Sonst wird er nach Fristende rückgängig gemacht.',
          '**Gar keine Investition:** Der IAB wird im Jahr der Bildung rückgängig gemacht. Wie das abläuft, beschreibt [Rückgängigmachung des IAB](/iab-rueckgaengigmachung), was es kostet, rechnet [IAB auflösen](/iab-aufloesen) aus.',
        ],
        sub: [
          {
            h: 'Mehrere Güter, ein IAB',
            p: [
              'Aus einem IAB von 50.000 € können mehrere Käufe bedient werden. Kauft der Betrieb eine Maschine für 60.000 € und später Werkzeuge für 40.000 €, werden zunächst höchstens 30.000 € und danach höchstens 20.000 € hinzugerechnet. Jede Kürzung wird beim jeweiligen Gut gebucht. Erst wenn beide Schritte erledigt sind, ist der IAB verbraucht.',
              'Umgekehrt können mehrere Abzugsjahre für ein einzelnes Gut verwendet werden. Auch dann gilt die Obergrenze von 50 % der Anschaffungskosten. In der Erklärung wird jeder Betrag mit seinem Jahr angegeben.',
            ],
          },
        ],
      },
      {
        h: 'Buchen, wenn der IAB rückgängig gemacht wird',
        p: [
          'Bleibt die Investition aus, ist in der laufenden Buchführung zunächst nichts zu korrigieren. Der Abzug stand nie in den Büchern. Geändert wird die steuerliche Gewinnermittlung des Ursprungsjahres, und danach kommt ein neuer Bescheid.',
          'Die Nachzahlung selbst muss allerdings verbucht werden. Beim Einzelunternehmer ist die Einkommensteuer privat und gehört bei Zahlung vom Betriebskonto zu den Entnahmen. Bei der GmbH sind Körperschaftsteuer und Gewerbesteuer Aufwand der Gesellschaft, der den steuerlichen Gewinn nicht mindern darf. Auch Nachzahlungszinsen auf diese Steuern sind regelmäßig nicht abziehbar.',
          'Wurde bereits investiert und später gegen die Nutzungspflicht verstoßen, ist mehr zu tun. Dann müssen Kürzung und Sonderabschreibung zurückgenommen und die normale Abschreibung neu berechnet werden. Die Korrektur beginnt im Jahr der Anschaffung und zieht sich durch alle folgenden Jahre. Das ist keine Aufgabe für eine schnelle Buchung am Abend. Den Ablauf gegenüber dem Finanzamt beschreibt der Artikel zur [Rückgängigmachung](/iab-rueckgaengigmachung).',
        ],
      },
      {
        h: 'Eine Liste, die jedes Jahr Zeit spart',
        p: [
          'Weil der IAB nicht auf einem normalen Konto steht, braucht er ein eigenes Gedächtnis. Eine einfache Tabelle genügt. Schreiben Sie in jede Zeile das Abzugsjahr, den ursprünglichen Betrag, den bereits verwendeten Teil, das zugehörige Gut, den Rest und das Ende der Frist.',
          'Aktualisieren Sie die Liste mit jedem Jahresabschluss. Beim Wechsel der Steuerkanzlei gehört sie zu den ersten Unterlagen, die Sie übergeben. Offene Beträge werden gerade in dieser Situation leicht übersehen, weil sie in der Bilanz nicht auftauchen.',
          'Ergänzen Sie auch die Bindung jedes gekauften Guts. Dann weiß die Buchhaltung, dass die Maschine vor einem bestimmten Datum nicht verkauft werden sollte. Wer einen Verkauf erst bucht, wenn der Käufer schon bezahlt hat, kann nur noch den Schaden berechnen.',
          'Eine Kopie für den Geschäftsführer ist sinnvoll. Er entscheidet über Käufe und Verkäufe, nicht die Buchhaltung. Wenn beide dieselbe Übersicht haben, passieren die meisten Fehler gar nicht erst.',
        ],
        sub: [
          {
            h: 'So könnte eine Zeile aussehen',
            p: [
              'Ein vollständiger Eintrag lautet zum Beispiel: Abzugsjahr 2024, gebildet 40.000 €, verwendet 25.000 € für Maschine A im März 2026, Rest 15.000 €, Fristende 31.12.2027, Bindung von Maschine A bis 31.12.2027. Mehr braucht es nicht. Wird später Werkzeug gekauft, kommt eine zweite Verwendung hinzu.',
              'Führen Sie alte, vollständig verwendete Beträge noch einige Jahre weiter. Bei einer Betriebsprüfung lässt sich damit schnell erklären, welcher Kauf zu welchem Abzug gehört. Verlinken Sie in der Datei die Rechnung und das Übergabeprotokoll, dann findet auch eine Vertretung alles wieder.',
            ],
          },
        ],
      },
      {
        h: 'Zeitplan für den Jahresabschluss',
        p: [
          'Im Oktober lohnt ein erster Abgleich. Die Buchhaltung meldet alle neuen Anlagegüter, die Geschäftsführung nennt geplante Käufe. Zusammen wird geprüft, ob ein IAB zum Jahresende ausläuft. So bleibt noch Zeit, eine Lücke zu schließen.',
          'Im Januar werden Lieferscheine und Rechnungen vervollständigt. Güter, die zwar bezahlt, aber noch nicht geliefert wurden, gehören nicht in die fertigen Anlagen. Sie werden zunächst als Anzahlung behandelt. Für die Hinzurechnung des IAB ist das entscheidend, weil die Anschaffung noch fehlt.',
          'Beim Abschluss legen Inhaber und Kanzlei die Wahlrechte fest. Wie viel IAB wird verwendet? Wird vollständig gekürzt? Wie viel Sonderabschreibung passt zum Ergebnis? Welche Methode gilt für die normale AfA? Halten Sie die Entscheidung kurz schriftlich fest. Im nächsten Jahr fragt sich sonst jeder, warum nur die Hälfte genutzt wurde.',
          'Nach der Übermittlung vergleichen Sie den Steuerbescheid mit der Erklärung. Stimmen Gewinn, Hinzurechnung und offene Beträge? Abweichungen sollten innerhalb der Einspruchsfrist geklärt werden. Erst danach ist das Thema für dieses Jahr wirklich erledigt.',
        ],
      },
      {
        h: 'Die häufigsten Buchungsfehler',
        p: [
          '**Der IAB wird als Rückstellung gebucht.** Dafür gibt es keine Grundlage. Er ist weder Schuld noch Rücklage in der Bilanz.',
          '**Die Hinzurechnung fehlt.** Dann ist der Gewinn zu niedrig. Wird das erst bemerkt, wenn der Bescheid nicht mehr änderbar ist, droht die Rückgängigmachung des gesamten Betrags.',
          '**Die Abschreibung läuft von den vollen Kosten weiter.** Nach der Kürzung zählt nur der niedrigere Wert.',
          '**Die Sonderabschreibung wird nach Monaten gekürzt.** Nur die normale Abschreibung wird zeitanteilig berechnet.',
          '**Brutto statt netto.** Abziehbare Vorsteuer gehört nicht zu den Anschaffungskosten. Bei Kleinunternehmern oder Ärzten ohne Vorsteuerabzug kann das anders sein.',
          '**Das falsche Konto.** Unterschiedliche Konten für Fahrzeuge und andere Güter sind kein Zufall. Sie erleichtern die Zuordnung in der Erklärung. Ein falsches Konto verändert zwar nicht immer den Gewinn, führt aber zu Rückfragen.',
        ],
      },
      {
        h: 'Wer bucht, wer entscheidet, wer prüft',
        p: [
          'In kleinen Betrieben liegt oft alles bei einer Person. Das ist praktisch, birgt aber das Risiko, dass niemand einen Irrtum bemerkt. Trennen Sie wenigstens gedanklich drei Rollen. Die Buchhaltung erfasst, was geschehen ist. Der Unternehmer entscheidet, wann investiert wird. Die steuerliche Beratung prüft, welche Wahlrechte sinnvoll sind.',
          'Wenn Sie selbst buchen, machen Sie nach der Kürzung eine einfache Probe. Anschaffungskosten minus Kürzung, minus Sonderabschreibung, minus normale AfA muss genau den Buchwert am Jahresende ergeben. Im Beispiel mit der Maschine sind das 80.000 − 40.000 − 16.000 − 10.000 = 14.000 €. Geht diese Rechnung nicht auf, suchen Sie zuerst nach einem falschen Monat oder einem doppelten Beleg.',
          'Die zweite Probe betrifft den gesamten Zeitraum. Addieren Sie IAB und alle späteren Aufwendungen. Ziehen Sie die Hinzurechnung wieder ab. Am Ende der Nutzungsdauer müssen genau die Anschaffungskosten übrig bleiben. Kommt mehr heraus, wurde etwas doppelt abgezogen. Kommt weniger heraus, verschenken Sie Abschreibung. Für eine schnelle Kontrolle eignet sich der [AfA-Rechner](/afa-rechner).',
          'Bei mehreren Anlagen hilft eine dritte Kontrolle. Die Summe aller Buchwerte im Anlagenverzeichnis muss mit den Anlagekonten übereinstimmen. Weicht sie ab, wurde eine Kürzung vielleicht nur im Verzeichnis oder nur auf dem Konto erfasst. Suchen Sie den Unterschied gleich im Jahresabschluss. Im nächsten Jahr baut die Abschreibung auf dem falschen Wert auf, und der Fehler wird mit jeder Buchung schwerer zu finden.',
          'Drucken Sie die fertige Rechnung als eine Seite aus und legen Sie sie zur Anlagenakte. Darauf stehen Kaufpreis, verwendeter IAB mit Jahr, Kürzung, Sonderabschreibung, Methode und Restwert. Wer später prüft, versteht den Vorgang ohne Rückfrage.',
          'Nehmen Sie sich für diese Kontrollen einen festen Termin im Frühjahr. Dann sind die Vorgänge des Vorjahres noch frisch im Kopf.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wird der Investitionsabzugsbetrag gebucht?',
        a: 'Nein. Die Bildung und die Hinzurechnung des IAB laufen außerhalb der Buchführung über die Steuererklärung bzw. die Anlage EÜR. Gebucht werden die Anschaffung, die Kürzung der Anschaffungskosten und die Abschreibungen.',
      },
      {
        q: 'Auf welches Konto bucht man die Kürzung nach § 7g Abs. 2?',
        a: 'Im DATEV-Standardkontenrahmen SKR03 auf 4853, im SKR04 auf 6243, jeweils gegen das Anlagekonto. Für Kfz gibt es eigene Konten. Prüfen Sie die Bezeichnungen in Ihrem aktuellen Kontenrahmen.',
      },
      {
        q: 'Muss ich den IAB bei Anschaffung hinzurechnen?',
        a: 'Nein, seit 2016 ist die Hinzurechnung ein Wahlrecht. Sie können den IAB auch für eine andere Investition innerhalb der Frist verwenden. Wird er bis Fristende nicht hinzugerechnet, wird er rückgängig gemacht.',
      },
      {
        q: 'Wo trage ich den IAB in der Anlage EÜR ein?',
        a: 'In den Zeilen für Investitionsabzugsbeträge, getrennt nach Abzug und Hinzurechnung. Bei der Hinzurechnung ist das Abzugsjahr anzugeben. Die Zeilennummern ändern sich, orientieren Sie sich deshalb an der Bezeichnung.',
      },
      {
        q: 'Kann ein Gut durch die Kürzung zum GWG werden?',
        a: 'Ja. Sinkt der Wert durch die Kürzung auf höchstens 800 € netto, ist bei einem selbstständig nutzbaren Gut der Sofortabzug möglich.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 6 Abs. 2 EStG', url: 'https://www.gesetze-im-internet.de/estg/__6.html' },
      { label: '§ 5b EStG (E-Bilanz)', url: 'https://www.gesetze-im-internet.de/estg/__5b.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Cluster „Rückgängigmachung“: rückgängigmachung iab mitteilung finanzamt · iab rückgängig machen ·
  // rückgängigmachung investitionsabzugsbetrag · musterschreiben. Owns the PROCEDURE (who reports what, when, which
  // notice changes). Abgrenzung: /iab-aufloesen owns the COST („iab auflösen“, calculator) and links here.
  {
    slug: 'iab-rueckgaengigmachung',
    path: '/iab-rueckgaengigmachung',
    title: 'Rückgängigmachung des IAB: Ablauf und Mitteilung an das Finanzamt',
    seoTitle: 'IAB Rückgängigmachung: Mitteilung ans Finanzamt + Muster',
    description:
      'Rückgängigmachung des IAB nach § 7g Abs. 3 und 4 EStG: wann sie nötig ist, wie Sie das Finanzamt informieren, welcher Bescheid sich ändert. Mit Muster.',
    teaser: 'Wann der IAB rückgängig gemacht wird, wer was dem Finanzamt mitteilt und ein Musterschreiben zum Anpassen.',
    icon: '↩️',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'tiny-house-iab'],
    related: ['iab-frist', 'iab-buchen', '7g-estg', 'iab-checkliste-jahresende'],
    intro:
      'Ein Investitionsabzugsbetrag wird rückgängig gemacht, wenn die versprochene Investition ausbleibt oder das Wirtschaftsgut nicht wie vorgeschrieben genutzt wird. Dann ändert das Finanzamt den Steuerbescheid des Jahres, in dem der IAB gebildet wurde, auch wenn dieser längst bestandskräftig ist. Hier geht es um den Ablauf: wann die Rückgängigmachung fällig ist, wie das Finanzamt davon erfährt und was Sie ihm mitteilen. Was das in Euro kostet, rechnet die Seite [IAB auflösen](/iab-aufloesen) aus.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Geändert wird immer das **Jahr der Bildung**, auch wenn der Bescheid längst bestandskräftig ist.',
      'Sie können **alles oder nur einen Teil** zurücknehmen, auch vor Ablauf der Frist.',
      'Auf die Nachzahlung fallen **0,15 % Zinsen pro vollem Monat** an.',
      'Vor der Mitteilung sollten Sie prüfen, ob eine **andere Investition** den IAB noch retten kann.',
    ],
    sections: [
      {
        h: 'Wann ein IAB rückgängig gemacht wird',
        p: ['Das Gesetz kennt drei Fälle:'],
        table: {
          head: ['Fall', 'Rechtsgrundlage', 'Was rückgängig gemacht wird'],
          rows: [
            ['Keine Investition bis Fristende', '§ 7g Abs. 3 EStG', 'Der nicht verwendete IAB, im Jahr seiner Bildung'],
            ['Freiwillig vor Fristende', '§ 7g Abs. 3 Satz 1, 2. Halbsatz', 'Der IAB oder ein Teil davon, auf Antrag'],
            ['Nutzung oder Verbleib verletzt', '§ 7g Abs. 4 EStG', 'IAB, Hinzurechnung, Kürzung und Sonderabschreibung'],
          ],
        },
        after: [
          'Der dritte Fall betrifft Investitionen, die zwar stattgefunden haben, bei denen aber im Jahr der Anschaffung oder im Folgejahr die [90-%-Nutzung oder die Vermietung](/iab-voraussetzungen) nicht durchgehalten wurde, etwa bei einem [Pkw mit 1-%-Regel](/iab-pkw) oder einem Verkauf vor Ablauf der Bindungsfrist.',
        ],
        sub: [
          {
            h: 'Wann Sie noch nichts tun müssen',
            p: [
              'Solange die Frist läuft, müssen Sie einen IAB nicht zurücknehmen, nur weil ein geplanter Kauf geplatzt ist. Der Abzug ist nicht an ein bestimmtes Gut gebunden. Statt der Fräsmaschine kann es ein Anhänger werden, statt eines großen Guts mehrere kleine.',
              'Auch ein Wechsel der Geschäftsidee ist nicht automatisch schädlich. Entscheidend ist, dass derselbe Betrieb weiterbesteht und ein begünstigtes Gut anschafft. Wird der Betrieb dagegen aufgegeben oder verkauft, stellt sich die Frage der Rückgängigmachung auch ohne abgelaufene Frist.',
            ],
          },
        ],
      },
      {
        h: 'Welcher Bescheid geändert wird',
        p: [
          'Die Rückgängigmachung wirkt immer im **Jahr der Bildung**, nicht im Jahr des Fristablaufs. Hat das Finanzamt für dieses Jahr bereits einen Bescheid erlassen, wird er geändert, **auch wenn er bestandskräftig ist**. Die Festsetzungsfrist für das Bildungsjahr endet insoweit nicht vor der Festsetzungsfrist für das Jahr, in dem die Investitionsfrist abläuft.',
          'Geändert werden alle Bescheide, in die der Gewinn eingeflossen ist: der Einkommen- oder Körperschaftsteuerbescheid, der **Gewerbesteuermessbescheid** und bei Personengesellschaften der Feststellungsbescheid. Die Gewerbesteuer-Nachforderung kommt danach von der Gemeinde.',
          'Auf die Nachzahlung fallen **Zinsen nach § 233a AO** an, 0,15 % pro vollem Monat. Der besondere Zinslauf für rückwirkende Ereignisse (§ 233a Abs. 2a AO) gilt beim IAB ausdrücklich nicht. Die Zinsen laufen also regulär, sobald 15 Monate nach Ende des Bildungsjahres vergangen sind. Wegen der verlängerten Abgabefristen begann der Zinslauf für 2023 erst am **1. Juli 2025** und für 2024 am **1. Juni 2026**. Für 2025 beginnt er am 1. April 2027.',
        ],
        sub: [
          {
            h: 'Ein Beispiel mit Jahreszahlen',
            p: [
              'Eine ledige Grafikerin hat für 2023 bei 90.000 € zu versteuerndem Einkommen 30.000 € abgezogen. Sie kauft bis zum 31.12.2026 nichts. Im Jahr 2027 wird der Bescheid für 2023 geändert. Die Nachzahlung beträgt rund **13.810 €** einschließlich Soli.',
              'Die Zinsen werden nur auf den Anteil der Einkommensteuer berechnet. Bei einem geänderten Bescheid Ende Juni 2027 sind es 24 volle Monate und rund **450 €**. Insgesamt muss sie also etwa 14.260 € einplanen. Hätte sie den IAB schon Ende 2025 freiwillig zurückgenommen, wäre ein großer Teil der Zinsen entfallen. Die Steuer selbst wäre gleich geblieben.',
            ],
          },
          {
            h: 'Was mit späteren Jahren passiert',
            p: [
              'Wurde überhaupt nichts investiert, sind spätere Jahre vom IAB in der Regel nicht berührt. Anders ist es, wenn durch den ursprünglichen Abzug ein Verlust entstanden war. Dieser kann in andere Jahre getragen worden sein. Dann müssen auch diese Bescheide angepasst werden. Die Rechnung wird dadurch unübersichtlicher, und eine professionelle Prüfung lohnt sich besonders.',
            ],
          },
        ],
      },
      {
        h: 'Wie das Finanzamt davon erfährt',
        p: [
          'Das Finanzamt sieht in seinen Daten, dass ein IAB offen ist. Ob investiert wurde, erfährt es aber erst von Ihnen: über die Steuererklärung des Anschaffungsjahres oder eben dadurch, dass dort keine Hinzurechnung auftaucht.',
          'Warten Sie nicht einfach ab. Fallen die Voraussetzungen einer Steuervergünstigung nachträglich weg, besteht nach verbreiteter Auffassung eine **Anzeigepflicht nach § 153 Abs. 2 AO**: Das Finanzamt ist unverzüglich zu informieren. Spätestens mit der Steuererklärung für das Jahr, in dem die Frist endet, müssen die Angaben vollständig sein. Eine frühe Mitteilung hat einen zweiten Vorteil: Der geänderte Bescheid kommt früher, es laufen weniger Zinsmonate auf.',
          'In der Praxis übernimmt das Ihre Steuerkanzlei. Wer seine Erklärung selbst macht, schreibt dem Finanzamt formlos, zum Beispiel mit dem Muster unten.',
        ],
        sub: [
          {
            h: 'Was bei einer ehrlichen Verspätung gilt',
            p: [
              'Vielleicht merken Sie erst beim Aufräumen, dass ein IAB vor zwei Jahren abgelaufen ist. Reagieren Sie dann sofort. Teilen Sie den Sachverhalt vollständig mit und lassen Sie Ihre Kanzlei prüfen, welche Erklärung zu berichtigen ist. Eine offene und frühe Korrektur ist etwas anderes als bewusstes Verschweigen.',
              'Auch wenn das Finanzamt die Daten theoretisch selbst auswerten könnte, entlastet Sie das nicht von eigenen Pflichten. Ein Merkzettel im Kalender ist die einfachste Vorsorge.',
            ],
          },
        ],
      },
      {
        h: 'So läuft das Verfahren Schritt für Schritt',
        p: [],
        table: {
          head: ['Schritt', 'Wer handelt', 'Was geschieht'],
          rows: [
            ['1. Bestand prüfen', 'Sie oder die Kanzlei', 'Offene Beträge, Fristen und Käufe abgleichen'],
            ['2. Entscheidung', 'Sie', 'Investieren, teilweise oder ganz zurücknehmen'],
            ['3. Mitteilung', 'Sie oder die Kanzlei', 'Schreiben oder berichtigte Angaben übermitteln'],
            ['4. Änderung', 'Finanzamt', 'Neuer Bescheid für das Bildungsjahr'],
            ['5. Gewerbesteuer', 'Gemeinde', 'Neuer Gewerbesteuerbescheid, falls betroffen'],
            ['6. Zahlung', 'Sie', 'Fälligkeit beachten, meist ein Monat nach Bekanntgabe'],
            ['7. Kontrolle', 'Sie oder die Kanzlei', 'Betrag, Zinsen und Folgejahre prüfen'],
          ],
          note: 'Typischer Ablauf ohne Einspruchsverfahren.',
        },
        after: [
          'Zwischen Mitteilung und Bescheid können einige Wochen oder Monate liegen. Die Zinsen richten sich grundsätzlich nach dem Zeitpunkt, zu dem die geänderte Festsetzung wirksam wird. Eine freiwillige Zahlung vorab kann unter bestimmten Umständen helfen, Zinsen zu vermeiden oder erlassen zu bekommen. Klären Sie das vorher mit dem Finanzamt, damit das Geld richtig zugeordnet wird.',
          'Rechnen Sie nicht nur mit einer Abbuchung. Einkommensteuer, Soli, Kirchensteuer und Zinsen kommen vom Finanzamt. Die Gewerbesteuer kommt von der Gemeinde und kann einige Wochen später eintreffen. Wird die Gewerbesteuer auf die Einkommensteuer angerechnet, sollte auch diese Anrechnung im neuen Bescheid stimmen.',
        ],
      },
      {
        h: 'Musterschreiben: Mitteilung an das Finanzamt',
        p: ['Ein formloses Schreiben genügt. Es sollte diese Angaben enthalten:'],
        list: [
          '**Betreff:** Rückgängigmachung des Investitionsabzugsbetrags nach § 7g Abs. 3 EStG für das Jahr [Bildungsjahr], Steuernummer [Nummer]',
          '**Text:** „Sehr geehrte Damen und Herren, für das Wirtschaftsjahr [Bildungsjahr] habe ich einen Investitionsabzugsbetrag in Höhe von [Betrag] € in Anspruch genommen. Eine begünstigte Investition ist bis zum Ende der Investitionsfrist am [31.12.Jahr] nicht erfolgt (alternativ: nur in Höhe von [Betrag] € erfolgt). Ich bitte, den Investitionsabzugsbetrag in Höhe von [Betrag] € nach § 7g Abs. 3 EStG rückgängig zu machen und die betroffenen Bescheide entsprechend zu ändern.“',
          '**Bei freiwilliger Rückgängigmachung vor Fristende:** „Ich beantrage, den Investitionsabzugsbetrag bereits jetzt vorzeitig rückgängig zu machen.“',
          '**Bei einem Verstoß nach Abs. 4:** Wirtschaftsgut, Anschaffungsdatum, Art und Datum des Verstoßes (z. B. Verkauf am …, Privatnutzung über 10 %).',
          '**Abschluss:** Datum, Unterschrift, bei Gesellschaften die vertretungsberechtigte Person.',
        ],
        after: [
          'Das Muster ist eine Vorlage ohne Gewähr. Lassen Sie es bei größeren Beträgen von Ihrem Steuerberater prüfen, insbesondere wenn mehrere IAB-Jahrgänge offen sind.',
        ],
        sub: [
          {
            h: 'So passen Sie das Muster an',
            p: [
              'Setzen Sie das Bildungsjahr, den Betrag und das Fristende ein. Schreiben Sie bei mehreren Jahrgängen für jedes Jahr eine eigene Zeile. Fügen Sie bei einer Teilinvestition eine kurze Rechnung hinzu: Anschaffungskosten, höchstens 50 %, davon verwendeter IAB, verbleibender Betrag.',
              'Versenden Sie das Schreiben über das elektronische Postfach Ihres Steuerportals oder lassen Sie es die Kanzlei übermitteln. Bewahren Sie einen Nachweis auf. Wird ein Bescheid geändert, vergleichen Sie Betrag und Jahr mit Ihrer Mitteilung. Bei einer Gesellschaft kommen die geänderten Steuerbescheide der Gesellschafter meist erst nach der geänderten Feststellung.',
              'Schreiben Sie sachlich und vollständig. Erklärungen, warum die Firma keine Maschine gefunden hat, sind für die gewöhnliche Rückgängigmachung nicht erforderlich. Das Gesetz fragt nicht nach einem Verschulden.',
            ],
          },
        ],
      },
      {
        h: 'Teilweise Rückgängigmachung',
        p: [
          'Haben Sie weniger investiert als geplant, wird nur der nicht gedeckte Teil rückgängig gemacht. Gedeckt sind höchstens **50 % der tatsächlichen Anschaffungskosten**. Ein IAB von 50.000 € mit einer Investition von 60.000 € netto ist zu 30.000 € gedeckt, 20.000 € werden rückgängig gemacht. Den Teilinvestitions-Rechner finden Sie im [IAB auflösen](/iab-aufloesen#teilinvestition).',
          'Investitionen in mehrere Wirtschaftsgüter dürfen zusammengezählt werden. Der IAB ist nicht an das ursprünglich geplante Wirtschaftsgut gebunden.',
        ],
        sub: [
          {
            h: 'Den ungedeckten Rest noch retten',
            p: [
              'Im Beispiel fehlen für die verbleibenden 20.000 € weitere Investitionen von 40.000 €. Eventuell gibt es solche Käufe längst. Gehen Sie das Anlagenverzeichnis der drei Jahre durch. Computer, Möbel, Werkzeuge und andere kleinere Güter werden häufig vergessen, obwohl auch sie begünstigt sein können.',
              'Ob eine Hinzurechnung nachträglich noch möglich ist, hängt davon ab, ob der Bescheid des Anschaffungsjahres geändert werden kann. Sprechen Sie diesen Punkt unbedingt an, bevor Sie den Rest endgültig zurücknehmen.',
            ],
          },
        ],
      },
      {
        h: 'Lohnt sich die freiwillige Rückgängigmachung?',
        p: [
          'Steht fest, dass keine Investition mehr kommt, spart eine frühe Rückgängigmachung Zinsen: Jeder Monat, den der geänderte Bescheid früher kommt, spart 0,15 % auf die Nachzahlung. Bei 20.000 € Nachzahlung sind das 30 € pro Monat.',
          'Umgekehrt gilt: Solange die Frist läuft, kann eine Investition den IAB noch retten. Welche Investitionsgüter bis Jahresende lieferbar sind, zeigt die [Checkliste zum Jahresende](/ratgeber/iab-checkliste-jahresende). Die Fristen aller Jahrgänge stehen unter [IAB-Frist](/ratgeber/iab-frist).',
        ],
        sub: [
          {
            h: 'Wann Geduld besser ist',
            p: [
              'Haben Sie noch ein ganzes Jahr Zeit und eine realistische Anschaffung im Blick, ist eine freiwillige Rücknahme meist verfrüht. Das gilt besonders bei einem IAB, für den noch gar keine Zinsen laufen. Bei einem Abzug aus 2025 beginnen sie erst im April 2027. Bis dahin kostet Warten keine Zinsen, sofern der geänderte Bescheid rechtzeitig ergeht.',
              'Ist der Markt dagegen leer, der Betrieb auf dem Rückzug oder das Geld anderweitig gebunden, verschafft die Rücknahme Ruhe. Sie müssen dann keine Anlagen mehr prüfen, die eigentlich nicht passen. Auch das hat einen Wert, der in keiner Tabelle steht.',
            ],
          },
        ],
      },
      {
        h: 'Verstoß nach dem Kauf: was anders ist',
        p: [
          'Wurde investiert und das Gut zu früh verkauft oder zu viel privat genutzt, geht die Korrektur weiter als bei einer ausgebliebenen Investition. Zurückgenommen werden der Abzug im Bildungsjahr, die Hinzurechnung und die Kürzung im Kaufjahr. Auch die Sonderabschreibung entfällt. Danach wird die normale Abschreibung auf der vollen Grundlage neu berechnet.',
          'Ein Beispiel: Für 2024 wurden 20.000 € abgezogen. 2026 wird für 40.000 € ein Gerät gekauft und im Sommer 2027 wieder verkauft. Damit ist die Bindung verletzt, denn sie hätte bis zum 31.12.2027 gedauert. Für 2024 entsteht eine Nachzahlung. 2026 heben sich Hinzurechnung und Kürzung in der Rücknahme wieder auf, die Abschreibung steigt jedoch, weil sie nun von 40.000 € berechnet wird.',
          'Der ursprüngliche IAB kann unter Umständen für eine andere Investition verwendet werden, solange die Frist noch läuft oder die entsprechenden Jahre noch geändert werden können. Im Beispiel endet die Frist am 31.12.2027. Ein neues Gerät im Herbst 2027 könnte den Schaden deshalb begrenzen. Eine Garantie ist das nicht, und die Voraussetzungen müssen für das neue Gut vollständig erfüllt sein.',
          'Kein freiwilliger Verkauf, sondern Diebstahl, Brand oder technischer Totalausfall? Dann lohnt sich ein Blick in die Ausnahmen des BMF-Schreibens. Legen Sie Polizeibericht, Gutachten oder Versicherungsabrechnung bei. Details zu den Anforderungen finden Sie unter [IAB-Voraussetzungen](/iab-voraussetzungen).',
        ],
      },
      {
        h: 'Die Nachzahlung stemmen',
        p: [
          'Eine Nachzahlung kommt selten überraschend, sie wird nur gern verdrängt. Berechnen Sie den Betrag, sobald die Investition unsicher wird. Der [Auflösungsrechner](/iab-aufloesen) zeigt Steuer und Zinsen für verschiedene Zeitpunkte. Legen Sie das Geld anschließend auf ein getrenntes Konto.',
          'Reicht die Liquidität nicht, kann beim Finanzamt eine Stundung oder Ratenzahlung beantragt werden. Sie wird nicht automatisch gewährt und kostet üblicherweise Zinsen. Stellen Sie den Antrag vor der Fälligkeit, mit einer Übersicht über Einnahmen, Ausgaben und einem realistischen Zahlungsplan. Für die Gewerbesteuer ist die Gemeinde zuständig.',
          'Auch ein Bankkredit kann in Betracht kommen. Vergleichen Sie Zinsen und Gebühren. Säumniszuschläge sind meistens die teuerste Möglichkeit, weil für jeden angefangenen Monat der Säumnis 1 % des rückständigen Betrags anfällt.',
          'Und prüfen Sie, ob sich in anderen Jahren etwas zu Ihren Gunsten ändert. Wurde die geplante Anschaffung zum Beispiel durch Reparaturen ersetzt, sind diese Ausgaben womöglich sofort abziehbar. Das beseitigt die Nachzahlung nicht, kann aber die laufende Steuer senken.',
        ],
      },
      {
        h: 'Typische Fehler bei der Rücknahme',
        p: [
          '**Zu früh aufgeben.** Vor der Mitteilung sollte immer ein Blick ins Anlagenverzeichnis stehen. Vielleicht wurde der IAB längst durch andere Käufe gedeckt.',
          '**Das falsche Jahr nennen.** Maßgeblich ist das Abzugsjahr und nicht das Jahr, in dem die Frist endet.',
          '**Den gesamten Betrag zurücknehmen, obwohl nur ein Teil offen ist.** Rechnen Sie 50 % der begünstigten Anschaffungskosten dagegen.',
          '**Die Gewerbesteuer vergessen.** Je nach Gemeinde macht sie einen erheblichen Teil der Nachzahlung aus.',
          '**Einen fehlerhaften Bescheid liegen lassen.** Für einen Einspruch gilt grundsätzlich eine Frist von einem Monat. Prüfen Sie Nachzahlung und Zinslauf deshalb sofort.',
          '**Aus Angst eine schlechte Anlage kaufen.** Die Steuer ist in vielen Fällen nur die Rückzahlung eines früheren Vorteils. Endgültig verloren sind vor allem die Zinsen. Ein überteuertes Gut kann deutlich mehr kosten.',
          '**Nur auf den Steuerbetrag schauen.** Eine Rücknahme kann auch andere Werte verändern, die am steuerlichen Einkommen hängen. Dazu gehören je nach Situation Beiträge zur freiwilligen Krankenversicherung, einkommensabhängige Leistungen oder Vorauszahlungen. Prüfen Sie nach dem neuen Bescheid, welche Stellen Sie informieren müssen.',
          '**Die Kommunikation verteilen.** Schreiben Inhaber und Kanzlei unabhängig voneinander, entstehen Widersprüche. Legen Sie fest, wer das Finanzamt informiert, und stimmen Sie Zahlen vorher ab.',
        ],
      },
      {
        h: 'Ein Blick zurück, bevor Sie neu planen',
        p: [
          'Nach einer Rückgängigmachung fragen sich viele, ob sie je wieder einen IAB bilden sollten. Meistens spricht nichts dagegen. Schauen Sie sich nur ehrlich an, woran es gelegen hat. War der Bedarf unsicher? Fehlte Geld? Wurde zu spät gesucht? Oder hat schlicht niemand an die Frist gedacht?',
          'Ist der Grund organisatorisch, genügt häufig eine Erinnerung im Kalender. War der geplante Betrag zu hoch, bilden Sie beim nächsten Mal nur die Hälfte. Und wenn die Investition selbst nicht überzeugt hat, war die Entscheidung gegen den Kauf wahrscheinlich richtig. Dann war die Rücknahme kein Scheitern, sondern das passende Ende eines Plans, der sich geändert hat.',
          'Nutzen Sie die Erfahrung für einen festen Ablauf: im Herbst prüfen, im Winter entscheiden, im Frühjahr Angebote einholen. Wer diesen Rhythmus hält, muss im dritten Jahr selten noch hektisch werden.',
        ],
      },
    ],
    faq: [
      {
        q: 'Muss ich die Rückgängigmachung des IAB dem Finanzamt mitteilen?',
        a: 'Ja. Spätestens mit der Steuererklärung des Jahres, in dem die Frist endet, müssen die Angaben stimmen. Nach verbreiteter Auffassung besteht zudem eine Anzeigepflicht nach § 153 Abs. 2 AO, sobald feststeht, dass die Voraussetzungen wegfallen. Ein formloses Schreiben genügt.',
      },
      {
        q: 'Welches Jahr wird bei der Rückgängigmachung geändert?',
        a: 'Immer das Jahr, in dem der IAB gebildet wurde. Der Bescheid wird auch geändert, wenn er schon bestandskräftig ist.',
      },
      {
        q: 'Kann ich einen IAB vorzeitig rückgängig machen?',
        a: 'Ja, das Gesetz lässt die vorzeitige Rückgängigmachung vor Ablauf der Investitionsfrist ausdrücklich zu. Die Nachzahlung bleibt gleich, es laufen aber weniger Zinsmonate auf.',
      },
      {
        q: 'Ändert sich auch die Gewerbesteuer?',
        a: 'Ja. Der IAB hat auch den Gewerbeertrag gemindert. Mit der Rückgängigmachung wird der Gewerbesteuermessbescheid geändert, die Gemeinde fordert die Gewerbesteuer nach.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 153 AO', url: 'https://www.gesetze-im-internet.de/ao_1977/__153.html' },
      { label: '§ 233a AO', url: 'https://www.gesetze-im-internet.de/ao_1977/__233a.html' },
      { label: 'Art. 97 § 36 EGAO', url: 'https://www.gesetze-im-internet.de/aoeg_1977/art_97__36.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Cluster „IAB + Sonder-AfA“: iab und sonderabschreibung beispiel · iab und sonderabschreibung kombinieren ·
  // investitionsabzugsbetrag und sonderabschreibung. Abgrenzung: /sonderabschreibung-7g owns the Sonder-AfA rules and
  // keeps only a two-sentence pointer; /investitionsabzugsbetrag-beispiel owns „investitionsabzugsbetrag beispiel“.
  // Figures: AK 100.000 €, ND 10 J., IAB 50.000 € (2025), Anschaffung Januar 2027, 42 % + Soli = 44,31 %.
  {
    slug: 'iab-und-sonderabschreibung',
    path: '/iab-und-sonderabschreibung',
    title: 'IAB und Sonderabschreibung kombinieren: Beispiel mit Zahlen',
    seoTitle: 'IAB und Sonderabschreibung: Beispiel und Kombination',
    description:
      'IAB und Sonderabschreibung nach § 7g EStG kombinieren: Beispielrechnung Jahr für Jahr, Vergleich mit linearer und degressiver AfA, Reihenfolge und Grenzen.',
    teaser: 'Bis zu 85 % der Kosten bis Ende des Anschaffungsjahres: IAB, Sonder-AfA und degressive AfA im Zusammenspiel.',
    icon: '➕',
    categories: ['batteriespeicher-iab', 'photovoltaik-iab', 'ladeinfrastruktur-iab'],
    related: ['sonderabschreibung-7g', 'investitionsabzugsbetrag-beispiel', 'degressive-afa-investitionsbooster', 'iab-buchen'],
    intro:
      'Investitionsabzugsbetrag und Sonderabschreibung stehen beide in § 7g EStG und ergänzen sich: Der IAB wirkt **vor** der Investition, die Sonderabschreibung **danach**. Zusammen mit der degressiven AfA, die bis Ende 2027 wieder gilt, lässt sich ein großer Teil der Anschaffungskosten in sehr kurzer Zeit steuerlich geltend machen. Diese Seite rechnet die Kombination an einem durchgehenden Beispiel vor.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Erst kommt der **IAB vor dem Kauf**, dann die Sonderabschreibung von den gekürzten Kosten.',
      'Im Beispiel sind bis zum Ende des Kaufjahres **85 % der Kosten** abgezogen.',
      'Für beide gelten **200.000 € Gewinngrenze**, aber in verschiedenen Jahren.',
      'Die Sonderabschreibung kann auf **fünf Jahre** verteilt werden.',
    ],
    sections: [
      {
        h: 'So greifen IAB und Sonderabschreibung ineinander',
        p: ['Die Reihenfolge ist fest:'],
        list: [
          '**Jahr der Bildung:** IAB bis 50 % der geplanten Kosten, Gewinngrenze 200.000 € in diesem Jahr.',
          '**Jahr der Anschaffung, Schritt 1:** IAB hinzurechnen und Anschaffungskosten um denselben Betrag kürzen. Neue Abschreibungsbasis: die gekürzten Kosten.',
          '**Schritt 2:** [Sonderabschreibung](/sonderabschreibung-7g) bis 40 % der gekürzten Kosten, frei verteilbar auf fünf Jahre. Gewinngrenze 200.000 € im Vorjahr der Anschaffung.',
          '**Schritt 3:** Reguläre AfA auf die gekürzten Kosten, linear oder [degressiv](/degressive-afa) mit bis zu 30 %.',
        ],
        after: [
          'Beide Instrumente sind unabhängig voneinander. Die Sonderabschreibung gibt es auch ohne IAB, und wer einen IAB nutzt, muss keine Sonderabschreibung nehmen. Die Gewinngrenzen werden getrennt geprüft.',
        ],
        sub: [
          {
            h: 'Warum die Reihenfolge das Ergebnis verändert',
            p: [
              'Die 40 % beziehen sich nicht auf den ursprünglichen Kaufpreis, wenn zuvor gekürzt wurde. Aus 100.000 € werden nach einem IAB von 50.000 € nur noch 50.000 €. Die Sonderabschreibung beträgt daher höchstens 20.000 € und nicht 40.000 €. Wer beide Prozentsätze einfach addiert, kommt auf 90 % und damit auf eine falsche Planung.',
              'Auch die normale Abschreibung läuft von der gekürzten Grundlage. Das ist folgerichtig: Die ersten 50.000 € haben bereits im Bildungsjahr gewirkt. Niemand darf denselben Euro zweimal abziehen.',
            ],
          },
          {
            h: 'Das Jahr dazwischen',
            p: [
              'Zwischen Bildung und Kauf kann ein Jahr liegen, in dem steuerlich gar nichts geschieht. Nutzen Sie es für Angebote, Finanzierung und Genehmigungen. Prüfen Sie außerdem, wie sich der Gewinn entwickelt. Für die Sonderabschreibung ist das Jahr direkt vor dem Kauf entscheidend. Im Beispiel ist das 2026, obwohl der IAB aus 2025 stammt.',
            ],
          },
        ],
      },
      {
        h: 'Beispiel: 100.000 € Investition, Jahr für Jahr',
        p: [
          'Eine Unternehmerin plant ein bewegliches Wirtschaftsgut für **100.000 € netto** mit zehn Jahren Nutzungsdauer. Sie bildet für 2025 einen IAB von **50.000 €** und kauft im **Januar 2027**. Sie nutzt die Sonderabschreibung voll im ersten Jahr und schreibt degressiv mit 30 % ab.',
        ],
        table: {
          head: ['Jahr', 'Abzug', 'Davon', 'Restwert Ende'],
          rows: [
            ['2025', '50.000 €', 'IAB', '–'],
            ['2027', '35.000 €', '+50.000 Hinzurechnung, −50.000 Kürzung, −20.000 Sonder-AfA, −15.000 AfA', '15.000 €'],
            ['2028', '4.500 €', 'AfA 30 % vom Restwert', '10.500 €'],
            ['2029', '3.150 €', 'AfA 30 % vom Restwert', '7.350 €'],
            ['ab 2030', '7.350 €', 'restliche AfA bis 2036', '0 €'],
          ],
          note: 'Vereinfacht, ohne Steuerberatung. Wirtschaftsjahr = Kalenderjahr, Anschaffung im Januar (volle Jahres-AfA).',
        },
        after: [
          'Bis Ende 2027 sind **85.000 € der 100.000 €** steuerlich wirksam geworden, 50.000 € davon zwei Jahre vor dem Kauf. Bei einem Grenzsteuersatz von 42 % plus Solidaritätszuschlag stundet der IAB 2025 rund **22.150 €** Steuern, 2027 kommen rund **15.500 €** dazu.',
          'Über die gesamte Nutzungsdauer wird nicht mehr als 100.000 € abgezogen. Der Vorteil ist zeitlich: Steuern werden später gezahlt, oft zu einem niedrigeren Satz. Ihre eigene Rechnung machen Sie im [AfA-Rechner](/afa-rechner).',
        ],
        sub: [
          {
            h: 'Was vom Vorteil am Ende bleibt',
            p: [
              'Nehmen wir an, der Steuersatz bleibt über alle Jahre gleich. Dann zahlt die Unternehmerin insgesamt genauso viel Steuer wie ohne die Vergünstigungen. Ihr Gewinn ist die Zeit. Kann sie 22.150 € zwei Jahre lang verwenden und damit einen Kredit zu 5 % vermeiden, spart sie rund 2.270 € Zinsen. Der Vorteil wächst, wenn sich auch die übrigen Beträge verschieben.',
              'Sinkt ihr Steuersatz später, kommt eine dauerhafte Ersparnis hinzu. Steigt er, kann der Zinsvorteil teilweise oder ganz verschwinden. Deshalb ist eine Planung mit zwei oder drei realistischen Einkommensverläufen viel nützlicher als eine einzige optimistische Tabelle.',
            ],
          },
          {
            h: 'Was 2028 und später zu beachten ist',
            p: [
              'Im Beispiel bleiben für 2028 nur 4.500 € Abschreibung, obwohl das Gut erst ein Jahr alt ist. Bringt es jährlich 12.000 € Einnahmen, ist der größte Teil davon steuerpflichtig. Legen Sie davon von Anfang an einen Anteil zurück. Bei 44,31 % Steuerbelastung auf die verbleibenden 7.500 € sind das rund 3.320 €, zuzüglich etwaiger Kirchensteuer und ohne weitere Kosten gerechnet.',
            ],
          },
        ],
      },
      {
        h: 'Vergleich: Was jede Kombination bis Ende 2027 bringt',
        p: ['Dieselbe Investition, verschiedene Wege. Gezeigt ist der kumulierte Abzug bis Ende des Anschaffungsjahres 2027:'],
        table: {
          head: ['Variante', 'Abzug bis Ende 2027', 'Anteil'],
          rows: [
            ['Nur lineare AfA', '10.000 €', '10 %'],
            ['Nur degressive AfA', '30.000 €', '30 %'],
            ['Sonder-AfA + linear', '50.000 €', '50 %'],
            ['Sonder-AfA + degressiv', '70.000 €', '70 %'],
            ['IAB + Sonder-AfA + linear', '75.000 €', '75 %'],
            ['IAB + Sonder-AfA + degressiv', '85.000 €', '85 %'],
          ],
          note: 'Der IAB senkt die Abschreibungsbasis auf 50.000 €. Sonder-AfA und AfA fallen deshalb kleiner aus als ohne IAB, dafür kommt der IAB-Abzug zwei Jahre früher.',
        },
        sub: [
          {
            h: 'Welche Variante ist die richtige?',
            p: [
              'Die Zeile mit 85 % sieht am besten aus, ist aber nicht für jeden die beste. Die Tabelle misst nur Geschwindigkeit. Sie sagt nichts darüber, welchen Steuersatz ein Abzug trifft. Für einen Betrieb mit 70.000 € Einkommen kann ein Abzug von 85.000 € in zwei Jahren zu viel sein.',
              '**IAB ohne Sonderabschreibung** passt, wenn das Bildungsjahr außergewöhnlich gut war, das Kaufjahr aber schwach ausfällt. **Sonderabschreibung ohne IAB** passt, wenn die Anschaffung überraschend kommt oder das Kaufjahr das stärkste ist. **Beides zusammen** passt zu dauerhaft hohen Gewinnen und einem echten Bedarf an Liquidität.',
            ],
          },
        ],
      },
      {
        h: 'Zweites Beispiel: ein Betrieb mit 60.000 € Investition',
        p: [
          'Ein lediger Fotograf hat 2026 ein zu versteuerndes Einkommen von **80.000 €**. Für 2027 plant er Kameras, Licht und Möbel für zusammen 60.000 € netto. Er bildet einen IAB von 30.000 €. Seine Steuer für 2026 sinkt um rund **12.170 €** (mit Soli, ohne Kirchensteuer).',
          'Im Januar 2027 kauft er die Güter. Wir nehmen zur Vereinfachung an, dass alle eine Nutzungsdauer von zehn Jahren haben. Nach der Kürzung verbleiben 30.000 €. Er hat nun drei Möglichkeiten:',
        ],
        table: {
          head: ['Entscheidung 2027', 'Sonder-AfA', 'AfA im ersten Jahr', 'Abzug 2027'],
          rows: [
            ['Nur linear', '0 €', '3.000 €', '3.000 €'],
            ['Degressiv ohne Sonder-AfA', '0 €', '9.000 €', '9.000 €'],
            ['Degressiv mit voller Sonder-AfA', '12.000 €', '9.000 €', '21.000 €'],
          ],
          note: 'Anschaffung im Januar 2027. Hinzurechnung und Kürzung von 30.000 € gleichen sich aus.',
        },
        after: [
          'Rechnet der Fotograf 2027 mit nur 45.000 € Einkommen, wäre ein Abzug von 21.000 € nicht ideal. Er nimmt deshalb zunächst nur die normale Abschreibung. Die Sonderabschreibung kann er bis 2031 einsetzen, wenn ein besseres Jahr kommt. Der IAB hat seinen Zweck trotzdem erfüllt, denn er hat das starke Jahr 2026 entlastet.',
          'Würde er ohne Nachdenken alles sofort abziehen, hätte er 2027 eine sehr niedrige Steuer und in den Jahren danach kaum noch Abschreibung. Genau das ist ein typischer Planungsfehler: Die Steuer eines Jahres wird gesenkt, die Summe über mehrere Jahre aber nicht.',
        ],
      },
      {
        h: 'Drittes Beispiel: die GmbH',
        p: [
          'Eine GmbH mit 400 % Hebesatz hat 2025 einen Gewinn von 150.000 € und bildet einen IAB von **50.000 €**. Die Steuerentlastung beträgt rund 14.900 €. Im Januar 2027 kauft sie für 100.000 € eine Anlage mit zehn Jahren Nutzungsdauer. Der Gewinn 2026 lag bei 170.000 €, also unter der Grenze für die Sonderabschreibung.',
          'Nach der Kürzung bleiben 50.000 €. 2027 zieht sie 20.000 € Sonderabschreibung und 15.000 € degressive AfA ab. Das senkt die Steuer um weitere 10.440 €. Bis zum Ende des Kaufjahres wurden also rund 25.350 € Steuern verschoben.',
          'Interessant ist der Blick nach vorn. Ab 2028 soll die Körperschaftsteuer schrittweise sinken. Der spätere Gewinn, der durch die fehlende Abschreibung höher ausfällt, wird dann mit einem etwas niedrigeren Satz belastet. Ein kleiner Teil des Vorteils bleibt damit dauerhaft erhalten. Der Effekt hängt aber davon ab, dass die Gesellschaft auch in diesen Jahren Gewinn macht.',
          'Wäre der Gewinn 2026 auf 210.000 € gestiegen, hätte die GmbH den IAB trotzdem verwenden können. Die Sonderabschreibung wäre dagegen ausgeschlossen gewesen. Der Abzug 2027 hätte nur 15.000 € betragen. Dieser Unterschied zeigt, weshalb beide Gewinngrenzen einen eigenen Platz in der Planung brauchen.',
          'Für Gesellschafter zählt zusätzlich, ob Gewinne ausgeschüttet werden sollen. Die steuerlichen Abzüge ändern nicht automatisch den handelsrechtlichen Gewinn. Besprechen Sie daher, welcher Betrag für Dividenden verfügbar ist und welcher für die spätere Steuer im Unternehmen bleiben sollte.',
        ],
      },
      {
        h: 'Grenzen und typische Fehler',
        list: [
          '**Gewinngrenze doppelt prüfen:** Für den IAB zählt der Gewinn im Bildungsjahr, für die Sonder-AfA der Gewinn im Jahr vor der Anschaffung. Ein Rekordjahr vor dem Kauf kann die Sonder-AfA kosten.',
          '**Höchstbetrag:** Alle offenen IAB zusammen höchstens 200.000 €. Für die Sonderabschreibung gibt es keinen solchen Höchstbetrag.',
          '**Degressive AfA nur befristet:** 30 % gibt es nur für Anschaffungen vom 1.7.2025 bis 31.12.2027. Wer 2028 kauft, kombiniert IAB und Sonder-AfA nur noch mit linearer AfA.',
          '**Bindungsfrist:** Im Anschaffungsjahr und im Folgejahr muss das Wirtschaftsgut vermietet oder zu mindestens 90 % betrieblich genutzt werden. Sonst fallen IAB und Sonder-AfA rückwirkend weg.',
          '**Sonder-AfA nicht verschenken:** Sie lässt sich frei auf fünf Jahre verteilen. In einem Jahr mit niedrigem Gewinn kann es sinnvoll sein, sie aufzusparen.',
        ],
        p: [],
        after: [
          '**Ein sechster Punkt: die Reihenfolge der Entscheidungen.** Der IAB wird Jahre vorher festgelegt. Die Sonderabschreibung kann später noch angepasst werden. Planen Sie den IAB daher vorsichtiger und nutzen Sie die Sonderabschreibung zum Feinsteuern.',
        ],
        sub: [
          {
            h: 'Wenn der Kaufpreis sinkt',
            p: [
              'Im Beispiel waren 100.000 € geplant. Kostet das Gut nur 80.000 €, sind höchstens 40.000 € IAB verwendbar. Die übrigen 10.000 € brauchen eine weitere Investition von 20.000 € oder werden rückgängig gemacht. Nach der Kürzung verbleiben 40.000 €. Davon sind bis zu 16.000 € Sonderabschreibung möglich.',
              'Solche Änderungen sind alltäglich. Aktualisieren Sie Ihre Rechnung deshalb nach der Bestellung und noch einmal nach der Schlussrechnung. Dann ist klar, ob vor dem Fristende ein weiterer Kauf nötig ist.',
            ],
          },
        ],
      },
      {
        h: 'Für welche Investitionen sich die Kombination lohnt',
        p: [
          'Der Effekt ist umso größer, je länger die reguläre Nutzungsdauer ist. Bei einem Laptop mit einem Jahr Nutzungsdauer bringt die Sonder-AfA wenig. Bei Wirtschaftsgütern mit zehn oder zwanzig Jahren, etwa [Batteriespeichern](/batteriespeicher-iab), [PV-Anlagen](/photovoltaik-iab) oder [Ladeinfrastruktur](/ladeinfrastruktur-iab), zieht sie Aufwand um viele Jahre vor.',
          'Wie die Buchungen im Anschaffungsjahr aussehen, zeigt [IAB buchen](/iab-buchen). Weitere Fälle wie GmbH, Auflösung und Teilinvestition stehen unter [Investitionsabzugsbetrag Beispiel](/investitionsabzugsbetrag-beispiel).',
        ],
        sub: [
          {
            h: 'Güter mit kurzer und langer Lebensdauer mischen',
            p: [
              'Haben Sie mehrere Anschaffungen, müssen Sie nicht alle gleich behandeln. Den IAB können Sie auf Güter mit langer Nutzungsdauer konzentrieren. Geräte, die ohnehin in einem Jahr abgeschrieben werden, brauchen ihn oft nicht. Umgekehrt kann ein kleiner Rest des IAB bei einem Schreibtisch dazu führen, dass er als geringwertiges Gut sofort abgezogen werden darf.',
              'Schreiben Sie alle geplanten Güter mit Preis und Nutzungsdauer in eine Tabelle. Verteilen Sie den IAB zuerst auf die langlebigen. Danach entscheiden Sie über die Sonderabschreibung. Diese Reihenfolge führt meistens schon nahe an die beste Lösung.',
            ],
          },
        ],
      },
      {
        h: 'Häufig gestellte Planungsfrage: jetzt kaufen oder warten?',
        p: [
          'Angenommen, Ihr IAB läuft erst Ende 2028 ab. Dann könnten Sie die Anschaffung noch lange hinausschieben. Für 2027 spricht die degressive Abschreibung, die nach aktuellem Stand mit diesem Jahr endet. Für später sprechen vielleicht eine ausgereiftere Technik, mehr Eigenkapital oder bessere Preise.',
          'Rechnen Sie den Unterschied aus. Bei 50.000 € gekürzten Kosten und zehn Jahren Nutzungsdauer beträgt die degressive AfA im ersten vollen Jahr 15.000 €, die lineare 5.000 €. Es geht also um 10.000 € zusätzlichen Abzug und bei 42 % um 4.200 € Steuern, die später gezahlt werden. Das ist ein Argument, aber kein zwingendes. Ein Preisnachlass von 5 % auf 100.000 € bringt endgültig 5.000 €.',
          'Entscheiden Sie deshalb erst über den wirtschaftlich besten Zeitpunkt. Liegen zwei Termine gleichauf, darf die Abschreibung den Ausschlag geben.',
        ],
      },
      {
        h: 'Wie Sie die Kombination vorbereiten',
        p: [
          '**Im Bildungsjahr:** Prüfen Sie Gewinngrenze, geplante Investition und Steuersatz. Wählen Sie einen Betrag, den Sie sicher verwenden können. Notieren Sie Fristende und Bildungsjahr.',
          '**Im Jahr vor dem Kauf:** Beobachten Sie den Gewinn. Droht er über 200.000 € zu steigen, ist die Sonderabschreibung im Folgejahr gefährdet. Vielleicht kann die Anschaffung noch in das laufende Jahr vorgezogen werden. Dann zählt der Gewinn des vorherigen Jahres.',
          '**Beim Kauf:** Sichern Sie Lieferschein, Rechnung und Übergabedatum. Klären Sie, ob Nebenkosten wie Transport und Montage enthalten sind. Bei einer Vermietung sollte der Vertrag spätestens jetzt stehen.',
          '**Im Jahresabschluss:** Entscheiden Sie über Hinzurechnung, Kürzung, Sonderabschreibung und Methode der AfA. Lassen Sie sich mindestens zwei Varianten zeigen. Die Buchungen dazu erklärt der Artikel [IAB buchen](/iab-buchen).',
          '**In den folgenden vier Jahren:** Prüfen Sie jeden Herbst, ob noch Sonderabschreibung übrig ist und ob sie in dieses Jahr passt. Schreiben Sie das offene Volumen direkt in Ihre Anlagenliste, damit es nicht in Vergessenheit gerät.',
        ],
        sub: [
          {
            h: 'Wenn mehrere Jahrgänge zusammenkommen',
            p: [
              'Manche Betriebe haben aus zwei oder drei Jahren offene Abzüge. Verwenden Sie bei einer Anschaffung grundsätzlich zuerst den ältesten. Für ein Gut von 100.000 € können zum Beispiel 20.000 € aus 2024 und 30.000 € aus 2025 hinzugerechnet werden. Die Grenze von 50 % bezieht sich auf die Summe. Danach wird die Sonderabschreibung wie gewohnt von den gekürzten Kosten berechnet.',
              'In der Steuererklärung bleibt jeder Jahrgang getrennt sichtbar. Schreiben Sie die Aufteilung in Ihre Liste, bevor die Kanzlei den Abschluss erstellt. Das verhindert, dass versehentlich ein jüngerer Betrag verwendet wird und der ältere verfällt.',
            ],
          },
        ],
      },
      {
        h: 'Für wen die Kombination nicht passt',
        p: [
          'Ein Betrieb, dessen Gewinn sicher wächst, sollte Abzüge nicht um jeden Preis vorziehen. Auch bei geplanten Kreditverhandlungen kann ein sehr niedriger Gewinn Fragen auslösen. Eine Überleitung, die steuerliche Sondereffekte getrennt zeigt, schafft dort Klarheit.',
          'Wer nur wenig verdient, sollte ebenfalls genau rechnen. Der Grundfreibetrag und niedrige Tarifstufen bleiben ungenutzt, wenn das Einkommen zu weit gedrückt wird. Bei Verheirateten ist das gemeinsame Einkommen entscheidend.',
          'Und schließlich gibt es Investitionen, die sich ohne Steuervorteil nicht lohnen. Hier hilft auch die beste Kombination nicht. Stellen Sie sich vor, es gäbe weder IAB noch Sonderabschreibung. Würden Sie das Gut zu diesem Preis trotzdem kaufen? Wenn Sie zögern, ist das die wichtigste Information dieser Seite.',
        ],
        sub: [
          {
            h: 'Eine ehrliche Vergleichsrechnung',
            p: [
              'Bitten Sie Ihre Kanzlei oder den Anbieter um eine Tabelle über zehn Jahre mit drei Varianten: kein Kauf, Kauf ohne Vergünstigungen und Kauf mit IAB und Sonderabschreibung. Jede Variante sollte Einnahmen, laufende Kosten, Steuern und den möglichen Verkaufspreis enthalten. Erst dann sehen Sie, was die Investition selbst beiträgt und was nur aus verschobener Steuer besteht.',
              'Ist die zweite Variante schon besser als die erste, haben Sie eine gute Grundlage. Ist nur die dritte besser, beruht der Plan überwiegend auf dem Steuereffekt. Prüfen Sie dann besonders gründlich, ob Ihr Steuersatz in den späteren Jahren wirklich so ausfällt, wie die Tabelle annimmt.',
              'Holen Sie sich für diese Entscheidung zwei Angebote mit unterschiedlichen Lieferterminen. Schreiben Sie neben jeden Termin den Endpreis, die mögliche Abschreibung und die Folgen für den offenen IAB. Auf einem einzigen Blatt wird schnell sichtbar, ob der steuerliche Vorteil den Preisunterschied wirklich ausgleicht. Meist ist die Antwort danach klarer als nach einem langen Gespräch über Prozentsätze.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Kann ich IAB und Sonderabschreibung für dasselbe Wirtschaftsgut nutzen?',
        a: 'Ja. Beide stehen in § 7g EStG und sind ausdrücklich kombinierbar. Die Sonderabschreibung berechnet sich dann von den um den IAB gekürzten Anschaffungskosten.',
      },
      {
        q: 'Wie viel lässt sich mit IAB, Sonder-AfA und degressiver AfA im ersten Jahr abschreiben?',
        a: 'Bei zehn Jahren Nutzungsdauer und voller Ausnutzung bis zu 85 % der Anschaffungskosten bis Ende des Anschaffungsjahres: 50 % über den IAB (im Vorjahr oder früher), 20 % Sonder-AfA und 15 % degressive AfA, jeweils bezogen auf die ursprünglichen Kosten.',
      },
      {
        q: 'Brauche ich für die Sonderabschreibung einen IAB?',
        a: 'Nein. Die Sonderabschreibung ist unabhängig vom IAB. Ohne IAB berechnet sie sich von den vollen Anschaffungskosten.',
      },
      {
        q: 'Kann ich auf einen Teil der Sonderabschreibung verzichten?',
        a: 'Ja. Sie entscheiden im Kaufjahr und in den vier folgenden Jahren jeweils neu, wie viel Sie nutzen, bis insgesamt 40 % der maßgeblichen Kosten erreicht sind.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 7 Abs. 2 EStG', url: 'https://www.gesetze-im-internet.de/estg/__7.html' },
      { label: '§ 7a EStG', url: 'https://www.gesetze-im-internet.de/estg/__7a.html' },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  // Cluster „Sonderabschreibung“ (generic): sonderabschreibung · sonder-afa · was ist eine sonderabschreibung ·
  // sonderabschreibung 2026. Hub over ALL special depreciation rules. Abgrenzung: § 7g only two short paragraphs,
  // details on /sonderabschreibung-7g (owns „sonderabschreibung 7g …“); § 7b details on /immobilien-abschreibung.
  {
    slug: 'sonderabschreibung',
    path: '/sonderabschreibung',
    title: 'Sonderabschreibung: alle Arten im Überblick',
    seoTitle: 'Sonderabschreibung 2026: Welche passt zu Ihrer Investition?',
    description:
      'Sonderabschreibung einfach erklärt: Unterschied zur AfA, alle Sonder-AfA-Arten 2026 (§ 7g, § 7b) sowie Denkmal, E-Auto und die Regeln nach § 7a EStG.',
    teaser: 'Was eine Sonderabschreibung ist, welche es 2026 gibt und welche zu Ihrer Investition passt.',
    icon: '🗂️',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'ladeinfrastruktur-iab'],
    related: ['sonderabschreibung-7g', 'iab-und-sonderabschreibung', 'immobilien-abschreibung', 'degressive-afa-investitionsbooster'],
    intro:
      'Eine **Sonderabschreibung** ist eine zusätzliche Abschreibung, die der Gesetzgeber für bestimmte Investitionen erlaubt, **neben** der regulären Abschreibung. Sie zieht Aufwand in die ersten Jahre vor und senkt dort den Gewinn. Insgesamt wird dadurch nicht mehr abgeschrieben, aber früher. Für Unternehmer am wichtigsten ist die Sonderabschreibung nach § 7g EStG, für Vermieter die Sonder-AfA für den Mietwohnungsneubau nach § 7b EStG.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Eine Sonderabschreibung kommt **zusätzlich** zur normalen AfA.',
      'Für kleine und mittlere Betriebe ist **§ 7g** mit bis zu 40 % am wichtigsten.',
      'Für neue Mietwohnungen gibt es **§ 7b** mit vier Mal 5 %.',
      'Für E-Fahrzeuge gelten **75 % im ersten Jahr**, rechtlich ist das eine AfA und keine Sonderabschreibung.',
    ],
    sections: [
      {
        h: 'Sonderabschreibung, AfA und erhöhte Absetzungen',
        p: ['Drei Begriffe, die oft durcheinandergehen:'],
        list: [
          '**AfA (Absetzung für Abnutzung):** die reguläre Abschreibung nach § 7 EStG, linear oder degressiv über die Nutzungsdauer.',
          '**Sonderabschreibung:** kommt **zusätzlich** zur regulären AfA, zum Beispiel 40 % nach § 7g oder 5 % jährlich nach § 7b.',
          '**Erhöhte Absetzungen:** treten **an die Stelle** der regulären AfA, zum Beispiel bei Baudenkmalen nach § 7i.',
        ],
        after: [
          'Für alle gelten gemeinsame Regeln aus **§ 7a EStG**: Für dasselbe Wirtschaftsgut darf nur eine Begünstigung genutzt werden (Kumulationsverbot), und nach Ablauf des Begünstigungszeitraums wird der Restwert über die Restnutzungsdauer verteilt. Wie die reguläre AfA berechnet wird, zeigt der [AfA-Rechner](/afa-rechner).',
        ],
        sub: [
          {
            h: 'Ein einfaches Bild',
            p: [
              'Stellen Sie sich die Anschaffungskosten als Kuchen vor. Die normale Abschreibung verteilt ihn in gleich große Stücke auf alle Jahre. Die Sonderabschreibung erlaubt, einige Stücke früher zu essen. Der Kuchen wird dadurch nicht größer, und am Ende ist er aufgegessen. Dieses Bild hilft, wenn eine Werbung klingt, als gäbe es ein zweites Dessert umsonst.',
              'Erhöhte Absetzungen schneiden den Kuchen anders, weil sie an die Stelle der normalen Abschreibung treten. Degressive Abschreibung beginnt mit großen Stücken und lässt sie kleiner werden. Der Investitionsabzugsbetrag erlaubt sogar, vor dem Kauf zu probieren.',
            ],
          },
          {
            h: 'Ein kleines Beispiel zur Einordnung',
            p: [
              'Ein Gerät kostet 10.000 € und hält zehn Jahre. Die normale lineare Abschreibung beträgt 1.000 € im Jahr. Kommt eine Sonderabschreibung von 40 % dazu, dürfen Sie zusätzlich 4.000 € verteilen. Im ersten vollen Jahr wären damit 5.000 € möglich. Das Gerät ist dadurch nicht schneller verschlissen. Nur der steuerliche Aufwand kommt früher.',
              'Über die gesamte Nutzungsdauer bleiben es 10.000 €. Was Sie am Anfang mehr abziehen, fehlt später. Bei gleichem Steuersatz gewinnen Sie Zeit und Liquidität. Bei sinkendem Steuersatz kann auch eine dauerhafte Ersparnis entstehen, bei steigendem Steuersatz das Gegenteil.',
            ],
          },
        ],
      },
      {
        h: 'Alle Sonderabschreibungen 2026 im Überblick',
        p: [],
        table: {
          head: ['Vorschrift', 'Für', 'Höhe', 'Zeitraum'],
          rows: [
            ['[§ 7g Abs. 5 EStG](/sonderabschreibung-7g)', 'Bewegliche Wirtschaftsgüter kleiner und mittlerer Betriebe', 'bis 40 %, frei verteilbar', 'Anschaffungsjahr + 4 Jahre'],
            ['[§ 7b EStG](/immobilien-abschreibung)', 'Neue Mietwohnungen (EH 40 mit QNG-Siegel)', '5 % pro Jahr, zusammen 20 %', '4 Jahre, Bauantrag bis 30.9.2029'],
            ['§ 7h EStG', 'Modernisierung in Sanierungsgebieten', 'erhöhte Absetzungen 9 % / 7 %', '8 + 4 Jahre'],
            ['§ 7i EStG', 'Baudenkmale', 'erhöhte Absetzungen 9 % / 7 %', '8 + 4 Jahre'],
            ['[E-Fahrzeuge](/investitionsbooster), § 7 Abs. 2a EStG', 'Rein elektrische Fahrzeuge im Betrieb', '75 % im ersten Jahr, danach fallend (AfA, keine Sonderabschreibung)', 'Anschaffung 1.7.2025 bis 31.12.2027'],
          ],
          note: 'Keine abschließende Liste: Es gibt weitere Spezialregeln, etwa für Land- und Forstwirte.',
        },
        after: [
          'Oft mit Sonderabschreibungen verwechselt wird die **degressive AfA**: 30 % für bewegliche Wirtschaftsgüter (Anschaffung bis Ende 2027) und 5 % für neue Wohngebäude. Sie ist eine reguläre AfA-Methode, keine Sonderabschreibung, lässt sich aber mit beiden kombinieren. Mehr dazu unter [Degressive AfA](/degressive-afa).',
        ],
      },
      {
        h: 'Die gemeinsamen Regeln des § 7a EStG',
        p: [
          '§ 7a EStG ist die Hausordnung für erhöhte Absetzungen und Sonderabschreibungen. Sie gilt, soweit die einzelne Vorschrift nichts anderes bestimmt. Vier Punkte sind im Alltag besonders wichtig.',
          '**Die normale AfA läuft weiter.** Bei einer Sonderabschreibung darf die Abschreibung nach der Nutzungsdauer nicht einfach weggelassen werden. Das gilt auch dann, wenn die Sonderabschreibung bereits einen großen Betrag ausmacht.',
          '**Mehrere Begünstigungen für dasselbe Gut sind begrenzt.** Liegen die Voraussetzungen für mehrere erhöhte Absetzungen oder Sonderabschreibungen vor, darf grundsätzlich nur eine genutzt werden. Der IAB ist keine Sonderabschreibung und daher mit § 7g Abs. 5 kombinierbar.',
          '**Der Restwert wird neu verteilt.** Nach dem Begünstigungszeitraum richtet sich die weitere lineare AfA nach Restwert und verbleibender Nutzungsdauer. Daher fällt die Abschreibung nach fünf Jahren oft sichtbar ab.',
          '**Ein Verzeichnis ist nötig.** Es enthält unter anderem den Tag der Anschaffung, die Kosten, die Nutzungsdauer und die vorgenommenen Abschreibungen. Wenn die Buchführung diese Angaben bereits liefert, ist keine zweite Liste erforderlich.',
          'Gehört ein Gut mehreren Beteiligten, können zusätzliche Regeln gelten. In vielen Fällen müssen sie die Begünstigung einheitlich ausüben. Bei einer Vermietungsgemeinschaft oder Personengesellschaft sollte das vor dem Kauf abgestimmt werden.',
        ],
      },
      {
        h: 'Sonderabschreibung nach § 7g: für Unternehmer',
        p: [
          'Die wichtigste Sonderabschreibung für Selbstständige, Freiberufler und kleine GmbHs. Für bewegliche Wirtschaftsgüter, angeschafft nach dem 31.12.2023, sind bis zu **40 %** zusätzlich zur regulären AfA möglich. Voraussetzung: Gewinn im Vorjahr höchstens 200.000 € und mindestens 90 % betriebliche Nutzung oder Vermietung im Anschaffungs- und Folgejahr.',
          'Alle Voraussetzungen stehen unter [Sonderabschreibung § 7g EStG](/sonderabschreibung-7g). Wie sie mit dem Investitionsabzugsbetrag zusammenspielt, zeigt [IAB und Sonderabschreibung](/iab-und-sonderabschreibung).',
        ],
        sub: [
          {
            h: 'Ein Zahlenbeispiel zu § 7g',
            p: [
              'Ein Betrieb kauft im Juli 2026 ein Gerät für 40.000 € netto mit acht Jahren Nutzungsdauer. Die normale lineare AfA beträgt für sechs Monate 2.500 €. Zusätzlich sind bis zu 16.000 € Sonderabschreibung möglich. Zusammen kann der Betrieb im ersten Jahr 18.500 € abziehen statt 2.500 €.',
              'Bei 42 % Steuersatz sinkt die Steuer dadurch um weitere 6.720 €. Dieser Betrag kommt in den späteren Jahren schrittweise zurück, weil weniger Restwert übrig ist. Wer ihn für die Tilgung nutzt, hat ihn sinnvoll eingesetzt.',
              'Die volle Sonderabschreibung ist kein Muss. Sie können auch 5.000 € nehmen und den Rest bis 2030 aufheben. Diese Freiheit unterscheidet § 7g von vielen anderen Begünstigungen.',
            ],
          },
        ],
      },
      {
        h: 'Sonder-AfA für den Neubau: für Vermieter',
        p: [
          'Wer neue Mietwohnungen baut oder im Jahr der Fertigstellung kauft, kann nach § 7b EStG vier Jahre lang je **5 %** zusätzlich abschreiben. Die Wohnung muss den Standard Effizienzhaus 40 mit Nachhaltigkeitssiegel erfüllen, die Baukosten sind gedeckelt, und sie muss zehn Jahre vermietet werden.',
          'Details und Rechenbeispiel stehen unter [Immobilien-Abschreibung](/immobilien-abschreibung). Für Immobilien gibt es übrigens **keinen** Investitionsabzugsbetrag, weil Gebäude keine beweglichen Wirtschaftsgüter sind.',
        ],
        sub: [
          {
            h: 'Für wen sich die Neubauregel eignet',
            p: [
              'Die Anforderungen sind hoch. Gebäudestandard, Siegel, Kostengrenze und Vermietung müssen vollständig passen. Wer die Baukosten nur knapp überschreitet, verliert nicht einen Teil, sondern die gesamte Sonderabschreibung. Vor dem Vertrag sollten deshalb Kostenaufstellung und Nachweise vorliegen.',
              'Für Käufer ist wichtig, wann die Wohnung fertig wird und wann sie übergeht. Eine Immobilie, die im Dezember fertiggestellt, aber erst im neuen Jahr gekauft wird, kann außerhalb der Begünstigung liegen. Lassen Sie solche Daten nicht erst beim Notar klären.',
            ],
          },
        ],
      },
      {
        h: 'Wann sich eine Sonderabschreibung lohnt',
        p: [
          'Eine Sonderabschreibung ist ein Zeitvorteil, kein Geschenk. Sie lohnt sich besonders, wenn der Gewinn in den ersten Jahren hoch und später niedriger ist, wenn die Liquidität gerade gebraucht wird oder wenn der Steuersatz künftig sinkt. Wer dagegen in den Folgejahren mit steigenden Gewinnen rechnet, verschiebt Steuer möglicherweise in eine höhere Progressionsstufe.',
          'Bei § 7g können Sie die 40 % frei auf fünf Jahre verteilen und damit gezielt in gewinnstarke Jahre legen. Wie Sie das buchen, zeigt [IAB buchen](/iab-buchen).',
        ],
        sub: [
          {
            h: 'Drei Fragen vor der Entscheidung',
            p: [
              '**Wie hoch ist der Steuersatz heute und in fünf Jahren?** Sinkt er, ist der frühe Abzug besonders wertvoll. Steigt er, kann ein späterer Abzug mehr bringen.',
              '**Wofür wird das gesparte Geld verwendet?** Schuldentilgung, Rücklage und notwendige Investitionen erhalten den Vorteil. Zusätzlicher Konsum verbraucht ihn, obwohl die spätere Steuer noch kommt.',
              '**Ist das Gut ohne Sonderabschreibung sinnvoll?** Wenn nicht, sollten Sie es nicht kaufen. Ein dauerhafter Verlust lässt sich durch eine frühere Steuerentlastung nicht in einen Gewinn verwandeln.',
            ],
          },
          {
            h: 'Den richtigen Anteil wählen',
            p: [
              'Bei § 7g müssen Sie nicht alles im ersten Jahr abziehen. Ein Betrieb mit 70.000 € Gewinn und 20.000 € möglicher Sonderabschreibung kann 8.000 € sofort und später weitere 12.000 € nutzen, sofern das innerhalb der fünf Jahre geschieht. Das ist praktisch, wenn für das nächste Jahr ein großer Auftrag erwartet wird.',
              'Rechnen Sie die Entscheidung erst nach Jahresende mit den echten Zahlen. Vorher reicht eine Schätzung. So bleibt der Abzug beweglich und folgt dem Gewinn, nicht umgekehrt.',
            ],
          },
        ],
      },
      {
        h: 'Sonderabschreibung, degressive AfA und IAB im Vergleich',
        p: [],
        table: {
          head: ['Instrument', 'Wann es wirkt', 'Typische Höhe', 'Gewinngrenze'],
          rows: [
            ['IAB', 'Vor der Anschaffung', 'Bis 50 % der geplanten Kosten', '200.000 € im Abzugsjahr'],
            ['Sonderabschreibung § 7g', 'Kaufjahr und vier Folgejahre', 'Bis 40 % der maßgeblichen Kosten', '200.000 € im Vorjahr des Kaufs'],
            ['Degressive AfA', 'Ab Anschaffung', 'Bis 30 % vom Restwert', 'Keine'],
            ['Normale lineare AfA', 'Ab Anschaffung', 'Nach Nutzungsdauer', 'Keine'],
            ['§ 7b für Mietwohnungen', 'Vier Jahre ab Fertigstellung', '5 % pro Jahr', 'Keine, aber Kostengrenzen'],
          ],
          note: 'Degressive AfA für bewegliche Güter bei Anschaffung vom 1.7.2025 bis 31.12.2027.',
        },
        after: [
          'Aus der Tabelle ergibt sich eine natürliche Reihenfolge. Vor dem Kauf prüfen Sie den IAB. Beim Kauf wählen Sie die normale Methode, also linear oder degressiv. In den ersten fünf Jahren nutzen Sie die Sonderabschreibung zur Feinsteuerung. Bei einer Immobilie sieht die Reihenfolge anders aus, weil es dort keinen IAB für das Gebäude gibt.',
          'Ein häufiger Denkfehler besteht darin, alle Prozentwerte zu addieren. Nach einem IAB laufen weitere Sätze nur noch vom gekürzten Betrag. Die degressive AfA bezieht sich ab dem zweiten Jahr auf den Restwert. Zusammen kommt deshalb nie mehr heraus als der Kaufpreis.',
          'Wie groß der Unterschied zwischen den Kombinationen ist, zeigt der Artikel [IAB und Sonderabschreibung](/iab-und-sonderabschreibung). Für eigene Werte eignet sich der [AfA-Rechner](/afa-rechner).',
        ],
        sub: [
          {
            h: 'Welche Auswahl in der Praxis zuerst kommt',
            p: [
              'Beginnen Sie mit dem Gut und nicht mit dem Steuersatz. Ist es beweglich, kommen IAB, § 7g und degressive AfA in Betracht. Ist es eine neue Mietwohnung, prüfen Sie § 7b und die degressive Gebäude-AfA. Bei einem Denkmal steht die Bescheinigung im Mittelpunkt. Bei Software oder einer Beteiligung hilft meistens keine dieser Vorschriften.',
              'Danach betrachten Sie die Person oder Gesellschaft, der das Gut gehört. Ein Betrieb kann andere Möglichkeiten haben als ein privater Vermieter. Auch Gewinn, Nutzung und Anschaffungsdatum spielen eine Rolle. Erst wenn alle drei Ebenen passen, lohnt sich die genaue Berechnung.',
              'Notieren Sie zum Schluss, warum Sie sich für eine Variante entschieden haben. Im nächsten Jahr können Sie dann prüfen, ob die Annahmen noch stimmen. Das dauert wenige Minuten und verhindert, dass eine alte Entscheidung einfach weiterläuft.',
            ],
          },
        ],
      },
      {
        h: 'Drei Beispiele aus unterschiedlichen Lebenslagen',
        p: [
          '**Die Ergotherapeutin** kauft für 12.000 € Behandlungsgeräte. Ihr Vorjahresgewinn beträgt 65.000 €, die Geräte stehen ausschließlich in der Praxis. Sie kann bis zu 4.800 € Sonderabschreibung nehmen. Weil sie nächstes Jahr einen Großteil ihrer Stunden reduziert, nutzt sie den vollen Betrag sofort.',
          '**Der Vermieter** kauft eine zwanzig Jahre alte Wohnung. Für ihn kommt weder § 7g noch die Neubauregel in Frage. Er schreibt den Gebäudeanteil normal ab und prüft, welche Reparaturen sofort abziehbar sind. Eine beworbene „Sonder-AfA für Immobilien“ hilft ihm nicht, weil die Voraussetzungen des Neubaus fehlen.',
          '**Der Elektriker** kauft ein Elektroauto, das er auch privat fährt. Für § 7g müsste er mindestens 90 % betriebliche Nutzung nachweisen. Das gelingt ihm nicht. Die 75-%-Regel für E-Fahrzeuge setzt diese Grenze nicht voraus. Er nimmt deshalb keine Sonderabschreibung in Anspruch und prüft diese besondere AfA.',
          'Die Fälle sind ausgedacht, zeigen aber das Muster. Entscheidend sind Person, Gut, Nutzung und Jahr. Wer nur nach dem höchsten Prozentsatz sucht, landet leicht bei einer Vorschrift, die gar nicht passt.',
          '**Die Landwirtin** kauft einen gebrauchten Ladewagen für 30.000 €. Gebrauchte Güter sind bei § 7g erlaubt. Ihr Gewinn im Vorjahr liegt unter der Grenze, und das Gerät bleibt auf dem Hof. Sie kann bis zu 12.000 € Sonderabschreibung nutzen. Weil die Ernte schlecht war, nimmt sie in diesem Jahr nur 2.000 € und lässt den Rest für ein besseres Jahr offen. Voraussetzung ist, dass sie ihren Gewinn nicht nach Durchschnittssätzen ermittelt.',
        ],
      },
      {
        h: 'Was beim Verkauf mit der Sonderabschreibung passiert',
        p: [
          'Ein niedriger Buchwert hat eine Nebenwirkung: Beim Verkauf entsteht leichter ein Gewinn. Ein Gerät hat 40.000 € gekostet und steht nach drei Jahren noch mit 9.000 € in den Büchern. Wird es für 20.000 € verkauft, sind 11.000 € zu versteuern. Der Betrieb hat keinen wirtschaftlichen Gewinn gemacht, denn das Gerät ist 20.000 € weniger wert als beim Kauf. Steuerlich wurden aber schon 31.000 € abgezogen.',
          'Das gleicht die frühere Entlastung teilweise aus. Wer den Verkauf in ein schwächeres Jahr legen kann, verringert die Belastung. Umgekehrt ist ein Verkauf in einem Rekordjahr ungünstig. Denken Sie auch an das Ersatzgerät, denn dessen Abschreibung kann einen Teil des Gewinns auffangen.',
          'Bei § 7g müssen Sie vor allem die Bindungszeit im Blick behalten. Ein Verkauf vor dem Ende des Jahres nach der Anschaffung lässt die Sonderabschreibung rückwirkend entfallen. Danach ist er in dieser Hinsicht frei. Bei vermieteten Neubauten gilt ein wesentlich längerer Zeitraum.',
          'Tragen Sie deshalb neben jedem geförderten Gut zwei Daten ein: das Ende der Bindung und das Ende der möglichen Sonderabschreibung. Das erste schützt vor einem teuren Verkauf, das zweite vor verschenktem Volumen.',
        ],
      },
      {
        h: 'Typische Fehler und wie Sie sie vermeiden',
        p: [
          '**Begriffe vermischen.** „Sonder-AfA“ wird in Anzeigen für fast alles verwendet. Fragen Sie nach dem genauen Paragrafen. Erst dann können Sie Voraussetzungen und Fristen prüfen.',
          '**Bemessungsgrundlage verwechseln.** Bei Immobilien zählt nur das Gebäude, bei § 7b höchstens der gesetzliche Betrag je Quadratmeter. Bei § 7g nach einem IAB sind es die gekürzten Kosten.',
          '**Nutzung nicht absichern.** Wird ein Gut zu früh verkauft oder privat genutzt, können Vorteile rückwirkend entfallen. Tragen Sie das Ende der Bindung in den Kalender ein.',
          '**Nur das erste Jahr planen.** Erstellen Sie eine Tabelle über mindestens fünf Jahre. Dort sehen Sie, wann die Abschreibung sinkt und wie viel Rücklage Sie brauchen.',
          '**Zu spät nachweisen.** Siegel, Bescheinigungen und Übergabeprotokolle müssen häufig zu einem bestimmten Zeitpunkt vorliegen. Bei Baudenkmalen ist die Abstimmung mit der Behörde vor Beginn der Arbeiten besonders wichtig. Eine nachträgliche Reparatur der Unterlagen gelingt dort oft nicht.',
          '**Die Bank nicht informieren.** Ein niedriger steuerlicher Gewinn kann bei Kreditgesprächen Fragen auslösen. Zeigen Sie, welcher Teil auf Sonderabschreibungen beruht und wie das Ergebnis ohne sie aussieht.',
        ],
      },
      {
        h: 'Checkliste für das Gespräch mit der Steuerkanzlei',
        p: [
          'Mit guter Vorbereitung wird aus einem langen Termin ein kurzer. Bringen Sie diese Angaben mit:',
        ],
        list: [
          'Art des Guts, Kaufpreis und voraussichtliches Lieferdatum',
          'geplante Nutzung und mögliche private Anteile',
          'Gewinn des Vorjahres und Schätzung für die nächsten Jahre',
          'offene Investitionsabzugsbeträge mit Jahr und Fristende',
          'Finanzierung, Monatsrate und gewünschte Liquiditätsreserve',
          'geplanter Verkauf, Betriebsübergabe oder Änderung der Rechtsform',
        ],
        after: [
          'Bitten Sie anschließend um zwei Varianten: möglichst früher Abzug und gleichmäßiger Abzug. Vergleichen Sie die Steuer über mindestens fünf Jahre. Fragen Sie auch, welche Unterlagen Sie sofort aufbewahren müssen und bis wann eine Entscheidung nötig ist.',
          'Wenn beide Varianten fast gleich ausfallen, wählen Sie die einfachere. Eine gut verstandene Lösung ist im Alltag oft mehr wert als ein kleiner rechnerischer Vorteil, den niemand überwacht. Für betriebliche Güter finden Sie die Einzelheiten unter [Sonderabschreibung nach § 7g](/sonderabschreibung-7g).',
        ],
      },
    ],
    faq: [
      {
        q: 'Was ist eine Sonderabschreibung?',
        a: 'Eine zusätzliche Abschreibung neben der regulären AfA, die das Gesetz für bestimmte Investitionen erlaubt. Sie verschiebt Aufwand in die ersten Jahre. Insgesamt wird nicht mehr als die Anschaffungskosten abgeschrieben.',
      },
      {
        q: 'Welche Sonderabschreibungen gibt es 2026?',
        a: 'Für Unternehmer vor allem die Sonderabschreibung nach § 7g EStG (bis 40 %) und, als besondere Form der AfA, die 75-%-Regel für E-Fahrzeuge, für Vermieter die Sonder-AfA für den Mietwohnungsneubau nach § 7b EStG (4 × 5 %). Dazu kommen erhöhte Absetzungen für Baudenkmale und Sanierungsgebiete.',
      },
      {
        q: 'Kann ich mehrere Sonderabschreibungen kombinieren?',
        a: 'Für dasselbe Wirtschaftsgut grundsätzlich nicht (§ 7a Abs. 5 EStG). Kombinierbar sind aber Sonderabschreibung und reguläre AfA, auch die degressive, sowie § 7g-Sonderabschreibung und Investitionsabzugsbetrag.',
      },
      {
        q: 'Muss ich eine Sonderabschreibung beantragen?',
        a: 'Für die Sonderabschreibung nach § 7g ist kein eigener Antrag nötig. Sie wird in der Gewinnermittlung berücksichtigt. Bei Immobilien und Denkmalen sind zusätzliche Nachweise oder Bescheinigungen erforderlich.',
      },
      {
        q: 'Verfällt eine nicht genutzte Sonderabschreibung?',
        a: 'Bei § 7g entfällt die Möglichkeit nach dem Kaufjahr und den vier Folgejahren. Die Kosten sind damit aber nicht verloren, sondern werden weiter über die normale Abschreibung berücksichtigt.',
      },
    ],
    sources: [
      { label: '§ 7a EStG', url: 'https://www.gesetze-im-internet.de/estg/__7a.html' },
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 7b EStG', url: 'https://www.gesetze-im-internet.de/estg/__7b.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Cluster „AfA-Rechner“: afa-tabelle nutzungsdauer · afa tabelle · afa rechner · abschreibung berechnen ·
  // degressive afa berechnen · nutzungsdauer pkw/computer. Tool page (components/AfaRechner via ArticleView tool slot).
  // Abgrenzung: /degressive-afa owns „degressive afa 2025/2026“ (rules) and links here for the calculation.
  {
    slug: 'afa-rechner',
    path: '/afa-rechner',
    title: 'AfA-Rechner mit AfA-Tabelle: Nutzungsdauer und Abschreibung berechnen',
    seoTitle: 'AfA-Rechner 2026 mit AfA-Tabelle und Nutzungsdauer',
    description:
      'Abschreibung berechnen: AfA-Rechner für lineare und degressive AfA, mit IAB und Sonderabschreibung. Dazu die AfA-Tabelle mit wichtigen Nutzungsdauern.',
    teaser: 'Linear oder degressiv, mit IAB und Sonder-AfA: Abschreibung Jahr für Jahr berechnen, plus AfA-Tabelle.',
    icon: '🧾',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'tiny-house-iab'],
    related: ['degressive-afa-investitionsbooster', 'iab-und-sonderabschreibung', 'sonderabschreibung', 'bewegliche-wirtschaftsgueter'],
    intro:
      'Mit dem AfA-Rechner berechnen Sie die Abschreibung eines beweglichen Wirtschaftsguts Jahr für Jahr: linear oder degressiv, auf Wunsch mit Kürzung durch einen Investitionsabzugsbetrag und mit Sonderabschreibung. Die passende Nutzungsdauer finden Sie in der AfA-Tabelle unter dem Rechner.',
    updated: 'Dezember 2026',
    keyFacts: [
      '**Linear:** Kosten geteilt durch Nutzungsdauer, im ersten Jahr nach Monaten.',
      '**Degressiv:** bis 30 % vom Restwert bei Anschaffung vom 1.7.2025 bis 31.12.2027.',
      'Güter bis **800 € netto** können sofort abgezogen werden.',
      'Die amtliche **AfA-Tabelle** ist der übliche Ausgangspunkt für die Nutzungsdauer.',
    ],
    sections: [
      {
        h: 'So benutzen Sie den AfA-Rechner',
        p: [
          'Halten Sie vier Angaben bereit: Anschaffungskosten, Monat und Jahr des Kaufs sowie die Nutzungsdauer. Damit erhalten Sie bereits einen einfachen Abschreibungsplan. Wählen Sie zunächst die lineare Methode. Sie ist leicht zu überprüfen und zeigt, wie der Aufwand ohne besondere Vergünstigungen verteilt wäre.',
          'Im zweiten Schritt wechseln Sie zur degressiven Methode. Vergleichen Sie nicht nur das erste Jahr, sondern auch die Beträge am Ende. Danach können Sie einen IAB und die Sonderabschreibung ergänzen. Verändern Sie immer nur eine Angabe. Dann sehen Sie, welcher Baustein welche Wirkung hat.',
          'Das Ergebnis ist ein Planungswert. Es ersetzt kein Anlagenverzeichnis und keine steuerliche Prüfung. Ob Ihr Betrieb die Gewinngrenzen einhält oder ob das Gut ausreichend betrieblich genutzt wird, kann ein Rechner nicht wissen.',
        ],
        sub: [
          {
            h: 'Die Ergebnisse auf Plausibilität prüfen',
            p: [
              'Addieren Sie alle Jahresbeträge. Zusammen müssen sie die Anschaffungskosten abzüglich einer IAB-Kürzung ergeben. Der Restwert darf nie unter null fallen. Bei einer linearen Abschreibung sollten die vollen Jahre gleich hoch sein, nur das erste und letzte Jahr können durch den Kaufmonat abweichen. Mit diesen drei Blicken erkennen Sie die meisten Eingabefehler.',
              'Vergleichen Sie danach den errechneten Aufwand mit dem erwarteten Gewinn. Ein Abzug von 40.000 € wirkt bei 100.000 € Einkommen anders als bei 30.000 €. Der AfA-Rechner zeigt die Abschreibung, nicht die persönliche Steuer. Für die Wirkung eines IAB auf den Steuerbetrag gibt es den [IAB-Rechner](/iab-rechner).',
            ],
          },
        ],
      },
      {
        h: 'AfA-Tabelle: Nutzungsdauer der wichtigsten Wirtschaftsgüter',
        p: [
          'Die Nutzungsdauer entnehmen Sie den **amtlichen AfA-Tabellen** des Bundesfinanzministeriums. Die Tabelle für allgemein verwendbare Anlagegüter (AfA-Tabelle AV) gilt branchenübergreifend, daneben gibt es Branchentabellen. Die häufigsten Werte:',
        ],
        table: {
          head: ['Wirtschaftsgut', 'Nutzungsdauer', 'AfA linear pro Jahr'],
          rows: [
            ['Computer, Peripherie, Software', '1 Jahr (wahlweise)', '100 %'],
            ['Mobiltelefone', '5 Jahre', '20 %'],
            ['Pkw, Kombi', '6 Jahre', '16,67 %'],
            ['Registrierkassen', '6 Jahre', '16,67 %'],
            ['Motorräder, Fahrräder', '7 Jahre', '14,29 %'],
            ['Kopiergeräte', '7 Jahre', '14,29 %'],
            ['Wohnmobile, Wohnwagen', '8 Jahre', '12,5 %'],
            ['Gabelstapler', '8 Jahre', '12,5 %'],
            ['Lkw, Sattelzugmaschinen', '9 Jahre', '11,11 %'],
            ['Anhänger', '11 Jahre', '9,09 %'],
            ['Büromöbel', '13 Jahre', '7,69 %'],
            ['Photovoltaikanlage', '20 Jahre', '5 %'],
            ['Batteriespeicher (Großspeicher)', 'kein amtlicher Wert, in der Praxis oft 10 Jahre', '10 %'],
          ],
          note: 'Die AfA-Tabellen binden das Finanzamt, für Sie sind sie ein Anhaltspunkt: Eine kürzere tatsächliche Nutzungsdauer können Sie im Einzelfall nachweisen. Computer-Hardware und Software dürfen seit 2021 wahlweise über ein Jahr abgeschrieben werden.',
        },
        sub: [
          {
            h: 'So lesen Sie die Tabelle',
            p: [
              'Suchen Sie zuerst in der Tabelle Ihrer Branche, sofern es eine gibt. Ein Gerät in einer Bäckerei kann dort anders eingeordnet sein als in einer allgemeinen Werkstatt. Finden Sie keinen passenden Eintrag, hilft die allgemeine Tabelle. Vergleichen Sie Funktion und Beanspruchung und nicht nur den Namen.',
              'Für neue Technik fehlt manchmal ein amtlicher Wert. Dann muss die Nutzungsdauer geschätzt werden. Brauchbare Grundlagen sind Herstellerangaben, Garantiezeiten, Erfahrungen mit ähnlichen Geräten und die geplante tägliche Nutzung. Notieren Sie die Begründung. Eine kurze, nachvollziehbare Notiz ist besser als eine Zahl, an deren Herkunft sich niemand erinnert.',
            ],
          },
          {
            h: 'Gebrauchte Güter',
            p: [
              'Ein vier Jahre alter Transporter hat normalerweise keine neun neuen Jahre vor sich. Maßgeblich ist die voraussichtliche restliche Nutzungsdauer. Laufleistung, Zustand und Einsatz sind wichtiger als eine einfache Subtraktion. Ein gepflegtes Fahrzeug kann länger halten, eine stark beanspruchte Maschine kürzer.',
              'Je kürzer die restliche Nutzungsdauer, desto höher ist die jährliche AfA. Setzen Sie sie aber nicht nur aus diesem Grund niedrig an. Wird dasselbe Gut danach noch viele Jahre problemlos genutzt, kann das Fragen auslösen.',
            ],
          },
          {
            h: 'Wenn Ihr Gut nicht in der Tabelle steht',
            p: [
              'Suchen Sie zuerst nach einem ähnlichen Gut mit vergleichbarer Beanspruchung. Für manche Branchen gibt es eigene AfA-Tabellen, die Vorrang vor der allgemeinen Tabelle haben können. Findet sich auch dort nichts, wird die Nutzungsdauer geschätzt. Hilfreich sind Herstellerangaben, Wartungspläne und die eigene Erfahrung mit dem Vorgängergerät.',
              'Schreiben Sie die Begründung in zwei oder drei Sätzen auf. „Das Vorgängergerät lief sechs Jahre im Zweischichtbetrieb, Wartungsnachweise liegen bei“ ist deutlich stärker als eine Zahl ohne Erklärung.',
            ],
          },
        ],
      },
      {
        h: 'So wird die AfA berechnet',
        p: [
          '**Linear:** Anschaffungskosten geteilt durch Nutzungsdauer. 60.000 € bei sechs Jahren ergeben 10.000 € pro Jahr. Im Jahr der Anschaffung wird **monatsgenau** gerechnet: Bei Kauf im Oktober zählen drei Monate, also 2.500 €.',
          '**Degressiv:** ein fester Prozentsatz vom jeweiligen Restwert, höchstens das Dreifache des linearen Satzes und höchstens 30 %. Für bewegliche Wirtschaftsgüter ist das nur bei Anschaffung vom 1.7.2025 bis 31.12.2027 erlaubt. Sobald die lineare AfA auf den Restwert höher ist, darf gewechselt werden, der Rechner macht das automatisch. Die Regeln erklärt [Degressive AfA 2025 und 2026](/degressive-afa).',
          'Maßgeblich sind die **Netto-Anschaffungskosten** einschließlich Nebenkosten wie Transport und Montage, wenn Sie zum Vorsteuerabzug berechtigt sind.',
        ],
        sub: [
          {
            h: 'Was zu den Anschaffungskosten gehört',
            p: [
              'Neben dem Kaufpreis zählen Kosten, die nötig sind, um das Gut in einen betriebsbereiten Zustand zu versetzen. Dazu gehören oft Fracht, Montage, Anschluss und Überführung. Rabatte und Skonti mindern den Betrag. Ein Servicevertrag für die nächsten zwei Jahre ist dagegen laufender Aufwand.',
              'Sind Sie nicht zum Vorsteuerabzug berechtigt, gehört die Umsatzsteuer in der Regel zu den Kosten. Ein Kleinunternehmer schreibt für ein Gerät von 1.000 € netto also meist 1.190 € ab. Die Grenze von 800 € für geringwertige Güter wird trotzdem anhand des Nettobetrags geprüft.',
            ],
          },
          {
            h: 'Wann die AfA beginnt und endet',
            p: [
              'Sie beginnt mit der Anschaffung, nicht erst mit der ersten Nutzung. Wird eine Maschine im November betriebsbereit geliefert und im Januar eingeschaltet, zählt der November. Bei Verkauf oder Verschrottung endet die Abschreibung. Der verbleibende Buchwert wird dann berücksichtigt und einem Verkaufserlös gegenübergestellt.',
              'Ist das Gut vollständig abgeschrieben, dürfen Sie es weiter benutzen. Es verursacht dann nur keinen AfA-Aufwand mehr. Häufig bleibt es mit einem Erinnerungswert von 1 € im Verzeichnis.',
            ],
          },
        ],
      },
      {
        h: 'Linear oder degressiv? Zwei Güter im Vergleich',
        p: [
          'Die Nutzungsdauer entscheidet stark darüber, was die degressive Methode bringt. Das zeigen zwei Güter für je **60.000 € netto**, beide im Januar 2027 gekauft:',
        ],
        table: {
          head: ['Nutzungsdauer', 'Linear im ersten Jahr', 'Degressiv im ersten Jahr', 'Unterschied'],
          rows: [
            ['5 Jahre', '12.000 €', '18.000 €', '6.000 €'],
            ['8 Jahre', '7.500 €', '18.000 €', '10.500 €'],
            ['10 Jahre', '6.000 €', '18.000 €', '12.000 €'],
            ['13 Jahre', '4.615 €', '13.846 €', '9.231 €'],
            ['15 Jahre', '4.000 €', '12.000 €', '8.000 €'],
          ],
          note: 'Höchstsatz dreifacher linearer Satz, maximal 30 %. Ohne IAB und Sonderabschreibung.',
        },
        after: [
          'Der größte Unterschied in Euro liegt bei zehn Jahren. Dort beträgt der lineare Satz 10 %, und das Dreifache trifft genau auf die Grenze von 30 %. Bei kürzerer Nutzungsdauer ist bereits die lineare AfA hoch. Bei längerer Nutzungsdauer liegt der degressive Satz unter 30 %, bleibt aber das Dreifache des linearen.',
          'Der Vorteil im ersten Jahr wird später ausgeglichen. Bei zehn Jahren sinkt die degressive AfA im fünften Jahr auf 4.322 € und damit unter die linearen 6.000 €. Prüfen Sie deshalb, ob Ihr Gewinn dann voraussichtlich höher oder niedriger sein wird. Eine feste Regel, nach der eine Methode immer besser ist, gibt es nicht.',
        ],
      },
      {
        h: 'Geringwertige Wirtschaftsgüter und Sammelposten',
        p: ['Für günstige Anschaffungen gibt es Vereinfachungen:'],
        list: [
          '**Bis 800 € netto:** Sofortabzug als geringwertiges Wirtschaftsgut (GWG) im Jahr der Anschaffung möglich.',
          '**250 € bis 1.000 € netto:** alternativ Sammelposten, der über fünf Jahre gleichmäßig aufgelöst wird.',
          '**Bis 250 € netto:** sofort als Betriebsausgabe, ohne Verzeichnis.',
        ],
        after: ['Für GWG ist ein Investitionsabzugsbetrag erlaubt, bringt aber weniger, weil der Aufwand ohnehin im ersten Jahr anfällt. Nützlich ist er vor allem, um einen offenen Rest zu verwenden.'],
        sub: [
          {
            h: 'Sofortabzug oder Sammelposten?',
            p: [
              'Der Sammelposten klingt einfach, ist aber nicht immer vorteilhaft. Ein Stuhl für 600 € könnte als GWG sofort abgezogen werden. Im Sammelposten wirkt er über fünf Jahre. Liegen viele Güter zwischen 800 € und 1.000 €, kann die Rechnung anders aussehen. Wichtig ist, dass das Wahlrecht für alle Güter des Jahres in der betreffenden Preisspanne einheitlich ausgeübt wird.',
              'Ein geringwertiges Gut muss selbstständig nutzbar sein. Ein Laptop ist es. Eine Maus allein ist technisch gesehen nicht selbstständig nutzbar, weil sie einen Computer braucht. Für Computer und bestimmtes Zubehör hilft oft die Möglichkeit, eine einjährige Nutzungsdauer anzusetzen.',
            ],
          },
        ],
      },
      {
        h: 'Abschreibung mit IAB und Sonderabschreibung',
        p: [
          'Haben Sie einen [Investitionsabzugsbetrag](/investitionsabzugsbetrag) gebildet, dürfen Sie die Anschaffungskosten um bis zu 50 % kürzen. Die AfA läuft dann von den gekürzten Kosten. Dazu kommt eine [Sonderabschreibung von bis zu 40 %](/sonderabschreibung-7g). Tragen Sie beides oben im Rechner ein, um den Effekt zu sehen.',
          'Ein durchgerechnetes Beispiel mit allen Kombinationen finden Sie unter [IAB und Sonderabschreibung](/iab-und-sonderabschreibung).',
        ],
        sub: [
          {
            h: 'Ein vollständiges Beispiel',
            p: [
              'Ein Gerät kostet 60.000 € netto, hat zehn Jahre Nutzungsdauer und wird im Januar 2027 gekauft. Ein IAB von 30.000 € ist vorhanden. Nach der Kürzung bleiben 30.000 €. Die Sonderabschreibung kann 12.000 € betragen, die degressive AfA 9.000 €. Der Restwert am Jahresende liegt dann bei 9.000 €.',
              'Ohne IAB und Sonderabschreibung wären 2027 linear nur 6.000 € Aufwand entstanden. Mit allen Möglichkeiten sind es 21.000 €, und weitere 30.000 € wurden schon im Bildungsjahr abgezogen. In den folgenden neun Jahren bleiben zusammen nur noch 9.000 €. Genau deshalb zeigt ein guter Rechner alle Jahre und nicht nur das erste.',
            ],
          },
        ],
      },
      {
        h: 'Fünf Beispiele für den schnellen Überschlag',
        p: [
          '**Laptop für 1.500 €:** Bei einjähriger Nutzungsdauer kann er im Kaufjahr vollständig berücksichtigt werden. Ein IAB ist möglich, hat aber nur einen kurzen Zeitvorteil.',
          '**Büromöbel für 6.500 €:** Bei 13 Jahren sind es linear 500 € im Jahr. Einzelne Stühle oder Tische können unter die Grenze für GWG fallen, wenn sie selbstständig nutzbar sind.',
          '**Pkw für 36.000 €:** Sechs Jahre ergeben linear 6.000 € pro Jahr oder 500 € pro Monat. Für IAB und Sonderabschreibung muss zusätzlich die hohe betriebliche Nutzung nachgewiesen werden, siehe [IAB für Pkw](/iab-pkw).',
          '**Anhänger für 11.000 €:** Bei elf Jahren sind es 1.000 € im Jahr. Wird er im Oktober gekauft, entfallen auf das erste Jahr drei Monate, also 250 €.',
          '**Photovoltaik für 100.000 €:** Zwanzig Jahre ergeben 5.000 € im Jahr. Ob die Abschreibung steuerlich wirkt, hängt davon ab, ob die Einnahmen überhaupt steuerpflichtig sind. Bei begünstigten kleinen Anlagen kann das anders sein.',
          'Rechnen Sie bei jedem Beispiel den Monat der Anschaffung mit. Das verhindert den häufigsten Fehler. Für einen Kauf am 31. Oktober zählt der Oktober vollständig, für eine Lieferung am 1. November nicht.',
          '**Gabelstapler für 24.000 €:** Acht Jahre ergeben linear 3.000 € im Jahr. Wird er im April gekauft, zählen neun Monate, also 2.250 €. Degressiv wären für das volle Jahr bis zu 7.200 € möglich, bei neun Monaten 5.400 €.',
        ],
      },
      {
        h: 'Wie die AfA den Gewinn und das Bankkonto beeinflusst',
        p: [
          'Abschreibung ist Aufwand, aber keine Zahlung. Das Geld fließt beim Kauf oder mit den Kreditraten ab. Die AfA verteilt diesen Kauf für die Steuer auf mehrere Jahre. Deshalb kann ein Betrieb Gewinn ausweisen und trotzdem wenig Geld haben, oder umgekehrt.',
          'Ein Beispiel: Eine Maschine kostet 50.000 € und wird bar bezahlt. Bei zehn Jahren linearer Abschreibung mindern im ersten vollen Jahr nur 5.000 € den Gewinn. Auf dem Konto fehlen aber 50.000 €. Wird sie finanziert, sind die Zinsen Aufwand, die Tilgung ist es nicht. Monatsrate und steuerlicher Abzug stimmen daher fast nie überein.',
          'Planen Sie mit zwei Tabellen. In die erste kommen Einzahlungen und Auszahlungen. In die zweite kommen Einnahmen, Aufwand, AfA und Gewinn. Die Verbindung zwischen beiden ist die Steuerzahlung. Wer nur eine Tabelle führt, überschätzt entweder die verfügbare Liquidität oder den Erfolg des Betriebs.',
          'Am Ende eines Kredits ist die Maschine vielleicht bezahlt, aber noch nicht vollständig abgeschrieben. Bei einer schnellen Abschreibung ist es umgekehrt. Dann laufen noch Raten, während der steuerliche Aufwand schon klein geworden ist. Legen Sie in den ersten Jahren einen Teil der Steuerersparnis zurück, damit diese Phase nicht eng wird.',
        ],
      },
      {
        h: 'Gebäude: andere Regeln',
        p: [
          'Gebäude werden nicht nach der AfA-Tabelle abgeschrieben, sondern mit gesetzlichen Sätzen: 3 % für Wohngebäude mit Fertigstellung ab 2023, 2 % für Baujahre ab 1925, 2,5 % für ältere. Für neue Mietwohnungen gibt es zusätzlich degressive AfA und Sonder-AfA. Alles dazu unter [Immobilien-Abschreibung](/immobilien-abschreibung).',
        ],
        sub: [
          {
            h: 'Warum der Rechner hier nicht passt',
            p: [
              'Bei einer Immobilie muss zuerst der Kaufpreis auf Grundstück und Gebäude verteilt werden. Nebenkosten folgen diesem Verhältnis. Baujahr, Nutzung und manchmal ein Gutachten entscheiden über den Satz. Der Rechner auf dieser Seite ist für bewegliche Güter gedacht und würde falsche Ergebnisse liefern, wenn Sie einfach einen Hauspreis eintragen.',
              'Auch fest eingebaute Technik kann eigene Regeln haben. Eine Produktionsanlage ist unter Umständen beweglich, obwohl sie verschraubt ist. Eine normale Heizung gehört meist zum Gebäude. Mehr dazu steht unter [Bewegliche Wirtschaftsgüter](/ratgeber/bewegliche-wirtschaftsgueter).',
              'Drei gute Fragen genügen für diese Runde: Was wird noch benutzt? Was wird im nächsten Jahr ersetzt? Was fehlt auf der Liste?',
              'Wer diese Antworten jedes Jahr kurz festhält, erkennt nach einiger Zeit, welche Geräte wirklich so lange halten wie angenommen.',
            ],
          },
        ],
      },
      {
        h: 'Häufige Fehler beim Abschreiben',
        p: [
          '**Alles auf zehn Jahre setzen.** Eine pauschale Dauer ist bequem, aber oft falsch. Prüfen Sie die passende Tabelle.',
          '**Reparaturen aktivieren.** Eine gewöhnliche Reparatur ist meist sofort Aufwand. Eine Erweiterung oder wesentliche Verbesserung kann dagegen abgeschrieben werden müssen.',
          '**Den Verkauf nicht melden.** Wird ein Gut verkauft, muss das Anlagenverzeichnis angepasst werden. Sonst läuft die AfA für etwas weiter, das längst nicht mehr da ist.',
          '**Privat genutzte Güter wie reine Betriebsausgaben behandeln.** Bei gemischter Nutzung sind private Anteile zu berücksichtigen. Bei IAB und Sonderabschreibung kann schon mehr als 10 % private Nutzung schaden.',
          '**Die Rechnung nicht aufteilen.** Eine Gesamtrechnung kann mehrere selbstständige Güter, Service und Material enthalten. Jede Position braucht die passende Behandlung. Bitten Sie den Verkäufer im Zweifel um Einzelpreise.',
          '**Den Buchwert mit dem tatsächlichen Wert verwechseln.** Die AfA verteilt Kosten. Sie sagt nicht, zu welchem Preis Sie das Gerät verkaufen können. Vergleichen Sie beides vor einem Austausch, damit ein möglicher Gewinn nicht überrascht.',
        ],
      },
      {
        h: 'Wann Sie die Nutzungsdauer überprüfen sollten',
        p: [
          'Eine einmal gewählte Nutzungsdauer ist kein Gesetz für alle Zeiten. Wird eine Anlage deutlich stärker beansprucht oder technisch überholt, kann eine Anpassung nötig sein. Auch ein großer Umbau kann die Lebensdauer verändern. Halten Sie den Grund mit Fotos, Werkstattberichten oder einer kurzen Beschreibung fest.',
          'Schauen Sie mindestens einmal im Jahr gemeinsam mit den Personen auf die Liste, die täglich mit den Geräten arbeiten. Die Buchhaltung sieht nur Zahlen. Die Werkstatt weiß, welche Maschine seit Monaten steht oder bald ersetzt werden muss.',
          'Entfernen Sie nichts stillschweigend. Für eine Verschrottung sollte es einen Nachweis geben, für einen Verkauf eine Rechnung. So stimmen Verzeichnis, Buchhaltung und Werkstatt wieder überein, und die nächste Investitionsplanung beginnt mit einer ehrlichen Bestandsliste.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wo finde ich die Nutzungsdauer für die AfA?',
        a: 'In den amtlichen AfA-Tabellen des Bundesfinanzministeriums. Die AfA-Tabelle AV gilt für allgemein verwendbare Anlagegüter, daneben gibt es Tabellen für einzelne Branchen.',
      },
      {
        q: 'Wie hoch ist die AfA für einen Pkw?',
        a: 'Laut AfA-Tabelle beträgt die Nutzungsdauer eines Pkw sechs Jahre, linear also 16,67 % pro Jahr. Bei Anschaffung bis Ende 2027 ist auch die degressive AfA mit 30 % möglich.',
      },
      {
        q: 'Wird im Jahr der Anschaffung die volle AfA angesetzt?',
        a: 'Nein. Bei beweglichen Wirtschaftsgütern wird im ersten Jahr monatsgenau gerechnet, der Anschaffungsmonat zählt voll. Die Sonderabschreibung nach § 7g ist dagegen nicht zeitanteilig zu kürzen.',
      },
      {
        q: 'Kann ich die Nutzungsdauer kürzer ansetzen als in der AfA-Tabelle?',
        a: 'Möglicherweise ja, wenn Sie eine kürzere tatsächliche Nutzungsdauer nachvollziehbar belegen können. Das kann an hoher Beanspruchung, Schichtbetrieb oder technischer Veralterung liegen.',
      },
      {
        q: 'Was passiert mit der AfA beim Verkauf?',
        a: 'Sie endet mit dem Verkauf. Der verbleibende Buchwert wird dem Erlös gegenübergestellt. Liegt der Erlös darüber, entsteht ein Gewinn, liegt er darunter, ein Verlust.',
      },
    ],
    sources: [
      { label: '§ 7 EStG', url: 'https://www.gesetze-im-internet.de/estg/__7.html' },
      { label: '§ 6 Abs. 2 und 2a EStG', url: 'https://www.gesetze-im-internet.de/estg/__6.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Cluster „PV-Rendite“: photovoltaik rendite lüge · photovoltaik rendite · pv rendite berechnen · rendite solaranlage.
  // Abgrenzung: /pv-direktinvestment owns „pv direktinvestment“ (how the model works), /solarpark-anteile-kaufen owns
  // „solarpark anteile“. This page owns the MATH and the honest check of return figures.
  // IRR (annuity, no residual): 10 %×20 J. = 7,75 % · 8 %×15 J. = 2,37 % · 8 %×20 J. = 4,96 % · 15 %×15 J. = 12,4 %.
  // Example „9,5 %“: gross 9,5 % −0,5 %/J., costs 2 % +2 %/J., Rückbau 3 % → IRR 2,8 %.
  {
    slug: 'photovoltaik-rendite',
    path: '/photovoltaik-rendite',
    group: 'wissenswertes',
    title: 'Photovoltaik-Rendite: Was wirklich übrig bleibt',
    seoTitle: 'Photovoltaik Rendite: Wahrheit oder Lüge? So rechnen Sie',
    description:
      'Photovoltaik-Rendite realistisch berechnen: warum 10 % Rückfluss keine 10 % Rendite sind, welche Kosten oft fehlen und wie Sie Anbieterangaben prüfen.',
    teaser: 'Rückfluss ist nicht Rendite: Rechentricks bei PV-Angeboten erkennen und die echte Rendite selbst überschlagen.',
    icon: '☀️',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab'],
    related: ['photovoltaik-investment', 'solarpark-anteile-kaufen', 'iab-photovoltaik', 'batteriespeicher-investment'],
    intro:
      'Wer „Photovoltaik Rendite Lüge“ sucht, hat meist ein Angebot mit 8, 10 oder 12 % vor sich und ahnt, dass die Zahl zu schön ist. Oft ist sie nicht falsch, sondern anders gemeint: als jährlicher Rückfluss, vor Kosten, mit eingerechnetem Steuervorteil. Diese Seite zeigt, wie Sie aus einer Werbezahl die echte Rendite machen, für die eigene Dachanlage wie für ein Direktinvestment.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Ein jährlicher Rückfluss von 8 % über 20 Jahre entspricht ohne Restwert nur rund **5 % Rendite**.',
      'Entscheidend ist der **interne Zinsfuß** nach allen Kosten, vor Steuern und ohne IAB-Effekt.',
      'Schon **10 % weniger Ertrag** können die Rendite fast halbieren.',
      'Bei der Dachanlage zählt vor allem der **Eigenverbrauch**, beim Solarpark der Vertrag.',
    ],
    sections: [
      {
        h: 'Rückfluss ist nicht Rendite',
        p: [
          'Der häufigste Trick ist keiner, sondern ein Begriffsproblem. Viele Angebote nennen den **jährlichen Rückfluss** in Prozent des Kaufpreises. Ein Teil dieses Rückflusses ist aber nur Ihr eigenes Geld, das zurückkommt. Eine Anlage, die nach 20 Jahren nichts mehr wert ist, muss in dieser Zeit erst einmal den Kaufpreis zurückzahlen, bevor sie etwas verdient.',
          'Die echte Rendite ist der **interne Zinsfuß** (IRR): der Zins, zu dem sich Ihr Kapital tatsächlich verzinst. So unterscheiden sich die beiden Zahlen:',
        ],
        table: {
          head: ['Beworben: jährlicher Rückfluss', 'Laufzeit, Restwert 0', 'Echte Rendite (IRR)'],
          rows: [
            ['8 %', '15 Jahre', '2,4 %'],
            ['8 %', '20 Jahre', '5,0 %'],
            ['10 %', '20 Jahre', '7,8 %'],
            ['15 %', '15 Jahre', '12,4 %'],
          ],
          note: 'Gleichbleibende Rückflüsse, kein Restwert, vor Steuern. Eigene Berechnung.',
        },
        after: ['Fragen Sie deshalb immer: Ist die Zahl ein Rückfluss, eine Ausschüttung oder ein interner Zinsfuß? Und über welche Laufzeit?'],
        sub: [
          {
            h: 'Den internen Zinsfuß ohne Finanzstudium verstehen',
            p: [
              'Stellen Sie sich ein Konto vor, auf das Sie 100.000 € einzahlen. Jedes Jahr heben Sie den Betrag ab, den die Solaranlage ausschüttet. Der interne Zinsfuß ist der Zinssatz, bei dem das Konto nach der letzten Auszahlung genau auf null steht. Zahlt die Anlage jährlich 8.000 € über 20 Jahre, muss das Konto rund 5 % Zinsen bringen. Zahlt sie dieselben 8.000 € nur 15 Jahre lang, reichen 2,4 %.',
              'Das Bild zeigt auch, warum die Laufzeit so wichtig ist. In den ersten zwölfeinhalb Jahren bekommen Sie bei 8 % Rückfluss nur Ihr eigenes Geld zurück. Alles, was verdient wird, liegt in den Jahren danach, und damit in der Zeit, über die man heute am wenigsten weiß.',
            ],
          },
          {
            h: 'Amortisation ist noch einmal etwas anderes',
            p: [
              'Manche Angebote nennen statt einer Rendite die Zeit, nach der das eingesetzte Geld zurück ist. Eine kurze Amortisation klingt sicher, sagt aber nichts darüber, was danach passiert. Eine Anlage mit zehn Jahren Amortisation und zehn Jahren Laufzeit bringt genau 0 %. Dieselbe Anlage mit 20 Jahren Laufzeit kommt auf 7,8 %. Lassen Sie sich deshalb immer beide Zahlen geben.',
            ],
          },
        ],
      },
      {
        h: 'Fünf Posten, die in schönen Rechnungen fehlen',
        p: [],
        list: [
          '**Laufende Kosten:** Pacht, Versicherung, Wartung, technische und kaufmännische Betriebsführung, Direktvermarktung, Messstellenbetrieb. Zusammen oft 1,5 bis 2,5 % des Kaufpreises pro Jahr, mit Preissteigerung.',
          '**Wechselrichter:** Halten meist keine 20 Jahre. Ein Austausch gehört in die Rechnung.',
          '**Degradation:** Module verlieren pro Jahr etwa 0,3 bis 0,5 % Leistung.',
          '**Rückbau:** Am Ende von Pacht und Laufzeit muss die Anlage oft auf Kosten des Eigentümers abgebaut werden.',
          '**Erlöse:** Seit dem Solarspitzengesetz (2025) gibt es für neue Anlagen bei negativen Strompreisen keine Vergütung. An sonnigen Mittagen sinken die Marktpreise für Solarstrom ohnehin. Wer mit konstanten Erlösen über 20 Jahre rechnet, rechnet zu optimistisch.',
        ],
        after: [
          'Wie stark das wirkt, zeigt ein Beispiel: Ein Angebot nennt **9,5 %** jährlichen Ertrag. Mit 2 % Betriebskosten (plus 2 % Steigerung pro Jahr), 0,5 % Degradation und 3 % Rückbaukosten nach 20 Jahren bleibt eine echte Rendite von etwa **2,8 %** vor Steuern.',
        ],
        sub: [
          {
            h: 'Was die Degradation über 20 Jahre bedeutet',
            p: [
              'Ein halbes Prozent pro Jahr klingt nach nichts. Nach 20 Jahren liegt der Ertrag damit aber rund 9 % unter dem des ersten Jahres. Gleichzeitig steigen die Kosten. Werden aus 1.800 € bei 2 % Steigerung im zwanzigsten Jahr rund 2.600 €, schrumpft der Überschuss von zwei Seiten. Eine Rechnung, die Jahr für Jahr denselben Betrag ausweist, kann nicht stimmen.',
            ],
          },
          {
            h: 'Negative Strompreise und Abregelung',
            p: [
              'Scheint überall in Deutschland die Sonne und ist die Nachfrage gering, fallen die Preise an der Börse zeitweise unter null. Neue Anlagen bekommen für diese Zeiten keine Vergütung, wobei das Gesetz unter bestimmten Bedingungen eine Verlängerung des Vergütungszeitraums vorsieht. Dazu kommt, dass Netzbetreiber Anlagen bei Engpässen drosseln können. Fragen Sie, mit wie vielen Stunden die Prognose rechnet und ob entschädigt wird.',
            ],
          },
        ],
      },
      {
        h: 'Durchgerechnet: 100.000 € über 20 Jahre',
        p: [
          'Wie empfindlich eine Solarrechnung reagiert, sieht man am besten an einem durchgehenden Beispiel. Wir nehmen eine Anlage für **100.000 € netto** an, die im ersten Jahr **10.000 €** Stromerlös bringt. Der Ertrag sinkt jährlich um 0,5 %. Die laufenden Kosten betragen 1.800 € und steigen um 2 % pro Jahr. Im zwölften Jahr kostet ein neuer Wechselrichter 4.000 €, am Ende der Rückbau 3.000 €.',
          'Das sind **Annahmen zur Veranschaulichung** und keine Marktdaten. Im ersten Jahr bleiben 8.200 € übrig, im dritten rund 8.030 €, im letzten vor dem Rückbau noch knapp 6.500 €. Zusammengezählt fließen in 20 Jahren rund 140.000 € zurück. Der Überschuss beträgt also etwa 40.000 €, und die Rendite liegt bei **3,7 %** vor Steuern. Aus „10 % Ertrag“ sind gut ein Drittel davon geworden.',
          'Ändert man nur jeweils eine Annahme, ergibt sich folgendes Bild:',
        ],
        table: {
          head: ['Was sich ändert', 'Rendite (IRR) vor Steuern'],
          rows: [
            ['Ausgangsfall', '3,7 %'],
            ['Ertrag 10 % niedriger', '2,0 %'],
            ['Laufende Kosten 50 % höher', '1,8 %'],
            ['Kaufpreis 10 % höher', '2,6 %'],
            ['Anlage startet ein Jahr später', '3,3 %'],
            ['Laufzeit 15 statt 20 Jahre', '0,9 %'],
            ['Laufzeit 25 statt 20 Jahre', '5,0 %'],
          ],
          note: 'Eigene Berechnung mit den genannten Annahmen. Rückbau jeweils im letzten Jahr.',
        },
        after: [
          'Drei Dinge fallen auf. Erstens wirken kleine Abweichungen stark: Zehn Prozent weniger Ertrag kosten fast die Hälfte der Rendite. Zweitens ist die Laufzeit der größte Hebel, weshalb Pachtvertrag und technischer Zustand nach Jahr 20 so wichtig sind. Drittens reichen schon mäßige Kostensteigerungen, um aus einer ordentlichen eine magere Anlage zu machen.',
          'Bitten Sie den Anbieter deshalb um genau diese Variationen. Wer sein Projekt kennt, kann in wenigen Minuten zeigen, was bei zehn Prozent weniger Ertrag passiert. Wer nur ein einziges Szenario hat, zeigt Ihnen meist das beste.',
        ],
      },
      {
        h: 'Steuervorteil ist keine Rendite',
        p: [
          'Viele Angebote rechnen den Effekt aus [Investitionsabzugsbetrag](/investitionsabzugsbetrag) und [Sonderabschreibung](/sonderabschreibung-7g) in die Rendite ein. Der Steuervorteil ist real, aber überwiegend eine **Stundung**: Was heute weniger gezahlt wird, wird später mit höheren Gewinnen nachgeholt. Ein echter Vorteil entsteht durch den Zinseffekt und durch niedrigere Steuersätze in späteren Jahren.',
          'Lassen Sie sich deshalb die Rendite **vor Steuern** und **nach Steuern** getrennt zeigen. Ein Projekt, das vor Steuern nicht trägt, wird durch den IAB nicht gut, nur früher bezahlt. Wann der IAB bei PV überhaupt möglich ist, erklärt [IAB Photovoltaik](/iab-photovoltaik).',
        ],
        sub: [
          {
            h: 'Wie groß der Zinseffekt wirklich ist',
            p: [
              'Angenommen, ein IAB senkt Ihre Steuer um 20.000 €, und Sie zahlen diesen Betrag im Durchschnitt fünf Jahre später nach. Legen Sie das Geld in der Zwischenzeit zu 3 % an, bringt das vor Steuern rund 3.200 €. Das ist ein brauchbarer Vorteil, aber eben nicht 20.000 €. Wer in seiner Rechnung die volle Ersparnis als Ertrag des ersten Jahres verbucht und die spätere höhere Steuer weglässt, rechnet sich reich.',
              'Größer wird der Effekt, wenn Ihr Steuersatz später dauerhaft sinkt, etwa weil Sie in einigen Jahren in Rente gehen. Dann bleibt ein Teil der Ersparnis endgültig bei Ihnen. Umgekehrt verlieren Sie, wenn Ihr Satz steigt. Verlässlich sagen lässt sich das für zehn Jahre im Voraus selten.',
            ],
          },
        ],
      },
      {
        h: 'Eigene Dachanlage: anders rechnen',
        p: [
          'Bei der eigenen Anlage auf dem Wohnhaus entscheidet der **Eigenverbrauch**. Jede selbst genutzte Kilowattstunde spart den vollen Strompreis, jede eingespeiste bringt nur die Einspeisevergütung, die für Neuanlagen deutlich unter dem Bezugspreis liegt. Eine Anlage, die 30 % ihres Stroms selbst nutzt, rechnet sich ganz anders als eine mit 60 %.',
          'Einnahmen aus Anlagen bis 30 kWp je Wohn- oder Gewerbeeinheit (höchstens 100 kWp pro Person oder Mitunternehmerschaft) sind seit 2022 grundsätzlich einkommensteuerfrei. Beim Kauf einer begünstigten Anlage am Wohnhaus gilt seit 2023 ein Umsatzsteuersatz von 0 %. Damit entfällt aber auch der IAB, weil es keinen Gewinn gibt, der gemindert werden könnte. Optimistische Eigenverbrauchsquoten und Strompreise, die jedes Jahr kräftig steigen, sind die typischen Stellschrauben in Verkaufsrechnungen.',
        ],
        sub: [
          {
            h: 'Ein Beispiel mit 10 kWp',
            p: [
              'Eine Anlage mit 10 kWp kostet in unserem Beispiel 14.000 € und erzeugt 9.500 kWh im Jahr. Strom aus dem Netz kostet 32 Cent, für eingespeisten Strom gibt es 7,8 Cent. Dazu kommen 200 € jährliche Kosten und ein neuer Wechselrichter für 1.500 € im dreizehnten Jahr. Auch das sind Annahmen. Setzen Sie Ihre eigenen Angebote und die aktuell gültige Vergütung ein.',
              'Bei **30 % Eigenverbrauch** bringt die Anlage im ersten Jahr rund 1.230 € und über 20 Jahre eine Rendite von etwa **4,9 %**. Bei **60 % Eigenverbrauch** sind es rund 1.920 € und **11,4 %**. Beide Anlagen sind technisch identisch. Der Unterschied liegt allein darin, wer den Strom wann verbraucht.',
              'Rechnet der Verkäufer zusätzlich mit 3 % Strompreissteigerung pro Jahr, werden aus 4,9 % auf dem Papier 7,2 %, ohne dass eine einzige Kilowattstunde mehr entsteht. Fragen Sie deshalb nach dem Ergebnis bei konstantem Strompreis. Ist die Anlage auch dann in Ordnung, sind steigende Preise ein willkommenes Extra.',
            ],
          },
          {
            h: 'Wann ein hoher Eigenverbrauch realistisch ist',
            p: [
              'Ohne Speicher verbraucht ein gewöhnlicher Haushalt nur einen kleineren Teil seines Solarstroms selbst, weil mittags niemand zu Hause ist. Wärmepumpe, Elektroauto und ein Batteriespeicher erhöhen den Anteil. Allerdings kostet der Speicher ebenfalls Geld. Seine Anschaffung gehört in dieselbe Rechnung, sonst steht auf der einen Seite ein hoher Eigenverbrauch und auf der anderen fehlt der Preis dafür.',
            ],
          },
        ],
      },
      {
        h: 'Direktinvestment und Solarpark',
        p: [
          'Beim [PV-Direktinvestment](/pv-direktinvestment) kaufen Sie eine Anlage oder einen abgegrenzten Teil eines Solarparks, ein Betreiber kümmert sich um den Rest. Die Rendite hängt hier vor allem an den Verträgen: Pachtdauer, Kosten des Betreibers, Vermarktung des Stroms und was am Ende mit der Anlage passiert. Ein Vergleich mit Fonds und Aktien steht unter [Solarpark-Anteile kaufen](/solarpark-anteile-kaufen).',
          'Anders als auf dem eigenen Dach gibt es hier keinen Eigenverbrauch, der teuren Netzstrom ersetzt. Der gesamte Strom wird verkauft. Damit hängt der Ertrag vollständig an der Vergütung und am Marktpreis. Wer eine Werbezahl für Dachanlagen mit 60 % Eigenverbrauch im Kopf hat, vergleicht Äpfel mit Birnen.',
        ],
        sub: [
          {
            h: 'Feste Vergütung, Abnahmevertrag oder Marktpreis',
            p: [
              'Eine **feste Förderung** nach dem EEG läuft in der Regel 20 Jahre und macht die Prognose einfacher. Ein **Stromabnahmevertrag** (PPA) legt den Preis für einige Jahre mit einem Unternehmen fest. Er ist nur so gut wie die Zahlungsfähigkeit des Abnehmers. Beim Verkauf zum **Marktpreis** tragen Sie die Schwankungen selbst. In der Praxis gibt es Mischungen, zum Beispiel sieben Jahre Abnahmevertrag und danach Markt. Schauen Sie dann besonders genau auf die Jahre ab acht.',
            ],
          },
          {
            h: 'Garantierte Zahlungen richtig einordnen',
            p: [
              'Manche Betreiber versprechen eine feste Pacht, unabhängig vom Wetter. Das klingt nach Sicherheit, verschiebt das Risiko aber nur: Statt vom Ertrag der Sonne hängen Sie nun von der Zahlungsfähigkeit des Betreibers ab. Liegt die versprochene Zahlung über dem, was die Anlage selbst erwirtschaften kann, muss die Differenz irgendwoher kommen. Rechnen Sie deshalb auch bei einer Festpacht nach, was die Module am Markt einbringen würden.',
            ],
          },
        ],
      },
      {
        h: 'Mit welchen Alternativen Sie vergleichen sollten',
        p: [
          'Eine Rendite ist erst im Vergleich aussagekräftig. Drei Prozent können viel sein, wenn das Geld sicher und jederzeit verfügbar ist, und wenig, wenn es 20 Jahre in einer technischen Anlage an einem einzigen Ort steckt. Vergleichen Sie deshalb immer Anlagen mit ähnlicher Laufzeit und ähnlichem Risiko.',
          'Ein einfacher Maßstab sind die Zinsen lang laufender Bundesanleihen. Alles, was Sie darüber hinaus verdienen, ist die Entschädigung für Technik, Markt, Vertragspartner und die lange Bindung. Beträgt der Abstand nur wenige Zehntel, lohnt sich das Risiko kaum. Der Vergleich sollte vor Steuern erfolgen, weil Zinsen im Privatvermögen und Gewinne eines Gewerbebetriebs unterschiedlich besteuert werden.',
          'Auch die Finanzierung verändert die Zahl. Wer einen Teil mit Kredit bezahlt, kann die Rendite auf das eigene Geld erhöhen, solange der Kreditzins unter der Rendite der Anlage liegt. Liegt er darüber, dreht sich der Effekt um. Im Beispiel oben mit 3,7 % Rendite würde ein Kredit zu 4,5 % das Ergebnis verschlechtern. Höhere „Eigenkapitalrenditen“ in Prospekten beruhen oft vor allem auf diesem Hebel.',
          'Und schließlich zählt die Streuung. Eine ordentliche Rendite rechtfertigt es nicht, die gesamte Rücklage in ein Projekt zu stecken. Andere bewegliche Güter wie [Batteriespeicher](/batteriespeicher-investment) oder [Container](/mietcontainer-iab) haben andere Laufzeiten und andere Risiken. Wie sich die Modelle unterscheiden, zeigt die Übersicht zum [Direktinvestment im Betreibermodell](/ratgeber/iab-direktinvestment-betreibermodell).',
        ],
      },
      {
        h: 'Checkliste: Renditeangaben prüfen',
        p: [],
        list: [
          'Ist die Zahl ein interner Zinsfuß oder ein jährlicher Rückfluss?',
          'Vor oder nach Steuern? Ist ein IAB-Effekt eingerechnet?',
          'Welche Kosten sind enthalten, und mit welcher Steigerung?',
          'Mit welchem Ertrag (kWh pro kWp) wird gerechnet, gibt es ein unabhängiges Ertragsgutachten?',
          'Welche Strompreise werden nach Ende einer festen Vergütung oder eines Abnahmevertrags angenommen?',
          'Wer trägt Rückbau und Wechselrichtertausch?',
          'Was passiert, wenn der Betreiber ausfällt?',
        ],
        sub: [
          {
            h: 'So rechnen Sie in zehn Minuten selbst',
            p: [
              'Öffnen Sie eine Tabelle. In die erste Zelle schreiben Sie den Kaufpreis mit Minuszeichen. Darunter folgt für jedes Jahr eine Zeile mit Erlös, Kosten und Überschuss. Im ersten Jahr übernehmen Sie die Zahlen des Anbieters, danach senken Sie den Erlös jeweils um 0,5 % und erhöhen die Kosten um 2 %. Im Jahr 12 oder 13 ziehen Sie den Wechselrichter ab und im letzten Jahr den Rückbau.',
              'Markieren Sie dann die gesamte Spalte der Überschüsse und verwenden Sie die Funktion **IKV**. Das Ergebnis ist die Rendite vor Steuern. Kopieren Sie das Blatt und verändern Sie eine Annahme nach der anderen. Nach der dritten Variante wissen Sie mehr über das Angebot als nach zehn Seiten Prospekt.',
            ],
          },
          {
            h: 'Warnzeichen in Verkaufsunterlagen',
            p: [
              'Werden Sie vorsichtig, wenn eine Rendite groß auf der ersten Seite steht und die Berechnung dazu fehlt. Das gilt auch, wenn alle Beträge über 20 Jahre gleich bleiben, der Steuervorteil als Einnahme geführt wird oder das Ertragsgutachten vom Verkäufer selbst stammt. Zeitdruck ist ein weiteres Zeichen. Eine Anlage, die 20 Jahre laufen soll, läuft auch noch, wenn Sie zwei Wochen prüfen.',
            ],
          },
        ],
      },
      {
        h: 'Für wen sich Photovoltaik trotz allem lohnt',
        p: [
          'Diese Seite klingt kritisch, richtet sich aber nicht gegen Solarstrom. Wer einen hohen eigenen Verbrauch am Tag hat, etwa eine Bäckerei, eine Werkstatt mit Maschinen oder ein Kühlhaus, spart mit jeder Kilowattstunde den vollen Strompreis. Für solche Betriebe ist die eigene Anlage häufig die naheliegendste Investition von allen.',
          'Auch ein Direktinvestment kann gut sein, wenn Preis, Vertrag und Standort stimmen und Sie die Annahmen selbst nachgerechnet haben. Es passt zu Menschen mit langem Zeithorizont und ausreichender Liquidität daneben. Nicht geeignet ist es für Geld, das Sie in fünf Jahren für eine Betriebsnachfolge oder den Hausbau brauchen. Und es passt nicht, wenn das einzige Argument für den Kauf eine ablaufende IAB-Frist ist. In diesem Fall zeigt der [Auflösungsrechner](/iab-aufloesen), was der Verzicht auf die Investition kostet. Das ist oft weniger als eine schlechte Anlage.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ist die Photovoltaik-Rendite eine Lüge?',
        a: 'Meist nicht gelogen, aber oft missverständlich. Viele Angebote nennen den jährlichen Rückfluss statt der echten Rendite, rechnen vor Kosten oder mit eingerechnetem Steuervorteil. Rechnet man das heraus, liegt die Rendite oft deutlich niedriger.',
      },
      {
        q: 'Wie berechne ich die Rendite einer PV-Anlage?',
        a: 'Stellen Sie alle Zahlungen Jahr für Jahr auf: Kaufpreis, Erlöse abzüglich laufender Kosten, Wechselrichtertausch, Rückbau. Daraus berechnen Sie den internen Zinsfuß, etwa mit der Funktion IKV in Excel oder Google Sheets.',
      },
      {
        q: 'Was ist eine realistische Rendite bei Photovoltaik?',
        a: 'Das hängt stark von Kaufpreis, Standort, Eigenverbrauch oder Vermarktung ab. Seriöse Angebote nennen den internen Zinsfuß vor Steuern und legen die Annahmen offen. Ein beworbener Rückfluss von 8 % über 20 Jahre entspricht ohne Restwert einer Rendite von rund 5 %.',
      },
      {
        q: 'Was ist der Unterschied zwischen Rendite und Amortisation?',
        a: 'Die Amortisation sagt, nach wie vielen Jahren Ihr Einsatz zurückgeflossen ist. Die Rendite berücksichtigt zusätzlich, wie lange die Anlage danach noch Geld bringt und wann die Zahlungen eingehen.',
      },
      {
        q: 'Darf der Steuervorteil in die Rendite eingerechnet werden?',
        a: 'Eine Rendite nach Steuern kann sinnvoll sein, wenn sie auch die spätere höhere Steuer enthält. Lassen Sie sich immer zusätzlich die Rendite vor Steuern und ohne IAB zeigen.',
      },
      {
        q: 'Wie stark senkt ein Wechselrichtertausch die Rendite?',
        a: 'Ein einmaliger Austausch kostet weniger Rendite als dauerhaft höhere Betriebskosten. Er gehört trotzdem in jede Rechnung über 20 Jahre, weil viele Geräte vorher ersetzt werden müssen.',
      },
    ],
    sources: [
      { label: '§ 3 Nr. 72 EStG', url: 'https://www.gesetze-im-internet.de/estg/__3.html' },
      { label: '§ 12 Abs. 3 UStG', url: 'https://www.gesetze-im-internet.de/ustg_1980/__12.html' },
      { label: '§ 51 EEG', url: 'https://www.gesetze-im-internet.de/eeg_2014/__51.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Cluster „Immobilien-AfA“: sonder-afa neubau · immobilien abschreibung · afa immobilien · degressive afa immobilien ·
  // 7b estg. Off-core topic (wissenswertes). Abgrenzung: /steuern-sparen-immobilien links here for all AfA details;
  // /sonderabschreibung keeps one paragraph on § 7b.
  // Example: 400.000 € Gebäude, Jan. 2027: deg. 5 % vom Restwert nach Sonder-AfA: 20.000 / 18.000 / 16.100 / 14.295.
  {
    slug: 'immobilien-abschreibung',
    path: '/immobilien-abschreibung',
    group: 'wissenswertes',
    noindex: true,
    title: 'Immobilien-Abschreibung: AfA, degressive AfA und Sonder-AfA Neubau',
    seoTitle: 'Sonder-AfA Neubau & Immobilien-AfA 2026 erklärt',
    description:
      'Immobilien-AfA 2026: linear (2, 2,5 oder 3 %), degressiv 5 % für Neubauten, Sonder-AfA nach § 7b für Mietwohnungen und Denkmal-AfA, mit Beispiel.',
    teaser: 'Lineare AfA, 5 % degressiv und 4 × 5 % Sonder-AfA für den Mietwohnungsneubau: was für vermietete Immobilien gilt.',
    icon: '🏢',
    categories: ['photovoltaik-iab'],
    related: ['steuern-sparen-immobilien', 'sonderabschreibung', 'afa-rechner', 'bewegliche-wirtschaftsgueter'],
    intro:
      'Wer eine Immobilie vermietet, schreibt das **Gebäude** ab, nicht das Grundstück. Wie schnell, hängt vom Baujahr ab. Für neue Mietwohnungen gibt es seit 2023 deutlich mehr: eine degressive AfA von 5 % und zusätzlich die **Sonder-AfA nach § 7b EStG**. Diese Seite fasst alle Varianten zusammen. Einen Investitionsabzugsbetrag gibt es für Immobilien nicht, weil Gebäude unbewegliche Wirtschaftsgüter sind.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Abgeschrieben wird nur das **Gebäude**, niemals der Grund und Boden.',
      'Linear gelten je nach Fertigstellung **2, 2,5 oder 3 %** pro Jahr.',
      'Für begünstigte Neubauten sind **5 % degressiv** und zusätzlich **4 × 5 % Sonder-AfA** möglich.',
      'Einen **IAB** gibt es für Gebäude nicht.',
    ],
    sections: [
      {
        h: 'Lineare AfA: 2, 2,5 oder 3 %',
        p: ['Die reguläre Gebäude-AfA nach § 7 Abs. 4 EStG richtet sich nach dem Fertigstellungsjahr:'],
        table: {
          head: ['Fertigstellung', 'AfA pro Jahr', 'Dauer'],
          rows: [
            ['vor 1925', '2,5 %', '40 Jahre'],
            ['1925 bis 2022', '2 %', '50 Jahre'],
            ['ab 2023', '3 %', 'rund 33 Jahre'],
          ],
          note: 'Für Wohngebäude im Privatvermögen. Betriebsgebäude, die nicht Wohnzwecken dienen, werden mit 3 % abgeschrieben.',
        },
        after: [
          'Abgeschrieben wird nur der **Gebäudeanteil** des Kaufpreises einschließlich anteiliger Nebenkosten. Grund und Boden nutzt sich nicht ab. Die Aufteilung ist einer der größten Hebel: Je höher der Gebäudeanteil, desto höher die AfA. Das Finanzamt nutzt dafür eine Arbeitshilfe des BMF. Eine Aufteilung im Kaufvertrag wird anerkannt, wenn sie die realen Wertverhältnisse nicht grundlegend verfehlt.',
          'Ist die tatsächliche Restnutzungsdauer kürzer, etwa bei älteren Gebäuden, kann mit einem Gutachten ein höherer AfA-Satz angesetzt werden. Die Anforderungen an solche Gutachten sind hoch.',
        ],
        sub: [
          {
            h: 'Den Kaufpreis richtig aufteilen',
            p: [
              'Ein Beispiel zeigt, wie wichtig der Gebäudeanteil ist. Eine Wohnung kostet einschließlich Nebenkosten 330.000 €. Entfallen 70 % auf das Gebäude, beträgt die Grundlage 231.000 €. Bei 2 % AfA sind das 4.620 € pro Jahr. Bei einem Anteil von 80 % wären es 264.000 € und 5.280 €. Der Unterschied von 660 € jährlich bringt bei 42 % Steuersatz rund 277 € pro Jahr.',
              'Die Aufteilung muss den wirklichen Verhältnissen entsprechen. Eine Wohnung in einer teuren Innenstadtlage hat meist einen höheren Bodenanteil als ein Haus auf dem Land. Suchen Sie Bodenrichtwert, Miteigentumsanteil und Baujahr heraus. Wenn der Vertrag bereits eine nachvollziehbare Aufteilung enthält, ist das später eine gute Grundlage.',
            ],
          },
          {
            h: 'Wann die Abschreibung beginnt',
            p: [
              'Beim Kauf beginnt sie mit dem Übergang von Besitz, Nutzen und Lasten. Das ist oft der Tag der Kaufpreiszahlung und nicht der Tag des Notartermins. Im ersten Jahr wird die lineare AfA nach Monaten berechnet. Wird eine Wohnung zum 1. Oktober übergeben, zählen drei Monate.',
              'Auch während eines kurzen Leerstands läuft die AfA weiter, wenn die Vermietungsabsicht fortbesteht. Heben Sie Inserate und Anfragen auf. Nutzen Sie die Wohnung selbst, ist die Abschreibung als Werbungskosten für diese Zeit nicht möglich.',
            ],
          },
          {
            h: 'Küche und andere bewegliche Teile',
            p: [
              'Eine mitverkaufte Einbauküche oder Möbel können gesondert bewertet werden. Sie werden schneller abgeschrieben als das Gebäude. Eine Einbauküche wird bei Vermietung in der Regel über zehn Jahre verteilt. Der angesetzte Preis muss realistisch sein. Eine zehn Jahre alte Küche mit 25.000 € in den Vertrag zu schreiben, wäre schwer zu erklären.',
            ],
          },
        ],
      },
      {
        h: 'Degressive AfA von 5 % für neue Wohngebäude',
        p: [
          'Für Wohngebäude, mit deren Bau **zwischen dem 1.10.2023 und dem 30.9.2029** begonnen wird, ist eine degressive AfA von **5 % vom Restwert** möglich (§ 7 Abs. 5a EStG). Das gilt auch beim Kauf, wenn der Kaufvertrag in diesem Zeitraum geschlossen wird und die Anschaffung bis zum Ende des Fertigstellungsjahres erfolgt.',
          'Weil die 5 % jedes Jahr vom sinkenden Restwert berechnet werden, wird der Betrag kleiner. Ein Wechsel zur linearen AfA ist zulässig, wenn sie später höher ausfällt. Für bewegliche Wirtschaftsgüter gilt eine eigene Regel mit 30 %, siehe [Degressive AfA](/degressive-afa).',
        ],
        sub: [
          {
            h: 'Linear oder degressiv beim Neubau',
            p: [
              'Bei 400.000 € Gebäudekosten sind linear 3 % oder 12.000 € im Jahr möglich. Degressiv beginnt die AfA bei 20.000 €. Im zweiten Jahr sind es 19.000 €, im dritten 18.050 €, sofern keine Sonder-AfA genutzt wird. Der Vorsprung ist am Anfang groß und wird später kleiner.',
              'Anders als bei manchen früheren Regelungen gilt auch für das erste Jahr der degressiven Gebäude-AfA eine zeitanteilige Berechnung. Bei einer Fertigstellung im Juli steht also nur die Hälfte des Jahresbetrags zur Verfügung. Der nicht genutzte Teil bleibt im Restwert.',
              'Der Wechsel zur linearen AfA ist erlaubt. Wann er sinnvoll ist, hängt vom Restwert und von der verbleibenden gesetzlichen Dauer ab. Tragen Sie die Prüfung in Ihren Kalender ein, denn der Wechsel geschieht nicht immer von selbst.',
            ],
          },
        ],
      },
      {
        h: 'Sonder-AfA Neubau nach § 7b EStG',
        p: ['Zusätzlich zur linearen oder degressiven AfA gibt es für neue Mietwohnungen eine Sonderabschreibung von **5 % pro Jahr für vier Jahre**. Die Voraussetzungen:'],
        list: [
          '**Bauantrag oder Bauanzeige** zwischen dem 1.1.2023 und dem 30.9.2029.',
          '**Neue Wohnung:** Herstellung oder Kauf bis zum Ende des Fertigstellungsjahres.',
          '**Effizienzhaus 40** mit Qualitätssiegel Nachhaltiges Gebäude (QNG), nachzuweisen über das Siegel.',
          '**Baukostenobergrenze:** höchstens 5.200 € je Quadratmeter Wohnfläche. Wer darüber liegt, bekommt gar keine Sonder-AfA.',
          '**Bemessungsgrundlage:** höchstens 4.000 € je Quadratmeter.',
          '**Vermietung:** im Jahr der Fertigstellung und in den folgenden neun Jahren entgeltlich zu Wohnzwecken. Ferienwohnungen zählen nicht.',
        ],
        after: [
          'Wird die Wohnung innerhalb der zehn Jahre nicht mehr zu Wohnzwecken vermietet oder so verkauft, dass der Gewinn nicht der Einkommen- oder Körperschaftsteuer unterliegt, wird die Sonder-AfA rückwirkend gestrichen. Außerdem gelten die Obergrenzen der EU für staatliche Beihilfen (De-minimis).',
        ],
        sub: [
          {
            h: 'Was die Kostengrenze in der Praxis bedeutet',
            p: [
              'Eine Wohnung mit 80 m² darf bei 5.200 € je Quadratmeter höchstens 416.000 € begünstigte Baukosten haben. Liegen sie bei 420.000 €, entfällt nicht nur der überschießende Betrag. Die Sonder-AfA ist dann insgesamt ausgeschlossen. Nachträge während der Bauphase können deshalb teurer werden, als sie auf dem Papier wirken.',
              'Innerhalb der Grenze ist die Bemessungsgrundlage noch einmal gedeckelt. Bei 80 m² sind es höchstens 320.000 €. Davon sind vier Jahre lang jeweils 16.000 € möglich, zusammen 64.000 €. Was darüber liegt, wird normal oder degressiv abgeschrieben.',
            ],
          },
          {
            h: 'Die Vermietung zehn Jahre sichern',
            p: [
              'Die Wohnung muss im Jahr der Anschaffung oder Herstellung und in den folgenden neun Jahren zu Wohnzwecken vermietet werden. Bei einem Verkauf kommt es darauf an, ob der Gewinn steuerpflichtig ist und die Wohnung weiter vermietet wird. Auch nachträgliche Baukosten in den ersten drei Jahren nach dem Jahr der Fertigstellung können die Kostengrenze noch überschreiten. Lassen Sie das vor dem Verkauf vertraglich und steuerlich prüfen.',
              'Ferienwohnungen und kurzfristige Beherbergung sind nicht begünstigt. Auch ein späterer Einzug der eigenen Familie braucht genaue Planung. Wer schon heute weiß, dass die Wohnung in fünf Jahren selbst genutzt werden soll, sollte die Sonder-AfA nicht als sicher einplanen.',
            ],
          },
        ],
      },
      {
        h: 'Beispiel: Neubauwohnung mit Sonder-AfA',
        p: [
          'Ein Vermieter lässt eine Mietwohnung mit 100 m² bauen, Fertigstellung im Januar 2027. Die Gebäudekosten betragen **400.000 €**, also 4.000 € je m². Die Baukostenobergrenze ist eingehalten, die Bemessungsgrundlage beträgt die vollen 400.000 €.',
        ],
        table: {
          head: ['Jahr', 'Degressiv 5 %', 'Sonder-AfA § 7b', 'Zusammen'],
          rows: [
            ['2027', '20.000 €', '20.000 €', '40.000 €'],
            ['2028', '18.000 €', '20.000 €', '38.000 €'],
            ['2029', '16.100 €', '20.000 €', '36.100 €'],
            ['2030', '14.295 €', '20.000 €', '34.295 €'],
          ],
          note: 'Vereinfacht: Fertigstellung im Januar, degressive AfA vom Restwert nach Abzug der Sonder-AfA. Zum Vergleich: linear 3 % wären 12.000 € pro Jahr.',
        },
        after: ['In vier Jahren werden so rund **148.000 €**, also gut ein Drittel der Gebäudekosten, abgeschrieben. Mit 3 % linear wären es 48.000 €.'],
        sub: [
          {
            h: 'Was danach passiert',
            p: [
              'Nach vier Jahren endet die Sonder-AfA. Im Beispiel beträgt der Restwert Ende 2030 rund 251.600 €. Ab 2031 fällt die jährliche Abschreibung deutlich niedriger aus. Gleichzeitig läuft der Kredit meist weiter, und eine Anschlussfinanzierung rückt näher.',
              'Rechnen Sie deshalb die Jahre fünf bis zehn gesondert. Eine Wohnung, die nur während der hohen Abschreibung bezahlbar ist, wird danach zur Belastung. Hilfreich ist ein eigenes Konto, auf das ein Teil der Steuererstattung fließt. Es kann Reparaturen und höhere Zinsen auffangen.',
              'Bei einem Steuersatz von 42 % senken 148.395 € Abschreibung die Steuer in vier Jahren rechnerisch um rund 62.300 €. Dem stehen Mieteinnahmen, Zinsen und Kosten gegenüber. Der Betrag ist also keine Rendite, sondern nur ein Teil der Gesamtrechnung.',
            ],
          },
        ],
      },
      {
        h: 'Denkmal und Sanierungsgebiet',
        p: [
          'Für Modernisierungskosten an Baudenkmalen (§ 7i EStG) und an Gebäuden in förmlichen Sanierungsgebieten (§ 7h EStG) gibt es erhöhte Absetzungen: **acht Jahre je 9 %** und **vier Jahre je 7 %**. Nach zwölf Jahren sind die begünstigten Kosten vollständig abgeschrieben. Voraussetzung ist eine Bescheinigung der Denkmalbehörde bzw. Gemeinde über Maßnahmen, die vor Beginn abgestimmt wurden.',
          'Für selbst genutzte Denkmale gibt es einen Sonderausgabenabzug von 9 % über zehn Jahre (§ 10f EStG).',
        ],
        sub: [
          {
            h: 'Ein Rechenbeispiel zum Denkmal',
            p: [
              'Ein Investor kauft eine denkmalgeschützte Wohnung. Die bescheinigten Sanierungskosten betragen 200.000 €. Acht Jahre lang kann er 18.000 € und danach vier Jahre lang 14.000 € abziehen. Zusammen sind es genau 200.000 €. Für den alten Gebäudeanteil gilt daneben die normale AfA.',
              'Die Bescheinigung ist der Dreh- und Angelpunkt. Sie bestätigt nicht automatisch jede Rechnung. Fragen Sie, welche Maßnahmen abgestimmt wurden und ob ein Bauträger bereits vergleichbare Projekte abgeschlossen hat. Im Kaufpreis steckt häufig ein Aufschlag für den Steuervorteil. Vergleichen Sie deshalb auch Lage, Miete und Preis je Quadratmeter.',
            ],
          },
        ],
      },
      {
        h: 'Bestand oder Neubau: was steuerlich besser passt',
        p: [],
        table: {
          head: ['Merkmal', 'Bestandswohnung', 'Begünstigter Neubau', 'Denkmal'],
          rows: [
            ['Normale Gebäude-AfA', 'Meist 2 oder 2,5 %', '3 % oder 5 % degressiv', 'Für Altsubstanz meist 2 oder 2,5 %'],
            ['Besonderer Abzug', 'Reparaturen unter Bedingungen sofort', '§ 7b: 4 × 5 %', '9 % und 7 % auf bescheinigte Kosten'],
            ['Typisches Risiko', '15-%-Grenze nach Kauf', 'Baukosten und Nachweise', 'Bescheinigung und Bauablauf'],
            ['Planung', 'Zustand genau prüfen', 'Fertigstellung und Vermietung sichern', 'Maßnahmen vor Beginn abstimmen'],
          ],
          note: 'Vereinfachte Gegenüberstellung für vermietete Wohnimmobilien.',
        },
        after: [
          'Eine höhere Abschreibung macht eine Immobilie nicht automatisch besser. Der Neubau hat oft weniger Reparaturen, kostet aber mehr. Beim Bestand kann ein guter Kaufpreis den niedrigeren AfA-Satz ausgleichen. Das Denkmal verlangt Liebe zum Detail und einen verlässlichen Bauträger.',
          'Vergleichen Sie zuerst Kaufpreis, Nettokaltmiete und laufende Kosten. Setzen Sie danach einen vorsichtigen Betrag für Leerstand und Instandhaltung an. Erst im dritten Schritt kommt die Steuer hinzu. Wenn zwei Objekte wirtschaftlich gleichwertig sind, darf die bessere Abschreibung den Ausschlag geben.',
        ],
      },
      {
        h: 'Kein IAB für Immobilien, aber für die Technik',
        p: [
          'Der [Investitionsabzugsbetrag](/investitionsabzugsbetrag) gilt nur für bewegliche Wirtschaftsgüter. Gebäude, Wohnungen und fest verbaute Gebäudeteile sind ausgeschlossen. Anders kann es bei Technik aussehen, die ein eigenes Wirtschaftsgut ist, etwa eine gewerblich betriebene [Photovoltaikanlage auf dem Dach](/iab-photovoltaik). Was als beweglich gilt, erklärt [Bewegliche Wirtschaftsgüter](/ratgeber/bewegliche-wirtschaftsgueter).',
          'Weitere Steuerhebel rund um vermietete und selbst genutzte Immobilien beschreibt [Steuern sparen mit Immobilien](/steuern-sparen-immobilien).',
        ],
        sub: [
          {
            h: 'Technik auf dem vermieteten Haus',
            p: [
              'Eine Photovoltaikanlage kann ein eigenes Wirtschaftsgut sein. Viele kleinere Anlagen sind aber einkommensteuerfrei. Dann hilft ein IAB nicht. Bei größeren gewerblichen Anlagen können andere Regeln gelten. Auch Ladepunkte für Mieter sollten gesondert betrachtet werden, weil sie zu einer gewerblichen Tätigkeit führen können.',
              'Wer Räume und Strom aus einer Hand anbietet, braucht klare Verträge und Abrechnungen. Prüfen Sie vor dem Einbau nicht nur die Abschreibung, sondern auch Umsatzsteuer, Gewerbesteuer und mögliche Folgen für eine Vermietungsgesellschaft.',
            ],
          },
          {
            h: 'Was bei gemischter Nutzung gilt',
            p: [
              'Ein Haus kann aus einer eigenen Wohnung, einer vermieteten Wohnung und einem Büro bestehen. Die AfA wird dann nur für die Teile berücksichtigt, die zur Erzielung von Einkünften dienen. Üblich ist eine Aufteilung nach Fläche. Bei deutlich unterschiedlicher Ausstattung kann eine andere Verteilung sachgerecht sein.',
              'Kosten, die nur die vermietete Wohnung betreffen, werden direkt zugeordnet. Das neue Dach betrifft alle und muss aufgeteilt werden. Lassen Sie Rechnungen möglichst getrennt schreiben. So wird aus der Steuererklärung kein Streit über Quadratmeter.',
              'Wird später ein Raum umgewidmet, notieren Sie Datum und Fläche. Auch die Finanzierung sollte zur Nutzung passen, weil Zinsen für den selbst bewohnten Teil nicht als Werbungskosten der Vermietung zählen. Bei einem betrieblich genutzten Raum im eigenen Haus können zusätzlich Fragen zum Betriebsvermögen entstehen. Das sollte vor dem ersten Abzug geprüft werden.',
            ],
          },
        ],
      },
      {
        h: 'Typische Fehler bei der Immobilien-AfA',
        p: [
          '**Vom gesamten Kaufpreis abschreiben.** Der Bodenanteil ist nicht abnutzbar. Auch Nebenkosten müssen aufgeteilt werden.',
          '**Renovierungen falsch einordnen.** In den ersten drei Jahren nach dem Kauf kann die 15-%-Grenze dazu führen, dass Kosten nur über die AfA wirken. Details stehen unter [Steuern sparen mit Immobilien](/steuern-sparen-immobilien).',
          '**Die Restnutzungsdauer ohne belastbaren Nachweis kürzen.** Ein allgemeines Online-Gutachten ohne Bezug zum konkreten Gebäude kann angegriffen werden. Wenn der Vorteil hoch ist, sollte auch die Qualität des Nachweises hoch sein.',
          '**Sonder-AfA aus der Werbung übernehmen.** Verlangen Sie Bauantrag, Kostenaufstellung und Siegel. Ein energiesparendes Haus ist nicht automatisch ein begünstigtes Haus.',
          '**Nur die Steuererstattung des ersten Jahres betrachten.** Abschreibungen sinken, Zinsen ändern sich und Geräte gehen kaputt. Eine Rechnung über mindestens zehn Jahre ist ehrlicher.',
        ],
      },
      {
        h: 'So bereiten Sie Ihre Steuererklärung vor',
        p: [
          'Legen Sie Kaufvertrag, Notarrechnung, Grunderwerbsteuerbescheid und Nachweis der Übergabe in einen Ordner. Ergänzen Sie Grundbuchkosten und eine nachvollziehbare Aufteilung zwischen Boden und Gebäude. Bei einem Neubau kommen Bauantrag, Fertigstellungsnachweis und Kostenzusammenstellung hinzu.',
          'Schreiben Sie auf, ab wann vermietet wurde und wann das erste Inserat erschien. Notieren Sie Fläche, Miete und eventuelle Selbstnutzung. Bei mehreren Eigentümern sollte klar sein, wem welcher Anteil gehört und wer welche Kosten getragen hat.',
          'Nach dem ersten Bescheid bleibt die Grundlage meist über viele Jahre maßgeblich. Nehmen Sie sich deshalb gerade am Anfang Zeit. Ein kleiner Fehler im Gebäudeanteil wiederholt sich sonst jedes Jahr. Änderungen durch Ausbau, Zusammenlegung oder Nutzung müssen später ergänzt werden.',
          'Wer nicht langfristig vermieten möchte, sondern als Unternehmer den Gewinn eines starken Jahres senken will, findet in beweglichen Gütern oft das passendere Werkzeug. Einen Überblick gibt der Artikel zum [Investitionsabzugsbetrag](/investitionsabzugsbetrag).',
        ],
        sub: [
          {
            h: 'Wenn mehrere Menschen Eigentümer sind',
            p: [
              'Ein Ehepaar kauft je zur Hälfte, Geschwister erben ein Haus, oder Freunde erwerben gemeinsam eine Wohnung. Die Abschreibung richtet sich grundsätzlich nach den Anteilen. Wer mehr bezahlt als seinem Anteil entspricht, kann nicht automatisch mehr abschreiben.',
              'Halten Sie fest, wer welche Kosten trägt, wie Mieten verteilt werden und was bei einem Ausstieg geschieht. Bei Gemeinschaften wird häufig eine gesonderte Feststellung abgegeben. Die Daten müssen dann bei allen Beteiligten übereinstimmen.',
            ],
          },
          {
            h: 'Bei einer Erbschaft',
            p: [
              'Wer eine vermietete Immobilie unentgeltlich erhält, führt die Abschreibung des Vorgängers grundsätzlich fort. Ein neuer Verkehrswert ist dafür nicht die Grundlage. Suchen Sie deshalb alte Bescheide, Kaufverträge und Aufstellungen. Fehlen sie, kann eine Rekonstruktion mühsam werden. Es lohnt sich, solche Unterlagen schon zu Lebzeiten gemeinsam zu ordnen.',
              'Bei einer teilweise entgeltlichen Übertragung, zum Beispiel gegen Übernahme eines Darlehens, gelten gemischte Regeln. Lassen Sie den Vertrag vorher steuerlich lesen. Schon eine kleine Formulierung kann Einfluss auf Abschreibung und spätere Verkaufsfristen haben.',
              'Legen Sie für jedes Objekt eine eigene Mappe an. Hinein gehören Kaufvertrag, Aufteilung von Grundstück und Gebäude, Nebenkosten, Darlehensverträge und die Berechnung der AfA. Ergänzen Sie jedes Jahr die Rechnungen und eine kurze Notiz zu Veränderungen. Wer nach zwölf Jahren verkauft oder das Haus überträgt, findet dann alles an einem Platz. Auch ein Wechsel der Steuerkanzlei wird dadurch viel einfacher, weil niemand alte Werte aus mehreren Bescheiden zusammensuchen muss.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Wie hoch ist die Sonder-AfA für Neubauten?',
        a: 'Nach § 7b EStG 5 % pro Jahr für vier Jahre, zusätzlich zur regulären AfA. Voraussetzung sind unter anderem ein Bauantrag zwischen 1.1.2023 und 30.9.2029, der Standard Effizienzhaus 40 mit QNG-Siegel, Baukosten von höchstens 5.200 € je m² und zehn Jahre Vermietung.',
      },
      {
        q: 'Kann ich degressive AfA und Sonder-AfA kombinieren?',
        a: 'Ja. Für neue Mietwohnungen lassen sich die degressive AfA von 5 % und die Sonder-AfA nach § 7b nebeneinander nutzen, wenn jeweils die Voraussetzungen erfüllt sind. Im ersten Jahr sind so bis zu 10 % der Bemessungsgrundlage möglich.',
      },
      {
        q: 'Gibt es einen Investitionsabzugsbetrag für Immobilien?',
        a: 'Nein. Der IAB ist auf bewegliche Wirtschaftsgüter beschränkt. Gebäude und Wohnungen sind unbeweglich.',
      },
      {
        q: 'Kann ich die Abschreibung nachholen, wenn ich sie vergessen habe?',
        a: 'Das hängt davon ab, ob der Bescheid noch geändert werden kann und warum die AfA fehlte. Bei Gebäuden wird eine vergessene lineare AfA nicht einfach in einem späteren Jahr auf einmal nachgeholt. Lassen Sie den Fall prüfen.',
      },
    ],
    sources: [
      { label: '§ 7 EStG', url: 'https://www.gesetze-im-internet.de/estg/__7.html' },
      { label: '§ 7b EStG', url: 'https://www.gesetze-im-internet.de/estg/__7b.html' },
      { label: '§ 7i EStG', url: 'https://www.gesetze-im-internet.de/estg/__7i.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Cluster „Steuern sparen mit Immobilien“: steuern sparen mit immobilien · immobilie steuern sparen ·
  // vermietung steuern sparen. Off-core (wissenswertes). Abgrenzung: AfA details only on /immobilien-abschreibung;
  // general tax tips for the self-employed on /steuern-sparen-selbststaendige.
  {
    slug: 'steuern-sparen-immobilien',
    path: '/steuern-sparen-immobilien',
    group: 'wissenswertes',
    noindex: true,
    title: 'Steuern sparen mit Immobilien: die wichtigsten Hebel',
    seoTitle: 'Steuern sparen mit Immobilien: die Hebel 2026',
    description:
      'Steuern sparen mit Immobilien: Werbungskosten, Abschreibung, Erhaltungsaufwand und 15-%-Grenze, steuerfreier Verkauf nach 10 Jahren, Handwerkerbonus.',
    teaser: 'Werbungskosten, Abschreibung, Erhaltungsaufwand, Spekulationsfrist: wo Immobilien wirklich Steuern sparen und wo nicht.',
    icon: '🏠',
    categories: ['photovoltaik-iab'],
    related: ['immobilien-abschreibung', 'steuern-sparen-gutverdiener', 'spitzensteuersatz-senken', 'sonderabschreibung'],
    intro:
      'Immobilien gehören zu den Klassikern, wenn Gutverdiener über Steuern nachdenken. Das liegt vor allem an zwei Dingen: Bei vermieteten Immobilien sind fast alle Kosten absetzbar, und ein Verkauf nach zehn Jahren ist steuerfrei. Diese Seite zeigt die wichtigsten Hebel und die Fallstricke. Eine Immobilie, die sich nur über die Steuer rechnet, ist allerdings selten eine gute Investition.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Bei Vermietung sind **Zinsen, AfA, Reparaturen und Verwaltung** abziehbar, die Tilgung nicht.',
      'Vorsicht in den ersten drei Jahren: Über **15 % Renovierungskosten** wirken nur noch über die AfA.',
      'Private Verkäufe sind nach mehr als **zehn Jahren** grundsätzlich steuerfrei.',
      'Für selbst genutzte Häuser gibt es **20 % auf Handwerkerarbeit**, höchstens 1.200 € im Jahr.',
    ],
    sections: [
      {
        h: 'Vermietung: was alles absetzbar ist',
        p: ['Bei vermieteten Immobilien mindern alle Kosten, die mit der Vermietung zusammenhängen, als **Werbungskosten** die Einkünfte:'],
        list: [
          '**Schuldzinsen** für das Darlehen, nicht aber die Tilgung',
          '**Abschreibung** des Gebäudes, je nach Baujahr 2 bis 3 % plus Sonderregeln für Neubauten, siehe [Immobilien-Abschreibung](/immobilien-abschreibung)',
          '**Erhaltungsaufwand:** Reparaturen, Renovierung, Instandhaltung',
          '**Nebenkosten,** die nicht auf den Mieter umgelegt werden, Grundsteuer, Versicherungen',
          '**Verwaltung:** Hausverwaltung, Steuerberatung für die Anlage V, Kontoführung',
          '**Fahrten** zur Immobilie, Inserate, Rechtsstreitigkeiten mit Mietern',
        ],
        after: [
          'Ergibt sich ein Verlust, wird er mit anderen Einkünften wie dem Gehalt oder dem Gewinn aus dem Betrieb verrechnet. Bei einem Grenzsteuersatz von 42 % trägt das Finanzamt so einen großen Teil der laufenden Kosten mit.',
        ],
        sub: [
          {
            h: 'Ein einfaches Jahr als Vermieter',
            p: [
              'Eine Wohnung bringt 12.000 € Nettokaltmiete im Jahr. Die Zinsen betragen 7.000 €, die Abschreibung 4.600 €, Verwaltung und andere nicht umlegbare Kosten 900 €. Zusammen sind das 12.500 € Werbungskosten. Steuerlich entsteht ein Verlust von **500 €**, der bei 42 % Steuersatz rund 210 € Entlastung bringt.',
              'Auf dem Konto sieht es anders aus. Die Abschreibung wird nicht überwiesen, dafür kommt die Tilgung hinzu. Bei 3.000 € Tilgung zahlt der Vermieter insgesamt 10.900 € und behält vor Steuern 1.100 €. Steuerlicher Verlust und gefüllte Kasse schließen sich also nicht aus. Genau dieser Unterschied macht Immobilien interessant.',
              'Umgekehrt kann ein steuerlicher Gewinn entstehen, obwohl kaum Geld übrig bleibt. Das passiert oft nach vielen Jahren, wenn die Zinsen sinken und die Tilgung steigt. Planen Sie auch diesen späteren Abschnitt.',
            ],
          },
          {
            h: 'Zinsen nur für die vermietete Wohnung',
            p: [
              'Maßgeblich ist, wofür das Darlehen verwendet wurde. Besitzen Sie ein Eigenheim und eine vermietete Wohnung, kann es vorteilhaft sein, Eigenkapital ins Eigenheim zu stecken und die vermietete Wohnung stärker zu finanzieren. Die Zahlungswege müssen dazu passen. Getrennte Darlehen und Konten verhindern spätere Diskussionen.',
              'Eine reine Umbuchung nach dem Kauf hilft meist nicht. Sprechen Sie mit Bank und Steuerkanzlei, bevor das Geld fließt.',
            ],
          },
          {
            h: 'Kleine Posten, die oft vergessen werden',
            p: [
              'Neben Zinsen, Abschreibung und Reparaturen gibt es viele kleinere Ausgaben. Dazu gehören Fahrten zur Wohnung, Inserate, Porto, Kontogebühren für das Mietkonto, Fachliteratur und die Kosten für die Anlage V in der Steuerkanzlei. Einzeln wirken sie unwichtig, zusammen können es einige Hundert Euro im Jahr sein.',
              'Sammeln Sie die Belege sofort in einem Ordner und notieren Sie bei Fahrten Datum, Ziel und Anlass. Eine Schätzung am Jahresende ist mühsamer und überzeugt weniger.',
            ],
          },
        ],
      },
      {
        h: 'Erhaltungsaufwand und die 15-%-Falle',
        p: [
          'Reparaturen sind sofort absetzbar, das macht sie zum stärksten Hebel im Bestand. Größere Erhaltungsaufwendungen dürfen Sie auf zwei bis fünf Jahre verteilen, um sie in Jahre mit hohem Einkommen zu legen.',
          'Achtung kurz nach dem Kauf: Übersteigen die Renovierungskosten in den **ersten drei Jahren** nach dem Kauf **15 % der Gebäudekosten** (ohne Umsatzsteuer), werden sie zu **anschaffungsnahen Herstellungskosten**. Dann sind sie nicht mehr sofort absetzbar, sondern werden über die Nutzungsdauer abgeschrieben. Wer größere Renovierungen plant, sollte Zeitpunkt und Betrag planen.',
        ],
        sub: [
          {
            h: 'Die 15 % an einem Beispiel',
            p: [
              'Das Gebäude kostet ohne Grundstück 200.000 €. Die Grenze liegt damit bei 30.000 € netto. Werden in den ersten drei Jahren 28.000 € für begünstigte Instandsetzung ausgegeben, kann der Betrag grundsätzlich sofort abziehbar sein. Bei 33.000 € werden unter den gesetzlichen Voraussetzungen die gesamten Kosten zu Herstellungskosten und nicht nur die überschießenden 3.000 €.',
              'Bei 2 % AfA wirken dann nur 660 € im Jahr. Der sofortige Abzug von 28.000 € würde bei 42 % Steuersatz 11.760 € bringen. Führen Sie deshalb ab dem Tag der Übergabe eine Liste aller Maßnahmen. Jährlich übliche Wartungsarbeiten zählen grundsätzlich nicht mit.',
            ],
          },
          {
            h: 'Verteilen oder sofort abziehen',
            p: [
              'Liegt ein normaler Erhaltungsaufwand von 25.000 € vor, können Sie ihn bei Wohngebäuden im Privatvermögen sofort oder gleichmäßig über zwei bis fünf Jahre berücksichtigen. Ein Jahr mit Elternzeit und niedrigem Einkommen eignet sich weniger für den gesamten Abzug. Eine Verteilung bringt dann oft mehr.',
              'Wurde das Gebäude wesentlich verbessert oder erweitert, gelten andere Regeln. Eine neue Dachgeschosswohnung ist keine Reparatur. Lassen Sie Rechnungen nach Instandsetzung und Ausbau trennen.',
            ],
          },
        ],
      },
      {
        h: 'Steuerfreier Verkauf nach zehn Jahren',
        p: [
          'Gewinne aus dem Verkauf einer privaten Immobilie sind **steuerfrei**, wenn zwischen Kauf und Verkauf mehr als **zehn Jahre** liegen. Selbst genutzte Immobilien sind schon früher steuerfrei, wenn sie im Verkaufsjahr und in den beiden Vorjahren selbst bewohnt wurden.',
          'Wer innerhalb von fünf Jahren mehr als drei Objekte kauft und verkauft, riskiert einen **gewerblichen Grundstückshandel**. Dann sind alle Gewinne gewerblich, unabhängig von der Zehnjahresfrist, und es fällt Gewerbesteuer an.',
        ],
        sub: [
          {
            h: 'So wird die Frist berechnet',
            p: [
              'Maßgeblich sind in der Regel die Daten der notariellen Kaufverträge. Wird am 15. März 2017 gekauft, kann ein Verkauf nach dem 15. März 2027 außerhalb der Frist liegen. Der Tag der Schlüsselübergabe ist dafür nicht entscheidend. Bei Erbschaft oder Schenkung wird grundsätzlich auf den Kauf durch den Vorgänger geschaut.',
              'Ein Verkauf kurz vor dem Ende kann teuer sein. Bei 80.000 € Gewinn und 42 % Steuersatz geht es um rund 33.600 € Einkommensteuer, zuzüglich möglicher Zuschläge. Außerdem erhöht die bisher abgezogene AfA den steuerlichen Verkaufsgewinn. Lassen Sie die Rechnung vor dem Notartermin erstellen.',
            ],
          },
        ],
      },
      {
        h: 'Vermietung an Angehörige',
        p: [
          'Vermietung an Kinder oder Eltern ist möglich und kann sinnvoll sein. Liegt die Miete bei mindestens **66 % der ortsüblichen Miete**, sind die Werbungskosten voll absetzbar. Zwischen 50 und 66 % prüft das Finanzamt anhand einer Prognose, ob langfristig ein Überschuss entsteht. Unter 50 % werden die Werbungskosten gekürzt. Der Mietvertrag muss einem Fremdvergleich standhalten und tatsächlich so gelebt werden.',
        ],
        sub: [
          {
            h: 'Ein Beispiel mit der Tochter',
            p: [
              'Die ortsübliche Warmmiete beträgt 1.000 €. Die Eltern vermieten für 700 € warm an die Tochter. Das sind 70 %. Damit liegt die Vermietung über der Grenze von 66 %, und die Werbungskosten sind grundsätzlich vollständig abziehbar.',
              'Steigt die ortsübliche Miete auf 1.100 €, entsprechen 700 € nur noch 63,6 %. Nun ist eine Prognose nötig, ob langfristig ein Überschuss entsteht. Prüfen Sie die Miete deshalb regelmäßig. Ein kleiner Sicherheitsabstand ist besser als eine Punktlandung.',
              'Die Tochter sollte die Miete tatsächlich überweisen, Nebenkosten abrechnen lassen und einen normalen Vertrag haben. Wohnt sie weiterhin im Haushalt der Eltern, wird ein Mietverhältnis häufig nicht anerkannt.',
            ],
          },
        ],
      },
      {
        h: 'Selbst genutzte Immobilie',
        p: ['Für das Eigenheim gibt es weniger Hebel, aber einige:'],
        list: [
          '**Handwerkerleistungen:** 20 % der Arbeitskosten, höchstens 1.200 € pro Jahr direkt von der Steuer.',
          '**Haushaltsnahe Dienstleistungen:** 20 %, höchstens 4.000 € pro Jahr, etwa für Gartenpflege oder Reinigung.',
          '**Energetische Sanierung:** 20 % der Kosten, höchstens 40.000 € je Objekt, verteilt auf drei Jahre (§ 35c EStG). Nicht kombinierbar mit Förderprogrammen für dieselbe Maßnahme.',
          '**Photovoltaik:** Einnahmen aus Anlagen bis 30 kWp je Wohneinheit sind grundsätzlich einkommensteuerfrei, der Kauf am Wohnhaus ist mit 0 % Umsatzsteuer begünstigt. Mehr unter [IAB Photovoltaik](/iab-photovoltaik).',
        ],
        sub: [
          {
            h: 'Was sich beim Eigenheim schnell lohnt',
            p: [
              'Verlangen Sie Handwerkerrechnungen mit getrenntem Arbeitslohn und bezahlen Sie per Überweisung. Bei 5.000 € begünstigten Arbeits- und Fahrtkosten werden 1.000 € direkt von der Steuer abgezogen. Material ist für diesen Abzug nicht begünstigt.',
              'Verteilen sich größere Arbeiten über den Jahreswechsel, können zwei Höchstbeträge genutzt werden. Entscheidend ist grundsätzlich das Jahr der Zahlung. Die Anzahlung sollte jedoch einen echten Bezug zur Leistung haben und nicht nur für die Steuer erfunden sein.',
              'Für energetische Maßnahmen braucht es eine Bescheinigung des Fachunternehmens oder einer dafür berechtigten Person. Vergleichen Sie Steuerbonus und Zuschuss vor dem Auftrag, weil für dieselbe Maßnahme nicht beides zugleich möglich ist.',
            ],
          },
        ],
      },
      {
        h: 'Immobilien in der GmbH',
        p: [
          'Vermögende Vermieter halten Immobilien manchmal in einer vermögensverwaltenden GmbH. Laufende Mieterträge werden dort nur mit rund 15,8 % Körperschaftsteuer und Solidaritätszuschlag belastet, die Gewerbesteuer entfällt bei reiner Vermietung durch die erweiterte Kürzung. Der Nachteil: Verkaufsgewinne sind in der GmbH nie steuerfrei, und bei Ausschüttung fällt noch einmal Steuer an. Ob sich das lohnt, hängt vom Einzelfall ab und gehört in die Hand eines Steuerberaters.',
        ],
        sub: [
          {
            h: 'Wann die GmbH geprüft werden sollte',
            p: [
              'Eine Gesellschaft kann interessant sein, wenn Gewinne langfristig in weitere Immobilien fließen und privat nicht gebraucht werden. Für eine einzelne Wohnung sind Gründung, Buchführung und Jahresabschluss meist zu teuer. Schon 3.000 € jährliche Verwaltungskosten können den Steuervorteil aufzehren.',
              'Auch das spätere Ziel ist wichtig. Wer die Immobilie nach zehn Jahren privat steuerfrei verkaufen möchte, verliert diese Möglichkeit in der GmbH. Eine Übertragung bestehender Immobilien kann zudem Grunderwerbsteuer und Einkommensteuer auslösen. Die Entscheidung gehört an den Anfang und lässt sich später nur mit Aufwand korrigieren.',
            ],
          },
        ],
      },
      {
        h: 'Wann Immobilien nicht die beste Wahl sind',
        p: [
          'Immobilien binden viel Kapital über lange Zeit, und der Steuervorteil entsteht über Jahre. Wer als Unternehmer vor allem den Gewinn eines **einzelnen starken Jahres** senken möchte, kommt mit einer Immobilie kaum weiter, denn es gibt keinen [Investitionsabzugsbetrag](/investitionsabzugsbetrag) für Gebäude.',
          'Für diesen Fall sind bewegliche Wirtschaftsgüter mit IAB und [Sonderabschreibung](/sonderabschreibung-7g) das passendere Werkzeug. Weitere Möglichkeiten für Selbstständige stehen unter [Steuern sparen als Selbstständiger](/steuern-sparen-selbststaendige).',
        ],
        sub: [
          {
            h: 'Immobilie und IAB schließen sich nicht aus',
            p: [
              'Viele Unternehmer nutzen beides für unterschiedliche Zwecke. Die Immobilie dient dem langfristigen Vermögensaufbau. Der IAB finanziert eine Maschine oder ein anderes bewegliches Gut. Vermischen Sie die Planung aber nicht. Geld, das für die Grunderwerbsteuer vorgesehen ist, steht nicht für eine IAB-Investition zur Verfügung.',
              'Wer in einem Jahr mit hohen Gewinnen eine vermietete Wohnung kauft, erreicht durch Zinsen und AfA meistens nur einen kleinen sofortigen Abzug. Bei einer Maschine können IAB und Sonderabschreibung viel schneller wirken. Dafür hat eine Immobilie oft eine längere Nutzungsdauer und andere Chancen auf Werterhalt.',
            ],
          },
          {
            h: 'Wer mit einer Immobilie glücklich wird',
            p: [
              'Gute Vermieter denken in Jahrzehnten. Sie mögen es, sich um ein Haus zu kümmern, oder bezahlen eine verlässliche Verwaltung dafür. Sie rechnen mit Reparaturen und freuen sich über solide Mieter mehr als über die letzte mögliche Mieterhöhung. Für sie ist die Abschreibung eine angenehme Begleiterscheinung.',
              'Wer schnell verfügbares Geld braucht, sich ungern mit Verträgen beschäftigt oder bald umziehen möchte, hat es schwerer. Verkaufsnebenkosten und eine mögliche Steuer innerhalb der ersten zehn Jahre nehmen Flexibilität. Eine breit gestreute Anlage kann dann besser passen, auch wenn sie auf der Steuererklärung weniger spektakulär aussieht.',
            ],
          },
        ],
      },
      {
        h: 'Kaufen oder weiter mieten: die Steuer ist nur ein Baustein',
        p: [
          'Eine gute Entscheidung beginnt mit Lage und Zustand. Wie entwickelt sich der Ort? Gibt es Arbeit, Schulen und Nahverkehr? Welche Reparaturen stehen an? Ein niedriger Kaufpreis kann teuer werden, wenn Dach, Leitungen und Heizung gleichzeitig erneuert werden müssen.',
          'Berechnen Sie danach die jährliche Nettokaltmiete im Verhältnis zum gesamten Kaufpreis einschließlich Nebenkosten. Eine Wohnung für 300.000 € mit 30.000 € Nebenkosten und 10.800 € Jahresmiete kommt auf rund 3,3 % vor laufenden Kosten. Liegt der Kreditzins bei 4 %, muss ein Teil aus eigener Tasche getragen werden. Eine Steuererstattung ändert daran nicht alles.',
          'Prüfen Sie schließlich, ob Sie mehrere Monate ohne Miete überstehen. Vermieter brauchen eine Reserve für Leerstand, Zahlungsausfall und Reparaturen. Wer seinen letzten Euro in die Anzahlung steckt, hat nur auf dem Papier ein sicheres Investment.',
          'Lesen Sie bei einer Eigentumswohnung die Protokolle der letzten Eigentümerversammlungen. Dort stehen oft geplante Sonderumlagen, Streit über Reparaturen oder offene Forderungen. Prüfen Sie außerdem Teilungserklärung, Wirtschaftsplan und Höhe der Rücklage. Ein günstiger Preis kann genau dort seine Erklärung finden.',
          'Der Anteil an der Erhaltungsrücklage ist nicht schon mit jeder Einzahlung abziehbar. Steuerlich wirkt das Geld erst, wenn die Gemeinschaft es für begünstigte Maßnahmen ausgibt. Trennen Sie diesen Teil deshalb vom übrigen Hausgeld.',
        ],
      },
      {
        h: 'Typische Fehler privater Vermieter',
        p: [
          '**Die Tilgung abziehen.** Nur Zinsen und andere Finanzierungskosten mindern die Einkünfte. Die Rückzahlung des Darlehens baut Vermögen auf und ist kein Aufwand.',
          '**Leerstand nicht dokumentieren.** Wer eine Wohnung monatelang leer stehen lässt, sollte die ernsthafte Suche nach Mietern belegen können. Inserate, Nachrichten und angepasste Preisvorstellungen helfen dabei.',
          '**Eigenleistung berechnen.** Wenn Sie selbst streichen, können Sie Material und Fahrtkosten ansetzen. Für Ihre eigene Arbeitszeit gibt es keinen Werbungskostenabzug.',
          '**Alle Renovierungen in den Kaufvertrag verschieben wollen.** Der Vertrag muss beschreiben, was wirklich verkauft wird. Bewegliche Gegenstände sollten einzeln und mit realistischen Werten genannt werden.',
          '**Steuererstattungen ausgeben.** Sie sind oft die beste Grundlage für die nächste Reparatur. Wenn jedes Jahr ein fester Teil auf ein separates Konto geht, verliert eine defekte Heizung viel von ihrem Schrecken.',
          '**Die Finanzierung zu knapp planen.** Eine Anschlussrate kann höher ausfallen. Rechnen Sie zum Beispiel mit zwei Prozentpunkten mehr Zins und prüfen Sie, ob die Wohnung dann noch tragbar wäre. Bei einer Restschuld von 200.000 € entspricht dieser Unterschied 4.000 € im Jahr.',
          '**Nie wieder nachrechnen.** Mieten, Instandhaltung und Wert verändern sich. Ein kurzer Vergleich nach fünf und zehn Jahren zeigt, ob Halten, Modernisieren oder Verkaufen am besten zu Ihrem Leben passt.',
        ],
      },
      {
        h: 'Eine Jahresroutine für Vermieter',
        p: [],
        table: {
          head: ['Zeitraum', 'Was zu tun ist'],
          rows: [
            ['Januar', 'Mieten, Zinsen und Belege des Vorjahres sammeln'],
            ['Frühjahr', 'Anlage V vorbereiten und AfA prüfen'],
            ['Sommer', 'Zustand, Versicherungen und Verträge durchsehen'],
            ['Herbst', 'Reparaturen planen und 15-%-Grenze beachten'],
            ['Dezember', 'Zahlungen prüfen und Entscheidung zur Verteilung vorbereiten'],
          ],
          note: 'Orientierung für private Vermieter.',
        },
        after: [
          'Diese Routine klingt unspektakulär, bringt aber mehr als viele komplizierte Modelle. Fehlende Belege, vergessene Fahrten und eine falsche AfA kosten jedes Jahr Geld. Fotografieren Sie Rechnungen sofort und schreiben Sie die betroffene Wohnung dazu.',
          'Bei Reparaturen hilft ein kurzer Vermerk: Was war defekt, was wurde ersetzt, und wurde der Standard verbessert? Nach einigen Jahren lässt sich das aus einer pauschalen Rechnung kaum noch erkennen.',
          'Nutzen Sie den Herbst für das Gespräch mit Ihrer Steuerkanzlei. Dann können Sie eine Zahlung noch vorziehen oder bewusst in das nächste Jahr legen. Einfluss haben Sie auch auf Vorauszahlungen. Erwarten Sie dauerhaft Verluste aus der Vermietung, kommt unter bestimmten Voraussetzungen ein Freibetrag im Lohnsteuerabzug oder eine niedrigere Vorauszahlung in Betracht.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wie spart man mit einer vermieteten Immobilie Steuern?',
        a: 'Zinsen, Abschreibung, Reparaturen und Verwaltungskosten mindern als Werbungskosten die Einkünfte. Ein Verlust wird mit anderen Einkünften verrechnet. Nach zehn Jahren ist ein Verkaufsgewinn steuerfrei.',
      },
      {
        q: 'Was ist die 15-%-Grenze bei Immobilien?',
        a: 'Übersteigen Renovierungskosten in den ersten drei Jahren nach dem Kauf 15 % der Gebäudekosten (ohne Umsatzsteuer), gelten sie als anschaffungsnahe Herstellungskosten und werden nur über die AfA abgeschrieben, nicht sofort.',
      },
      {
        q: 'Kann ich für eine Immobilie einen Investitionsabzugsbetrag bilden?',
        a: 'Nein. Der IAB gilt nur für bewegliche Wirtschaftsgüter. Für neue Mietwohnungen gibt es aber eine eigene Sonderabschreibung nach § 7b EStG.',
      },
      {
        q: 'Wann gilt Renovierung als anschaffungsnahe Herstellungskosten?',
        a: 'Unter anderem, wenn Instandsetzung und Modernisierung in den ersten drei Jahren nach dem Kauf ohne Umsatzsteuer mehr als 15 % der Gebäudekosten ausmachen. Dann wirken die Kosten grundsätzlich über die Abschreibung.',
      },
      {
        q: 'Ist die Tilgung eines Immobilienkredits absetzbar?',
        a: 'Nein. Bei einer vermieteten Immobilie sind die Zinsen abziehbar, die Rückzahlung des Darlehens nicht. Dafür wird das Gebäude abgeschrieben.',
      },
    ],
    sources: [
      { label: '§ 9 EStG', url: 'https://www.gesetze-im-internet.de/estg/__9.html' },
      { label: '§ 6 Abs. 1 Nr. 1a EStG', url: 'https://www.gesetze-im-internet.de/estg/__6.html' },
      { label: '§ 21 Abs. 2 EStG', url: 'https://www.gesetze-im-internet.de/estg/__21.html' },
      { label: '§ 23 EStG', url: 'https://www.gesetze-im-internet.de/estg/__23.html' },
      { label: '§ 35a EStG', url: 'https://www.gesetze-im-internet.de/estg/__35a.html' },
    ],
  },
]
