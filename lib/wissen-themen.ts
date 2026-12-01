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
      'Investitionsabzugsbetrag für ein Auto: Wann der IAB beim Pkw möglich ist, warum die 1-%-Regel ihn ausschließt, was für Dienstwagen, Gebrauchtwagen, Leasing und E-Autos gilt.',
    teaser: 'Fahrtenbuch statt 1-%-Regel, Dienstwagen in der GmbH, Leasing und E-Auto: wann der IAB beim Firmenwagen hält.',
    icon: '🚗',
    categories: ['ladeinfrastruktur-iab', 'photovoltaik-iab', 'batteriespeicher-iab'],
    related: ['iab-voraussetzungen', 'investitionsbooster', 'iab-und-sonderabschreibung', 'iab-rueckgaengigmachung'],
    intro:
      'Der Firmenwagen ist der Klassiker unter den IAB-Investitionen. Ein Pkw ist ein bewegliches Wirtschaftsgut, der Investitionsabzugsbetrag ist also grundsätzlich möglich, auch für Gebrauchtwagen. Die Hürde ist eine andere: Das Fahrzeug muss im Jahr der Anschaffung und im Folgejahr **zu mindestens 90 % betrieblich** genutzt werden. Wer privat mehr als gelegentlich fährt oder die 1-%-Regel anwendet, verliert den IAB. Diese Seite zeigt, welche Konstellationen funktionieren und welche nicht.',
    sections: [
      {
        h: 'Kurz: Wann der IAB beim Pkw möglich ist',
        p: ['Die allgemeinen Voraussetzungen erklärt die Seite [IAB-Voraussetzungen](/iab-voraussetzungen). Für Fahrzeuge kommt es vor allem auf die Art der Nutzung an:'],
        table: {
          head: ['Konstellation', 'IAB möglich?', 'Warum'],
          rows: [
            ['Pkw mit Fahrtenbuch, Privatanteil höchstens 10 %', 'Ja', 'Die 90-%-Grenze ist erfüllt und belegt.'],
            ['Pkw mit 1-%-Regel', 'Nein', 'Die 1-%-Regel setzt mehr als 50 % betriebliche Nutzung voraus und unterstellt eine nennenswerte Privatnutzung.'],
            ['Dienstwagen, den die GmbH dem Geschäftsführer überlässt', 'Ja, für die GmbH', 'Die Überlassung an Arbeitnehmer gilt beim Arbeitgeber als betriebliche Nutzung.'],
            ['Gebrauchtwagen', 'Ja', 'Der IAB gilt für neue und gebrauchte Wirtschaftsgüter.'],
            ['Leasingfahrzeug', 'Nein', 'Der Leasingnehmer wird nicht Eigentümer, das Fahrzeug gehört dem Leasinggeber.'],
            ['Finanzierter Kauf oder Mietkauf', 'Ja', 'Sie werden (wirtschaftlicher) Eigentümer.'],
            ['Vermietetes Fahrzeug, z. B. an eine Vermietfirma', 'Ja', 'Vermietung ist seit 2020 ausdrücklich begünstigt.'],
          ],
          note: 'Vereinfachte Übersicht. Grenzfälle, etwa die Überlassung an Angehörige, klären Sie mit Ihrem Steuerberater.',
        },
      },
      {
        h: 'Die 90-%-Grenze und das Fahrtenbuch',
        p: [
          'Der IAB verlangt, dass das Wirtschaftsgut im Jahr der Anschaffung und im darauffolgenden Wirtschaftsjahr **ausschließlich oder fast ausschließlich betrieblich** genutzt wird. Fast ausschließlich heißt: Die private Nutzung darf **höchstens 10 %** betragen.',
          'Nachweisen lässt sich das bei einem Pkw praktisch nur mit einem **ordnungsgemäßen Fahrtenbuch**. Es muss zeitnah, lückenlos und unveränderbar geführt werden, mit Datum, Kilometerständen, Ziel, Zweck und aufgesuchten Geschäftspartnern. Elektronische Fahrtenbücher sind zulässig, wenn nachträgliche Änderungen ausgeschlossen oder dokumentiert sind. Ein Fahrtenbuch, das das Finanzamt verwirft, kostet in aller Regel auch den IAB.',
          'Fahrten zwischen Wohnung und Betriebsstätte zählen nach Auffassung der Finanzverwaltung für § 7g zur betrieblichen Nutzung. Wer also im Wesentlichen ins Büro und zu Kunden fährt und privat ein Zweitfahrzeug nutzt, kann die Grenze erreichen.',
        ],
      },
      {
        h: 'Warum die 1-%-Regel den IAB ausschließt',
        p: [
          'Die pauschale 1-%-Regel ist bequem, weil kein Fahrtenbuch nötig ist. Für den IAB ist sie aber das Aus. Die Finanzverwaltung geht bei ihrer Anwendung davon aus, dass das Fahrzeug **nicht fast ausschließlich** betrieblich genutzt wird. Wer im Jahr der Anschaffung oder im Folgejahr die 1-%-Regel anwendet, verstößt damit gegen die Nutzungsvoraussetzung.',
          'Die Folge: Der IAB wird im Jahr seiner Bildung rückgängig gemacht, eine Sonderabschreibung entfällt, und es fallen Nachzahlungszinsen an. Wie das abläuft, beschreibt die Seite [Rückgängigmachung des IAB](/iab-rueckgaengigmachung).',
        ],
      },
      {
        h: 'Dienstwagen in der GmbH',
        p: [
          'Bei einer GmbH sieht es anders aus. Überlässt die GmbH ihrem Geschäftsführer oder einem Mitarbeiter einen Wagen auch zur privaten Nutzung, ist das bei der GmbH **betriebliche Nutzung**: Die Überlassung ist Teil des Arbeitslohns. Die GmbH kann deshalb einen IAB bilden, auch wenn der Arbeitnehmer den geldwerten Vorteil nach der 1-%-Regel versteuert.',
          'Voraussetzung ist eine klare arbeitsvertragliche Regelung. Nutzt der Gesellschafter-Geschäftsführer den Wagen privat ohne eine solche Vereinbarung, droht eine verdeckte Gewinnausschüttung. Wie sich der IAB je nach Rechtsform auswirkt, erklärt der Artikel [IAB für GmbH, Freiberufler und Einzelunternehmer](/ratgeber/iab-rechtsform-gmbh-freiberufler).',
        ],
      },
      {
        h: 'Leasing, Finanzierung und Gebrauchtwagen',
        p: [
          'Den IAB kann nur bilden, wer das Fahrzeug später **anschafft**, also Eigentümer wird. Beim klassischen Leasing ist das der Leasinggeber. Ein IAB für einen geplanten Leasingwagen wäre ein Versprechen, das sich nicht erfüllen lässt, und wird nach Ablauf der Frist rückgängig gemacht.',
          'Ein finanzierter Kauf ist dagegen kein Problem. Auch beim Mietkauf wird der Käufer in der Regel wirtschaftlicher Eigentümer. Gebrauchtwagen sind ausdrücklich begünstigt. Maßgeblich für die Höhe sind die **Netto-Anschaffungskosten**, sofern Sie zum Vorsteuerabzug berechtigt sind.',
        ],
      },
      {
        h: 'E-Auto: IAB und Investitionsbooster',
        p: [
          'Für neu angeschaffte, rein elektrische Fahrzeuge gibt es seit dem [Investitionsbooster](/investitionsbooster) eine eigene, sehr hohe Abschreibung im Anschaffungsjahr (Anschaffungen vom 1.7.2025 bis 31.12.2027). Der IAB lässt sich auch für ein E-Auto bilden, die 90-%-Grenze gilt genauso.',
          'Ob und wie sich die E-Auto-Abschreibung mit der Kürzung durch den IAB und mit der Sonderabschreibung nach § 7g kombinieren lässt, ist im Einzelfall zu prüfen. Rechnen Sie die Varianten vor dem Kauf mit Ihrem Steuerberater durch. Wie IAB und Sonderabschreibung bei anderen Wirtschaftsgütern zusammenwirken, zeigt [IAB und Sonderabschreibung: Beispiel](/iab-und-sonderabschreibung).',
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
          'Bis Ende 2026 sind damit **51.000 € der 60.000 €** steuerlich wirksam, 30.000 € davon schon ein Jahr vor dem Kauf. Kippt der Privatanteil 2026 oder 2027 über 10 %, fällt diese Rechnung rückwirkend weg. Ihre eigenen Zahlen rechnen Sie im [AfA-Rechner](/afa-rechner) durch.',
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
        a: 'Nein. Wer die 1-%-Regel anwendet, nutzt das Fahrzeug nach Auffassung der Finanzverwaltung nicht fast ausschließlich betrieblich. Der IAB wird dann rückgängig gemacht. Anders ist es bei einer GmbH, die den Wagen einem Arbeitnehmer überlässt.',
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
      'Investitionsabzugsbetrag buchen: Bildung außerbilanziell, Hinzurechnung und Kürzung bei Anschaffung, Sonderabschreibung. Mit Buchungsbeispiel für SKR03 und SKR04.',
    teaser: 'Was bei der Anschaffung gebucht wird und was nicht: Hinzurechnung, Kürzung und Sonder-AfA mit SKR03/SKR04-Beispiel.',
    icon: '📒',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'mietcontainer-iab'],
    related: ['iab-und-sonderabschreibung', 'investitionsabzugsbetrag-beispiel', 'iab-rueckgaengigmachung', '7g-estg'],
    intro:
      'Beim Investitionsabzugsbetrag wird weniger gebucht, als viele denken. Die Bildung des IAB und seine Hinzurechnung laufen **außerhalb der Buchführung**. Gebucht werden erst die Anschaffung, die Kürzung der Anschaffungskosten und die Abschreibungen. Diese Seite zeigt, was im Jahr der Anschaffung passiert, und gibt ein vollständiges Buchungsbeispiel für SKR03 und SKR04.',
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
      },
      {
        h: 'Einnahmen-Überschuss-Rechnung',
        p: [
          'Wer seinen Gewinn per EÜR ermittelt, bucht nicht nach Konten im engeren Sinn, die Logik ist aber dieselbe. Die Bildung und die Hinzurechnung des IAB tragen Sie in den dafür vorgesehenen Zeilen der **Anlage EÜR** ein. Die Kürzung der Anschaffungskosten, die Sonderabschreibung und die AfA erscheinen als Betriebsausgaben, das Wirtschaftsgut im Anlageverzeichnis mit den gekürzten Kosten.',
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
      'Rückgängigmachung des Investitionsabzugsbetrags nach § 7g Abs. 3 und 4 EStG: wann sie nötig ist, wie Sie das Finanzamt informieren, welcher Bescheid geändert wird. Mit Musterschreiben.',
    teaser: 'Wann der IAB rückgängig gemacht wird, wer was dem Finanzamt mitteilt und ein Musterschreiben zum Anpassen.',
    icon: '↩️',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'tiny-house-iab'],
    related: ['iab-frist', 'iab-buchen', '7g-estg', 'iab-checkliste-jahresende'],
    intro:
      'Ein Investitionsabzugsbetrag wird rückgängig gemacht, wenn die versprochene Investition ausbleibt oder das Wirtschaftsgut nicht wie vorgeschrieben genutzt wird. Dann ändert das Finanzamt den Steuerbescheid des Jahres, in dem der IAB gebildet wurde, auch wenn dieser längst bestandskräftig ist. Hier geht es um den Ablauf: wann die Rückgängigmachung fällig ist, wie das Finanzamt davon erfährt und was Sie ihm mitteilen. Was das in Euro kostet, rechnet die Seite [IAB auflösen](/iab-aufloesen) aus.',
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
      },
      {
        h: 'Welcher Bescheid geändert wird',
        p: [
          'Die Rückgängigmachung wirkt immer im **Jahr der Bildung**, nicht im Jahr des Fristablaufs. Hat das Finanzamt für dieses Jahr bereits einen Bescheid erlassen, wird er geändert, **auch wenn er bestandskräftig ist**. Die Festsetzungsfrist für das Bildungsjahr endet insoweit nicht vor der Festsetzungsfrist für das Jahr, in dem die Investitionsfrist abläuft.',
          'Geändert werden alle Bescheide, in die der Gewinn eingeflossen ist: der Einkommen- oder Körperschaftsteuerbescheid, der **Gewerbesteuermessbescheid** und bei Personengesellschaften der Feststellungsbescheid. Die Gewerbesteuer-Nachforderung kommt danach von der Gemeinde.',
          'Auf die Nachzahlung fallen **Zinsen nach § 233a AO** an, 0,15 % pro vollem Monat. Der besondere Zinslauf für rückwirkende Ereignisse (§ 233a Abs. 2a AO) gilt beim IAB ausdrücklich nicht. Die Zinsen laufen also ab dem 15. Monat nach Ende des Bildungsjahres.',
        ],
      },
      {
        h: 'Wie das Finanzamt davon erfährt',
        p: [
          'Das Finanzamt sieht in seinen Daten, dass ein IAB offen ist. Ob investiert wurde, erfährt es aber erst von Ihnen: über die Steuererklärung des Anschaffungsjahres oder eben dadurch, dass dort keine Hinzurechnung auftaucht.',
          'Warten Sie nicht einfach ab. Fallen die Voraussetzungen einer Steuervergünstigung nachträglich weg, besteht nach verbreiteter Auffassung eine **Anzeigepflicht nach § 153 Abs. 2 AO**: Das Finanzamt ist unverzüglich zu informieren. Spätestens mit der Steuererklärung für das Jahr, in dem die Frist endet, müssen die Angaben vollständig sein. Eine frühe Mitteilung hat einen zweiten Vorteil: Der geänderte Bescheid kommt früher, es laufen weniger Zinsmonate auf.',
          'In der Praxis übernimmt das Ihre Steuerkanzlei. Wer seine Erklärung selbst macht, schreibt dem Finanzamt formlos, zum Beispiel mit dem Muster unten.',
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
      },
      {
        h: 'Teilweise Rückgängigmachung',
        p: [
          'Haben Sie weniger investiert als geplant, wird nur der nicht gedeckte Teil rückgängig gemacht. Gedeckt sind höchstens **50 % der tatsächlichen Anschaffungskosten**. Ein IAB von 50.000 € mit einer Investition von 60.000 € netto ist zu 30.000 € gedeckt, 20.000 € werden rückgängig gemacht. Den Teilinvestitions-Rechner finden Sie im [IAB auflösen](/iab-aufloesen#teilinvestition).',
          'Investitionen in mehrere Wirtschaftsgüter dürfen zusammengezählt werden. Der IAB ist nicht an das ursprünglich geplante Wirtschaftsgut gebunden.',
        ],
      },
      {
        h: 'Lohnt sich die freiwillige Rückgängigmachung?',
        p: [
          'Steht fest, dass keine Investition mehr kommt, spart eine frühe Rückgängigmachung Zinsen: Jeder Monat, den der geänderte Bescheid früher kommt, spart 0,15 % auf die Nachzahlung. Bei 20.000 € Nachzahlung sind das 30 € pro Monat.',
          'Umgekehrt gilt: Solange die Frist läuft, kann eine Investition den IAB noch retten. Welche Investitionsgüter bis Jahresende lieferbar sind, zeigt die [Checkliste zum Jahresende](/ratgeber/iab-checkliste-jahresende). Die Fristen aller Jahrgänge stehen unter [IAB-Frist](/ratgeber/iab-frist).',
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
      },
      {
        h: 'Für welche Investitionen sich die Kombination lohnt',
        p: [
          'Der Effekt ist umso größer, je länger die reguläre Nutzungsdauer ist. Bei einem Laptop mit einem Jahr Nutzungsdauer bringt die Sonder-AfA wenig. Bei Wirtschaftsgütern mit zehn oder zwanzig Jahren, etwa [Batteriespeichern](/batteriespeicher-iab), [PV-Anlagen](/photovoltaik-iab) oder [Ladeinfrastruktur](/ladeinfrastruktur-iab), zieht sie Aufwand um viele Jahre vor.',
          'Wie die Buchungen im Anschaffungsjahr aussehen, zeigt [IAB buchen](/iab-buchen). Weitere Fälle wie GmbH, Auflösung und Teilinvestition stehen unter [Investitionsabzugsbetrag Beispiel](/investitionsabzugsbetrag-beispiel).',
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
    seoTitle: 'Sonderabschreibung 2026: Arten, Höhe, Unterschiede',
    description:
      'Sonderabschreibung einfach erklärt: Unterschied zu AfA und erhöhten Absetzungen, alle Sonder-AfA-Arten 2026 im Überblick (§ 7g, § 7b, Denkmal, E-Auto) und die gemeinsamen Regeln nach § 7a EStG.',
    teaser: 'Was eine Sonderabschreibung ist, welche es 2026 gibt und welche zu Ihrer Investition passt.',
    icon: '🗂️',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'ladeinfrastruktur-iab'],
    related: ['sonderabschreibung-7g', 'iab-und-sonderabschreibung', 'immobilien-abschreibung', 'degressive-afa-investitionsbooster'],
    intro:
      'Eine **Sonderabschreibung** ist eine zusätzliche Abschreibung, die der Gesetzgeber für bestimmte Investitionen erlaubt, **neben** der regulären Abschreibung. Sie zieht Aufwand in die ersten Jahre vor und senkt dort den Gewinn. Insgesamt wird dadurch nicht mehr abgeschrieben, aber früher. Für Unternehmer am wichtigsten ist die Sonderabschreibung nach § 7g EStG, für Vermieter die Sonder-AfA für den Mietwohnungsneubau nach § 7b EStG.',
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
            ['[E-Fahrzeuge](/investitionsbooster)', 'Neue, rein elektrische Fahrzeuge im Betrieb', '75 % im ersten Jahr, danach fallend', 'Anschaffung 1.7.2025 bis 31.12.2027'],
          ],
          note: 'Keine abschließende Liste: Es gibt weitere Spezialregeln, etwa für Land- und Forstwirte.',
        },
        after: [
          'Oft mit Sonderabschreibungen verwechselt wird die **degressive AfA**: 30 % für bewegliche Wirtschaftsgüter (Anschaffung bis Ende 2027) und 5 % für neue Wohngebäude. Sie ist eine reguläre AfA-Methode, keine Sonderabschreibung, lässt sich aber mit beiden kombinieren. Mehr dazu unter [Degressive AfA](/degressive-afa).',
        ],
      },
      {
        h: 'Sonderabschreibung nach § 7g: für Unternehmer',
        p: [
          'Die wichtigste Sonderabschreibung für Selbstständige, Freiberufler und kleine GmbHs. Für bewegliche Wirtschaftsgüter, angeschafft nach dem 31.12.2023, sind bis zu **40 %** zusätzlich zur regulären AfA möglich. Voraussetzung: Gewinn im Vorjahr höchstens 200.000 € und mindestens 90 % betriebliche Nutzung oder Vermietung im Anschaffungs- und Folgejahr.',
          'Alle Voraussetzungen stehen unter [Sonderabschreibung § 7g EStG](/sonderabschreibung-7g). Wie sie mit dem Investitionsabzugsbetrag zusammenspielt, zeigt [IAB und Sonderabschreibung](/iab-und-sonderabschreibung).',
        ],
      },
      {
        h: 'Sonder-AfA für den Neubau: für Vermieter',
        p: [
          'Wer neue Mietwohnungen baut oder im Jahr der Fertigstellung kauft, kann nach § 7b EStG vier Jahre lang je **5 %** zusätzlich abschreiben. Die Wohnung muss den Standard Effizienzhaus 40 mit Nachhaltigkeitssiegel erfüllen, die Baukosten sind gedeckelt, und sie muss zehn Jahre vermietet werden.',
          'Details und Rechenbeispiel stehen unter [Immobilien-Abschreibung](/immobilien-abschreibung). Für Immobilien gibt es übrigens **keinen** Investitionsabzugsbetrag, weil Gebäude keine beweglichen Wirtschaftsgüter sind.',
        ],
      },
      {
        h: 'Wann sich eine Sonderabschreibung lohnt',
        p: [
          'Eine Sonderabschreibung ist ein Zeitvorteil, kein Geschenk. Sie lohnt sich besonders, wenn der Gewinn in den ersten Jahren hoch und später niedriger ist, wenn die Liquidität gerade gebraucht wird oder wenn der Steuersatz künftig sinkt. Wer dagegen in den Folgejahren mit steigenden Gewinnen rechnet, verschiebt Steuer möglicherweise in eine höhere Progressionsstufe.',
          'Bei § 7g können Sie die 40 % frei auf fünf Jahre verteilen und damit gezielt in gewinnstarke Jahre legen. Wie Sie das buchen, zeigt [IAB buchen](/iab-buchen).',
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
        a: 'Für Unternehmer vor allem die Sonderabschreibung nach § 7g EStG (bis 40 %) und die hohe Abschreibung für E-Fahrzeuge aus dem Investitionsbooster, für Vermieter die Sonder-AfA für den Mietwohnungsneubau nach § 7b EStG (4 × 5 %). Dazu kommen erhöhte Absetzungen für Baudenkmale und Sanierungsgebiete.',
      },
      {
        q: 'Kann ich mehrere Sonderabschreibungen kombinieren?',
        a: 'Für dasselbe Wirtschaftsgut grundsätzlich nicht (§ 7a Abs. 5 EStG). Kombinierbar sind aber Sonderabschreibung und reguläre AfA, auch die degressive, sowie § 7g-Sonderabschreibung und Investitionsabzugsbetrag.',
      },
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
      'Abschreibung berechnen: AfA-Rechner für lineare und degressive AfA, mit IAB-Kürzung und Sonderabschreibung. Dazu die AfA-Tabelle mit den wichtigsten Nutzungsdauern.',
    teaser: 'Linear oder degressiv, mit IAB und Sonder-AfA: Abschreibung Jahr für Jahr berechnen, plus AfA-Tabelle.',
    icon: '🧾',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'tiny-house-iab'],
    related: ['degressive-afa-investitionsbooster', 'iab-und-sonderabschreibung', 'sonderabschreibung', 'bewegliche-wirtschaftsgueter'],
    intro:
      'Mit dem AfA-Rechner berechnen Sie die Abschreibung eines beweglichen Wirtschaftsguts Jahr für Jahr: linear oder degressiv, auf Wunsch mit Kürzung durch einen Investitionsabzugsbetrag und mit Sonderabschreibung. Die passende Nutzungsdauer finden Sie in der AfA-Tabelle unter dem Rechner.',
    sections: [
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
      },
      {
        h: 'So wird die AfA berechnet',
        p: [
          '**Linear:** Anschaffungskosten geteilt durch Nutzungsdauer. 60.000 € bei sechs Jahren ergeben 10.000 € pro Jahr. Im Jahr der Anschaffung wird **monatsgenau** gerechnet: Bei Kauf im Oktober zählen drei Monate, also 2.500 €.',
          '**Degressiv:** ein fester Prozentsatz vom jeweiligen Restwert, höchstens das Dreifache des linearen Satzes und höchstens 30 %. Für bewegliche Wirtschaftsgüter ist das nur bei Anschaffung vom 1.7.2025 bis 31.12.2027 erlaubt. Sobald die lineare AfA auf den Restwert höher ist, darf gewechselt werden, der Rechner macht das automatisch. Die Regeln erklärt [Degressive AfA 2025 und 2026](/degressive-afa).',
          'Maßgeblich sind die **Netto-Anschaffungskosten** einschließlich Nebenkosten wie Transport und Montage, wenn Sie zum Vorsteuerabzug berechtigt sind.',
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
        after: ['Für GWG, die sofort abgezogen werden, lohnt sich ein Investitionsabzugsbetrag nicht, weil der Aufwand ohnehin im ersten Jahr anfällt.'],
      },
      {
        h: 'Abschreibung mit IAB und Sonderabschreibung',
        p: [
          'Haben Sie einen [Investitionsabzugsbetrag](/investitionsabzugsbetrag) gebildet, dürfen Sie die Anschaffungskosten um bis zu 50 % kürzen. Die AfA läuft dann von den gekürzten Kosten. Dazu kommt eine [Sonderabschreibung von bis zu 40 %](/sonderabschreibung-7g). Tragen Sie beides oben im Rechner ein, um den Effekt zu sehen.',
          'Ein durchgerechnetes Beispiel mit allen Kombinationen finden Sie unter [IAB und Sonderabschreibung](/iab-und-sonderabschreibung).',
        ],
      },
      {
        h: 'Gebäude: andere Regeln',
        p: [
          'Gebäude werden nicht nach der AfA-Tabelle abgeschrieben, sondern mit gesetzlichen Sätzen: 3 % für Wohngebäude mit Fertigstellung ab 2023, 2 % für Baujahre ab 1925, 2,5 % für ältere. Für neue Mietwohnungen gibt es zusätzlich degressive AfA und Sonder-AfA. Alles dazu unter [Immobilien-Abschreibung](/immobilien-abschreibung).',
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
      'Photovoltaik-Rendite realistisch berechnen: warum 10 % Rückfluss keine 10 % Rendite sind, welche Kosten oft fehlen und wie Sie Renditeangaben von Anbietern prüfen.',
    teaser: 'Rückfluss ist nicht Rendite: Rechentricks bei PV-Angeboten erkennen und die echte Rendite selbst überschlagen.',
    icon: '☀️',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab'],
    related: ['photovoltaik-investment', 'solarpark-anteile-kaufen', 'iab-photovoltaik', 'batteriespeicher-investment'],
    intro:
      'Wer „Photovoltaik Rendite Lüge“ sucht, hat meist ein Angebot mit 8, 10 oder 12 % vor sich und ahnt, dass die Zahl zu schön ist. Oft ist sie nicht falsch, sondern anders gemeint: als jährlicher Rückfluss, vor Kosten, mit eingerechnetem Steuervorteil. Diese Seite zeigt, wie Sie aus einer Werbezahl die echte Rendite machen, für die eigene Dachanlage wie für ein Direktinvestment.',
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
      },
      {
        h: 'Steuervorteil ist keine Rendite',
        p: [
          'Viele Angebote rechnen den Effekt aus [Investitionsabzugsbetrag](/investitionsabzugsbetrag) und [Sonderabschreibung](/sonderabschreibung-7g) in die Rendite ein. Der Steuervorteil ist real, aber überwiegend eine **Stundung**: Was heute weniger gezahlt wird, wird später mit höheren Gewinnen nachgeholt. Ein echter Vorteil entsteht durch den Zinseffekt und durch niedrigere Steuersätze in späteren Jahren.',
          'Lassen Sie sich deshalb die Rendite **vor Steuern** und **nach Steuern** getrennt zeigen. Ein Projekt, das vor Steuern nicht trägt, wird durch den IAB nicht gut, nur früher bezahlt. Wann der IAB bei PV überhaupt möglich ist, erklärt [IAB Photovoltaik](/iab-photovoltaik).',
        ],
      },
      {
        h: 'Eigene Dachanlage: anders rechnen',
        p: [
          'Bei der eigenen Anlage auf dem Wohnhaus entscheidet der **Eigenverbrauch**. Jede selbst genutzte Kilowattstunde spart den vollen Strompreis, jede eingespeiste bringt nur die Einspeisevergütung, die für Neuanlagen deutlich unter dem Bezugspreis liegt. Eine Anlage, die 30 % ihres Stroms selbst nutzt, rechnet sich ganz anders als eine mit 60 %.',
          'Kleine Anlagen bis 30 kWp sind seit 2023 einkommensteuerfrei, und beim Kauf fällt keine Umsatzsteuer an. Damit entfällt aber auch der IAB, weil es keinen Gewinn gibt, der gemindert werden könnte. Optimistische Eigenverbrauchsquoten und Strompreise, die jedes Jahr kräftig steigen, sind die typischen Stellschrauben in Verkaufsrechnungen.',
        ],
      },
      {
        h: 'Direktinvestment und Solarpark',
        p: [
          'Beim [PV-Direktinvestment](/pv-direktinvestment) kaufen Sie eine Anlage oder einen abgegrenzten Teil eines Solarparks, ein Betreiber kümmert sich um den Rest. Die Rendite hängt hier vor allem an den Verträgen: Pachtdauer, Kosten des Betreibers, Vermarktung des Stroms und was am Ende mit der Anlage passiert. Ein Vergleich mit Fonds und Aktien steht unter [Solarpark-Anteile kaufen](/solarpark-anteile-kaufen).',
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
    title: 'Immobilien-Abschreibung: AfA, degressive AfA und Sonder-AfA Neubau',
    seoTitle: 'Sonder-AfA Neubau & Immobilien-AfA 2026 erklärt',
    description:
      'Abschreibung von Immobilien 2026: lineare AfA (2, 2,5 oder 3 %), degressive AfA 5 % für Neubauten, Sonder-AfA nach § 7b für Mietwohnungen, Denkmal-AfA. Voraussetzungen und Beispiel.',
    teaser: 'Lineare AfA, 5 % degressiv und 4 × 5 % Sonder-AfA für den Mietwohnungsneubau: was für vermietete Immobilien gilt.',
    icon: '🏢',
    categories: ['photovoltaik-iab'],
    related: ['steuern-sparen-immobilien', 'sonderabschreibung', 'afa-rechner', 'bewegliche-wirtschaftsgueter'],
    intro:
      'Wer eine Immobilie vermietet, schreibt das **Gebäude** ab, nicht das Grundstück. Wie schnell, hängt vom Baujahr ab. Für neue Mietwohnungen gibt es seit 2023 deutlich mehr: eine degressive AfA von 5 % und zusätzlich die **Sonder-AfA nach § 7b EStG**. Diese Seite fasst alle Varianten zusammen. Einen Investitionsabzugsbetrag gibt es für Immobilien nicht, weil Gebäude unbewegliche Wirtschaftsgüter sind.',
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
      },
      {
        h: 'Degressive AfA von 5 % für neue Wohngebäude',
        p: [
          'Für Wohngebäude, mit deren Bau **zwischen dem 1.10.2023 und dem 30.9.2029** begonnen wird, ist eine degressive AfA von **5 % vom Restwert** möglich (§ 7 Abs. 5a EStG). Das gilt auch beim Kauf, wenn der Kaufvertrag in diesem Zeitraum geschlossen wird und die Anschaffung bis zum Ende des Fertigstellungsjahres erfolgt.',
          'Weil die 5 % jedes Jahr vom sinkenden Restwert berechnet werden, wird der Betrag kleiner. Ein Wechsel zur linearen AfA ist zulässig, wenn sie später höher ausfällt. Für bewegliche Wirtschaftsgüter gilt eine eigene Regel mit 30 %, siehe [Degressive AfA](/degressive-afa).',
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
          'Wird die Wohnung innerhalb der zehn Jahre verkauft oder nicht mehr vermietet, wird die Sonder-AfA rückwirkend gestrichen. Außerdem gelten die Obergrenzen der EU für staatliche Beihilfen (De-minimis).',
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
      },
      {
        h: 'Denkmal und Sanierungsgebiet',
        p: [
          'Für Modernisierungskosten an Baudenkmalen (§ 7i EStG) und an Gebäuden in förmlichen Sanierungsgebieten (§ 7h EStG) gibt es erhöhte Absetzungen: **acht Jahre je 9 %** und **vier Jahre je 7 %**. Nach zwölf Jahren sind die begünstigten Kosten vollständig abgeschrieben. Voraussetzung ist eine Bescheinigung der Denkmalbehörde bzw. Gemeinde über Maßnahmen, die vor Beginn abgestimmt wurden.',
          'Für selbst genutzte Denkmale gibt es einen Sonderausgabenabzug von 9 % über zehn Jahre (§ 10f EStG).',
        ],
      },
      {
        h: 'Kein IAB für Immobilien, aber für die Technik',
        p: [
          'Der [Investitionsabzugsbetrag](/investitionsabzugsbetrag) gilt nur für bewegliche Wirtschaftsgüter. Gebäude, Wohnungen und fest verbaute Gebäudeteile sind ausgeschlossen. Anders kann es bei Technik aussehen, die ein eigenes Wirtschaftsgut ist, etwa eine gewerblich betriebene [Photovoltaikanlage auf dem Dach](/iab-photovoltaik). Was als beweglich gilt, erklärt [Bewegliche Wirtschaftsgüter](/ratgeber/bewegliche-wirtschaftsgueter).',
          'Weitere Steuerhebel rund um vermietete und selbst genutzte Immobilien beschreibt [Steuern sparen mit Immobilien](/steuern-sparen-immobilien).',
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
    title: 'Steuern sparen mit Immobilien: die wichtigsten Hebel',
    seoTitle: 'Steuern sparen mit Immobilien: die Hebel 2026',
    description:
      'Steuern sparen mit Immobilien: Werbungskosten bei Vermietung, Abschreibung, Erhaltungsaufwand und 15-%-Grenze, steuerfreier Verkauf nach zehn Jahren, Handwerkerbonus. Mit Fallstricken.',
    teaser: 'Werbungskosten, Abschreibung, Erhaltungsaufwand, Spekulationsfrist: wo Immobilien wirklich Steuern sparen und wo nicht.',
    icon: '🏠',
    categories: ['photovoltaik-iab'],
    related: ['immobilien-abschreibung', 'steuern-sparen-gutverdiener', 'spitzensteuersatz-senken', 'sonderabschreibung'],
    intro:
      'Immobilien gehören zu den Klassikern, wenn Gutverdiener über Steuern nachdenken. Das liegt vor allem an zwei Dingen: Bei vermieteten Immobilien sind fast alle Kosten absetzbar, und ein Verkauf nach zehn Jahren ist steuerfrei. Diese Seite zeigt die wichtigsten Hebel und die Fallstricke. Eine Immobilie, die sich nur über die Steuer rechnet, ist allerdings selten eine gute Investition.',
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
      },
      {
        h: 'Erhaltungsaufwand und die 15-%-Falle',
        p: [
          'Reparaturen sind sofort absetzbar, das macht sie zum stärksten Hebel im Bestand. Größere Erhaltungsaufwendungen dürfen Sie auf zwei bis fünf Jahre verteilen, um sie in Jahre mit hohem Einkommen zu legen.',
          'Achtung kurz nach dem Kauf: Übersteigen die Renovierungskosten in den **ersten drei Jahren** nach dem Kauf **15 % der Gebäudekosten** (ohne Umsatzsteuer), werden sie zu **anschaffungsnahen Herstellungskosten**. Dann sind sie nicht mehr sofort absetzbar, sondern werden über die Nutzungsdauer abgeschrieben. Wer größere Renovierungen plant, sollte Zeitpunkt und Betrag planen.',
        ],
      },
      {
        h: 'Steuerfreier Verkauf nach zehn Jahren',
        p: [
          'Gewinne aus dem Verkauf einer privaten Immobilie sind **steuerfrei**, wenn zwischen Kauf und Verkauf mehr als **zehn Jahre** liegen. Selbst genutzte Immobilien sind schon früher steuerfrei, wenn sie im Verkaufsjahr und in den beiden Vorjahren selbst bewohnt wurden.',
          'Wer innerhalb von fünf Jahren mehr als drei Objekte kauft und verkauft, riskiert einen **gewerblichen Grundstückshandel**. Dann sind alle Gewinne gewerblich, unabhängig von der Zehnjahresfrist, und es fällt Gewerbesteuer an.',
        ],
      },
      {
        h: 'Vermietung an Angehörige',
        p: [
          'Vermietung an Kinder oder Eltern ist möglich und kann sinnvoll sein. Liegt die Miete bei mindestens **66 % der ortsüblichen Miete**, sind die Werbungskosten voll absetzbar. Zwischen 50 und 66 % prüft das Finanzamt anhand einer Prognose, ob langfristig ein Überschuss entsteht. Unter 50 % werden die Werbungskosten gekürzt. Der Mietvertrag muss einem Fremdvergleich standhalten und tatsächlich so gelebt werden.',
        ],
      },
      {
        h: 'Selbst genutzte Immobilie',
        p: ['Für das Eigenheim gibt es weniger Hebel, aber einige:'],
        list: [
          '**Handwerkerleistungen:** 20 % der Arbeitskosten, höchstens 1.200 € pro Jahr direkt von der Steuer.',
          '**Haushaltsnahe Dienstleistungen:** 20 %, höchstens 4.000 € pro Jahr, etwa für Gartenpflege oder Reinigung.',
          '**Energetische Sanierung:** 20 % der Kosten, höchstens 40.000 € je Objekt, verteilt auf drei Jahre (§ 35c EStG). Nicht kombinierbar mit Förderprogrammen für dieselbe Maßnahme.',
          '**Photovoltaik:** Kleine Anlagen bis 30 kWp sind steuerfrei, Kauf ohne Umsatzsteuer. Mehr unter [IAB Photovoltaik](/iab-photovoltaik).',
        ],
      },
      {
        h: 'Immobilien in der GmbH',
        p: [
          'Vermögende Vermieter halten Immobilien manchmal in einer vermögensverwaltenden GmbH. Laufende Mieterträge werden dort nur mit rund 15,8 % Körperschaftsteuer und Solidaritätszuschlag belastet, die Gewerbesteuer entfällt bei reiner Vermietung durch die erweiterte Kürzung. Der Nachteil: Verkaufsgewinne sind in der GmbH nie steuerfrei, und bei Ausschüttung fällt noch einmal Steuer an. Ob sich das lohnt, hängt vom Einzelfall ab und gehört in die Hand eines Steuerberaters.',
        ],
      },
      {
        h: 'Wann Immobilien nicht die beste Wahl sind',
        p: [
          'Immobilien binden viel Kapital über lange Zeit, und der Steuervorteil entsteht über Jahre. Wer als Unternehmer vor allem den Gewinn eines **einzelnen starken Jahres** senken möchte, kommt mit einer Immobilie kaum weiter, denn es gibt keinen [Investitionsabzugsbetrag](/investitionsabzugsbetrag) für Gebäude.',
          'Für diesen Fall sind bewegliche Wirtschaftsgüter mit IAB und [Sonderabschreibung](/sonderabschreibung-7g) das passendere Werkzeug. Weitere Möglichkeiten für Selbstständige stehen unter [Steuern sparen als Selbstständiger](/steuern-sparen-selbststaendige).',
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
    ],
  },
]
