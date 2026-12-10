// Knowledge section (/ratgeber/[slug]). Long-form articles for SEO and for leads who want to understand the IAB
// before they inquire. Paragraph strings support two inline marks, rendered by components/RichText.tsx:
//   [Linktext](/pfad)   internal link (keep every article linked from and to others – no orphan pages)
//   **fett**            emphasis
// General information only: no tax advice, no advice on specific offers (we are a contact broker).

import type { FaqItem } from './faq'
import { MORE_ARTICLES } from './wissen-themen'

export type ArticleTable = { head: string[]; rows: string[][]; note?: string }

/** H3 block inside a section: keeps long sections scannable */
export type ArticleSub = { h: string; p: string[]; list?: string[] }

/** Rendered in this order: p, list, table, after, sub */
export type ArticleSection = { h: string; p: string[]; list?: string[]; table?: ArticleTable; after?: string[]; sub?: ArticleSub[] }

export type Article = {
  slug: string
  title: string
  seoTitle: string
  description: string
  teaser: string
  icon: string
  /** 'wissenswertes': broader investing/tax topics, listed separately in the hub and the footer */
  group?: 'wissenswertes'
  /** Served at this root-level URL instead of /ratgeber/<slug> (keyword landing pages); old URL redirects */
  path?: string
  /** Related category slugs – shown as cards and used to link category pages back */
  categories: string[]
  /** Related article slugs (including the static guides 'iab-frist' and 'iab-faq') */
  related: string[]
  intro: string
  /** Month of the last content revision; falls back to UPDATED */
  updated?: string
  /** „Das Wichtigste in Kürze“ below the intro, 3–5 short facts */
  keyFacts?: string[]
  sections: ArticleSection[]
  faq: FaqItem[]
  /** Optional source line under the article (laws, BMF letters, studies) */
  sources?: { label: string; url: string }[]
  /** Off-topic for the IAB + PV/storage focus: page stays reachable, but is kept out of Google and the sitemap */
  noindex?: boolean
}

export const UPDATED = 'Oktober 2026'

export const ARTICLES: Article[] = [
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'investitionsabzugsbetrag',
    path: '/investitionsabzugsbetrag',
    title: 'Investitionsabzugsbetrag (IAB) einfach erklärt',
    seoTitle: 'Investitionsabzugsbetrag 2026: Höhe, Voraussetzungen, Frist',
    description:
      'Was ist der Investitionsabzugsbetrag, wie hoch darf er sein und wie läuft er ab? Der IAB nach § 7g EStG verständlich erklärt, mit Rechenbeispiel und Fristen.',
    teaser: 'Der Grundlagenartikel: wie der IAB funktioniert, wer ihn nutzen darf und was er wirklich bringt.',
    icon: '📘',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'mietcontainer-iab'],
    related: ['investitionsabzugsbetrag-beispiel', 'iab-voraussetzungen', 'sonderabschreibung-7g', 'iab-frist'],
    intro:
      'Der Investitionsabzugsbetrag gehört zu den wirksamsten Steuerinstrumenten für kleine und mittlere Betriebe. Er erlaubt es, Aufwand für eine Investition steuerlich vorzuziehen, bevor auch nur ein Euro ausgegeben wurde. Damit das funktioniert, müssen Sie allerdings ein paar Regeln kennen. Die wichtigste: Ein IAB ist ein Versprechen an das Finanzamt, innerhalb von drei Jahren tatsächlich zu investieren.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Bis zu **50 %** der geplanten Nettokosten dürfen vor dem Kauf abgezogen werden.',
      'Die Grenze liegt bei **200.000 € Gewinn** und 200.000 € offenen Abzügen je Betrieb.',
      'Investiert werden muss bis zum Ende des **dritten Folgejahres**.',
      'Das Gut muss bis zum Ende des Jahres nach dem Kauf **vermietet oder zu 90 % betrieblich genutzt** werden.',
      'Der IAB **verschiebt** Steuern. Eine dauerhafte Ersparnis entsteht nur unter Umständen.',
    ],
    sections: [
      {
        h: 'Was ist der Investitionsabzugsbetrag?',
        p: [
          'Der Investitionsabzugsbetrag, kurz IAB, ist in **§ 7g des Einkommensteuergesetzes** geregelt. Er erlaubt Betrieben, bis zu 50 % der voraussichtlichen Anschaffungskosten eines künftigen beweglichen Wirtschaftsguts schon vor dem Kauf gewinnmindernd abzuziehen. Der Gewinn sinkt also in einem Jahr, in dem noch gar keine Ausgabe angefallen ist.',
          'Wirtschaftlich ist der IAB eine **Steuerstundung**. Die Steuer wird nicht erlassen, sondern verschoben: Im Jahr der Investition wird der Abzug dem Gewinn wieder hinzugerechnet, und die spätere Abschreibung fällt entsprechend niedriger aus. Der Vorteil liegt in der Liquidität, die Ihnen in der Zwischenzeit zur Verfügung steht, und oft in einem Progressionseffekt, wenn der Gewinn im Jahr der Bildung besonders hoch war.',
          'Der Gesetzgeber verfolgt mit dem IAB ein klares Ziel: Kleine und mittlere Betriebe sollen leichter investieren können. Deshalb ist der IAB an eine Gewinngrenze gebunden und nur für bestimmte Wirtschaftsgüter nutzbar. Welche das sind, erklären wir im Artikel [Bewegliche Wirtschaftsgüter für den IAB](/ratgeber/bewegliche-wirtschaftsgueter).',
        ],
        sub: [
          {
            h: 'Ein Bild zum Merken',
            p: [
              'Stellen Sie sich vor, das Finanzamt erlaubt Ihnen, die Hälfte der Abschreibung einer künftigen Maschine schon heute zu benutzen. Die Steuer, die Sie dadurch jetzt nicht zahlen, können Sie für den Kauf verwenden. Im Gegenzug fehlt dieser Teil der Abschreibung später. Es handelt sich also nicht um ein Geschenk, sondern um einen Vorschuss mit einer klaren Bedingung: Die Maschine muss wirklich kommen.',
            ],
          },
          {
            h: 'Was der IAB nicht ist',
            p: [
              'Der IAB ist kein Zuschuss und kein Kredit, und er ist auch keine Rückstellung in der Bilanz. Sie müssen kein Geld zurücklegen und keinen Gegenstand bestellen. Trotzdem ist es klug, einen Teil der gesparten Steuer auf einem eigenen Konto zu parken. Kommt die Investition doch nicht, wird genau dieses Geld gebraucht.',
            ],
          },
        ],
      },
      {
        h: 'Wie hoch darf der IAB sein?',
        p: [
          'Abziehen dürfen Sie bis zu **50 % der voraussichtlichen Anschaffungs- oder Herstellungskosten**. Planen Sie also eine Investition von 100.000 € netto, können Sie bis zu 50.000 € als IAB geltend machen. Für die Planung zählt immer der Nettobetrag, denn die Umsatzsteuer ist für vorsteuerabzugsberechtigte Unternehmer ein durchlaufender Posten.',
          'Daneben gilt ein Höchstbetrag: Alle IAB eines Betriebs, die im laufenden Jahr und in den drei Vorjahren gebildet und noch nicht wieder hinzugerechnet oder rückgängig gemacht wurden, dürfen zusammen **200.000 €** nicht übersteigen. Wer in mehreren Jahren hintereinander IAB bildet, sollte diesen Rahmen im Blick behalten.',
        ],
        sub: [
          {
            h: 'Wie viel Abzug ist sinnvoll?',
            p: [
              'Erlaubt ist nicht immer gleich empfehlenswert. Die ersten Euro eines IAB wirken gegen den höchsten Steuersatz, die letzten gegen einen niedrigeren. Bei 60.000 € zu versteuerndem Einkommen bringt ein Abzug von 30.000 € im Jahr 2026 rund 10.020 €, also 33 %. Bei 120.000 € Einkommen und 50.000 € Abzug sind es rund 23.160 € oder gut 46 % (Ledige, mit Soli, ohne Kirchensteuer).',
              'Wer den Gewinn bis unter den Grundfreibetrag drückt, verschenkt sogar Wirkung. Dort fällt ohnehin keine Steuer an, während die spätere Abschreibung trotzdem wegfällt. Der [IAB-Rechner](/iab-rechner) zeigt, ab welchem Betrag der nächste Euro deutlich weniger bringt. Ein IAB lässt sich auch über mehrere Jahre aufbauen. Für dieselbe spätere Investition können Sie zum Beispiel 2025 und 2026 je einen Teil abziehen, solange die Summe 50 % der Kosten nicht übersteigt.',
            ],
          },
          {
            h: 'Auch ein Verlust ist möglich',
            p: [
              'Durch den IAB darf ein Verlust entstehen oder größer werden. Das steht ausdrücklich im Gesetz. Der Verlust wird nach den allgemeinen Regeln mit anderen Einkünften verrechnet, zurückgetragen oder vorgetragen. Das ist zum Beispiel für Gründer interessant, die im Vorjahr noch angestellt waren. Einschränkungen können sich aus anderen Vorschriften ergeben, etwa bei Steuerstundungsmodellen oder der beschränkten Haftung eines Kommanditisten.',
            ],
          },
        ],
      },
      {
        h: 'Wer darf einen IAB bilden?',
        p: [
          'Berechtigt sind Betriebe mit Gewinneinkünften: Gewerbetreibende, Freiberufler sowie Land- und Forstwirte, unabhängig von der Rechtsform. Auch eine GmbH oder eine Personengesellschaft kann einen IAB bilden. Seit 2020 gilt für alle Betriebe einheitlich eine **Gewinngrenze von 200.000 €** im Jahr der Bildung. Der Gewinn wird dabei ohne den IAB selbst ermittelt.',
          'Nicht berechtigt sind Privatpersonen, die nur Einkünfte aus Vermietung und Verpachtung oder aus Kapitalvermögen haben. Wer etwa privat eine Ferienwohnung vermietet, kann dafür keinen IAB bilden. Mehr Details zu Gewinngrenze, Nutzung und Verbleib finden Sie im Artikel [IAB-Voraussetzungen](/iab-voraussetzungen). Wie sich der IAB je nach Rechtsform auswirkt, beschreibt der Beitrag [IAB für GmbH, Freiberufler und Einzelunternehmer](/ratgeber/iab-rechtsform-gmbh-freiberufler).',
        ],
        sub: [
          {
            h: 'Gründer vor der Eröffnung',
            p: [
              'Sie müssen nicht warten, bis die erste Rechnung geschrieben ist. Auch ein Betrieb, der gerade eröffnet wird, kann begünstigt sein. Die Finanzverwaltung möchte dann nachvollziehen können, dass die Gründung ernsthaft vorbereitet wird. Geeignet sind eine Gewerbeanmeldung, Kreditanträge, Kostenvoranschläge oder Unterlagen zu den wesentlichen Anschaffungen. Eine bloße Idee genügt nicht.',
              'Das konkrete Wirtschaftsgut muss dagegen nicht benannt werden, und auch die Absicht, genau dieses Gut zu kaufen, brauchen Sie nicht nachzuweisen. Wer also 2026 an eine Maschine dachte und 2028 einen Transporter kauft, kann den Abzug dafür verwenden.',
            ],
          },
          {
            h: 'Wie der Gewinn für die Grenze bestimmt wird',
            p: [
              'Schauen Sie nicht nur auf den Gewinn in der betriebswirtschaftlichen Auswertung. Der Bundesfinanzhof hat im Oktober 2025 entschieden, dass für die Grenze auch Korrekturen außerhalb der Bilanz zählen. Dazu gehört etwa die Gewerbesteuer, die zwar gebucht wird, den steuerlichen Gewinn aber nicht mindern darf. Wer laut Bilanz bei 190.000 € liegt, kann dadurch über der Grenze landen. Betroffen sind vor allem gut verdienende Gewerbebetriebe.',
            ],
          },
        ],
      },
      {
        h: 'Der Ablauf in drei Phasen',
        p: [
          'Ein IAB durchläuft drei Phasen. Wer sie kennt, versteht auch, warum die Frist so wichtig ist.',
        ],
        list: [
          '**Bildung:** Sie ziehen den IAB in der Steuererklärung des Jahres ab, in dem Sie Steuern sparen möchten. Die Angaben werden elektronisch nach amtlichem Datensatz übermittelt. Das konkrete Wirtschaftsgut müssen Sie seit 2016 nicht mehr benennen.',
          '**Investition:** Innerhalb von drei Jahren schaffen Sie ein begünstigtes bewegliches Wirtschaftsgut an. Im Jahr der Anschaffung wird der IAB dem Gewinn hinzugerechnet. Gleichzeitig dürfen Sie die Anschaffungskosten um bis zu 50 % kürzen. Hinzurechnung und Kürzung gleichen sich in der Regel aus.',
          '**Abschreibung:** Die reguläre Abschreibung läuft von den gekürzten Anschaffungskosten. Zusätzlich ist eine Sonderabschreibung von bis zu 40 % möglich, siehe [Sonderabschreibung nach § 7g EStG](/sonderabschreibung-7g).',
        ],
        after: [
          'Bleibt die Investition aus, wird der IAB im Jahr seiner Bildung rückgängig gemacht. Die Steuer wird nachgezahlt, zuzüglich Zinsen. Was eine [Auflösung des IAB](/iab-aufloesen) konkret kostet, können Sie berechnen. Wie die Frist genau berechnet wird, zeigt unser Ratgeber [IAB-Frist](/ratgeber/iab-frist).',
        ],
        sub: [
          {
            h: 'Was im Investitionsjahr genau passiert',
            p: [
              'Im Jahr der Anschaffung laufen zwei Schritte gegeneinander. Der IAB wird dem Gewinn außerhalb der Buchführung wieder zugerechnet. Innerhalb der Buchführung dürfen die Anschaffungskosten um denselben Betrag gemindert werden. In der Summe ändert sich der Gewinn dadurch nicht. Die Kürzung ist ein Wahlrecht, und wer sie nicht nutzt, zahlt im Investitionsjahr mehr Steuern und hat später die höhere Abschreibung.',
              'Das kann bewusst sinnvoll sein. Liegt im Investitionsjahr ein niedriger Gewinn vor und werden danach gute Jahre erwartet, ist eine höhere spätere Abschreibung mehr wert. In den meisten Fällen wird die Kürzung jedoch vorgenommen, weil sonst ein einmaliger Gewinnsprung entsteht.',
              'Achten Sie darauf, dass die Hinzurechnung in der Steuererklärung mit dem richtigen Abzugsjahr angegeben wird. Wird sie vergessen und ist der Bescheid nicht mehr änderbar, droht trotz der Investition eine Rückgängigmachung.',
            ],
          },
        ],
      },
      {
        h: 'Rechenbeispiel: Was bringt der IAB?',
        p: [
          'Ein vereinfachtes Beispiel: Eine Einzelunternehmerin erzielt 2026 einen Gewinn von 150.000 €. Sie plant, 2027 ein bewegliches Wirtschaftsgut für 100.000 € netto anzuschaffen, und bildet für 2026 einen IAB von 50.000 €. Ihr steuerpflichtiger Gewinn sinkt dadurch auf 100.000 €. Bei einem Grenzsteuersatz von rund 42 % ergibt das eine Steuerstundung von etwa 21.000 € zuzüglich Solidaritätszuschlag und gegebenenfalls Kirchensteuer.',
          '2027 schafft sie das Wirtschaftsgut an. Der IAB von 50.000 € wird dem Gewinn hinzugerechnet, gleichzeitig kürzt sie die Anschaffungskosten um 50.000 €. Die Abschreibung läuft nun von 50.000 €. Zusätzlich kann sie bis zu 40 % davon, also 20.000 €, als Sonderabschreibung geltend machen, verteilt über bis zu fünf Jahre.',
          'Weitere durchgerechnete Fälle, etwa für eine GmbH, eine Auflösung und eine Teilinvestition, finden Sie unter [Investitionsabzugsbetrag: Beispiele und Beispielrechnung](/investitionsabzugsbetrag-beispiel). Das Beispiel zeigt die Logik, ersetzt aber keine Berechnung für Ihren Fall. Wie stark sich der IAB auswirkt, hängt vom persönlichen Steuersatz, von der Gewinnentwicklung in den Folgejahren und von der Rechtsform ab. Das sollten Sie mit Ihrem Steuerberater durchrechnen.',
        ],
      },
      {
        h: 'Wie sich die Jahre nach dem Kauf entwickeln',
        p: [
          'Im Beispiel verbleiben nach der Kürzung 50.000 €. Bei zehn Jahren Nutzungsdauer und linearer Abschreibung sind das 5.000 € im Jahr. Nimmt die Unternehmerin die gesamte Sonderabschreibung von 20.000 € sofort, kommen 2027 insgesamt 25.000 € Abzug zusammen. Von 2028 bis 2031 sind es jeweils 5.000 €. Danach bleiben noch 5.000 € Restwert, die sich auf die letzten fünf Jahre verteilen, also 1.000 € jährlich.',
        ],
        table: {
          head: ['Jahr', 'Abzug', 'Anteil an 100.000 €'],
          rows: [
            ['2026 (IAB)', '50.000 €', '50 %'],
            ['2027 (Sonder-AfA und AfA)', '25.000 €', '25 %'],
            ['2028 bis 2031', '4 × 5.000 €', '20 %'],
            ['2032 bis 2036', '5 × 1.000 €', '5 %'],
          ],
          note: 'Anschaffung im Januar 2027, zehn Jahre Nutzungsdauer, linear. Hinzurechnung und Kürzung gleichen sich 2027 aus.',
        },
        after: [
          'Bereits nach zwei Jahren sind 75 % der Kosten steuerlich abgezogen. Ohne IAB und Sonderabschreibung wären es nach dem ersten Nutzungsjahr nur 10 %. Die Kehrseite sehen Sie in der letzten Zeile: In den späten Jahren bleibt fast nichts mehr übrig. Wer dann genauso viel verdient, zahlt entsprechend mehr.',
        ],
      },
      {
        h: 'Steuerstundung oder Steuerersparnis?',
        p: [
          'Formal ist der IAB eine Stundung. In der Praxis kann trotzdem ein echter Vorteil entstehen. Liegt der Gewinn im Jahr der Bildung besonders hoch und fällt er in späteren Jahren niedriger aus, verschiebt der IAB Gewinne aus einer hohen in eine niedrigere Progressionsstufe. Hinzu kommt der Liquiditätsvorteil: Das Geld, das sonst sofort an das Finanzamt gegangen wäre, steht Ihnen bis zur Investition zur Verfügung.',
          'Umgekehrt kann der IAB teuer werden, wenn die Investition ausbleibt. Dann fallen neben der Nachzahlung auch **Nachzahlungszinsen nach § 233a AO** an, derzeit 0,15 % pro Monat. Deshalb lohnt es sich, frühzeitig zu planen und nicht erst im Dezember des letzten Fristjahres nach einem passenden Wirtschaftsgut zu suchen.',
        ],
        sub: [
          {
            h: 'Drei Situationen, in denen sich der IAB besonders lohnt',
            p: [
              '**Das außergewöhnlich gute Jahr.** Ein großer Auftrag, ein Lizenzverkauf oder eine Nachzahlung treiben den Gewinn einmalig nach oben. Der IAB holt einen Teil davon aus dem Spitzensteuersatz heraus.',
              '**Die ohnehin geplante Investition.** Steht fest, dass Sie übernächstes Jahr eine neue Maschine kaufen, bekommen Sie einen Teil der Abschreibung früher. Sie brauchen dann weniger Kredit.',
              '**Der Übergang in den Ruhestand.** Wer in einigen Jahren weniger verdient, verschiebt Einkommen in eine Zeit mit niedrigerem Steuersatz. Allerdings sollte der Betrieb lange genug bestehen, um Investition und Bindung einzuhalten.',
            ],
          },
          {
            h: 'Und wann Sie lieber verzichten',
            p: [
              'Verzichten können Sie, wenn Ihr Gewinn gerade erst wächst, wenn die Investition sehr unsicher ist oder wenn Sie das freie Geld vermutlich für Privates ausgeben. Auch wer den Betrieb bald verkauft, handelt sich womöglich nur eine spätere Nachzahlung ein.',
            ],
          },
        ],
      },
      {
        h: 'Welche Investitionen eignen sich?',
        p: [
          'Begünstigt sind abnutzbare bewegliche Wirtschaftsgüter des Anlagevermögens, neu oder gebraucht. Viele Unternehmer investieren in Maschinen, Fahrzeuge oder Büroausstattung für den eigenen Betrieb. Steht keine passende Investition an, kommen Sachwerte infrage, die vermietet oder über einen Betreiber genutzt werden, etwa [PV-Module](/photovoltaik-iab), [Batteriespeicher](/batteriespeicher-iab), [Container](/mietcontainer-iab) oder [mobile Tiny Houses](/tiny-house-iab).',
          'Wie solche Modelle funktionieren und welche Fragen Sie einem Anbieter stellen sollten, erklärt der Artikel [IAB-Direktinvestments und Betreibermodelle](/ratgeber/iab-direktinvestment-betreibermodell). Einen schnellen Überblick, welche Kategorie zu Ihrem Betrag und Ihrer Frist passt, gibt Ihnen der [IAB-Rechner](/iab-rechner).',
        ],
        sub: [
          {
            h: 'Eigene Investition oder Betreibermodell',
            p: [
              'Beginnen Sie mit dem eigenen Betrieb. Ein Gerät, das täglich genutzt wird, schafft einen Nutzen, der nichts mit der Steuer zu tun hat. Erst wenn dort kein Bedarf besteht, lohnt sich der Blick auf vermietete Sachwerte. Diese bringen Mieteinnahmen, aber auch Ausfallrisiken, Verträge und einen Markt, den Sie nicht kontrollieren.',
              'Vergleichen Sie bei beiden Wegen den Preis. Ein Aufschlag von 10 % auf ein Gut für 100.000 € kostet 10.000 €. Das ist echtes Geld und kein verschobenes. Kein Steuervorteil gleicht einen dauerhaft überhöhten Kaufpreis zuverlässig aus.',
            ],
          },
        ],
      },
      {
        h: 'Der IAB in einer GmbH, einer Praxis und auf einem Hof',
        p: [
          'Die Regeln sind für alle gleich, die Wirkung ist es nicht. Drei Betriebe zeigen, worauf es jeweils ankommt.',
          '**Die GmbH** erzielt 2026 einen Gewinn von 90.000 € und bildet einen IAB von 30.000 €. Körperschaftsteuer, Solidaritätszuschlag und Gewerbesteuer liegen zusammen häufig bei etwa 30 %. Bei einem solchen Satz werden rund 9.000 € Steuern verschoben. Eine Progression gibt es bei der GmbH nicht. Dafür sinkt der Satz der Körperschaftsteuer ab 2028 schrittweise. Wird Gewinn aus 2026 in spätere Jahre verlagert, kann deshalb auch bei einer GmbH ein kleiner dauerhafter Vorteil bleiben.',
          '**Die Zahnärztin** hat einen Gewinn von 180.000 € und plant ein neues Röntgengerät für 60.000 €. Sie zieht 30.000 € ab. Als Freiberuflerin zahlt sie keine Gewerbesteuer, ihr Einkommen liegt aber im Bereich des Spitzensteuersatzes. Die Entlastung beträgt rund 12.600 €, dazu kommt je nach Einkommen der Solidaritätszuschlag. Ihr Blick sollte vor allem auf der Gewinngrenze liegen, denn eine weitere gute Entwicklung kann den nächsten IAB oder die Sonderabschreibung verhindern.',
          '**Der Landwirt** braucht in zwei Jahren einen gebrauchten Traktor. Seine Gewinne schwanken stark. In einem guten Erntejahr bildet er den IAB und verteilt die Last dadurch auf schwächere Jahre. Er achtet auf zwei Besonderheiten: Das Wirtschaftsjahr endet meist am 30. Juni, und bei Gewinnermittlung nach Durchschnittssätzen gibt es keinen IAB.',
        ],
        sub: [
          {
            h: 'Was alle drei gemeinsam haben',
            p: [
              'Sie kaufen etwas, das sie ohnehin brauchen. Sie kennen das Fristende. Und sie halten einen Teil der gesparten Steuer zurück. Diese drei Gewohnheiten sind wertvoller als der letzte Prozentpunkt in der Berechnung.',
            ],
          },
        ],
      },
      {
        h: 'Typische Fehler beim IAB',
        p: [
          '**Die Frist nur im Kopf haben.** Drei Jahre sind lang genug, um etwas zu vergessen. Notieren Sie Jahr, Betrag und Fristende an einer Stelle, die Sie regelmäßig sehen.',
          '**Bestellung mit Anschaffung verwechseln.** Es zählt der Übergang des wirtschaftlichen Eigentums, in der Regel die Lieferung. Wie Sie die letzten Wochen organisieren, zeigt die [Checkliste zum Jahresende](/ratgeber/iab-checkliste-jahresende).',
          '**Im falschen Betrieb investieren.** Ein Abzug des Einzelunternehmens lässt sich nicht für einen Kauf der GmbH verwenden, selbst wenn beide derselben Person gehören.',
          '**Zu wenig ausgeben.** Für einen IAB von 50.000 € brauchen Sie Anschaffungen von 100.000 € netto. Bei 70.000 € bleiben 15.000 € des Abzugs ungedeckt.',
          '**Privat nutzen.** Schon eine private Nutzung über 10 % in der Bindungszeit kann den gesamten Vorteil kosten. Besonders häufig geschieht das bei [Fahrzeugen](/iab-pkw).',
          '**Zu früh verkaufen.** Wer im November 2026 kauft und im Sommer 2027 wieder verkauft, hat die Bindung verletzt. Frei ist das Gut erst nach dem 31.12.2027.',
        ],
      },
      {
        h: 'Was der IAB für Konto, Kredit und Vorauszahlungen bedeutet',
        p: [
          'Der Abzug steht zunächst nur in der Steuererklärung. Geld bewegt sich erst, wenn das Finanzamt den Bescheid erlässt oder Vorauszahlungen senkt. Zwischen Entscheidung und Erstattung kann deshalb ein Jahr oder mehr vergehen. Verplanen Sie den Betrag nicht, bevor er auf dem Konto ist.',
          'Vorauszahlungen lassen sich auf Antrag anpassen, wenn voraussichtlich weniger Steuer anfällt. Für die Einkommensteuer ist das grundsätzlich noch bis 15 Monate nach Ende des Jahres möglich. Das Finanzamt entscheidet nach Ermessen und kann eine nachvollziehbare Schätzung verlangen. Ohne Anpassung wirkt der Abzug erst mit der Veranlagung.',
          'Im Jahr nach dem Investitionsjahr dreht sich der Effekt langsam um. Die Abschreibungen werden kleiner, die Steuer steigt, und vielleicht laufen noch Kreditraten. Ein einfacher Plan über fünf Jahre verhindert Überraschungen. Schreiben Sie für jedes Jahr Gewinn, Abschreibung, Steuer, Raten und Reserve in eine Zeile. Wird eine Zeile rot, ändern Sie den Betrag des IAB, die Laufzeit des Kredits oder den Zeitpunkt des Kaufs.',
          'Für ein Bankgespräch ist dieselbe Übersicht nützlich. Sie zeigt, dass die Investition auch ohne Steuervorteil tragbar ist. Der IAB ist dann eine Erleichterung und nicht die einzige Stütze der Finanzierung.',
        ],
      },
      {
        h: 'Den ersten IAB bilden: So gehen Sie vor',
        p: [
          'Am Anfang steht eine einfache Frage: Was möchten Sie in den nächsten drei Jahren kaufen? Schreiben Sie drei bis fünf realistische Anschaffungen mit geschätzten Nettopreisen auf. Die Hälfte der Summe ist Ihre persönliche Obergrenze, auch wenn das Gesetz mehr erlauben würde.',
          'Als Nächstes schätzen Sie den Gewinn des laufenden Jahres. Spätestens im Oktober lässt sich das meist gut beurteilen. Liegt er nahe an 200.000 €, braucht die Berechnung besondere Sorgfalt. Liegt er weit darunter, entscheidet Ihr Steuersatz darüber, wie stark der Abzug wirkt.',
          'Dann sprechen Sie mit Ihrer Steuerkanzlei. Nennen Sie den gewünschten Betrag und fragen Sie nach den Auswirkungen auf Vorauszahlungen, Gewerbesteuer und geplante Kredite. Banken sehen den steuerlichen Abzug gewöhnlich nicht in der Handelsbilanz, interessieren sich aber für die Liquidität.',
          'Der eigentliche Abzug erfolgt mit der Steuererklärung. Einen besonderen Antrag gibt es nicht. Die Kanzlei übermittelt den Betrag mit der Anlage EÜR oder der E-Bilanz, bei Körperschaften mit der Körperschaftsteuererklärung. Für Sie bleibt die Aufgabe, die Frist zu notieren und rechtzeitig Angebote einzuholen.',
          'Nach dem Bescheid beginnt die angenehmste Phase: Das Geld ist da, und Sie haben Zeit, gut auszuwählen. Nutzen Sie sie. Die meisten schlechten Käufe entstehen nicht am Anfang der drei Jahre, sondern in den letzten drei Wochen.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ist der Investitionsabzugsbetrag eine Steuerersparnis?',
        a: 'In erster Linie ist der IAB eine Steuerstundung: Der Abzug wird im Jahr der Investition wieder hinzugerechnet. Ein echter Vorteil kann durch den Liquiditätsgewinn und durch Progressionseffekte entstehen, wenn der Gewinn im Jahr der Bildung höher ist als in späteren Jahren.',
      },
      {
        q: 'Muss ich für den IAB einen Antrag stellen?',
        a: 'Nein, einen gesonderten Antrag gibt es nicht. Der IAB wird in der Steuererklärung bzw. Gewinnermittlung geltend gemacht. Die Beträge sind nach amtlichem Datensatz elektronisch an das Finanzamt zu übermitteln.',
      },
      {
        q: 'Kann ich einen IAB auch nachträglich bilden?',
        a: 'Ein IAB kann grundsätzlich auch nachträglich geltend gemacht werden, solange die Steuerfestsetzung noch änderbar ist. Ob das in Ihrem Fall möglich und sinnvoll ist, klären Sie mit Ihrem Steuerberater.',
      },
      {
        q: 'Kann ich für eine Investition in zwei Jahren einen IAB bilden?',
        a: 'Ja. Sie können den Abzug auf mehrere Jahre verteilen, solange alle Beträge zusammen höchstens 50 % der Anschaffungskosten ausmachen und die jeweilige Frist von drei Jahren eingehalten wird.',
      },
      {
        q: 'Muss ich angeben, was ich kaufen möchte?',
        a: 'Nein. Seit 2016 muss das Wirtschaftsgut nicht mehr benannt werden. Sie können am Ende auch etwas anderes kaufen, solange es ein begünstigtes bewegliches Wirtschaftsgut ist.',
      },
      {
        q: 'Was passiert mit dem IAB, wenn ich nicht investiere?',
        a: 'Er wird im Jahr der Bildung rückgängig gemacht. Sie zahlen die damals gesparte Steuer nach, dazu kommen gegebenenfalls Zinsen von 0,15 % pro Monat.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 233a AO', url: 'https://www.gesetze-im-internet.de/ao_1977/__233a.html' },
      { label: '§ 238 AO', url: 'https://www.gesetze-im-internet.de/ao_1977/__238.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Cluster „Beispiel“: investitionsabzugsbetrag beispiel 480 · beispiel investitionsabzugsbetrag 260 ·
  // investitionsabzugsbetrag beispielrechnung 170. The only page that targets these; others link here.
  // Figures of examples 1, 3 and 4 come from lib/tax + lib/aufloesen (same as /iab-aufloesen).
  {
    slug: 'investitionsabzugsbetrag-beispiel',
    path: '/investitionsabzugsbetrag-beispiel',
    title: 'Investitionsabzugsbetrag: Beispiele und Beispielrechnung',
    seoTitle: 'Investitionsabzugsbetrag Beispiel: 4 Beispielrechnungen',
    description:
      'Investitionsabzugsbetrag an Beispielen erklärt: Beispielrechnung für Einzelunternehmer und GmbH, Kosten einer Auflösung und was bei Teilinvestition passiert.',
    teaser: 'Vier durchgerechnete Fälle: Einzelunternehmerin, GmbH, Auflösung und Teilinvestition, Schritt für Schritt.',
    icon: '🧮',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'tiny-house-iab'],
    related: ['investitionsabzugsbetrag', 'sonderabschreibung-7g', 'iab-voraussetzungen', 'iab-frist'],
    intro:
      'Die Regeln zum Investitionsabzugsbetrag werden erst an konkreten Zahlen richtig greifbar. Die folgenden vier Beispiele zeigen, wie viel Steuer ein IAB stundet, was im Jahr der Investition passiert und was es kostet, wenn die Investition ganz oder teilweise ausbleibt. Alle Beispiele sind vereinfacht: Das zu versteuernde Einkommen entspricht dem Gewinn, Kirchensteuer und Sonderfälle bleiben außen vor. Ihre eigene Rechnung machen Sie mit Ihrem Steuerberater oder überschlägig im [IAB-Rechner](/iab-rechner).',
    updated: 'Dezember 2026',
    keyFacts: [
      'Ein IAB von 40.000 € spart bei 140.000 € Gewinn rund **18.100 €** Steuer im Jahr der Bildung.',
      'Bei einer GmbH bringt ein IAB von 50.000 € rund **14.900 €** Liquidität.',
      'Eine spätere Auflösung kostet die damalige Ersparnis **plus Zinsen**.',
      'Wer zu wenig investiert, verliert nur den **ungedeckten Teil**.',
    ],
    sections: [
      {
        h: 'Die Regeln in Kürze',
        p: ['Alle Beispiele beruhen auf denselben Grundregeln des [Investitionsabzugsbetrags](/investitionsabzugsbetrag) nach § 7g EStG:'],
        list: [
          'Abziehbar sind bis zu **50 % der voraussichtlichen Anschaffungskosten** eines beweglichen Wirtschaftsguts.',
          'Der Gewinn des Betriebs darf im Jahr der Bildung **200.000 €** nicht übersteigen, alle offenen IAB zusammen ebenfalls nicht.',
          'Investiert werden muss **bis zum Ende des dritten Folgejahres**, sonst wird der Abzug rückgängig gemacht.',
          'Bei der Anschaffung wird der IAB hinzugerechnet, und die Anschaffungskosten dürfen um bis zu 50 % gekürzt werden.',
        ],
        after: [
          'Zwei Begriffe tauchen immer wieder auf. Der **Grenzsteuersatz** ist der Satz auf die letzten Euro Ihres Einkommens. Er bestimmt, wie stark ein Abzug wirkt. Die **Hinzurechnung** ist das Gegenstück zum IAB im Jahr des Kaufs: Der frühere Abzug kommt auf dem Papier zurück und wird durch die Kürzung der Anschaffungskosten neutralisiert.',
          'Wenn Sie ein Beispiel auf Ihre Lage übertragen möchten, ersetzen Sie zuerst das zu versteuernde Einkommen. Danach kommt der geplante Kaufpreis. Alles andere folgt fast von selbst.',
        ],
      },
      {
        h: 'Beispiel 1: Einzelunternehmerin bildet einen IAB',
        p: [
          'Eine Einzelunternehmerin erzielt 2025 einen Gewinn von **140.000 €**. Sie plant, 2027 ein bewegliches Wirtschaftsgut für **80.000 € netto** anzuschaffen, und bildet in ihrer Steuererklärung 2025 einen IAB von **40.000 €** (50 % von 80.000 €).',
          'Ihr Gewinn sinkt dadurch auf 100.000 €. Weil sie in diesem Bereich mit dem Spitzensteuersatz von 42 % besteuert wird, spart sie für 2025 **16.800 € Einkommensteuer**, mit Solidaritätszuschlag rund **18.100 €**. Das Geld bleibt bis zur Investition in ihrem Betrieb.',
        ],
        sub: [
          {
            h: 'Warum es nicht einfach 42 % sind',
            p: [
              'Bei 140.000 € Gewinn liegt der gesamte Abzug von 40.000 € im Bereich des Spitzensteuersatzes. Deshalb passt die einfache Multiplikation. Der Solidaritätszuschlag erhöht die Entlastung um weitere rund 1.300 €. Würde dieselbe Unternehmerin nur 80.000 € verdienen und 30.000 € abziehen, käme sie auf rund 12.170 €. Das sind 40,6 % des Abzugs, weil ein Teil bereits in niedrigere Tarifstufen fällt.',
              'Die Ersparnis kommt nicht automatisch im Dezember. Sie wirkt mit dem Steuerbescheid oder früher, wenn die Vorauszahlungen angepasst werden. Wer das Geld für eine Anzahlung braucht, sollte diesen zeitlichen Abstand einplanen.',
            ],
          },
        ],
      },
      {
        h: 'Beispiel 1, Fortsetzung: das Jahr der Investition',
        p: ['Im Januar 2027 wird das Wirtschaftsgut für 80.000 € geliefert. Nun passiert dreierlei:'],
        list: [
          '**Hinzurechnung:** Der IAB von 40.000 € wird dem Gewinn 2027 hinzugerechnet (+ 40.000 €).',
          '**Kürzung der Anschaffungskosten:** Gleichzeitig dürfen die Anschaffungskosten um 40.000 € gemindert werden (− 40.000 €). Beides gleicht sich aus.',
          '**Abschreibung:** Abgeschrieben werden die restlichen 40.000 €. Bei zehn Jahren Nutzungsdauer sind das linear 4.000 € pro Jahr. Dazu kommt eine [Sonderabschreibung](/sonderabschreibung-7g) von bis zu 40 %, also bis zu 16.000 €, frei verteilbar auf fünf Jahre.',
        ],
        after: [
          'Nutzt sie die Sonderabschreibung voll im Jahr 2027, mindert das Wirtschaftsgut ihren Gewinn 2027 um bis zu 20.000 €. Statt linear kann sie für Anschaffungen bis Ende 2027 auch [degressiv mit bis zu 30 %](/degressive-afa) abschreiben.',
          'Unterm Strich ist der IAB eine **Steuerstundung**: Über die gesamte Nutzungsdauer wird nicht mehr abgeschrieben als die 80.000 €. Der Vorteil liegt in der früheren Steuerersparnis und oft in einem niedrigeren Steuersatz, wenn der Gewinn in späteren Jahren geringer ist.',
        ],
        sub: [
          {
            h: 'Der gesamte Verlauf in einer Tabelle',
            p: [
              'Mit linearer Abschreibung und voller Sonderabschreibung im ersten Jahr verteilt sich der Aufwand von 80.000 € so:',
              'Im Jahr 2025 zieht sie 40.000 € als IAB ab. Im Jahr 2027 kommen 16.000 € Sonderabschreibung und 4.000 € reguläre Abschreibung hinzu. Von 2028 bis 2031 bleiben jeweils 4.000 €. Danach stehen noch 4.000 € in den Büchern. Sie werden auf die restlichen fünf Jahre verteilt, also 800 € pro Jahr.',
              'Zählt man alles zusammen, ergeben sich 40.000 + 20.000 + 16.000 + 4.000 = **80.000 €**. Es gibt also keinen zusätzlichen Abzug, nur einen früheren. Diese Kontrollrechnung sollten Sie bei jedem Angebot machen, das mit einer besonders hohen Steuerersparnis wirbt. Wenn mehr als der Kaufpreis abgezogen wird, stimmt etwas nicht.',
            ],
          },
        ],
      },
      {
        h: 'Beispiel 2: Beispielrechnung für eine GmbH',
        p: [
          'Auch Kapitalgesellschaften können einen IAB bilden. Eine GmbH erzielt einen Gewinn von **180.000 €**, liegt also unter der Gewinngrenze, und plant eine Investition von **100.000 € netto**. Sie bildet einen IAB von **50.000 €**.',
          'Die GmbH zahlt 15 % Körperschaftsteuer plus Solidaritätszuschlag (zusammen 15,825 %) und bei einem Hebesatz von 400 % rund 14 % Gewerbesteuer. Der IAB mindert beide Bemessungsgrundlagen. Die Steuerstundung beträgt damit rund **14.900 €** (50.000 € × 29,825 %).',
          'Weil die Steuerbelastung einer GmbH niedriger ist als der Spitzensteuersatz einer natürlichen Person, fällt der Effekt kleiner aus als in Beispiel 1. Welche Rolle die Rechtsform spielt, erklärt der Artikel [IAB für GmbH, Freiberufler und Einzelunternehmer](/ratgeber/iab-rechtsform-gmbh-freiberufler).',
        ],
        sub: [
          {
            h: 'Was nach dem Kauf in der GmbH geschieht',
            p: [
              'Kauft die GmbH im folgenden Jahr das Gut für 100.000 €, wird der IAB hinzugerechnet, und die Anschaffungskosten sinken auf 50.000 €. Mit voller Sonderabschreibung und zehn Jahren Nutzungsdauer kann sie im ersten vollen Jahr 25.000 € abziehen. Das entspricht weiteren rund 7.460 € Steuer, die später anfällt.',
              'Wichtig ist der Gewinn im Jahr **vor** der Anschaffung. Nur wenn er höchstens 200.000 € beträgt, ist die Sonderabschreibung erlaubt. Eine wachsende GmbH kann also den IAB noch bekommen haben und bei der Sonderabschreibung leer ausgehen. Bei steigendem Gewinn sollte man die Investition deshalb nicht unnötig hinausschieben.',
            ],
          },
        ],
      },
      {
        h: 'Beispiel 3: Was die Auflösung kostet',
        p: [
          'Ein Unternehmer hat für 2023 einen IAB von **50.000 €** gebildet, bei einem zu versteuernden Einkommen von 120.000 € (Einzelveranlagung). Bis zum Fristende am **31.12.2026** investiert er nicht.',
          'Das Finanzamt macht den Abzug im Jahr 2023 rückgängig. Er zahlt **22.999 €** Einkommensteuer und Solidaritätszuschlag nach. Hinzu kommen Zinsen von 0,15 % pro vollem Monat, gerechnet ab dem 1. Juli 2025. Ergeht der geänderte Bescheid Ende Juni 2027, sind das 24 Monate und rund **760 €** Zinsen. Zusammen kostet das Ausbleiben der Investition also rund **23.750 €**.',
          'Was eine Auflösung mit Ihren eigenen Zahlen kostet, rechnet die Seite [IAB auflösen](/iab-aufloesen) aus.',
        ],
        sub: [
          {
            h: 'Wäre eine schlechte Investition besser gewesen?',
            p: [
              'Angenommen, dem Unternehmer wird kurz vor Fristende eine Anlage für 100.000 € angeboten, die nach fairen Maßstäben nur 80.000 € wert ist. Er würde die Nachzahlung von rund 23.000 € vermeiden. Gleichzeitig zahlt er 20.000 € zu viel. Und die vermiedene Nachzahlung ist nicht endgültig gewonnen, weil spätere Abschreibungen wegfallen.',
              'Die Auflösung kostet in diesem Fall endgültig nur die Zinsen von rund 760 €, sofern die Steuersätze über die Jahre ähnlich bleiben. Die Steuer selbst hätte er früher oder später ohnehin gezahlt. Das ist der wichtigste Satz auf dieser Seite: **Eine Auflösung ist unangenehm, eine schlechte Investition kann teurer sein.**',
            ],
          },
        ],
      },
      {
        h: 'Beispiel 4: Teilinvestition',
        p: [
          'Eine Unternehmerin hat für 2024 einen IAB von **50.000 €** gebildet, bei einem zu versteuernden Einkommen von 120.000 €. Bis zum Fristende am 31.12.2027 investiert sie nur **60.000 € netto**.',
          'Gedeckt ist damit ein IAB von 30.000 €, denn angerechnet wird höchstens die Hälfte der Investition. Nur die übrigen **20.000 €** werden im Jahr 2024 rückgängig gemacht. Die Nachzahlung beträgt rund **9.010 €**, dazu kommen bei einem Bescheid Mitte 2028 rund **315 €** Zinsen. Hätte sie gar nicht investiert, wäre der gesamte IAB von 50.000 € betroffen.',
          'Wie viel eines IAB sich mit einer kleineren Investition retten lässt, zeigt der Teilinvestitions-Rechner im [IAB auflösen](/iab-aufloesen#teilinvestition).',
        ],
        sub: [
          {
            h: 'So retten Sie den Rest',
            p: [
              'Sie könnte kurz vor Fristende noch nach weiteren Gütern suchen. Jeder zusätzliche Kauf für 10.000 € netto sichert 5.000 € des IAB. Braucht der Betrieb ohnehin neue Rechner, Regale und Werkzeuge für 40.000 €, ist das Problem gelöst. Auch mehrere kleine Anschaffungen zählen zusammen.',
              'Sind keine sinnvollen Käufe in Sicht, ist die teilweise Auflösung der saubere Weg. Je früher sie erklärt wird, desto weniger Zinsen laufen auf. Ein Musterschreiben dafür steht im Artikel zur [Rückgängigmachung](/iab-rueckgaengigmachung).',
            ],
          },
        ],
      },
      {
        h: 'Beispiel 5: Ehepaar mit gemeinsamem Einkommen',
        p: [
          'Ein Grafiker und eine Angestellte werden zusammen veranlagt. Gemeinsam versteuern sie 2026 **100.000 €**. Für sein Büro plant er Geräte für 80.000 € netto und bildet einen IAB von 40.000 €.',
          'Ohne Abzug zahlt das Paar 21.096 € Einkommensteuer, mit Abzug 8.434 €. Die Entlastung beträgt **12.662 €**. Bei einer ledigen Person mit demselben Einkommen und demselben IAB wären es rund 17.880 €. Der Splittingtarif sorgt dafür, dass das gemeinsame Einkommen niedriger besteuert wird und jeder Abzug weniger auslöst.',
          'Für Paare ist deshalb die Frage nach dem richtigen Jahr besonders wichtig. Steigt das gemeinsame Einkommen im nächsten Jahr deutlich, weil eine Elternzeit endet, kann es besser sein, den IAB erst dann zu bilden. Gehen beide dagegen bald in Teilzeit, spricht das für den früheren Abzug.',
        ],
      },
      {
        h: 'Beispiel 6: Ein großer Abzug oder zwei kleine?',
        p: [
          'Eine ledige Unternehmerin versteuert in zwei aufeinanderfolgenden Jahren jeweils **120.000 €**. Sie möchte insgesamt 80.000 € als IAB abziehen, weil sie Maschinen für 160.000 € netto plant.',
          '**Variante A:** Sie zieht die 80.000 € in einem Jahr ab. Ihr Einkommen sinkt auf 40.000 €, die Steuer von 41.424 auf 7.209 €. Die Entlastung beträgt 34.215 €.',
          '**Variante B:** Sie zieht in beiden Jahren jeweils 40.000 € ab. Die Entlastung liegt jedes Mal bei 18.708 €, zusammen bei 37.416 €.',
        ],
        table: {
          head: ['Variante', 'Abzug', 'Entlastung', 'Durchschnitt'],
          rows: [
            ['A: alles in einem Jahr', '80.000 €', '34.215 €', '42,8 %'],
            ['B: auf zwei Jahre verteilt', '2 × 40.000 €', '37.416 €', '46,8 %'],
          ],
          note: 'Ledige, Tarif 2026 für beide Jahre, mit Soli, ohne Kirchensteuer. Eigene Berechnung.',
        },
        after: [
          'Die Verteilung bringt 3.201 € mehr, weil der Abzug in Variante A bis in niedrigere Tarifstufen hineinreicht. Dafür fließt ein Teil der Ersparnis ein Jahr später. Außerdem hat der zweite IAB eine eigene Frist, die ein Jahr später endet. Solche Vergleiche macht der [IAB-Rechner](/iab-rechner) auf Knopfdruck.',
          'Die Lehre daraus gilt für fast alle Betriebe: Nicht der höchste mögliche Abzug ist der beste, sondern der, bei dem jeder Euro auf einen hohen Steuersatz trifft.',
        ],
      },
      {
        h: 'Beispiel 7: Die Investition wird teurer oder billiger',
        p: [
          'Ein Schreiner plant eine Säge für 60.000 € netto und bildet einen IAB von 30.000 €.',
          '**Sie kostet am Ende 75.000 €.** Der IAB bleibt bei 30.000 €. Er wird vollständig hinzugerechnet, und die Anschaffungskosten sinken um denselben Betrag auf 45.000 €. Nachträglich erhöhen lässt sich der Abzug im Kaufjahr nicht, denn der IAB ist für künftige Investitionen gedacht. Hat der Schreiner aus einem anderen Jahr noch einen offenen Betrag, kann er bis zur Grenze von 37.500 € weitere 7.500 € hinzurechnen.',
          '**Sie kostet nur 50.000 €.** Dann können höchstens 25.000 € hinzugerechnet werden. Die übrigen 5.000 € sind nicht verloren, solange die Frist läuft. Kauft er bis dahin weiteres Werkzeug für 10.000 €, ist der IAB vollständig verwendet. Erst nach Fristende werden die offenen 5.000 € rückgängig gemacht.',
          'Deshalb lohnt sich ein Blick in die Liste, bevor man eine Auflösung erklärt. Häufig gibt es im selben Jahr weitere Anschaffungen, an die niemand gedacht hat: eine Absauganlage, ein Laptop oder der neue Anhänger.',
        ],
      },
      {
        h: 'Muss der IAB gebucht werden?',
        p: [
          'Nein. Der Investitionsabzugsbetrag wird **außerhalb der Buchführung** abgezogen, also nicht gebucht, sondern in der Steuererklärung bzw. der Gewinnermittlung geltend gemacht. Die Angaben werden elektronisch nach amtlichem Datensatz übermittelt. Auch die Hinzurechnung im Jahr der Investition erfolgt außerbilanziell.',
          'Die Kürzung der Anschaffungskosten und die Abschreibung laufen dagegen über die Buchführung. Buchungssätze für SKR03 und SKR04 zeigt [IAB buchen](/iab-buchen). Wie IAB und Sonderabschreibung zusammen wirken, rechnet [IAB und Sonderabschreibung](/iab-und-sonderabschreibung) Jahr für Jahr vor.',
          'Für die Praxis reicht meist eine kleine Liste neben der Buchhaltung: Jahr, gebildeter Betrag, verwendeter Betrag, Rest, Fristende. So sehen Sie auf einen Blick, ob im laufenden Jahr gehandelt werden muss.',
        ],
        sub: [
          {
            h: 'Was der Betrieb daraus lernen kann',
            p: [
              'Planen Sie nicht bis zum letzten Euro. Wer bei einem Listenpreis von 60.000 € einen IAB von 25.000 € bildet, hat etwas Luft, falls das Gerät nach einer Verhandlung günstiger wird. Die entgangene zusätzliche Entlastung ist klein, und es bleibt kein Rest, der später wieder aufgelöst werden muss. Umgekehrt sollten Sie bei stark steigenden Preisen den Betrag nicht zu niedrig ansetzen, weil er sich im Kaufjahr nicht mehr aufstocken lässt.',
              'Auch Nebenkosten gehören in die Planung. Fracht, Montage und Inbetriebnahme zählen in der Regel zu den Anschaffungskosten. Bei einer Maschine für 60.000 € können so leicht 5.000 € zusammenkommen, die den möglichen Abzug um 2.500 € erhöhen. Die abziehbare Vorsteuer bleibt dagegen außen vor.',
            ],
          },
        ],
      },
      {
        h: 'Was alle Beispiele gemeinsam haben',
        p: [
          'Erstens lässt sich die Höhe der Entlastung gut vorhersagen, wenn Sie Ihr zu versteuerndes Einkommen kennen. Zweitens gibt es immer eine Gegenseite in späteren Jahren. Drittens verursacht eine ausgebliebene Investition vor allem ein Liquiditätsproblem.',
          'Wer diese drei Punkte versteht, kann Angebote und Rechnungen von Dritten schnell einordnen. Fehlt die spätere höhere Steuer, ist eine Rechnung unvollständig. Wird ein Steuersatz von 45 % für jemanden mit 80.000 € Einkommen verwendet, ist sie falsch. Und wird die Nachzahlung bei einer Auflösung als endgültiger Verlust dargestellt, will jemand vermutlich etwas verkaufen.',
          'Alle Zahlen hier beruhen auf vereinfachten Annahmen. Kirchensteuer, Gewerbesteuer, weitere Einkünfte und Sonderausgaben verändern das Ergebnis. Für Ihre Entscheidung brauchen Sie deshalb eine Rechnung mit Ihren eigenen Daten.',
        ],
        sub: [
          {
            h: 'So prüfen Sie ein Beispiel aus einem Verkaufsprospekt',
            p: [
              'Nehmen Sie die Tabelle des Anbieters und addieren Sie alle steuerlichen Abzüge über die gesamte Laufzeit. Das Ergebnis darf nicht höher sein als der Kaufpreis zuzüglich laufender Kosten. Prüfen Sie dann, ob der verwendete Steuersatz zu Ihnen passt und ob er in jedem Jahr gleich hoch angesetzt ist. Suchen Sie schließlich die Zeile, in der Mieteinnahmen versteuert werden. Fehlt sie, ist das Ergebnis zu schön.',
              'Dieser Test dauert zehn Minuten und deckt die meisten unvollständigen Rechnungen auf.',
              'Wenn Sie möchten, drucken Sie sich das Beispiel aus, das Ihrer Lage am nächsten kommt, und tragen Sie daneben Ihre eigenen Zahlen ein. Mit diesem Blatt beginnt das Gespräch in der Steuerkanzlei an der richtigen Stelle.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Wie hoch ist die Steuerersparnis durch einen IAB?',
        a: 'Vereinfacht: IAB mal persönlicher Grenzsteuersatz. Bei einem IAB von 40.000 € und 42 % Spitzensteuersatz sind das 16.800 € Einkommensteuer plus Solidaritätszuschlag. Bei einer GmbH liegt die Belastung bei rund 30 %, die Stundung entsprechend niedriger.',
      },
      {
        q: 'Ist der IAB eine echte Steuerersparnis?',
        a: 'In erster Linie ist er eine Steuerstundung, weil im Jahr der Investition die Abschreibungsbasis entsprechend sinkt. Ein echter Vorteil entsteht durch die frühere Liquidität und durch Progressionseffekte, wenn der Gewinn später niedriger ist.',
      },
      {
        q: 'Was passiert, wenn ich weniger investiere als geplant?',
        a: 'Dann wird nur der Teil des IAB rückgängig gemacht, der nicht durch die Investition gedeckt ist. Gedeckt ist höchstens die Hälfte der tatsächlichen Anschaffungskosten. Auf den Rest fallen Nachzahlung und Zinsen an.',
      },
      {
        q: 'Wie viel bringt ein IAB bei 60.000 € Einkommen?',
        a: 'Ein IAB von 30.000 € senkt die Einkommensteuer 2026 bei Ledigen um rund 10.020 €. Das sind etwa 33 % des Abzugs, weil er teilweise in niedrigere Tarifstufen fällt.',
      },
      {
        q: 'Ist es besser, den IAB auf zwei Jahre zu verteilen?',
        a: 'Häufig ja, wenn das Einkommen in beiden Jahren ähnlich hoch ist und ein großer Abzug in niedrige Tarifstufen reichen würde. Im Beispiel mit zweimal 120.000 € Einkommen bringt die Verteilung 3.201 € mehr.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 32a EStG', url: 'https://www.gesetze-im-internet.de/estg/__32a.html' },
      { label: '§ 233a AO', url: 'https://www.gesetze-im-internet.de/ao_1977/__233a.html' },
      { label: 'Art. 97 § 36 EGAO', url: 'https://www.gesetze-im-internet.de/aoeg_1977/art_97__36.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    // Cluster „7g estg“: 7g estg 9.900 · 7g estg 2024/2025/2023 · 7g abs 2 estg · 7g estg neue fassung.
    // The law itself, paragraph by paragraph and by version; the how-to lives in /investitionsabzugsbetrag.
    slug: '7g-estg',
    path: '/7g-estg',
    title: '§ 7g EStG: Investitionsabzugsbetrag und Sonderabschreibung',
    seoTitle: '§ 7g EStG erklärt: alle Absätze und Fassungen bis 2026',
    description:
      '§ 7g EStG regelt Investitionsabzugsbetrag und Sonderabschreibung. Alle sieben Absätze verständlich erklärt, mit Fassungen 2020 bis 2026 und Übersicht.',
    teaser: 'Der Gesetzestext in Klartext: was jeder Absatz von § 7g EStG regelt und was sich seit 2020 geändert hat.',
    icon: '⚖️',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'ladeinfrastruktur-iab'],
    related: ['investitionsabzugsbetrag', 'sonderabschreibung-7g', 'iab-voraussetzungen', 'iab-frist'],
    intro:
      '**§ 7g EStG** ist die Vorschrift im Einkommensteuergesetz, die den **Investitionsabzugsbetrag (IAB)** und die **Sonderabschreibung** für kleine und mittlere Betriebe regelt. Betriebe mit einem Gewinn bis 200.000 € dürfen damit bis zu 50 % einer geplanten Investition vorab abziehen und nach dem Kauf zusätzlich bis zu 40 % sonderabschreiben. Hier erklären wir jeden der sieben Absätze in Klartext und zeigen, welche Fassung für welches Jahr gilt.',
    updated: 'Dezember 2026',
    keyFacts: [
      '**Absätze 1 bis 4** regeln den IAB, **5 und 6** die Sonderabschreibung, **7** die Personengesellschaften.',
      'Für den IAB zählt der Gewinn im **Jahr des Abzugs**, für die Sonderabschreibung der im **Jahr vor dem Kauf**.',
      'Seit 2024 sind **40 %** Sonderabschreibung möglich, vorher waren es 20 %.',
      'Die Nutzungspflicht endet mit dem **Wirtschaftsjahr nach der Anschaffung**.',
    ],
    sections: [
      {
        h: '§ 7g EStG auf einen Blick',
        p: ['Die Vorschrift hat sieben Absätze. Die ersten vier regeln den Investitionsabzugsbetrag, die Absätze 5 und 6 die Sonderabschreibung, Absatz 7 die Personengesellschaften.'],
        list: [
          '**Abs. 1:** Bildung des IAB: bis zu 50 % der geplanten Kosten, Gewinngrenze 200.000 €, Höchstbetrag 200.000 € je Betrieb',
          '**Abs. 2:** Investition: Hinzurechnung des IAB und Kürzung der Anschaffungskosten um bis zu 50 %',
          '**Abs. 3:** keine Investition in drei Jahren: Rückgängigmachung im Jahr der Bildung',
          '**Abs. 4:** Nutzung oder Verbleib verletzt: Rückgängigmachung auch nach der Investition',
          '**Abs. 5:** Sonderabschreibung von bis zu 40 % über fünf Jahre',
          '**Abs. 6:** Voraussetzungen der Sonderabschreibung',
          '**Abs. 7:** Anwendung bei Personengesellschaften',
        ],
        sub: [
          {
            h: 'So lesen Sie die Vorschrift',
            p: [
              'Der Gesetzestext wirkt abschreckend, weil er viele Verweise enthält. Es hilft, ihn als Zeitstrahl zu lesen. Absatz 1 beschreibt das Jahr des Abzugs, Absatz 2 das Jahr des Kaufs, Absatz 3 das verpasste Fristende und Absatz 4 die Zeit nach dem Kauf. Die Absätze 5 und 6 bilden einen eigenen Baustein, der auch ganz ohne vorherigen IAB funktioniert.',
              'Wie die Finanzverwaltung den Text auslegt, steht vor allem im Schreiben des Bundesfinanzministeriums vom 15. Juni 2022. Es bindet die Finanzämter, aber nicht die Gerichte. Deshalb können Urteile später von der Verwaltungsauffassung abweichen.',
            ],
          },
        ],
      },
      {
        h: '§ 7g Abs. 1 EStG: Bildung des Investitionsabzugsbetrags',
        p: [
          'Steuerpflichtige mit Gewinneinkünften dürfen für künftige Anschaffungen oder Herstellungen **abnutzbarer beweglicher Wirtschaftsgüter des Anlagevermögens** bis zu **50 % der voraussichtlichen Anschaffungs- oder Herstellungskosten** gewinnmindernd abziehen. Das Wirtschaftsgut muss in den drei folgenden Wirtschaftsjahren angeschafft und bis zum Ende des Folgejahres nach der Anschaffung vermietet oder in einer inländischen Betriebsstätte ausschließlich oder fast ausschließlich (mindestens 90 %) betrieblich genutzt werden.',
          'Voraussetzung ist, dass der **Gewinn im Jahr der Bildung 200.000 €** nicht übersteigt, ermittelt ohne den IAB selbst. Die Beträge sind nach amtlichem Datensatz elektronisch zu übermitteln. Alle noch offenen IAB eines Betriebs dürfen zusammen **200.000 €** nicht überschreiten. Was das im Einzelnen bedeutet, steht im Artikel [Investitionsabzugsbetrag Voraussetzungen](/iab-voraussetzungen).',
        ],
        sub: [
          {
            h: 'Einzelheiten, die leicht überlesen werden',
            p: [
              '**Der Verlust ist erlaubt.** Absatz 1 stellt klar, dass der Abzug auch möglich ist, wenn dadurch ein Verlust entsteht oder sich erhöht.',
              '**Die Grenze gilt für jeden Betrieb.** Wer zwei wirklich getrennte Betriebe führt, prüft beide gesondert. Bei einer Personengesellschaft werden gemeinsamer Gewinn und Sonderbetriebsergebnisse zusammengerechnet.',
              '**Der Gewinnbegriff ist steuerlich gemeint.** Nach Urteilen des Bundesfinanzhofs vom 1. Oktober 2025 (X R 16/23 und X R 17/23) sind außerbilanzielle Korrekturen einzubeziehen. Damit zählt auch eine Gewerbesteuer mit, die den steuerlichen Gewinn nicht mindern darf.',
              '**Durchschnittssätze sind ausgeschlossen.** Landwirte mit Gewinnermittlung nach § 13a EStG können nach der Verwaltungsauffassung keinen IAB abziehen. Dasselbe gilt bei der Tonnagebesteuerung.',
              'Die Begriffe „Anschaffung“ und „Herstellung“ stehen nebeneinander. Wer eine Maschine selbst baut, kann also ebenso begünstigt sein. Bei der Herstellung kommt es auf die Fertigstellung an.',
            ],
          },
        ],
      },
      {
        h: '§ 7g Abs. 2 EStG: Hinzurechnung und Kürzung bei der Investition',
        p: [
          'Im Wirtschaftsjahr der Anschaffung wird der IAB in Höhe von bis zu 50 % der tatsächlichen Anschaffungskosten dem Gewinn **hinzugerechnet**. Gleichzeitig dürfen die Anschaffungskosten um bis zu 50 % **gewinnmindernd gekürzt** werden. Beides gleicht sich in der Regel aus. Die reguläre Abschreibung und die Sonderabschreibung laufen danach von den gekürzten Kosten.',
          'Fällt die Investition teurer aus als geplant, bleibt es beim gebildeten IAB. Fällt sie günstiger aus, wird der überschießende Teil nach Abs. 3 rückgängig gemacht. Durchgerechnete Fälle zeigt die Seite [Investitionsabzugsbetrag Beispiel](/investitionsabzugsbetrag-beispiel).',
        ],
        sub: [
          {
            h: 'Das Wahlrecht richtig nutzen',
            p: [
              'Hinzurechnung und Kürzung sind zwei verschiedene Dinge. Sie können bestimmen, wie viel IAB Sie für ein Gut verwenden, höchstens jedoch 50 % seiner Anschaffungskosten. Ein Teil darf für spätere Anschaffungen offen bleiben. Auch die Kürzung ist freiwillig. Verzichten Sie darauf, bleibt die Abschreibungsbasis höher, dafür steigt der Gewinn im Kaufjahr.',
              'Die Kürzung kann dazu führen, dass ein Gut unter die Grenze für **geringwertige Wirtschaftsgüter** fällt. Ein Gerät für 1.500 € netto hat nach einer Kürzung um 750 € nur noch Kosten von 750 € und kann dann sofort vollständig abgezogen werden.',
            ],
          },
          {
            h: 'Die neue Regel für nachträgliche Abzüge',
            p: [
              'Absatz 2 enthält seit dem Jahressteuergesetz 2020 eine Sperre. Wird ein IAB erst geltend gemacht, nachdem die erste Steuerfestsetzung unanfechtbar geworden ist, kann er nur für Güter verwendet werden, die zu diesem Zeitpunkt noch nicht angeschafft waren. Damit soll verhindert werden, dass nach einer Betriebsprüfung ein Mehrgewinn mit längst gekauften Geräten ausgeglichen wird.',
            ],
          },
        ],
      },
      {
        h: '§ 7g Abs. 3 EStG: Rückgängigmachung ohne Investition',
        p: [
          'Wird ein IAB nicht bis zum Ende des **dritten** auf die Bildung folgenden Wirtschaftsjahres durch eine Investition hinzugerechnet, ist er im Jahr seiner Bildung **rückgängig zu machen**. Der alte Steuerbescheid wird geändert, die Steuer nachgezahlt, und es fallen **Nachzahlungszinsen nach § 233a AO** an (0,15 % pro Monat). Auch eine freiwillige Rückgängigmachung vor Fristende ist möglich.',
          'Was das in Euro kostet und welche Auswege es gibt, berechnet die Seite [IAB auflösen](/iab-aufloesen). Wie Sie das Finanzamt informieren, mit Musterschreiben, steht unter [Rückgängigmachung des IAB](/iab-rueckgaengigmachung). Die Fristen aller Jahrgänge stehen im Ratgeber [IAB-Frist](/ratgeber/iab-frist).',
        ],
        sub: [
          {
            h: 'Freiwillig und mit Teilbeträgen',
            p: [
              'Nicht immer geht es um den ganzen Abzug. Haben Sie 40.000 € gebildet und für 50.000 € investiert, sind 25.000 € gedeckt und 15.000 € offen. Nur dieser Rest wird zurückgenommen. Sie können ihn auch vor dem Ende der Frist freiwillig auflösen, wenn Sie wissen, dass nichts mehr kommt. Unnötiges Warten verlängert den Zinslauf.',
              'Für die Änderung des alten Bescheids enthält das Gesetz eine eigene Grundlage. Das Finanzamt kann das Ursprungsjahr daher selbst dann noch ändern, wenn die normale Frist dafür bereits abgelaufen wäre. Die Festsetzungsfrist endet insoweit nicht, bevor sie für das Jahr abläuft, in dem die Investitionsfrist endet.',
            ],
          },
        ],
      },
      {
        h: '§ 7g Abs. 4 EStG: Verstoß gegen Nutzung oder Verbleib',
        p: [
          'Wird das Wirtschaftsgut im Jahr der Anschaffung oder im Folgejahr nicht mehr vermietet, nicht mehr zu mindestens 90 % betrieblich genutzt oder aus der inländischen Betriebsstätte entfernt, werden Abzug, Hinzurechnung und Kürzung rückwirkend rückgängig gemacht. Bei Betreibermodellen ist deshalb wichtig, dass Miet- oder Betreibervertrag diese Zeit sicher abdecken.',
        ],
        sub: [
          {
            h: 'Was als schädlich gilt und was nicht',
            p: [
              'Schädlich sind nach dem BMF-Schreiben insbesondere der Verkauf, die Entnahme ins Privatvermögen und die Überführung in einen anderen Betrieb oder eine ausländische Betriebsstätte. Auch die Nutzung in einem anderen eigenen Betrieb kann ein Problem sein, wenn sie 10 % übersteigt und keine Vermietung vorliegt.',
              'Unschädlich ist ein vorzeitiges Ausscheiden, wenn das Gut wirtschaftlich verbraucht ist, wegen eines Mangels umgetauscht wird oder durch höhere Gewalt verloren geht. Auch eine unentgeltliche Übertragung des gesamten Betriebs schadet grundsätzlich nicht.',
              'Nach der Rückgängigmachung lebt der ursprüngliche IAB nicht automatisch als Verlust fort. Läuft die Frist noch, oder sind die Folgejahre noch änderbar, kann er gegebenenfalls für ein anderes begünstigtes Gut verwendet werden. Dieser Ausweg wird leicht übersehen.',
            ],
          },
        ],
      },
      {
        h: '§ 7g Abs. 5 und 6 EStG: Sonderabschreibung',
        p: [
          'Neben der regulären linearen oder degressiven Abschreibung dürfen Betriebe im Jahr der Anschaffung und in den vier Folgejahren **Sonderabschreibungen von insgesamt bis zu 40 %** vornehmen (Abs. 5). Der Satz gilt für Wirtschaftsgüter, die nach dem 31.12.2023 angeschafft wurden, vorher waren es 20 %. Ein vorheriger IAB ist nicht nötig.',
          'Absatz 6 nennt die Bedingungen: Der **Gewinn im Jahr vor der Anschaffung** darf 200.000 € nicht übersteigen, und das Wirtschaftsgut muss im Anschaffungsjahr und im Folgejahr vermietet oder zu mindestens 90 % betrieblich in einer inländischen Betriebsstätte genutzt werden. Details und ein Rechenbeispiel stehen im Artikel [Sonderabschreibung § 7g EStG](/sonderabschreibung-7g).',
        ],
        sub: [
          {
            h: 'Verteilung statt Vollgas',
            p: [
              'Die 40 % müssen nicht im ersten Jahr genommen werden. Sie dürfen innerhalb von fünf Jahren frei verteilen, zum Beispiel 10 % im Kaufjahr, nichts im schwachen zweiten Jahr und 30 % im starken dritten. Das ist ein echter Gestaltungsspielraum, den der IAB in dieser Form nicht bietet.',
              'Ein Detail verdient Aufmerksamkeit: Wer seinen Gewinn im Jahr vor der Anschaffung kennt, weiß schon vor dem Kauf, ob die Sonderabschreibung möglich ist. Liegt dieser Gewinn über 200.000 €, kann ein Aufschub der Lieferung um wenige Tage in das nächste Jahr die Lage ändern, wenn das laufende Jahr unter der Grenze endet.',
              'Gebraucht gekaufte Güter sind ebenfalls erlaubt. Ein Verzeichnis der erhöhten Absetzungen und Sonderabschreibungen ist nach § 7a Abs. 8 EStG zu führen, soweit die Angaben nicht schon aus der Buchführung hervorgehen.',
            ],
          },
        ],
      },
      {
        h: '§ 7g Abs. 7 EStG: Personengesellschaften',
        p: [
          'Bei Personengesellschaften wie GbR, OHG oder KG tritt die **Gesellschaft** an die Stelle des Steuerpflichtigen. Gewinngrenze und Höchstbetrag gelten also für die Gesellschaft insgesamt, nicht für jeden Gesellschafter. Wie sich der IAB je nach Rechtsform auswirkt, erklärt der Artikel [IAB für GmbH, Freiberufler und Einzelunternehmer](/ratgeber/iab-rechtsform-gmbh-freiberufler).',
        ],
        sub: [
          {
            h: 'Zwei Töpfe, die getrennt bleiben',
            p: [
              'Seit der Neufassung ist geregelt, dass Abzug und Investition im selben Vermögensbereich stattfinden müssen. Wurde der IAB vom gemeinsamen Gewinn abgezogen, muss die Gesellschaft investieren. Wurde er vom Sonderbetriebsgewinn eines Gesellschafters abgezogen, muss dieser Gesellschafter in sein Sonderbetriebsvermögen investieren. Frühere Rechtsprechung war hier großzügiger. Alte Ratgebertexte sind deshalb oft überholt.',
              'Beispiel: Die KG hat 40.000 € abgezogen. Kauft später nur der Kommanditist privat eine Maschine und vermietet sie der KG, lässt sich der IAB der KG dafür nicht verwenden.',
            ],
          },
        ],
      },
      {
        h: 'IAB und Sonderabschreibung im direkten Vergleich',
        p: [],
        table: {
          head: ['Merkmal', 'IAB (Abs. 1 bis 4)', 'Sonderabschreibung (Abs. 5 und 6)'],
          rows: [
            ['Zeitpunkt', 'Bis zu drei Jahre vor dem Kauf', 'Kaufjahr und vier Folgejahre'],
            ['Höhe', 'Bis 50 % der geplanten Kosten', 'Bis 40 % der (gekürzten) Kosten'],
            ['Maßgeblicher Gewinn', 'Jahr des Abzugs', 'Jahr vor der Anschaffung'],
            ['Gewinngrenze', '200.000 €', '200.000 €'],
            ['Höchstbetrag', '200.000 € je Betrieb', 'Keiner'],
            ['Gebrauchte Güter', 'Ja', 'Ja'],
            ['Nutzung', '90 % betrieblich oder vermietet', '90 % betrieblich oder vermietet'],
            ['Ohne das andere möglich', 'Ja', 'Ja'],
          ],
          note: 'Stand: Fassung für Anschaffungen nach dem 31.12.2023.',
        },
        after: [
          'Beide Instrumente ergänzen sich. Der IAB schafft vor dem Kauf Liquidität, die Sonderabschreibung entlastet danach. Werden sie kombiniert, beziehen sich die 40 % auf die bereits gekürzten Kosten. Bei 100.000 € Kaufpreis und 50.000 € IAB sind es also höchstens 20.000 €. Eine Schritt-für-Schritt-Rechnung steht im Artikel [IAB und Sonderabschreibung](/iab-und-sonderabschreibung).',
        ],
      },
      {
        h: 'Fassungen von § 7g EStG: was ab wann gilt',
        p: ['§ 7g EStG wurde mehrfach geändert. Für die Frage, welche Regeln gelten, kommt es auf das Wirtschaftsjahr der Bildung bzw. das Anschaffungsdatum an.'],
        list: [
          '**Bis 2015:** IAB von 40 %, das Wirtschaftsgut musste seiner Funktion nach benannt werden, Größengrenzen nach Betriebsvermögen bzw. Gewinn je nach Betriebsart',
          '**Ab 2016:** keine Funktionsbenennung mehr, elektronische Übermittlung nach amtlichem Datensatz',
          '**Ab 2020 (Jahressteuergesetz 2020):** IAB von **50 %** statt 40 %, einheitliche **Gewinngrenze 200.000 €** für alle Betriebe, **Vermietung** ausdrücklich begünstigt. Das ist die heute geltende „neue Fassung“, anzuwenden für Wirtschaftsjahre, die nach dem 31.12.2019 enden',
          '**Ab 2024 (Wachstumschancengesetz):** Sonderabschreibung von **40 %** statt 20 % für Wirtschaftsgüter, die nach dem 31.12.2023 angeschafft werden',
          '**2025 und 2026:** § 7g selbst unverändert. Neu ist die befristete [degressive Abschreibung von bis zu 30 %](/degressive-afa) aus dem [Investitionsbooster](/investitionsbooster), die neben IAB und Sonderabschreibung genutzt werden kann',
        ],
        after: [
          'Für IAB aus den Jahren 2017 bis 2019 hatte der Gesetzgeber die Investitionsfrist wegen der Corona-Pandemie verlängert. Diese Fälle sind inzwischen abgelaufen. Für alle IAB ab 2020 gilt die reguläre Frist von drei Jahren.',
        ],
        sub: [
          {
            h: 'Warum das richtige Jahr so wichtig ist',
            p: [
              'Ein IAB aus dem Wirtschaftsjahr 2023 und ein Kauf im Jahr 2026 berühren zwei Zeitpunkte. Für Höhe und Gewinngrenze des Abzugs gelten die Regeln des Jahres 2023. Für die Sonderabschreibung zählt das Datum der Anschaffung. Deshalb können Sie für diesen Kauf die 40 % nutzen, obwohl es bei der Bildung des IAB nur 20 % gab.',
              'Wer ältere Anleitungen im Internet liest, sollte zuerst auf das Datum schauen. Texte mit Betriebsvermögensgrenzen von 235.000 €, einem Abzug von 40 % oder einer Gewinngrenze von 100.000 € beschreiben Regeln, die für neue Abzüge nicht mehr gelten.',
            ],
          },
        ],
      },
      {
        h: 'So wird § 7g in der Praxis geprüft',
        p: [
          'Wenn das Finanzamt nachfragt, geht es meistens um wenige Punkte. Wurde die Gewinngrenze eingehalten? Gehört das Gut zum Anlagevermögen des richtigen Betriebs? Wann wurde es tatsächlich angeschafft? Und wurde es lange genug fast nur betrieblich genutzt oder vermietet?',
          'Auf die erste Frage antwortet die Gewinnermittlung. Für die zweite hilft ein ordentliches Anlagenverzeichnis. Die dritte wird mit Lieferschein, Abnahme oder Übergabeprotokoll beantwortet. Für die vierte brauchen Sie je nach Gut einen Mietvertrag, ein Fahrtenbuch, einen Standortnachweis oder schlicht eine plausible Erklärung. Dass eine Drehmaschine in der Werkstatt nicht im Wohnzimmer verwendet wird, leuchtet auch ohne Protokoll ein.',
          'Schwieriger sind Güter, die sich privat nutzen lassen: Fahrzeuge, Kameras, Wohnmobile, Solarstrom vom eigenen Dach. Hier sollte die Dokumentation vom ersten Tag an stimmen. Einige dieser Fragen beschäftigen gerade die Gerichte, zum Beispiel die Behandlung von selbst verbrauchtem Solarstrom. Mehr dazu steht unter [IAB Photovoltaik](/iab-photovoltaik).',
          'Bewahren Sie außerdem die Berechnung auf, mit der Sie den IAB auf mehrere Güter verteilt haben. Wenn aus drei Abzugsjahren fünf Anschaffungen bedient wurden, weiß nach einiger Zeit niemand mehr, welcher Betrag wohin gehört. Eine Tabelle mit einer Zeile pro Vorgang erspart später viel Sucherei.',
        ],
      },
      {
        h: 'Für wen sich ein Blick ins Gesetz lohnt',
        p: [
          'Die meisten Unternehmer müssen den Paragrafen nicht auswendig kennen. Für den Alltag genügt der Grundlagenartikel zum [Investitionsabzugsbetrag](/investitionsabzugsbetrag). Nützlich ist der Originaltext, wenn Sie ein Angebot prüfen, einen Bescheid nicht verstehen oder widersprüchliche Auskünfte bekommen haben.',
          'Lesen Sie dann zuerst den Absatz, um den es geht, und achten Sie auf Wörter wie „soweit“, „höchstens“ und „bis zum Ende“. Dort verstecken sich die Bedingungen. Schreiben Sie sich eine konkrete Frage auf, zum Beispiel: „Zählt die Lieferung am 3. Januar noch für den IAB 2023?“ Mit einer solchen Frage bekommen Sie von Ihrer Steuerkanzlei schneller eine klare Antwort als mit der Bitte, alles zu erklären.',
          'Diese Seite gibt den Stand bei Veröffentlichung wieder und ersetzt keine Beratung. Gesetze, Verwaltungsanweisungen und Urteile ändern sich. Prüfen Sie bei wichtigen Entscheidungen immer die aktuelle Fassung.',
        ],
      },
    ],
    faq: [
      {
        q: 'Was regelt § 7g EStG?',
        a: '§ 7g EStG regelt den Investitionsabzugsbetrag und die Sonderabschreibung für kleine und mittlere Betriebe. Mit dem IAB lassen sich bis zu 50 % einer geplanten Investition in bewegliche Wirtschaftsgüter vorab vom Gewinn abziehen, mit der Sonderabschreibung nach der Anschaffung zusätzlich bis zu 40 % abschreiben.',
      },
      {
        q: 'Was regelt § 7g Abs. 2 EStG?',
        a: 'Absatz 2 regelt, was im Jahr der Investition passiert: Der IAB wird dem Gewinn hinzugerechnet, und die Anschaffungskosten dürfen um bis zu 50 % gekürzt werden. Die weiteren Abschreibungen laufen von den gekürzten Kosten.',
      },
      {
        q: 'Ab wann gilt die neue Fassung von § 7g EStG?',
        a: 'Die wesentlichen Änderungen des Jahressteuergesetzes 2020 (50 %, Gewinngrenze 200.000 €, Vermietung begünstigt) gelten für Wirtschaftsjahre, die nach dem 31.12.2019 enden. Die Sonderabschreibung von 40 % gilt für Anschaffungen nach dem 31.12.2023.',
      },
      {
        q: 'Hat sich § 7g EStG 2025 oder 2026 geändert?',
        a: 'Nach aktuellem Stand nicht. Neu hinzugekommen ist mit dem Investitionsbooster die befristete degressive Abschreibung von bis zu 30 % für Anschaffungen vom 1.7.2025 bis 31.12.2027. Sie steht in § 7 EStG und lässt sich mit IAB und Sonderabschreibung kombinieren.',
      },
    ],
    sources: [
      { label: '§ 7g EStG (Gesetzestext)', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 7a EStG', url: 'https://www.gesetze-im-internet.de/estg/__7a.html' },
      { label: '§ 52 EStG (Anwendungsvorschriften)', url: 'https://www.gesetze-im-internet.de/estg/__52.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'iab-voraussetzungen',
    path: '/iab-voraussetzungen',
    title: 'IAB-Voraussetzungen: Gewinngrenze, Nutzung und Verbleib',
    seoTitle: 'Investitionsabzugsbetrag Voraussetzungen 2026: Wer darf?',
    description:
      'Voraussetzungen für den Investitionsabzugsbetrag: Gewinngrenze 200.000 €, betriebliche Nutzung von mindestens 90 %, Verbleib und Vermietung im Überblick.',
    teaser: 'Gewinngrenze, 90-%-Nutzung, Verbleibensfrist und Vermietung: alle Bedingungen, an denen ein IAB scheitern kann.',
    icon: '✅',
    categories: ['tiny-house-iab', 'ladeinfrastruktur-iab'],
    related: ['investitionsabzugsbetrag', 'bewegliche-wirtschaftsgueter', 'iab-rechtsform-gmbh-freiberufler', 'iab-faq'],
    intro:
      'Ein IAB ist schnell gebildet, aber er ist an Bedingungen geknüpft, die über Jahre eingehalten werden müssen. Manche gelten im Jahr der Bildung, andere erst nach der Anschaffung. Wer eine davon verletzt, riskiert die rückwirkende Auflösung samt Zinsen. Dieser Artikel ordnet die Voraussetzungen zeitlich, damit Sie wissen, wann worauf zu achten ist.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Der steuerliche Gewinn darf im Jahr des Abzugs höchstens **200.000 €** betragen.',
      'Das Gut muss **beweglich, abnutzbar** und Teil des Anlagevermögens sein.',
      'Nach dem Kauf gilt: **vermieten oder zu mindestens 90 %** betrieblich nutzen, bis zum Ende des Folgejahres.',
      'Ein Verstoß wirkt **rückwirkend** und löst eine Nachzahlung aus.',
    ],
    sections: [
      {
        h: 'Voraussetzungen im Jahr der Bildung',
        p: [
          'Im Jahr, in dem Sie den IAB abziehen möchten, müssen zwei Bedingungen erfüllt sein. Erstens muss ein Betrieb mit Gewinneinkünften bestehen: ein Gewerbebetrieb, eine freiberufliche Tätigkeit oder ein land- und forstwirtschaftlicher Betrieb. Zweitens darf der Gewinn dieses Betriebs die **Grenze von 200.000 €** nicht überschreiten.',
          'Die Gewinngrenze gilt seit 2020 einheitlich für alle Gewinnermittlungsarten. Früher gab es unterschiedliche Grenzen nach Betriebsvermögen, Wirtschaftswert oder Gewinn. Diese Unterscheidung ist entfallen. Maßgeblich ist der Gewinn, der ohne den IAB selbst und ohne Hinzurechnungen aus früheren IAB ermittelt wird. Liegt der Gewinn knapp über der Grenze, kann ein IAB also nicht dazu genutzt werden, ihn darunter zu drücken.',
          'Außerdem müssen Sie die Summen der IAB nach amtlich vorgeschriebenem Datensatz elektronisch an das Finanzamt übermitteln. In der Praxis erledigt das die Steuerkanzlei mit der Anlage EÜR oder der Bilanz.',
        ],
        sub: [
          {
            h: 'Der Gewinn ist nicht immer der Gewinn',
            p: [
              'Viele Unternehmer orientieren sich an der Zahl unter ihrer Gewinn- und Verlustrechnung. Für die Grenze kann das zu kurz greifen. Der Bundesfinanzhof hat am 1. Oktober 2025 entschieden, dass Korrekturen außerhalb der Bilanz mitzählen. Typische Beispiele sind Gewerbesteuer, die den steuerlichen Gewinn nicht mindern darf, und nicht abziehbare Teile von Bewirtungskosten.',
              'Ein Zahlenbeispiel: Die Bilanz weist 188.000 € aus, darin sind 21.000 € Gewerbesteuer als Aufwand enthalten. Für die Grenze ergeben sich 209.000 €, und der IAB ist ausgeschlossen. Wer in diese Nähe kommt, sollte die Berechnung nicht überschlagen, sondern sauber aufstellen lassen.',
            ],
          },
          {
            h: 'Was „Betrieb“ bedeutet',
            p: [
              'Eine Einzelperson kann mehrere Betriebe haben. Für jeden gelten die Grenzen gesondert. Umgekehrt ist nicht jede Einnahmequelle ein Betrieb. Wer eine Wohnung langfristig vermietet, hat Einkünfte aus Vermietung und Verpachtung und kann für die neue Küche keinen IAB bilden.',
              'Auch ein Betrieb in Gründung ist möglich. Dann verlangt die Finanzverwaltung, dass die Absicht zur Eröffnung glaubhaft ist. Eine Gewerbeanmeldung allein ist hilfreich, Kreditanträge, Angebote und Verträge machen das Bild vollständiger. Ist ein Betrieb im Ganzen verpachtet, kann der Verpächter nach dem BMF-Schreiben keinen IAB nutzen.',
            ],
          },
        ],
      },
      {
        h: 'Die Frist für die Investition',
        p: [
          'Der IAB muss bis zum Ende des **dritten auf das Jahr der Bildung folgenden Wirtschaftsjahres** verwendet werden. Ein IAB für 2024 muss also bis zum 31.12.2027 investiert sein, sofern das Wirtschaftsjahr dem Kalenderjahr entspricht. Bei abweichendem Wirtschaftsjahr verschiebt sich das Fristende entsprechend.',
          'Entscheidend ist der Zeitpunkt der **Anschaffung**, also der Übergang des wirtschaftlichen Eigentums. Eine Bestellung oder Anzahlung allein genügt in der Regel nicht. Eine Tabelle mit allen aktuellen Fristen finden Sie im Ratgeber [IAB-Frist](/ratgeber/iab-frist).',
        ],
        sub: [
          {
            h: 'Was bei Verzögerungen hilft und was nicht',
            p: [
              'Die Frist ist starr. Eine allgemeine Verlängerung, weil ein Lieferant Probleme hat, sieht das Gesetz nicht vor. Auch ein guter Grund ändert am Ablauf nichts. Es hilft nur Vorbeugung: rechtzeitig bestellen, den Termin vertraglich festhalten und eine zweite Möglichkeit bereithalten.',
              'Haben Sie mehrere Abzüge offen, nutzen Sie für jede Lieferung den ältesten Betrag zuerst. Dadurch verschaffen Sie sich für den Rest mehr Zeit. Notieren Sie das Abzugsjahr in den Unterlagen, weil es in der Steuererklärung anzugeben ist.',
            ],
          },
        ],
      },
      {
        h: 'Begünstigtes Wirtschaftsgut',
        p: [
          'Der IAB kann nur für **abnutzbare bewegliche Wirtschaftsgüter des Anlagevermögens** verwendet werden. Gebrauchte Güter sind seit 2008 ebenfalls begünstigt. Ausgeschlossen sind Gebäude, Grundstücke, fest mit dem Grund verbundene Bauten und immaterielle Wirtschaftsgüter wie die meiste Software oder Lizenzen. Eine Ausnahme gilt für einfache Computerprogramme (Trivialprogramme), die als bewegliche Güter behandelt werden.',
          'Die Abgrenzung ist nicht immer offensichtlich. Ein Tiny House auf einem Trailer ist beweglich, eines auf einem festen Fundament kann als Gebäude gelten. Eine ausführliche Abgrenzung mit Beispielen lesen Sie im Artikel [Bewegliche Wirtschaftsgüter für den IAB](/ratgeber/bewegliche-wirtschaftsgueter).',
        ],
        sub: [
          {
            h: 'Kleine Güter zählen mit',
            p: [
              'Begünstigt sind nicht nur große Anlagen. Auch geringwertige Wirtschaftsgüter und Güter im Sammelposten können einbezogen werden. Zehn Stühle für je 300 € sind genauso möglich wie eine Maschine für 80.000 €. Entscheidend ist, dass sie dem Betrieb auf Dauer dienen und nicht zum Verkauf bestimmt sind.',
              '**Umlaufvermögen** ist ausgeschlossen. Ein Autohändler kann für Fahrzeuge, die er verkaufen möchte, keinen IAB verwenden. Für den Abschleppwagen oder das dauerhaft im Betrieb eingesetzte Fahrzeug gilt etwas anderes.',
            ],
          },
          {
            h: 'Das Gut muss Ihnen gehören',
            p: [
              'Voraussetzung ist eine eigene Anschaffung oder Herstellung. Wer mietet oder klassisch least, schafft nichts an. Auch die Einlage eines bereits privat vorhandenen Gegenstands ist keine Anschaffung. Den privaten Laptop in den Betrieb zu übernehmen, hilft bei einem offenen IAB also nicht.',
            ],
          },
        ],
      },
      {
        h: 'Nutzung zu mindestens 90 % und Verbleib',
        p: [
          'Die wohl wichtigste Bedingung gilt nach der Anschaffung: Das Wirtschaftsgut muss im Jahr der Anschaffung und im darauffolgenden Wirtschaftsjahr **vermietet oder in einer inländischen Betriebsstätte des Betriebs ausschließlich oder fast ausschließlich betrieblich genutzt** werden. Fast ausschließlich bedeutet: Die private Nutzung darf höchstens 10 % betragen.',
          'Bei Fahrzeugen ist diese Grenze besonders heikel. Ein Pkw, der auch privat gefahren wird, erreicht die 90 % oft nicht, und der Nachweis gelingt in der Regel nur mit einem ordnungsgemäßen Fahrtenbuch. Bei Wohnmobilen ist eine eigene Urlaubsnutzung deshalb praktisch ausgeschlossen, wenn der IAB nicht gefährdet werden soll. Was für Firmenwagen, 1-%-Regel, Leasing und E-Autos gilt, steht unter [IAB für den Pkw](/iab-pkw).',
          'Für Standorte im Ausland, zum Beispiel bei Hardware in einem ausländischen Rechenzentrum, sollten Sie die Voraussetzungen besonders sorgfältig mit Ihrem Steuerberater prüfen.',
        ],
        sub: [
          {
            h: 'Wie die 90 % geprüft werden',
            p: [
              'Geprüft wird der gesamte Zeitraum vom Kauf bis zum Ende des folgenden Wirtschaftsjahres. Eine einzelne private Nutzung im ersten Monat ist nicht automatisch das Ende, wenn der Anteil über die ganze Zeit bei höchstens 10 % bleibt. Darauf zu spekulieren, ist trotzdem keine gute Idee.',
              'Fahrten zwischen Wohnung und Betrieb zählen nach dem BMF-Schreiben zur betrieblichen Nutzung. Das ist für Selbstständige mit langem Arbeitsweg eine wichtige Entlastung. Private Einkäufe, Urlaubsfahrten oder das Ausleihen an Verwandte zählen dagegen zur privaten Seite.',
            ],
          },
          {
            h: 'Wie lange die Bindung wirklich dauert',
            p: [
              'Bei einem Kauf im Januar sind es fast zwei Jahre, bei einem Kauf im Dezember nur gut zwölf Monate. Wer am 10. Dezember 2026 kauft, muss bis zum 31. Dezember 2027 durchhalten. Dieser Unterschied kann eine Rolle spielen, wenn ein Gerät nach kurzer Zeit ersetzt werden soll.',
              'Scheidet das Gut vorher aus, weil es irreparabel beschädigt, gestohlen oder technisch verbraucht ist, sieht die Finanzverwaltung Ausnahmen vor. Sichern Sie in einem solchen Fall Belege, zum Beispiel den Bericht der Werkstatt oder der Versicherung.',
            ],
          },
        ],
      },
      {
        h: 'Vermietung ist ausdrücklich begünstigt',
        p: [
          'Seit dem Jahressteuergesetz 2020 stellt das Gesetz klar, dass auch **vermietete Wirtschaftsgüter** begünstigt sind, und zwar unabhängig von der Dauer der Vermietung. Vorher war umstritten, ob langfristig vermietete Güter die Nutzungsvoraussetzung erfüllen. Diese Klarstellung hat Betreibermodelle für viele Unternehmer interessant gemacht.',
          'Bei einem Betreibermodell kaufen Sie zum Beispiel PV-Module, Container oder ein Tiny House und vermieten es an einen Betreiber, der es nutzt oder weitervermietet. Wie solche Modelle funktionieren und welche Risiken es gibt, erklärt der Artikel [IAB-Direktinvestments und Betreibermodelle](/ratgeber/iab-direktinvestment-betreibermodell).',
        ],
        sub: [
          {
            h: 'Worauf es beim Mietvertrag ankommt',
            p: [
              'Der Mieter muss die Sache nicht selbst betrieblich einsetzen. Entscheidend ist, dass Sie sie tatsächlich vermieten. Der Vertrag sollte das Gut eindeutig beschreiben, die Miete regeln und mindestens die Bindungszeit abdecken. Eine Vermietung an Angehörige muss dem entsprechen, was mit Fremden vereinbart würde, und die Miete sollte wirklich fließen.',
              'Kurze Leerstände sind bei der Vermietung normal. Wichtig ist, dass Sie sich weiter um Mieter bemühen und das Gut in dieser Zeit nicht privat nutzen. Anzeigen, Anfragen und Schriftverkehr belegen das. Bei Ferienobjekten wie einem [mobilen Tiny House](/tiny-house-iab) sollte eine Eigennutzung in der Bindungszeit unterbleiben.',
            ],
          },
        ],
      },
      {
        h: 'Was passiert bei einem Verstoß?',
        p: [
          'Wird eine Voraussetzung verletzt, unterscheidet das Gesetz zwei Fälle. Bleibt die Investition aus oder ist das Wirtschaftsgut nicht begünstigt, wird der IAB im Jahr der Bildung rückgängig gemacht. Wird das Wirtschaftsgut zwar angeschafft, aber nicht lange genug oder nicht überwiegend betrieblich genutzt, werden der IAB, die Kürzung der Anschaffungskosten und eine in Anspruch genommene Sonderabschreibung rückwirkend korrigiert.',
          'In beiden Fällen kommt es zu einer Steuernachzahlung, die mit 0,15 % pro Monat verzinst wird. Wie hoch das ausfällt, zeigt der Rechner auf der Seite [IAB auflösen](/iab-aufloesen). Wer absehen kann, dass eine Investition nicht stattfindet, kann den IAB auch vorzeitig freiwillig rückgängig machen und so den Zinslauf begrenzen.',
        ],
        sub: [
          {
            h: 'Zinsen laufen auch ohne Verschulden',
            p: [
              'Es spielt keine Rolle, ob Sie den Verstoß bemerkt oder gewollt haben. Die Zinsen gleichen aus, dass Sie das Geld zwischenzeitlich hatten. Beginn und Dauer hängen vom Ursprungsjahr und vom Datum des geänderten Bescheids ab. Teilen Sie eine Änderung zeitnah mit. Spätestens mit der Steuererklärung für das Jahr, in dem das schädliche Ereignis eingetreten ist, muss sie angezeigt werden.',
              'Prüfen Sie vorher, ob der IAB auf ein anderes Gut übertragen werden kann. Läuft die Frist noch, lässt sich der Schaden mit einer Ersatzanschaffung manchmal begrenzen.',
            ],
          },
        ],
      },
      {
        h: 'Die Voraussetzungen auf einem Zeitstrahl',
        p: [
          'Die Bedingungen werden übersichtlicher, wenn man sie nach Zeitpunkten ordnet. Das folgende Beispiel zeigt einen IAB für 2026 und einen Kauf im Frühjahr 2028.',
        ],
        table: {
          head: ['Zeitpunkt', 'Was gelten muss', 'Nachweis'],
          rows: [
            ['2026', 'Betrieb besteht, steuerlicher Gewinn höchstens 200.000 €', 'Gewinnermittlung'],
            ['2026', 'IAB höchstens 50 % der geplanten Kosten', 'Interne Planung'],
            ['2027', 'Nichts weiter, die Frist läuft', 'Eintrag im Kalender'],
            ['Frühjahr 2028', 'Begünstigtes Gut wird geliefert', 'Lieferschein, Rechnung'],
            ['2028', 'Hinzurechnung mit Angabe des Jahres 2026', 'Steuererklärung'],
            ['2028 und 2029', 'Vermietung oder 90 % betriebliche Nutzung', 'Vertrag, Aufzeichnungen'],
            ['Ab 2030', 'Bindung des IAB ist erfüllt', 'Unterlagen weiter aufbewahren'],
          ],
          note: 'Wirtschaftsjahr gleich Kalenderjahr. Letzter möglicher Kauf wäre der 31.12.2029.',
        },
        after: [
          'Eine Besonderheit gilt für die Sonderabschreibung. Sie stellt auf den Gewinn im Jahr vor dem Kauf ab, hier also 2027. Der IAB kann deshalb in Ordnung sein, während die Sonderabschreibung an einem sehr guten Jahr 2027 scheitert. Beides muss getrennt geprüft werden. Näheres steht im Artikel zur [Sonderabschreibung nach § 7g](/sonderabschreibung-7g).',
        ],
      },
      {
        h: 'Checkliste: Die Voraussetzungen auf einen Blick',
        p: ['Diese Punkte sollten erfüllt sein, damit ein IAB Bestand hat:'],
        list: [
          'Betrieb mit Gewinneinkünften (Gewerbe, freier Beruf, Land- und Forstwirtschaft)',
          'Gewinn im Jahr der Bildung höchstens 200.000 €, ohne IAB gerechnet',
          'IAB höchstens 50 % der geplanten Anschaffungskosten, zusammen höchstens 200.000 € in vier Jahren',
          'Investition bis zum Ende des dritten Folgejahres',
          'abnutzbares bewegliches Wirtschaftsgut des Anlagevermögens',
          'Vermietung oder mindestens 90 % betriebliche Nutzung im Jahr der Anschaffung und im Folgejahr',
        ],
        after: [
          'Wenn Sie wissen möchten, wie Sie die Investition zeitlich vor dem Fristende absichern, hilft unsere [Checkliste für die Investition vor dem Jahresende](/ratgeber/iab-checkliste-jahresende).',
        ],
        sub: [
          {
            h: 'Was bei einem Standortwechsel gilt',
            p: [
              'Ein Umzug innerhalb Deutschlands ist meistens unproblematisch, solange das Gut im selben Betrieb bleibt. Wird eine Maschine von der alten in die neue Werkhalle gebracht, ändert sich für den IAB nichts. Anders sieht es aus, wenn sie auf Dauer in einer Betriebsstätte im Ausland eingesetzt wird. Auch der Einsatz in einem zweiten eigenen Unternehmen sollte vorher geprüft werden.',
              'Güter, die bei Kunden stehen, sind ein Grenzbereich. Werden sie vermietet, greift der Weg über die Vermietung. Werden sie kostenlos überlassen, zum Beispiel Kaffeemaschinen im Rahmen eines Liefervertrags, kommt es auf die Ausgestaltung an. Halten Sie schriftlich fest, warum die Überlassung dem Betrieb dient und wer über das Gerät bestimmt.',
              'Bei Baustellen, Messen und mobilen Einsätzen genügt gewöhnlich eine nachvollziehbare Zuordnung zum Betrieb. Wer regelmäßig in Nachbarländern arbeitet, sollte das Thema trotzdem mit der Steuerkanzlei besprechen, bevor teures Gerät für längere Zeit über die Grenze geht.',
            ],
          },
        ],
      },
      {
        h: 'Häufige Irrtümer zu den Voraussetzungen',
        p: [
          '**„Ich muss genau das kaufen, was ich geplant hatte.“** Das galt früher. Heute sind Sie in der Auswahl frei, solange das Gut begünstigt ist.',
          '**„Gebrauchte Geräte zählen nicht.“** Doch, sie zählen. Auch die Sonderabschreibung ist dafür möglich.',
          '**„Ich muss Gewinn machen, um einen IAB zu bilden.“** Auch ein Betrieb mit Verlust kann einen IAB abziehen. Ob das sinnvoll ist, hängt davon ab, womit der Verlust verrechnet wird.',
          '**„Nach dem Kauf ist alles erledigt.“** Erst nach dem Ende des Folgejahres ist die Bindung erfüllt. Bis dahin sollten Sie Verkauf, Umzug ins Ausland und private Nutzung vermeiden.',
          '**„Eine Anzahlung rettet die Frist.“** Geld allein genügt nicht. Entscheidend ist, wann Sie über das betriebsbereite Gut verfügen können.',
          '**„Mein Steuerberater überwacht das schon.“** Viele Kanzleien tun das sorgfältig. Verkauf, Leerstand oder private Nutzung erfahren sie aber nur, wenn Sie es erzählen. Eine kurze Nachricht im Herbst mit allen Veränderungen an Ihren Anlagegütern verhindert böse Überraschungen.',
          '**„Ich kann den IAB jederzeit nachholen.“** Nachträglich geht es nur, solange der Bescheid noch änderbar ist. Wird der Abzug erst nach Eintritt der Unanfechtbarkeit geltend gemacht, darf er nicht mehr für bereits gekaufte Güter verwendet werden.',
          '**„Die Gewinngrenze gilt für mein gesamtes Einkommen.“** Sie gilt für den einzelnen Betrieb. Gehalt, Mieteinnahmen oder das Einkommen des Ehepartners zählen nicht mit.',
        ],
      },
      {
        h: 'Wenn eine Voraussetzung wackelt',
        p: [
          'Nicht jede Unsicherheit bedeutet, dass der IAB verloren ist. Stellen Sie zuerst fest, welche Bedingung betroffen ist und in welchem Jahr sie gilt. Ein Problem mit der Gewinngrenze betrifft das Ursprungsjahr. Ein Problem mit der Nutzung betrifft das Gut. Im zweiten Fall lässt sich der Abzug möglicherweise noch für ein anderes Gut verwenden.',
          'Sammeln Sie danach die vorhandenen Belege. Oft ist die Lage besser als gedacht, weil ein Kalender, E-Mails oder Werkstattrechnungen die betriebliche Nutzung stützen. Fertigen Sie aber nichts rückwirkend an, was wie ein laufend geführter Nachweis aussieht. Das schadet mehr, als es nützt.',
          'Lassen Sie schließlich ausrechnen, was im ungünstigsten Fall zu zahlen wäre. Der [Auflösungsrechner](/iab-aufloesen) gibt eine erste Größenordnung. Mit dieser Zahl lässt sich ruhig entscheiden, ob Sie eine strittige Position vertreten, eine Ersatzinvestition suchen oder den Abzug freiwillig zurücknehmen. Legen Sie den Betrag zurück, bis die Frage geklärt ist.',
          'Offenheit zahlt sich dabei aus. Wer dem Finanzamt einen unklaren Sachverhalt vollständig schildert und seine Rechtsauffassung begründet, hat nichts zu verbergen. Wer wesentliche Umstände verschweigt, riskiert weit mehr als eine Nachzahlung.',
        ],
      },
    ],
    faq: [
      {
        q: 'Gilt die Gewinngrenze von 200.000 € auch für eine GmbH?',
        a: 'Ja. Seit 2020 gilt die Gewinngrenze von 200.000 € einheitlich für alle Betriebe, auch für Kapitalgesellschaften. Maßgeblich ist der Gewinn im Jahr der Bildung, ermittelt ohne den IAB selbst.',
      },
      {
        q: 'Darf ich ein Wirtschaftsgut mit IAB auch privat nutzen?',
        a: 'Nur in sehr geringem Umfang. Im Jahr der Anschaffung und im Folgejahr muss die betriebliche Nutzung mindestens 90 % betragen. Bei Fahrzeugen ist der Nachweis in der Regel nur über ein Fahrtenbuch möglich.',
      },
      {
        q: 'Muss das Wirtschaftsgut nach zwei Jahren im Betrieb bleiben?',
        a: 'Die Nutzungs- und Verbleibensvoraussetzung gilt bis zum Ende des Wirtschaftsjahres, das auf die Anschaffung folgt. Danach führt ein Verkauf nicht mehr zur Rückgängigmachung des IAB. Die steuerlichen Folgen eines Verkaufs sind davon unabhängig zu prüfen.',
      },
      {
        q: 'Zählt die Gewerbesteuer bei der Gewinngrenze mit?',
        a: 'Nach den Urteilen des Bundesfinanzhofs vom 1. Oktober 2025 sind außerbilanzielle Korrekturen einzubeziehen. Die Gewerbesteuer, die den steuerlichen Gewinn nicht mindern darf, erhöht damit den maßgeblichen Gewinn.',
      },
      {
        q: 'Kann ich einen IAB für einen Betrieb bilden, der noch nicht eröffnet ist?',
        a: 'Grundsätzlich ja, wenn die Absicht zur Eröffnung glaubhaft ist. Geeignet sind etwa eine Gewerbeanmeldung, Kreditanträge, Kostenvoranschläge oder Verträge.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 13a EStG', url: 'https://www.gesetze-im-internet.de/estg/__13a.html' },
      { label: '§ 233a AO', url: 'https://www.gesetze-im-internet.de/ao_1977/__233a.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'sonderabschreibung-7g',
    path: '/sonderabschreibung-7g',
    title: 'Sonderabschreibung nach § 7g EStG: bis zu 40 % zusätzlich',
    seoTitle: 'Sonderabschreibung § 7g EStG: Voraussetzungen 2026',
    description:
      'Die Sonderabschreibung nach § 7g Abs. 5 EStG beträgt seit 2024 bis zu 40 %. Voraussetzungen, Verteilung auf fünf Jahre, Kombination mit IAB und AfA.',
    teaser: 'Seit 2024 bis zu 40 % zusätzliche Abschreibung: wie die Sonder-AfA funktioniert und wie sie mit dem IAB zusammenspielt.',
    icon: '📉',
    categories: ['batteriespeicher-iab', 'ladeinfrastruktur-iab', 'werbeflaechen-iab'],
    related: ['iab-und-sonderabschreibung', 'sonderabschreibung', 'degressive-afa-investitionsbooster', 'iab-voraussetzungen'],
    intro:
      'Der Investitionsabzugsbetrag wirkt vor der Investition. Die Sonderabschreibung nach § 7g Abs. 5 EStG wirkt danach. Beide zusammen ermöglichen es kleinen und mittleren Betrieben, einen großen Teil der Anschaffungskosten in kurzer Zeit steuerlich geltend zu machen. Seit dem Wachstumschancengesetz ist die Sonderabschreibung deutlich attraktiver geworden.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Bis zu **40 %** der Kosten zusätzlich zur normalen Abschreibung, für Anschaffungen seit 2024.',
      'Frei verteilbar auf das **Kaufjahr und vier Folgejahre**.',
      'Der Gewinn im **Jahr vor dem Kauf** darf höchstens 200.000 € betragen.',
      'Funktioniert **mit und ohne IAB**, für neue und gebrauchte bewegliche Güter.',
    ],
    sections: [
      {
        h: 'Was ist die Sonderabschreibung nach § 7g?',
        p: [
          'Neben der regulären Abschreibung, also der Verteilung der Anschaffungskosten über die Nutzungsdauer, dürfen kleine und mittlere Betriebe für bewegliche Wirtschaftsgüter eine zusätzliche Abschreibung vornehmen. Diese **Sonderabschreibung** beträgt für Wirtschaftsgüter, die nach dem 31.12.2023 angeschafft wurden, **bis zu 40 %** der Anschaffungs- oder Herstellungskosten. Vorher lag sie bei 20 %.',
          'Die Sonderabschreibung kann im Jahr der Anschaffung und in den vier folgenden Jahren in Anspruch genommen werden. Wie Sie die 40 % auf diese fünf Jahre verteilen, ist Ihnen überlassen. Sie können alles im ersten Jahr nutzen oder den Abzug strecken, etwa in ein Jahr mit besonders hohem Gewinn.',
        ],
        sub: [
          {
            h: 'Zusätzlich heißt wirklich zusätzlich',
            p: [
              'Die normale Abschreibung läuft weiter. Bei einem Gerät für 50.000 € netto mit zehn Jahren Nutzungsdauer sind das 5.000 € im Jahr. Dazu dürfen Sie bis zu 20.000 € Sonderabschreibung abziehen. Im ersten vollen Jahr mindern also bis zu 25.000 € den Gewinn. Die Sonderabschreibung selbst wird nicht nach Monaten gekürzt. Auch bei einem Kauf im Dezember sind die vollen 40 % möglich, während die normale Abschreibung nur für einen Monat zählt.',
              'Das macht sie zu einem der wenigen Instrumente, mit denen sich ein Gewinn noch kurz vor dem Jahresende spürbar beeinflussen lässt. Voraussetzung ist, dass das Gut bis dahin tatsächlich geliefert wurde.',
            ],
          },
          {
            h: 'Was nach den fünf Jahren passiert',
            p: [
              'Nach Ablauf des Begünstigungszeitraums wird der verbleibende Restwert auf die restliche Nutzungsdauer verteilt. Haben Sie im Beispiel die 20.000 € genommen und fünf Jahre lang 5.000 € abgeschrieben, bleiben 5.000 € für fünf Jahre, also 1.000 € pro Jahr. Dieser Rückgang überrascht viele Betriebe, weil das Gerät dann noch gute Dienste leistet, aber kaum noch Steuern spart.',
            ],
          },
        ],
      },
      {
        h: 'Voraussetzungen der Sonderabschreibung',
        p: [
          'Die Bedingungen ähneln denen des IAB, sind aber zeitlich anders verankert. Die **Gewinngrenze von 200.000 €** gilt hier für das Wirtschaftsjahr, das der Anschaffung vorangeht. Das Wirtschaftsgut muss im Jahr der Anschaffung und im Folgejahr vermietet oder in einer inländischen Betriebsstätte zu mindestens 90 % betrieblich genutzt werden.',
          'Wichtig: Für die Sonderabschreibung ist kein vorheriger IAB nötig. Sie können sie auch für eine Investition nutzen, für die Sie keinen IAB gebildet haben. Umgekehrt setzt ein IAB keine Sonderabschreibung voraus. Die beiden Instrumente lassen sich aber gut kombinieren. Alle Voraussetzungen im Detail finden Sie im Artikel [IAB-Voraussetzungen](/iab-voraussetzungen).',
        ],
        sub: [
          {
            h: 'Ein Beispiel für die Gewinngrenze',
            p: [
              'Ein Betrieb erzielt 2025 einen Gewinn von 190.000 € und 2026 von 230.000 €. Kauft er 2026 eine Maschine, ist die Sonderabschreibung möglich, weil das Vorjahr unter der Grenze liegt. Kauft er 2027, ist sie ausgeschlossen. Die Entwicklung des laufenden Jahres spielt für die Sonderabschreibung also keine Rolle.',
              'Daraus ergibt sich eine einfache Faustregel für wachsende Betriebe: Lieber im Jahr des Wachstums kaufen als im Jahr danach. Umgekehrt kann nach einem außergewöhnlich guten Jahr ein kurzer Aufschub sinnvoll sein, wenn das laufende Jahr wieder unter der Grenze endet.',
              'Auch hier ist der steuerliche Gewinn gemeint. Außerbilanzielle Korrekturen können ihn erhöhen. Bei Werten knapp unter 200.000 € sollte die Berechnung geprüft sein, bevor Sie sich auf den Abzug verlassen.',
            ],
          },
          {
            h: 'Neugründung und erstes Jahr',
            p: [
              'Bei einem neu gegründeten Betrieb gibt es kein vorangegangenes Wirtschaftsjahr mit hohem Gewinn. Die Gewinngrenze steht der Sonderabschreibung im Gründungsjahr deshalb in der Regel nicht im Weg. Prüfen Sie trotzdem, ob ein großer Abzug im ersten Jahr zu Ihrem Steuersatz passt. Gründer verdienen am Anfang oft wenig und brauchen die Abschreibung später dringender.',
            ],
          },
        ],
      },
      {
        h: 'Drei Wege, die 40 % zu verteilen',
        p: [
          'Angenommen, ein Betrieb kauft im Januar 2026 ein Gut für **50.000 €** mit zehn Jahren Nutzungsdauer und schreibt linear ab. Die Sonderabschreibung beträgt insgesamt 20.000 €. Je nach Gewinnentwicklung kann er sie unterschiedlich einsetzen.',
        ],
        table: {
          head: ['Jahr', 'Alles sofort', 'Gleichmäßig', 'Auf das beste Jahr warten'],
          rows: [
            ['2026', '20.000 €', '4.000 €', '0 €'],
            ['2027', '0 €', '4.000 €', '0 €'],
            ['2028', '0 €', '4.000 €', '20.000 €'],
            ['2029', '0 €', '4.000 €', '0 €'],
            ['2030', '0 €', '4.000 €', '0 €'],
            ['Summe', '20.000 €', '20.000 €', '20.000 €'],
          ],
          note: 'Nur Sonderabschreibung. Die lineare Abschreibung von 5.000 € pro Jahr kommt hinzu.',
        },
        after: [
          '**Alles sofort** passt zu einem hohen Gewinn im Kaufjahr und zu allen, die das Geld gleich brauchen. **Gleichmäßig** ist sinnvoll, wenn das Einkommen jedes Jahr ähnlich ist und ein großer Einzelbetrag in niedrigere Tarifstufen fallen würde. **Warten** lohnt sich, wenn ein starkes Jahr schon absehbar ist, etwa durch einen unterschriebenen Großauftrag.',
          'Ein Zahlenbeispiel macht den Unterschied deutlich. Eine ledige Unternehmerin versteuert 2026 nur 45.000 €, erwartet für 2028 aber 90.000 €. Ein Abzug von 20.000 € senkt ihre Steuer 2026 um rund 5.990 € und 2028 um rund 9.150 € (Tarif 2026, mit Soli). Das Warten bringt also rund 3.170 € mehr. Dagegen steht das Risiko, dass der Auftrag ausfällt oder sich die Tarife ändern.',
          'Sie müssen sich beim Kauf nicht endgültig festlegen. Jedes Jahr wird neu entschieden, wie viel vom restlichen Volumen verwendet wird. Nur das fünfte Jahr ist die letzte Gelegenheit. Was bis dahin nicht genutzt wurde, verfällt als Sonderabschreibung, wird aber über die normale Abschreibung weiter berücksichtigt.',
        ],
      },
      {
        h: 'Kombination mit dem IAB',
        p: [
          'Wurde für die Investition vorher ein IAB gebildet, werden die Anschaffungskosten um den IAB gekürzt. Die Sonderabschreibung berechnet sich dann von den **gekürzten Kosten**: Bei 100.000 € Investition und 50.000 € IAB sind das bis zu 20.000 €.',
          'Wie viel IAB, Sonderabschreibung und degressive AfA zusammen bringen, Jahr für Jahr durchgerechnet und mit allen Varianten im Vergleich, zeigt [IAB und Sonderabschreibung: Beispiel](/iab-und-sonderabschreibung). Einen Überblick über alle anderen Sonderabschreibungen, etwa für Neubauten, gibt [Sonderabschreibung: alle Arten](/sonderabschreibung).',
        ],
        sub: [
          {
            h: 'Muss man beides voll ausschöpfen?',
            p: [
              'Nein. Sie dürfen einen IAB voll verwenden und auf die Sonderabschreibung verzichten. Sie können auch nur 10 % davon nehmen. Viele Betriebe sind gut beraten, einen Teil für spätere Jahre aufzuheben. Der IAB muss dagegen innerhalb seiner Frist verwendet oder aufgelöst werden. Wenn Sie einen Abzug nach hinten schieben möchten, ist die Sonderabschreibung das flexiblere Werkzeug.',
            ],
          },
        ],
      },
      {
        h: 'Sonderabschreibung und degressive AfA',
        p: [
          'Die Sonderabschreibung kann sowohl neben der linearen als auch neben der **degressiven Abschreibung** genutzt werden. Für bewegliche Wirtschaftsgüter, die zwischen dem 1.7.2025 und dem 31.12.2027 angeschafft werden, ist wieder eine degressive Abschreibung von bis zu 30 % möglich. In Kombination mit Sonderabschreibung und IAB kann der Abschreibungseffekt in den ersten Jahren sehr hoch ausfallen.',
          'Was die degressive Abschreibung genau bedeutet und welche Fristen gelten, erklärt der Artikel [Degressive AfA und Investitions-Booster](/degressive-afa).',
          'Beachten Sie, dass die Sonderabschreibung auch den Restwert für die degressive Methode senkt. Die Prozentsätze wirken im zweiten Jahr also auf einen kleineren Betrag. Beides zusammen ergibt daher nicht einfach 70 % im ersten und 30 % in jedem weiteren Jahr. Zudem darf insgesamt nie mehr abgezogen werden als die Anschaffungskosten.',
        ],
      },
      {
        h: 'Wann die Sonderabschreibung korrigiert wird',
        p: [
          'Wird das Wirtschaftsgut im Jahr der Anschaffung oder im Folgejahr nicht mehr überwiegend betrieblich genutzt, nicht mehr vermietet oder aus dem Betrieb entfernt, entfällt die Grundlage. Die Sonderabschreibung wird dann rückwirkend versagt, und ein zugehöriger IAB wird ebenfalls korrigiert. Es entstehen Nachzahlungen mit Zinsen.',
          'Gerade bei Betreibermodellen sollten Sie deshalb darauf achten, dass der Miet- oder Betreibervertrag mindestens die gesamte Bindungsfrist abdeckt. Was dabei zu beachten ist, lesen Sie im Artikel [IAB-Direktinvestments und Betreibermodelle](/ratgeber/iab-direktinvestment-betreibermodell).',
        ],
        sub: [
          {
            h: 'Ein Verkauf nach Ablauf der Bindung',
            p: [
              'Nach dem Ende des Folgejahres dürfen Sie das Gut verkaufen, ohne dass die Sonderabschreibung zurückgenommen wird. Allerdings ist der Buchwert dann niedrig. Wird eine Maschine mit einem Buchwert von 15.000 € für 35.000 € verkauft, entsteht ein Gewinn von 20.000 €. Dieser ist zu versteuern. Der frühere Vorteil kehrt sich also teilweise um.',
              'Das ist kein Fehler, sollte aber in der Planung stehen. Wer Geräte regelmäßig nach drei Jahren ersetzt, hat von hohen Sonderabschreibungen nur kurz etwas. Wer sie zehn Jahre nutzt, profitiert länger vom Zeitvorteil.',
            ],
          },
        ],
      },
      {
        h: 'Für welche Investitionen lohnt sich das?',
        p: [
          'Die Sonderabschreibung lohnt sich vor allem bei Wirtschaftsgütern mit längerer Nutzungsdauer. Je länger die reguläre Abschreibung laufen würde, desto größer ist der Vorzieheffekt. Beispiele sind [Ladeinfrastruktur](/ladeinfrastruktur-iab), [digitale Werbeflächen](/werbeflaechen-iab), Batteriespeicher oder PV-Module. Bei Wirtschaftsgütern, die ohnehin schnell abgeschrieben werden, fällt der zusätzliche Effekt kleiner aus.',
          'Welche Kategorie zu Ihrem Budget und Ziel passt, sehen Sie im [IAB-Rechner](/iab-rechner). Wie Sie den Effekt für Ihren Betrieb planen, besprechen Sie am besten mit Ihrem Steuerberater.',
          'Denken Sie daran, dass das Gut sich auch ohne die Abschreibung lohnen muss. Eine Anschaffung, die monatlich Ertrag bringt oder Arbeitszeit spart, ist mit Sonderabschreibung noch besser. Eine überflüssige bleibt überflüssig.',
        ],
        sub: [
          {
            h: 'Wer auf sie verzichten sollte',
            p: [
              'Wenn Ihr Gewinn in den kommenden Jahren deutlich steigt, ist der spätere Abzug mehr wert. Auch bei einem geplanten Bankkredit kann ein sehr niedriger Gewinn stören, weil Kreditinstitute die Ertragslage anhand der Abschlüsse beurteilen. Erklären Sie Ihrer Bank in diesem Fall, welcher Teil auf steuerliche Abschreibungen zurückgeht. Eine kurze Überleitung auf den Gewinn ohne Sonderabschreibung schafft Verständnis.',
            ],
          },
        ],
      },
      {
        h: 'Typische Fehler bei der Sonderabschreibung',
        p: [
          '**Die Grenze im falschen Jahr geprüft.** Maßgeblich ist das Jahr vor dem Kauf und nicht das Kaufjahr.',
          '**Den alten Satz verwendet.** Für Anschaffungen bis Ende 2023 waren es 20 %. Entscheidend ist das Datum der Anschaffung, nicht das der Bestellung.',
          '**Von den vollen Kosten gerechnet.** Wurde ein IAB abgezogen und die Kürzung vorgenommen, sind nur noch die gekürzten Kosten maßgeblich.',
          '**Private Nutzung unterschätzt.** Ein teilweise privat genutztes Fahrzeug erfüllt die Bedingung oft nicht. Dasselbe gilt für eine Solaranlage, deren Strom überwiegend in den Haushalt fließt.',
          '**Mit anderen Vergünstigungen kombiniert, die sich ausschließen.** Für dasselbe Gut dürfen nicht beliebig mehrere Sonderabschreibungen zusammenkommen. Auch die besondere Abschreibung für Elektrofahrzeuge mit 75 % im ersten Jahr verträgt sich nicht mit einer Sonderabschreibung.',
          '**Das Verzeichnis vergessen.** Die Finanzverwaltung muss nachvollziehen können, für welches Gut wie viel abgezogen wurde. Ein vollständiges Anlagenverzeichnis erfüllt diesen Zweck meist.',
        ],
      },
      {
        h: 'So entscheiden Sie in vier Schritten',
        p: [
          'Beginnen Sie mit dem **Gewinn des Vorjahres**. Liegt er über der Grenze, ist die Frage für dieses Jahr beantwortet. Liegt er darunter, prüfen Sie die **Nutzung**: Wird das Gut vermietet oder fast nur betrieblich verwendet, und wird das bis zum Ende des nächsten Jahres so bleiben?',
          'Danach schätzen Sie Ihr **Einkommen für fünf Jahre**. Drei Kategorien genügen: niedrig, mittel, hoch. Der größte Teil der Sonderabschreibung gehört in ein hohes Jahr. Wenn Sie keine Ahnung haben, wie es weitergeht, ist ein Mittelweg vernünftig: die Hälfte sofort und den Rest später.',
          'Im vierten Schritt rechnen Sie die **Liquidität** durch. Wie viel Steuer sparen Sie tatsächlich, und wann kommt das Geld an? Beantragen Sie gegebenenfalls eine Anpassung der Vorauszahlungen. Berücksichtigen Sie dabei auch Kreditraten, die in den ersten Jahren besonders drücken.',
          'Mit diesen Angaben kann Ihre Steuerkanzlei die Varianten schnell durchrechnen. Für einen eigenen Überblick steht der [AfA-Rechner](/afa-rechner) bereit, der lineare, degressive und Sonderabschreibung nebeneinander zeigt.',
        ],
        sub: [
          {
            h: 'Ein Beispiel für den Mittelweg',
            p: [
              'Ein Tischler kauft für 80.000 € netto eine Maschine ohne vorherigen IAB. Möglich sind insgesamt 32.000 € Sonderabschreibung. Er weiß, dass das laufende Jahr gut ist, kann das nächste aber nicht einschätzen. Deshalb nimmt er 16.000 € sofort. Im nächsten Herbst schaut er auf seine Zahlen und entscheidet neu. Läuft es schlecht, wartet er. Läuft es gut, nimmt er den Rest.',
              'Diese Vorgehensweise kostet etwas Zinsvorteil, verhindert aber, dass ein großer Abzug in einem schwachen Jahr verpufft. Sie passt besonders zu Betrieben, deren Aufträge schwanken. Wer dagegen stabile Einkünfte hat und einen Kredit tilgen will, nimmt häufig gleich den vollen Betrag.',
            ],
          },
        ],
      },
      {
        h: 'Wie sich die Sonderabschreibung in den Büchern zeigt',
        p: [
          'In der Buchhaltung erscheint die Sonderabschreibung auf einem eigenen Aufwandskonto. Der Buchwert des Guts sinkt entsprechend. Anders als beim IAB passiert also alles innerhalb der Buchführung oder, bei einer Einnahmenüberschussrechnung, in der Anlage EÜR und im Anlagenverzeichnis. Konkrete Konten zeigt der Artikel [IAB buchen](/iab-buchen).',
          'Bei Kapitalgesellschaften können sich Handels- und Steuerbilanz unterscheiden. Eine rein steuerliche Sonderabschreibung darf in der Handelsbilanz grundsätzlich nicht angesetzt werden. Für die Bank oder Gesellschafter kann der handelsrechtliche Gewinn deshalb höher aussehen als der steuerliche. Das ist kein Fehler, sondern die Folge unterschiedlicher Regeln. Je nach Größe der Gesellschaft kommt das Thema latenter Steuern hinzu.',
          'Für Einzelunternehmer ohne Bilanz ist es einfacher. Im Anlagenverzeichnis stehen Kaufdatum, Kosten, normale Abschreibung, Sonderabschreibung und Restwert. Prüfen Sie einmal im Jahr, ob diese Liste vollständig ist. Geräte, die längst verschrottet wurden, sollten nicht mehr auftauchen. Fehlende Güter kosten Sie Abschreibung, die Ihnen zusteht.',
          'Heben Sie Rechnung und Nachweise auch dann auf, wenn das Gut schon fast vollständig abgeschrieben ist. Für die Prüfung der Bindung zählen die ersten beiden Wirtschaftsjahre, und gerade die liegen dann am längsten zurück.',
        ],
        sub: [
          {
            h: 'Was sich ändert, wenn der Betrieb übergeben wird',
            p: [
              'Wird ein Betrieb unentgeltlich übertragen, führt der Nachfolger die Werte in der Regel fort. Damit übernimmt er auch niedrige Buchwerte und noch nicht verbrauchte Abschreibungen. Für ihn ist wichtig zu wissen, dass ein fast vollständig abgeschriebener Maschinenpark kaum noch Aufwand liefert. Bei der Planung des ersten eigenen Jahres sollte das berücksichtigt werden.',
              'Beim Verkauf einzelner Güter oder des gesamten Betriebs führen niedrige Buchwerte zu höheren Gewinnen. Je nach Situation kommen für den Verkauf eines ganzen Betriebs besondere Vergünstigungen in Betracht. Wer in den nächsten Jahren verkaufen möchte, sollte die Sonderabschreibung deshalb nicht isoliert betrachten, sondern zusammen mit dem erwarteten Verkaufspreis. Eine frühe Rechnung zeigt, ob der Zeitvorteil den späteren Effekt aufwiegt.',
              'Auch für die Finanzierung der Nachfolge spielt das eine Rolle, weil Banken Buchwerte und laufenden Aufwand gemeinsam beurteilen.',
              'Rechnen Sie einen solchen Plan lieber ein Jahr zu früh als eines zu spät durch. Dann bleiben noch Möglichkeiten, etwas zu ändern.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Wie hoch ist die Sonderabschreibung nach § 7g EStG?',
        a: 'Für bewegliche Wirtschaftsgüter, die nach dem 31.12.2023 angeschafft oder hergestellt wurden, beträgt sie bis zu 40 % der Anschaffungs- oder Herstellungskosten, verteilt nach Wahl auf das Jahr der Anschaffung und die vier Folgejahre. Vorher lag sie bei 20 %.',
      },
      {
        q: 'Brauche ich einen IAB, um die Sonderabschreibung zu nutzen?',
        a: 'Nein. Die Sonderabschreibung ist unabhängig vom IAB. Sie kann auch ohne vorherigen IAB genutzt werden, sofern Gewinngrenze und Nutzungsvoraussetzungen erfüllt sind.',
      },
      {
        q: 'Gilt die Sonderabschreibung auch für gebrauchte Wirtschaftsgüter?',
        a: 'Ja. Wie der IAB ist auch die Sonderabschreibung für neue und gebrauchte bewegliche Wirtschaftsgüter möglich.',
      },
      {
        q: 'Wird die Sonderabschreibung bei einem Kauf im Dezember gekürzt?',
        a: 'Nein. Die 40 % gelten unabhängig vom Monat des Kaufs. Nur die normale Abschreibung wird im ersten Jahr zeitanteilig berechnet. Das Gut muss aber im alten Jahr tatsächlich angeschafft sein.',
      },
      {
        q: 'Kann ich die Sonderabschreibung auf mehrere Jahre aufteilen?',
        a: 'Ja. Im Jahr der Anschaffung und in den vier folgenden Jahren dürfen Sie die Höhe jedes Jahr frei wählen, bis insgesamt 40 % erreicht sind.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 7a EStG', url: 'https://www.gesetze-im-internet.de/estg/__7a.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'degressive-afa-investitionsbooster',
    path: '/degressive-afa',
    title: 'Degressive AfA 2025 und 2026 für bewegliche Wirtschaftsgüter',
    seoTitle: 'Degressive AfA 2025 & 2026: 30 % Abschreibung mit Beispiel',
    description:
      'Degressive AfA: bis zu 30 % für bewegliche Wirtschaftsgüter, angeschafft vom 1.7.2025 bis 31.12.2027. Mit Beispielrechnung und Kombination mit IAB.',
    teaser: 'Bis Ende 2027 gilt eine degressive Abschreibung von bis zu 30 %. Was das für Ihre IAB-Planung bedeutet.',
    icon: '🚀',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'tiny-house-iab'],
    related: ['investitionsbooster', 'sonderabschreibung-7g', 'bewegliche-wirtschaftsgueter', 'iab-frist'],
    intro:
      'Mit dem steuerlichen Investitionssofortprogramm, oft [Investitionsbooster](/investitionsbooster) genannt, hat der Gesetzgeber 2025 die degressive Abschreibung für bewegliche Wirtschaftsgüter zurückgebracht. Sie gilt befristet bis Ende 2027. Für Unternehmer, die einen IAB gebildet haben, ist das ein zusätzlicher Grund, die Investition gut zu planen.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Bis zu **30 %** vom Restwert, höchstens das Dreifache des linearen Satzes.',
      'Für bewegliche Güter, angeschafft vom **1.7.2025 bis 31.12.2027**.',
      'Der Wechsel zur linearen Abschreibung ist **erlaubt**, der Weg zurück nicht.',
      'Insgesamt wird nicht mehr abgeschrieben, sondern nur **früher**.',
    ],
    sections: [
      {
        h: 'Lineare und degressive Abschreibung',
        p: [
          'Bei der **linearen Abschreibung** werden die Anschaffungskosten gleichmäßig über die betriebsgewöhnliche Nutzungsdauer verteilt. Ein Wirtschaftsgut für 50.000 € mit zehn Jahren Nutzungsdauer wird jedes Jahr mit 5.000 € abgeschrieben.',
          'Bei der **degressiven Abschreibung** wird jedes Jahr ein fester Prozentsatz vom jeweiligen Restbuchwert abgezogen. Dadurch sind die Abschreibungen in den ersten Jahren deutlich höher und sinken danach. Der Gesamtbetrag bleibt gleich, aber der Steuereffekt verlagert sich nach vorne.',
        ],
        sub: [
          {
            h: 'Warum die Methode ein Wahlrecht ist',
            p: [
              'Niemand ist gezwungen, degressiv abzuschreiben. Für jedes neue Gut können Sie gesondert entscheiden. Die Drehmaschine kann degressiv laufen, während der im selben Monat gekaufte Schrank linear abgeschrieben wird. Die Entscheidung fällt mit der Gewinnermittlung des ersten Jahres und sollte daher nicht nebenbei getroffen werden.',
              'Degressiv passt gut zu Gütern, die am Anfang besonders viel Wert verlieren. Ein neues Gerät verliert nach der ersten Nutzung oft deutlich an Wiederverkaufswert. Die hohen ersten Beträge bilden das besser ab als gleichmäßige Raten.',
            ],
          },
        ],
      },
      {
        h: 'Was der Investitions-Booster regelt',
        p: [
          'Für bewegliche Wirtschaftsgüter des Anlagevermögens, die **nach dem 30.6.2025 und vor dem 1.1.2028** angeschafft oder hergestellt werden, darf degressiv abgeschrieben werden. Der Satz beträgt höchstens das Dreifache des linearen Satzes und **maximal 30 %**. Bei einer Nutzungsdauer von zehn Jahren sind das 30 % im ersten Jahr statt 10 %.',
          'Ein späterer Wechsel von der degressiven zur linearen Abschreibung ist zulässig, und zwar dann, wenn die lineare Abschreibung des Restwerts höher ausfällt. Ein Wechsel in die andere Richtung ist nicht möglich.',
          'Für Elektrofahrzeuge sieht das Programm eine eigene Sonderregel mit einer hohen Abschreibung im Anschaffungsjahr vor. Ob diese für Ihr Fahrzeug infrage kommt und wie sie sich mit anderen Abschreibungen verträgt, sollten Sie mit Ihrem Steuerberater klären.',
        ],
        sub: [
          {
            h: 'Wie der höchste Satz ermittelt wird',
            p: [
              'Teilen Sie 100 durch die Nutzungsdauer. Das ist der lineare Satz. Multiplizieren Sie ihn mit drei, und begrenzen Sie das Ergebnis auf 30 %. Bei 15 Jahren sind es 6,67 % linear und damit 20 % degressiv. Bei 13 Jahren sind es rund 23 %. Bei zehn Jahren oder weniger greift immer die Grenze von 30 %.',
              'Innerhalb dieser Höchstgrenze dürfen Sie auch einen niedrigeren Satz wählen. Das wird selten genutzt, kann aber passen, wenn Sie die Wirkung etwas strecken möchten.',
            ],
          },
          {
            h: 'Eine Einschränkung, die oft fehlt',
            p: [
              'Solange degressiv abgeschrieben wird, sind Absetzungen für **außergewöhnliche technische oder wirtschaftliche Abnutzung** nicht zulässig. Wird eine Maschine stark beschädigt, müssten Sie zuerst zur linearen Methode wechseln. Der Wechsel ist möglich, sollte aber mit der Steuerkanzlei abgestimmt werden.',
            ],
          },
        ],
      },
      {
        h: 'Nur bewegliche Wirtschaftsgüter, keine Gebäude',
        p: [
          'Die 30-%-Regel gilt ausschließlich für **bewegliche Wirtschaftsgüter des Anlagevermögens**: Maschinen, Fahrzeuge, PV-Module, Batteriespeicher, mobile Tiny Houses, Container. Für Gebäude und Wohnungsneubau gibt es eine eigene, davon getrennte degressive AfA nach § 7 Abs. 5a EStG mit anderen Sätzen und Voraussetzungen. Um diese geht es hier nicht.',
          'Was als beweglich gilt und wo die Grenze zu Gebäudebestandteilen verläuft, erklärt der Artikel [Bewegliche Wirtschaftsgüter](/ratgeber/bewegliche-wirtschaftsgueter).',
        ],
        sub: [
          {
            h: 'Gebraucht ist kein Ausschluss',
            p: [
              'Das Gesetz verlangt kein neues Gut. Auch eine gebrauchte Maschine kann degressiv abgeschrieben werden, wenn sie im Zeitraum angeschafft wird. Maßgeblich ist dann ihre verbleibende Nutzungsdauer, die oft kürzer ist. Bei wenigen Jahren verliert die degressive Methode ihren Vorteil, weil bereits der lineare Satz hoch ist.',
              'Immaterielle Güter wie Patente oder Lizenzen gehören nicht dazu. Das gilt auch für Güter des Umlaufvermögens. Eine Ware im Regal wird gar nicht abgeschrieben, unabhängig davon, wann sie gekauft wurde.',
            ],
          },
        ],
      },
      {
        h: 'Beispielrechnung: degressive AfA 2026',
        p: [
          'Ein Unternehmer kauft im Januar 2026 PV-Module für **100.000 € netto**, Nutzungsdauer laut AfA-Tabelle 20 Jahre. Linear wären das 5 % bzw. 5.000 € pro Jahr. Degressiv sind höchstens das Dreifache, also **15 %**, zulässig. Die 30-%-Grenze greift erst bei Nutzungsdauern von zehn Jahren und weniger.',
        ],
        list: [
          '2026: 15 % von 100.000 € = **15.000 €** (linear: 5.000 €)',
          '2027: 15 % vom Restwert 85.000 € = **12.750 €**',
          '2028: 15 % vom Restwert 72.250 € = **10.838 €**',
        ],
        after: [
          'In den ersten drei Jahren sind das rund 38.600 € statt 15.000 € Abschreibung. Hat der Unternehmer vorher einen IAB von 50.000 € gebildet, mindern sich die Anschaffungskosten auf 50.000 €, und die Prozentsätze wirken auf diesen Betrag, zusätzlich zur Sonderabschreibung von bis zu 40 %. Bei Anschaffung im Laufe des Jahres wird die AfA im ersten Jahr zeitanteilig gekürzt. Mit eigenen Zahlen rechnen Sie im [AfA-Rechner](/afa-rechner).',
        ],
        sub: [
          {
            h: 'Wann der Wechsel zur linearen Methode sinnvoll ist',
            p: [
              'Würde man immer denselben Prozentsatz vom Restwert nehmen, käme man rechnerisch nie auf null. Deshalb wechselt man, sobald der Restwert geteilt durch die verbleibenden Jahre mehr ergibt als der degressive Betrag. Bei zehn Jahren Nutzungsdauer und 30 % ist das im achten Jahr der Fall.',
              'Viele Buchhaltungsprogramme schlagen den Wechsel automatisch vor. Verlassen Sie sich nicht blind darauf, sondern schauen Sie einmal im Jahr auf den Abschreibungsplan. Dort sehen Sie auch, wann die Abzüge so klein werden, dass sich Ihre Steuerlast spürbar verändert.',
            ],
          },
        ],
      },
      {
        h: 'Linear und degressiv im Vergleich über zehn Jahre',
        p: [
          'Am deutlichsten wird der Unterschied an einem kompletten Verlauf. Das Beispiel zeigt ein Gut für **60.000 € netto**, gekauft im Januar 2027, mit zehn Jahren Nutzungsdauer. Degressiv sind 30 % möglich, mit einem Wechsel zur linearen Methode im achten Jahr.',
        ],
        table: {
          head: ['Jahr', 'Linear', 'Degressiv', 'Restwert degressiv'],
          rows: [
            ['2027', '6.000 €', '18.000 €', '42.000 €'],
            ['2028', '6.000 €', '12.600 €', '29.400 €'],
            ['2029', '6.000 €', '8.820 €', '20.580 €'],
            ['2030', '6.000 €', '6.174 €', '14.406 €'],
            ['2031', '6.000 €', '4.322 €', '10.084 €'],
            ['2032', '6.000 €', '3.025 €', '7.059 €'],
            ['2033', '6.000 €', '2.118 €', '4.941 €'],
            ['2034 bis 2036', 'je 6.000 €', 'je 1.647 €', '0 €'],
          ],
          note: 'Ohne IAB und Sonderabschreibung, auf volle Euro gerundet. Eigene Berechnung.',
        },
        after: [
          'In den ersten drei Jahren werden degressiv 39.420 € abgezogen, linear nur 18.000 €. Ab dem fünften Jahr dreht sich das Verhältnis um. Am Ende stehen in beiden Spalten 60.000 €.',
          'Bei einem gleichbleibenden Steuersatz von 42 % wandern in den ersten drei Jahren rund 9.000 € Steuern in die Zukunft. Legen Sie diesen Betrag zurück oder verwenden Sie ihn für Tilgung und neue Geräte. Wer ihn einfach mit ausgibt, wird ab dem fünften Jahr von einer höheren Steuerlast überrascht.',
          'Interessant ist auch der Vergleich nach Nutzungsdauer. Bei fünf Jahren beträgt die Abschreibung im ersten Jahr 18.000 statt 12.000 €. Der Vorsprung ist also kleiner. Bei 15 Jahren sind es 12.000 statt 4.000 €, das Dreifache. Je langlebiger ein Gut ist, desto mehr bewirkt die Methode.',
        ],
      },
      {
        h: 'Kombination mit IAB und Sonderabschreibung',
        p: [
          'Die drei Instrumente greifen nacheinander. Vor der Investition mindert der IAB den Gewinn um bis zu 50 % der geplanten Kosten. Bei der Anschaffung werden die Anschaffungskosten entsprechend gekürzt. Auf die gekürzten Kosten wirken dann die [Sonderabschreibung von bis zu 40 %](/sonderabschreibung-7g) und die reguläre Abschreibung, die bis Ende 2027 degressiv erfolgen kann.',
          'Für ein Wirtschaftsgut mit längerer Nutzungsdauer bedeutet das: Ein sehr großer Teil der Anschaffungskosten kann innerhalb der ersten Jahre steuerlich geltend gemacht werden. Das verbessert die Liquidität, ändert aber nichts daran, dass die Investition sich auch wirtschaftlich tragen sollte.',
        ],
        sub: [
          {
            h: 'Wie stark die drei Instrumente zusammen wirken',
            p: [
              'Ein Gut für 60.000 € netto wird im Januar 2027 gekauft. Vorher wurde ein IAB von 30.000 € abgezogen. Nach der Kürzung bleiben 30.000 €. Davon sind 12.000 € Sonderabschreibung und 9.000 € degressive Abschreibung möglich. Im Kaufjahr werden also 21.000 € abgezogen, und zusammen mit dem IAB sind bereits **51.000 € von 60.000 €** steuerlich verbraucht.',
              'Für die folgenden neun Jahre bleiben nur noch 9.000 €. Im Jahr 2028 sind es 2.700 €, im Jahr 2029 noch 1.890 €. Wer diese Kombination wählt, braucht einen guten Grund, zum Beispiel ein außergewöhnlich hohes Einkommen. Sonst fehlt der Aufwand später genau dann, wenn der Betrieb gewachsen ist.',
            ],
          },
        ],
      },
      {
        h: 'Warum der Zeitpunkt jetzt wichtig ist',
        p: [
          'Die degressive Abschreibung ist an das **Anschaffungsdatum** gebunden. Wer erst 2028 anschafft, kann sie nach aktuellem Stand nicht mehr nutzen. Gleichzeitig läuft für viele Unternehmer die Frist eines IAB ab, der in den Jahren 2023 oder 2024 gebildet wurde. Für einen IAB aus 2024 endet die Frist am 31.12.2027, also genau mit dem Ende der degressiven Abschreibung.',
          'Wer seine Investition sauber plant, kann beide Fristen gleichzeitig nutzen. Lieferzeiten spielen dabei eine große Rolle: Maßgeblich ist der Übergang des wirtschaftlichen Eigentums, nicht die Bestellung. Unsere [Checkliste für die Investition vor dem Jahresende](/ratgeber/iab-checkliste-jahresende) hilft bei der Planung. Die Fristen aller IAB-Jahrgänge finden Sie im Ratgeber [IAB-Frist](/ratgeber/iab-frist).',
        ],
        sub: [
          {
            h: 'Kauf im Januar oder im Dezember?',
            p: [
              'Im ersten Jahr zählt nur der Anteil der Monate ab der Anschaffung. Bei einem Kauf im Juli sind es sechs Zwölftel. Aus 18.000 € werden dann 9.000 €. Der Rest geht nicht verloren, sondern bleibt im Restwert und wird später abgeschrieben. Im Beispiel folgen im zweiten Jahr 15.300 € statt 12.600 €.',
              'Wer im Dezember kauft, bekommt für das alte Jahr nur ein Zwölftel. Die Sonderabschreibung kennt diese Kürzung nicht. Kurz vor Silvester ist sie deshalb das wirkungsvollere Instrument.',
            ],
          },
        ],
      },
      {
        h: 'Für welche Wirtschaftsgüter das besonders relevant ist',
        p: [
          'Je länger die Nutzungsdauer, desto stärker wirkt die degressive Abschreibung. Für [PV-Module](/photovoltaik-iab) oder [Ladeinfrastruktur](/ladeinfrastruktur-iab) mit langen Nutzungsdauern ist der Vorzieheffekt deutlich. Bei Wirtschaftsgütern mit kurzer Nutzungsdauer ist der lineare Satz bereits hoch, sodass die degressive Variante kaum einen Unterschied macht oder gar nicht greift, weil die 30-%-Grenze erreicht ist.',
          'Die passende Kategorie für Ihr Budget finden Sie im [IAB-Rechner](/iab-rechner).',
          'Das gilt auch für Güter, die sich im Alltag schnell abnutzen. Nur wenn die amtliche Nutzungsdauer sehr kurz ist, lohnt die zusätzliche Rechenarbeit kaum.',
        ],
        sub: [
          {
            h: 'Für wen die lineare Methode besser bleibt',
            p: [
              'Junge Betriebe mit kleinen Gewinnen profitieren oft mehr von gleichmäßigen Beträgen. Bei ihnen trifft der hohe Aufwand am Anfang auf niedrige Steuersätze. Das gilt auch, wenn Sie einen Kredit beantragen und einen stabilen Gewinn zeigen möchten. Wer dagegen gerade gut verdient und in einigen Jahren kürzertritt, ist mit der degressiven Methode häufig besser bedient.',
            ],
          },
        ],
      },
      {
        h: 'Häufige Fehler bei der degressiven AfA',
        p: [
          '**Vom Kaufpreis statt vom Restwert gerechnet.** Ab dem zweiten Jahr zählt nur noch, was in den Büchern steht. Dreimal 30 % vom Kaufpreis wären 90 %, tatsächlich sind es nach drei Jahren 65,7 %.',
          '**Bestellung und Lieferung verwechselt.** Eine Bestellung im Dezember 2027 reicht nicht aus, wenn die Maschine erst im Februar 2028 kommt.',
          '**Die Nutzungsdauer geschätzt.** Grundlage sind in der Regel die amtlichen AfA-Tabellen. Eine kürzere Dauer ist möglich, muss aber begründet werden. Was dort für typische Güter steht, finden Sie beim [AfA-Rechner](/afa-rechner).',
          '**Den Restwert mit dem Marktwert gleichgesetzt.** Ein Buchwert von 10.000 € bedeutet nicht, dass das Gerät auch nur so viel wert ist. Beim Verkauf zu einem höheren Preis entsteht ein steuerpflichtiger Gewinn.',
          '**Für Gebäude angewendet.** Auch ein fest eingebautes Hallentor kann Gebäudeteil sein. Betriebsvorrichtungen gelten dagegen als beweglich. Die Grenze verläuft manchmal mitten durch eine Rechnung, deshalb sollten die Positionen getrennt ausgewiesen sein.',
          '**Nur das erste Jahr betrachtet.** Der Vorteil ist eine Verschiebung. Eine gute Planung endet nicht im Kaufjahr, sondern reicht mindestens fünf Jahre weiter.',
          '**Den Wechsel vergessen.** Wer nie zur linearen Methode übergeht, zieht in den letzten Jahren unnötig wenig ab. Legen Sie das Wechseljahr schon beim Kauf fest und vermerken Sie es im Anlagenverzeichnis.',
          '**Verschiedene Güter in einen Topf geworfen.** Jede Anlage hat ihre eigene Nutzungsdauer und damit ihren eigenen Höchstsatz. Ein gemeinsamer Prozentsatz für eine ganze Rechnung ist nur richtig, wenn alle Positionen zusammen ein einziges Wirtschaftsgut bilden. Bitten Sie den Lieferanten um eine klare Aufteilung. Das erleichtert später auch den Verkauf einzelner Geräte.',
        ],
      },
      {
        h: 'Ein Fahrplan bis Ende 2027',
        p: [
          'Listen Sie Ersatzbeschaffungen auf, die in den nächsten drei Jahren ohnehin anstehen. Markieren Sie Güter mit langer Nutzungsdauer. Sie profitieren am stärksten und sollten, wenn es wirtschaftlich passt, noch im begünstigten Zeitraum geliefert werden.',
          'Vergleichen Sie dann Lieferzeiten. Für Anlagen mit sechs Monaten Vorlauf ist der Sommer 2027 praktisch die letzte Gelegenheit für eine entspannte Bestellung. Kurz vor dem Ende solcher Programme steigen erfahrungsgemäß Nachfrage und Wartezeiten. Ein überhöhter Preis kann den Zinsvorteil schnell aufzehren.',
          'Prüfen Sie zuletzt die Reihenfolge: Ist ein IAB offen, der verwendet werden muss? Reicht das Geld für den gesamten Kaufpreis und die Umsatzsteuer? Und ist der Gewinn hoch genug, damit sich ein großer Abzug überhaupt auswirkt? Wenn Sie dreimal mit Ja antworten, ist die degressive Abschreibung ein willkommenes Extra. Ein Grund, etwas Unnötiges zu kaufen, ist sie nicht.',
        ],
        sub: [
          {
            h: 'Ein Beispiel für den Vergleich zweier Termine',
            p: [
              'Ein Betrieb könnte eine Anlage für 60.000 € im Dezember 2026 oder im Januar 2027 erhalten. Im Dezember sind im alten Jahr nur 1.500 € degressive Abschreibung möglich, weil ein Zwölftel zählt. Im Januar sind es 18.000 €, allerdings für 2027.',
              'Soll der Gewinn 2026 gesenkt werden, hilft die degressive Methode allein kaum. Zusammen mit der Sonderabschreibung von 24.000 € kann der Dezember trotzdem attraktiv sein. Ist 2027 das bessere Jahr, spricht mehr für den Januar. Außerdem spielt die Gewinngrenze der Sonderabschreibung hinein, die immer auf das Vorjahr schaut.',
              'Dieses Beispiel zeigt, warum man nicht einzelne Vorschriften für sich allein betrachten sollte. Erst zusammen mit dem erwarteten Gewinn ergibt sich der richtige Termin. Fragen Sie den Lieferanten deshalb früh, ob er beide Termine anbieten kann. Ein flexibler Liefertermin kostet meist nichts, wenn er von Anfang an vereinbart wird.',
            ],
          },
          {
            h: 'Was nach 2027 gelten könnte',
            p: [
              'Ob die Regel verlängert wird, lässt sich heute nicht verlässlich sagen. Degressive Abschreibungen wurden in der Vergangenheit mehrfach eingeführt, ausgesetzt und wieder erlaubt. Für Ihre Planung zählt nur, was im Gesetz steht. Wer wegen einer möglichen Verlängerung wartet, sollte das Gerät auch mit linearer Abschreibung kaufen wollen.',
              'Güter, die rechtzeitig angeschafft wurden, können weiter degressiv abgeschrieben werden. Das Enddatum betrifft die Anschaffung und nicht die Dauer der Abschreibung. Eine Maschine aus dem Jahr 2027 darf also auch 2030 noch mit dem gewählten Satz vom Restwert laufen.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Bis wann gilt die degressive AfA von 30 %?',
        a: 'Nach aktuellem Stand für bewegliche Wirtschaftsgüter, die nach dem 30.6.2025 und vor dem 1.1.2028 angeschafft oder hergestellt werden. Maßgeblich ist das Anschaffungsdatum, also der Übergang des wirtschaftlichen Eigentums.',
      },
      {
        q: 'Kann ich degressive AfA und Sonderabschreibung nach § 7g kombinieren?',
        a: 'Ja. Die Sonderabschreibung nach § 7g Abs. 5 EStG kann neben der linearen und neben der degressiven Abschreibung in Anspruch genommen werden. Wie sich die Kombination in Ihrem Fall auswirkt, sollten Sie mit Ihrem Steuerberater durchrechnen.',
      },
      {
        q: 'Darf ich von der degressiven zur linearen AfA wechseln?',
        a: 'Ja, der Wechsel ist erlaubt. Dann wird der Restwert gleichmäßig auf die verbleibende Nutzungsdauer verteilt. Ein Wechsel von linear zu degressiv ist nicht möglich.',
      },
      {
        q: 'Gilt die degressive AfA auch für gebrauchte Güter?',
        a: 'Ja, das Gesetz setzt kein neues Wirtschaftsgut voraus. Maßgeblich sind die Anschaffung im begünstigten Zeitraum und die verbleibende Nutzungsdauer.',
      },
    ],
    sources: [
      { label: '§ 7 Abs. 2 EStG', url: 'https://www.gesetze-im-internet.de/estg/__7.html' },
      { label: '§ 7a EStG', url: 'https://www.gesetze-im-internet.de/estg/__7a.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    // Cluster „investitionsbooster“: investitionsbooster 1.000 · 2025/2026 · gesetz · e-auto · abschreibung.
    // The law as a whole; the AfA mechanics live in /degressive-afa (link there, don't repeat the maths).
    slug: 'investitionsbooster',
    path: '/investitionsbooster',
    title: 'Investitionsbooster: Was das Investitionssofortprogramm regelt',
    seoTitle: 'Investitionsbooster 2025/2026: Was das Gesetz regelt',
    description:
      'Investitionsbooster: 30 % degressive AfA bis 2027, 75 % Abschreibung für E-Autos, sinkende Körperschaftsteuer ab 2028. Regeln, Fristen und Folgen für den IAB.',
    teaser: 'Degressive AfA, E-Auto-Abschreibung, niedrigere Körperschaftsteuer: das Investitionssofortprogramm im Überblick.',
    icon: '🚀',
    categories: ['ladeinfrastruktur-iab', 'photovoltaik-iab', 'batteriespeicher-iab'],
    related: ['degressive-afa-investitionsbooster', 'sonderabschreibung-7g', '7g-estg', 'iab-checkliste-jahresende'],
    intro:
      'Der **Investitionsbooster** ist das „Gesetz für ein steuerliches Investitionssofortprogramm“, das Bundestag und Bundesrat im Sommer 2025 beschlossen haben. Er bringt eine **degressive Abschreibung von bis zu 30 %** für bewegliche Wirtschaftsgüter, die vom 1.7.2025 bis 31.12.2027 angeschafft werden, eine **besondere Abschreibung von 75 %** im ersten Jahr für Elektrofahrzeuge und eine schrittweise **Senkung der Körperschaftsteuer** ab 2028. Für Unternehmer mit einem auslaufenden IAB fällt das Zeitfenster genau in die Investitionsfrist.',
    updated: 'Dezember 2026',
    keyFacts: [
      '**Degressive AfA** bis 30 % für bewegliche Güter, angeschafft vom 1.7.2025 bis 31.12.2027.',
      '**75 %** im ersten Jahr für neu angeschaffte E-Fahrzeuge im Betriebsvermögen, ohne zusätzliche Sonderabschreibung.',
      'Die **Körperschaftsteuer** sinkt von 2028 bis 2032 schrittweise auf 10 %.',
      'Am **IAB** selbst ändert das Gesetz nichts.',
    ],
    sections: [
      {
        h: 'Was ist der Investitionsbooster?',
        p: [
          'Mit dem Begriff ist das Investitionssofortprogramm der Bundesregierung gemeint. Der Bundestag hat es am 26.6.2025 beschlossen, der Bundesrat hat am 11.7.2025 zugestimmt. Ziel ist, dass Unternehmen Investitionen vorziehen: Wer bis Ende 2027 investiert, kann einen größeren Teil der Kosten früher steuerlich geltend machen.',
        ],
        list: [
          '**Degressive AfA:** bis zu 30 % für bewegliche Wirtschaftsgüter, Anschaffung 1.7.2025 bis 31.12.2027',
          '**E-Fahrzeuge:** 75 % Abschreibung im Anschaffungsjahr, Anschaffung 1.7.2025 bis 31.12.2027',
          '**Dienstwagen:** 0,25-%-Regel für E-Autos bis 100.000 € Bruttolistenpreis (vorher 70.000 €)',
          '**Körperschaftsteuer:** ab 2028 jährlich 1 Prozentpunkt niedriger, von 15 % auf 10 % im Jahr 2032',
          '**Forschungszulage:** höhere Bemessungsgrundlage ab 2026',
        ],
        sub: [
          {
            h: 'Was der Booster nicht ist',
            p: [
              'Es handelt sich nicht um einen Zuschuss. Niemand überweist Ihnen Geld, weil Sie eine Maschine kaufen. Der Staat lässt Sie einen größeren Teil der Kosten früher abziehen. Dadurch zahlen Sie zunächst weniger Steuern und später entsprechend mehr. Nur die Senkung der Körperschaftsteuer ist eine dauerhafte Entlastung.',
              'Einen Antrag brauchen Sie für die Abschreibungen nicht. Sie werden in der Gewinnermittlung und Steuererklärung berücksichtigt. Auch eine bestimmte Branche ist nicht vorgeschrieben. Der Handwerksbetrieb kann die Regeln ebenso nutzen wie eine Arztpraxis oder ein Hofladen.',
              'Anders als beim IAB und bei der Sonderabschreibung nach § 7g gibt es für die degressive Abschreibung **keine Gewinngrenze**. Ein großes Unternehmen mit mehreren Millionen Euro Gewinn darf sie genauso nutzen wie ein kleines Büro.',
            ],
          },
        ],
      },
      {
        h: 'Alle Regelungen mit Fristen im Überblick',
        p: [
          'Das Programm besteht aus mehreren Bausteinen, die unterschiedlich lange gelten. Die Tabelle zeigt, welcher Baustein für welchen Betrieb gedacht ist.',
        ],
        table: {
          head: ['Baustein', 'Für wen', 'Zeitraum', 'Dauerhaft oder verschoben'],
          rows: [
            ['Degressive AfA bis 30 %', 'Alle Betriebe', 'Anschaffung 1.7.2025 bis 31.12.2027', 'Verschoben'],
            ['75 % für E-Fahrzeuge', 'Alle Betriebe', 'Anschaffung 1.7.2025 bis 31.12.2027', 'Verschoben'],
            ['Listenpreisgrenze 100.000 €', 'E-Dienstwagen', 'Anschaffung ab 1.7.2025', 'Dauerhaft je Fahrzeug'],
            ['Senkung der Körperschaftsteuer', 'Kapitalgesellschaften', '2028 bis 2032 in fünf Schritten', 'Dauerhaft'],
            ['Niedrigerer Thesaurierungssatz', 'Personenunternehmen', 'Ab 2028 in Stufen', 'Nur bei nicht entnommenen Gewinnen'],
            ['Höhere Forschungszulage', 'Forschende Unternehmen', 'Ab 2026', 'Dauerhaft'],
          ],
          note: 'Vereinfachte Übersicht nach dem Gesetz vom Juli 2025.',
        },
        after: [
          'Für die meisten kleinen Betriebe sind die ersten beiden Zeilen entscheidend. Sie hängen am Datum der Anschaffung. Bestellen können Sie früher, geliefert werden muss rechtzeitig. Bei Anlagen, die erst montiert und abgenommen werden, zählt grundsätzlich der Zeitpunkt, an dem sie betriebsbereit übergeben sind.',
          'Die Forschungszulage wird häufig übersehen, weil viele dabei an Labore denken. Auch ein Softwarehaus oder ein Maschinenbauer kann förderfähige Entwicklungsarbeit leisten. Sie wird in einem eigenen Verfahren beantragt und kann sogar ausgezahlt werden, wenn keine Steuer anfällt.',
        ],
      },
      {
        h: 'Degressive Abschreibung von 30 %',
        p: [
          'Das Kernstück: Für **bewegliche Wirtschaftsgüter des Anlagevermögens**, die nach dem 30.6.2025 und vor dem 1.1.2028 angeschafft oder hergestellt werden, darf degressiv abgeschrieben werden, mit dem **Dreifachen des linearen Satzes, höchstens 30 %**. Die Abschreibung ist dadurch in den ersten Jahren deutlich höher. Gebäude sind ausgenommen.',
          'Wie sich das rechnet, mit Tabelle und Beispiel für PV-Module, zeigt der Artikel [Degressive Abschreibung 2025 und 2026](/degressive-afa).',
        ],
        sub: [
          {
            h: 'Wer davon am meisten hat',
            p: [
              'Besonders wirkungsvoll ist die Methode bei Gütern mit langer Nutzungsdauer und bei Betrieben mit hohen Gewinnen. Wer ein Gerät mit einer Nutzungsdauer von drei Jahren kauft, schreibt linear bereits 33 % pro Jahr ab. Die degressive Methode bringt dann gar keinen Vorteil, weil sie bei 30 % gedeckelt ist.',
              'Auch die Liquidität ist ein Argument. In den ersten Jahren nach einer Investition drücken Kreditraten am stärksten. Eine niedrigere Steuer in derselben Zeit verschafft Luft. Wenn der Kredit getilgt ist, lässt sich die höhere Steuer leichter tragen.',
            ],
          },
        ],
      },
      {
        h: 'Investitionsbooster für E-Autos',
        p: [
          'Für **rein elektrische Fahrzeuge** im Anlagevermögen gibt es eine eigene Abschreibung (§ 7 Abs. 2a EStG): **75 % im Jahr der Anschaffung**, danach fallende Sätze von 10 %, 5 %, 5 %, 3 % und 2 %. Damit ist der größte Teil der Kosten im ersten Jahr abgeschrieben. Sie gilt für Anschaffungen vom 1.7.2025 bis 31.12.2027.',
          'Zusätzlich gilt für privat genutzte Dienstwagen die günstige **0,25-%-Regel** jetzt bis zu einem Bruttolistenpreis von 100.000 €. Wichtig ist eine Einschränkung: Die 75 % gibt es nur, wenn für das Fahrzeug **keine Sonderabschreibung** genommen wird, also auch keine nach § 7g Abs. 5 EStG. Was beim IAB für Firmenwagen gilt, steht unter [IAB für den Pkw](/iab-pkw).',
        ],
        sub: [
          {
            h: 'Ein Rechenbeispiel für einen E-Transporter',
            p: [
              'Ein Betrieb kauft im Oktober 2026 einen elektrischen Transporter für 50.000 € netto. Im Jahr 2026 darf er 75 %, also **37.500 €**, abziehen. Eine Kürzung nach Monaten gibt es dabei nicht. 2027 folgen 5.000 €, 2028 und 2029 jeweils 2.500 €, 2030 noch 1.500 € und 2031 die letzten 1.000 €. Zusammen sind es 50.000 €.',
              'Bei einem Steuersatz von 42 % sinkt die Steuer 2026 um 15.750 €. Wird das Fahrzeug drei Jahre später für 22.000 € verkauft, steht es nur noch mit wenigen tausend Euro in den Büchern. Der Unterschied ist steuerpflichtiger Gewinn. Wer Fahrzeuge schnell wechselt, sollte das einplanen.',
            ],
          },
          {
            h: 'Wann IAB oder Sonderabschreibung die bessere Wahl sind',
            p: [
              'Die 75 % und eine Sonderabschreibung schließen sich für dasselbe Fahrzeug aus. Ein zuvor gebildeter IAB ist keine Sonderabschreibung. Wie die Kürzung der Anschaffungskosten mit der 75-%-Regel zusammenspielt, sollten Sie für Ihren Fall prüfen lassen. Dazu kommt die strenge Nutzungsgrenze: Für den IAB muss das Fahrzeug zu mindestens 90 % betrieblich fahren. Für die 75-%-Regel genügt es, dass es zum Anlagevermögen gehört.',
              'Für einen gemischt genutzten Wagen ist die Regel des Boosters daher oft der einfachere Weg. Die private Nutzung wird über die 0,25-%-Regel oder ein Fahrtenbuch versteuert.',
            ],
          },
        ],
      },
      {
        h: 'Niedrigere Körperschaftsteuer ab 2028',
        p: ['Für Kapitalgesellschaften wie die GmbH sinkt der Körperschaftsteuersatz in fünf Schritten:'],
        list: ['**2028:** 14 %', '**2029:** 13 %', '**2030:** 12 %', '**2031:** 11 %', '**ab 2032:** 10 %'],
        after: [
          'Für eine GmbH heißt das: Abschreibungen, die heute anfallen, mindern den Gewinn noch zum alten Satz von 15 %. Wer Aufwand **vorzieht**, also jetzt investiert und degressiv abschreibt, spart damit eher mehr als später. Für Personenunternehmen sinkt im gleichen Zeitraum der Steuersatz auf nicht entnommene Gewinne (Thesaurierung nach § 34a EStG).',
        ],
        sub: [
          {
            h: 'Was ein vorgezogener Abzug in der GmbH dauerhaft bringt',
            p: [
              'Verschiebt eine GmbH 100.000 € Gewinn aus 2026 in das Jahr 2030, fällt darauf statt 15 % nur noch 12 % Körperschaftsteuer an. Mit Solidaritätszuschlag bleiben rund **3.165 €** dauerhaft in der Gesellschaft. Die Gewerbesteuer verändert sich durch den Booster nicht.',
              'Das ist ein echter, aber überschaubarer Vorteil. Er rechtfertigt es, die Reihenfolge ohnehin geplanter Investitionen zu überdenken. Er rechtfertigt nicht, eine Anlage zu kaufen, die niemand braucht.',
              'Für Einzelunternehmer und Personengesellschaften ändert sich der persönliche Tarif durch das Programm nicht. Nur der besondere Satz für nicht entnommene Gewinne sinkt schrittweise. Wer die meisten Gewinne privat verbraucht, hat davon wenig. Wie die Rechtsform insgesamt wirkt, steht im Artikel zu [GmbH, Freiberuflern und Einzelunternehmern](/ratgeber/iab-rechtsform-gmbh-freiberufler).',
            ],
          },
        ],
      },
      {
        h: 'Investitionsbooster und Investitionsabzugsbetrag',
        p: [
          'Der Investitionsbooster ändert § 7g EStG nicht, er kommt **zusätzlich** hinzu. Die drei Instrumente greifen nacheinander: Der [Investitionsabzugsbetrag](/investitionsabzugsbetrag) mindert den Gewinn vor der Investition um bis zu 50 %. Bei der Anschaffung werden die Kosten gekürzt, und auf den Rest wirken die [Sonderabschreibung von bis zu 40 %](/sonderabschreibung-7g) und die degressive AfA von bis zu 30 %.',
          'Besonders interessant ist das für IAB aus **2024**: Deren Frist endet am 31.12.2027, genau wie die degressive AfA. Wer in diesem Zeitraum investiert, nutzt beides. Bei einem IAB aus **2023** endet die Frist schon am 31.12.2026. Welche Investitionen sich dafür eignen, zeigt der [IAB-Rechner](/iab-rechner).',
        ],
        sub: [
          {
            h: 'Der IAB 2024 und das Zeitfenster',
            p: [
              'Wer 2024 einen IAB von 40.000 € abgezogen hat, muss für die volle Verwendung bis Ende 2027 mindestens 80.000 € investieren. In dieser Zeit ist auch die degressive Abschreibung möglich. Nach der Kürzung verbleiben 40.000 €, von denen im ersten vollen Jahr bis zu 16.000 € Sonderabschreibung und 12.000 € degressive Abschreibung abgezogen werden können.',
              'Auch für neue Abzüge lohnt ein Blick auf den Kalender. Ein IAB für 2026 läuft bis Ende 2029. Wer die degressive Methode nutzen will, muss nach heutigem Stand aber schon bis Ende 2027 kaufen. Die längere Frist des IAB hilft dabei nicht.',
            ],
          },
        ],
      },
      {
        h: 'Beispiel: Was der Investitionsbooster bringt',
        p: [
          'Ein Betrieb kauft im Januar 2026 eine Ladeinfrastruktur für 60.000 € netto mit zehn Jahren Nutzungsdauer. Linear wären das 6.000 € Abschreibung pro Jahr. Mit dem Investitionsbooster sind im ersten Jahr **30 % = 18.000 €** möglich, im zweiten 30 % vom Restwert 42.000 € = **12.600 €**. In zwei Jahren sind das 30.600 € statt 12.000 €.',
          'Hatte der Betrieb vorher einen IAB von 30.000 € gebildet, laufen die Abschreibungen von 30.000 €. Zusätzlich kann er bis zu 40 % davon als Sonderabschreibung nutzen. Das Beispiel ist vereinfacht und ersetzt keine Berechnung für Ihren Fall.',
          'Wird dieselbe Anlage erst im Juli geliefert, halbiert sich der erste degressive Betrag auf 9.000 €. Das Jahr des Kaufs bleibt gleich, die Wirkung nicht. Wenn Sie flexibel sind, vergleichen Sie eine Lieferung im Dezember mit einer im Januar. Im Januar beginnt die volle Jahresabschreibung, dafür kommt sie steuerlich ein Jahr später an.',
        ],
        sub: [
          {
            h: 'Was der Betrieb daraus macht',
            p: [
              'Angenommen, der Betrieb zahlt 42 % Steuern auf zusätzlichen Gewinn. Dann verschieben die höheren Abzüge in den ersten zwei Jahren rund 7.800 € Steuern. Er kann damit einen Teil des Kredits tilgen. Bei 5 % Zinsen und vier Jahren Vorsprung entspricht das einem Zinsvorteil von ungefähr 1.500 €. Der Booster ist also hilfreich, aber er macht aus einer mittelmäßigen Ladesäule keinen Goldesel.',
            ],
          },
        ],
      },
      {
        h: 'Typische Missverständnisse',
        p: [
          '**„Der Booster gilt für jede Investition.“** Grundstücke, Gebäude, Lizenzen und Beteiligungen sind bei der 30-%-Regel außen vor.',
          '**„Ich bekomme 30 % zurück.“** Die 30 % sind ein Abzug vom Gewinn und keine Erstattung. Bei 42 % Steuersatz sind es im ersten Jahr 12,6 % des Kaufpreises, und auch diese werden über die Jahre ausgeglichen.',
          '**„Ich kann alle Vergünstigungen stapeln.“** Degressive Abschreibung und § 7g-Sonderabschreibung lassen sich verbinden. Die 75-%-Regel für E-Fahrzeuge lässt sich nicht mit einer Sonderabschreibung verbinden.',
          '**„Bis 2027 ist noch viel Zeit.“** Für Geräte aus dem Lager stimmt das. Für große Anlagen mit Genehmigung, Fundament und Netzanschluss kann die Planung bereits jetzt knapp sein.',
          '**„Ohne Kauf verliere ich Geld.“** Wer nicht investiert, verliert keine Steuervorteile, die er bereits hatte. Er nutzt lediglich eine Möglichkeit nicht. Nur ein offener IAB muss tatsächlich verwendet oder aufgelöst werden.',
          '**„Das Rechnungsdatum entscheidet.“** Maßgeblich ist die Anschaffung. Eine Rechnung vom Dezember 2027 hilft nicht, wenn die Maschine erst im Frühjahr kommt. Umgekehrt kann eine rechtzeitige Lieferung genügen, auch wenn die Rechnung etwas später eintrifft.',
          '**„Für gebrauchte Geräte gilt das nicht.“** Die degressive Abschreibung setzt kein neues Gut voraus. Gerade bei langen Lieferzeiten kann eine gebrauchte Maschine deshalb eine gute Möglichkeit sein. Achten Sie auf den Zustand und eine realistische restliche Nutzungsdauer.',
          '**„Der Booster ersetzt eine Finanzierung.“** Er senkt die Steuer, bezahlt aber keine Rechnung. Ohne tragfähigen Kredit oder Eigenkapital bleibt der Plan unvollständig.',
        ],
      },
      {
        h: 'Wie Sie Ihre Planung angehen',
        p: [
          'Starten Sie mit dem Bedarf der nächsten drei Jahre. Trennen Sie, was der Betrieb braucht, von dem, was nur angenehm wäre. Holen Sie für die wichtigen Anschaffungen Preise und Lieferzeiten ein.',
          'Schätzen Sie anschließend die Gewinne für 2026, 2027 und 2028. Fallen hohe Gewinne und geplante Käufe zusammen, ist der Booster besonders nützlich. Sind die Gewinne niedrig, kann eine lineare Abschreibung klüger sein.',
          'Prüfen Sie offene IAB mit ihrem Fristende. Sie haben Vorrang, weil bei ihnen eine Nachzahlung droht. Eine einfache Übersicht über alle Jahrgänge bietet der Ratgeber [IAB-Frist](/ratgeber/iab-frist).',
          'Besprechen Sie schließlich zwei Varianten mit Ihrer Steuerkanzlei: eine mit schnellen Abzügen und eine mit gleichmäßigen. Der Unterschied über fünf Jahre ist meist kleiner, als die Werbung vermuten lässt. Aber er hilft, den richtigen Monat für die Bestellung zu finden.',
        ],
        sub: [
          {
            h: 'Finanzierung und Booster gemeinsam denken',
            p: [
              'Eine schnellere Abschreibung ändert nichts daran, dass der Kaufpreis bezahlt werden muss. Legen Sie Kreditraten, Steuerentlastung und Einnahmen aus der Investition nebeneinander. Die Steuerentlastung kommt oft erst mit dem Bescheid oder nach einer Anpassung der Vorauszahlungen. Die erste Rate wird früher fällig.',
              'Vereinbaren Sie nach Möglichkeit Sondertilgungen. So können Sie eine Steuererstattung direkt zur Entschuldung verwenden. Das macht spätere Jahre leichter, in denen die Abschreibung niedriger ist. Prüfen Sie auch, ob für Ihre Investition zinsgünstige Förderkredite in Frage kommen. Der Antrag muss in vielen Programmen vor dem Beginn des Vorhabens gestellt werden.',
            ],
          },
        ],
      },
      {
        h: 'Drei Betriebe, drei Entscheidungen',
        p: [
          '**Die Zahnärztin** hat stabile, hohe Einkünfte und braucht 2027 ein neues Röntgengerät. Sie nutzt die degressive Abschreibung, weil ihr Steuersatz auch in Zukunft hoch bleibt und sie zugleich einen Kredit aufnimmt. Der Vorteil liegt bei ihr vor allem in der Liquidität. Für den ebenfalls benötigten Wagen prüft sie ein Elektrofahrzeug mit der 75-%-Regel.',
          '**Der junge Softwareentwickler** hat im zweiten Jahr 35.000 € Gewinn. Er kauft Möbel für 10.000 €. Eine degressive Abschreibung ist erlaubt, aber sein Steuersatz wird in den nächsten Jahren vermutlich steigen. Er schreibt linear ab und hebt sich die Beträge auf.',
          '**Die Metallbau-GmbH** hat noch einen IAB aus 2024 offen und plant eine Schneidanlage. Sie kann IAB, Sonderabschreibung und degressive Abschreibung verbinden, sofern die Gewinngrenzen eingehalten sind. Weil der Körperschaftsteuersatz ab 2028 sinkt, sind Abzüge vor diesem Zeitpunkt etwas mehr wert. Wichtigster Punkt ist hier die Lieferzeit. Die Bestellung muss so früh erfolgen, dass die Anlage sicher bis Ende 2027 in Betrieb geht.',
          'Die Beispiele sind vereinfacht und ausgedacht. Sie zeigen, dass dieselbe Regel zu unterschiedlichen Entscheidungen führt. Nicht das Gesetz gibt den Ausschlag, sondern Ihr Gewinn, Ihr Bedarf und Ihre Finanzierung. Für eine erste Rechnung mit eigenen Werten eignet sich der [AfA-Rechner](/afa-rechner).',
        ],
      },
    ],
    faq: [
      {
        q: 'Was ist der Investitionsbooster?',
        a: 'So wird das Gesetz für ein steuerliches Investitionssofortprogramm genannt, das im Juli 2025 beschlossen wurde. Es bringt eine degressive Abschreibung von bis zu 30 % für bewegliche Wirtschaftsgüter (Anschaffung 1.7.2025 bis 31.12.2027), eine Abschreibung von 75 % im ersten Jahr für E-Fahrzeuge und eine Senkung der Körperschaftsteuer von 15 % auf 10 % bis 2032.',
      },
      {
        q: 'Ist der Investitionsbooster beschlossen?',
        a: 'Ja. Der Bundestag hat das Gesetz am 26.6.2025 verabschiedet, der Bundesrat hat am 11.7.2025 zugestimmt. Die degressive Abschreibung gilt für Anschaffungen ab dem 1.7.2025.',
      },
      {
        q: 'Gilt der Investitionsbooster 2026 noch?',
        a: 'Ja. Die degressive Abschreibung und die 75-%-Regel für E-Fahrzeuge gelten für Anschaffungen bis zum 31.12.2027. Maßgeblich ist das Datum, an dem das wirtschaftliche Eigentum übergeht, nicht die Bestellung.',
      },
      {
        q: 'Kann ich Investitionsbooster und IAB kombinieren?',
        a: 'Ja. Der IAB nach § 7g EStG mindert den Gewinn vor der Investition, nach der Anschaffung können Sonderabschreibung und degressive AfA nebeneinander genutzt werden. Wie sich das in Ihrem Fall auswirkt, sollten Sie mit Ihrem Steuerberater durchrechnen.',
      },
    ],
    sources: [
      { label: '§ 7 EStG', url: 'https://www.gesetze-im-internet.de/estg/__7.html' },
      { label: '§ 23 KStG', url: 'https://www.gesetze-im-internet.de/kstg_1977/__23.html' },
      { label: '§ 6 EStG', url: 'https://www.gesetze-im-internet.de/estg/__6.html' },
      { label: 'Gesetz für ein steuerliches Investitionssofortprogramm (BGBl. 2025 I Nr. 161)', url: 'https://www.recht.bund.de/bgbl/1/2025/161/VO.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'bewegliche-wirtschaftsgueter',
    title: 'Bewegliche Wirtschaftsgüter: Was für den IAB zählt',
    seoTitle: 'Bewegliche Wirtschaftsgüter: Was für den IAB zählt',
    description:
      'Welche Wirtschaftsgüter sind für den IAB begünstigt? Bewegliche Wirtschaftsgüter, Betriebsvorrichtungen und Scheinbestandteile erklärt, von PV bis Tiny House.',
    teaser: 'PV-Module, Container, Tiny House oder Ladesäule: wann ein Wirtschaftsgut beweglich ist und wann nicht.',
    icon: '📦',
    categories: [
      'photovoltaik-iab',
      'batteriespeicher-iab',
      'tiny-house-iab',
      'ladeinfrastruktur-iab',
      'mietcontainer-iab',
      'werbeflaechen-iab',
    ],
    related: ['iab-voraussetzungen', 'iab-direktinvestment-betreibermodell', 'investitionsabzugsbetrag', 'iab-faq'],
    intro:
      'Der IAB gilt nur für abnutzbare bewegliche Wirtschaftsgüter. Das klingt eindeutig, ist es aber nicht immer. Ein Container ist beweglich, ein Bürogebäude nicht. Doch wie sieht es mit einem Tiny House, einer PV-Anlage auf dem Dach oder einer LED-Wand an einer Fassade aus? Dieser Artikel erklärt die Abgrenzung und geht die wichtigsten Kategorien einzeln durch.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Beweglich heißt steuerlich: **kein Grundstück, kein Gebäude, kein Gebäudeteil**.',
      'Auch fest eingebaute **Betriebsvorrichtungen** können beweglich sein.',
      '**Gebrauchte Güter** und geringwertige Wirtschaftsgüter sind begünstigt.',
      'Nicht begünstigt sind Ware, Immobilien, Beteiligungen und die meiste **Software**.',
    ],
    sections: [
      {
        h: 'Was ein bewegliches Wirtschaftsgut ist',
        p: [
          'Steuerlich sind Wirtschaftsgüter beweglich, wenn sie keine Grundstücke, keine Gebäude und keine Gebäudeteile sind. Dazu zählen Maschinen, Fahrzeuge, Einrichtungsgegenstände und technische Anlagen. Entscheidend ist nicht, ob man das Wirtschaftsgut tatsächlich bewegt, sondern ob es rechtlich und wirtschaftlich eigenständig und nicht fester Bestandteil eines Gebäudes ist.',
          'Für den IAB muss das Wirtschaftsgut außerdem **abnutzbar** sein, also über eine begrenzte Nutzungsdauer abgeschrieben werden, und zum **Anlagevermögen** gehören. Ware, die zum Weiterverkauf bestimmt ist, ist nicht begünstigt. Immaterielle Wirtschaftsgüter wie die meiste Software, Lizenzen oder Patente sind ebenfalls ausgeschlossen. Nur einfache Computerprogramme (Trivialprogramme) behandelt die Finanzverwaltung als bewegliche Güter.',
        ],
        sub: [
          {
            h: 'Vier Fragen für den Schnelltest',
            p: [
              'Wenn Sie unsicher sind, beantworten Sie nacheinander vier Fragen. Ist es eine Sache, die man anfassen kann? Nutzt sie sich im Laufe der Zeit ab? Soll sie dem Betrieb dauerhaft dienen? Und ist sie weder Grundstück noch Gebäude oder Teil davon? Bei viermal Ja ist das Gut sehr wahrscheinlich begünstigt.',
              'Kunst ist ein gutes Beispiel für die zweite Frage. Das Werk eines anerkannten Künstlers nutzt sich steuerlich in der Regel nicht ab und scheidet aus. Einfache Dekoration für das Wartezimmer kann dagegen abnutzbar sein.',
              'Die dritte Frage trennt Anlage- und Umlaufvermögen. Dieselbe Bohrmaschine ist beim Baumarkt Ware und beim Tischler Anlagevermögen. Es kommt nicht auf den Gegenstand selbst an, sondern auf seine Rolle im Betrieb.',
            ],
          },
          {
            h: 'Auch kleine Dinge zählen',
            p: [
              'Geringwertige Wirtschaftsgüter bis 800 € netto können ebenfalls berücksichtigt werden. Das hilft, wenn am Ende noch ein kleiner Rest des IAB offen ist. Schreibtische, Werkzeuge, Monitore oder Regale summieren sich schneller als gedacht. Für jedes Gut dürfen höchstens 50 % seiner Anschaffungskosten hinzugerechnet werden.',
            ],
          },
        ],
      },
      {
        h: 'Übersicht: Was zählt und was nicht',
        p: [
          'Die Tabelle ordnet typische Beispiele. Sie ersetzt keine Prüfung, zeigt aber, wo Sie genauer hinschauen sollten.',
        ],
        table: {
          head: ['Gegenstand', 'Einordnung', 'Worauf es ankommt'],
          rows: [
            ['Maschinen und Werkzeuge', 'In der Regel beweglich', 'Anlagevermögen, betriebliche Nutzung'],
            ['Möbel und IT-Geräte', 'In der Regel beweglich', 'Auch geringwertige Güter zählen'],
            ['Pkw und Transporter', 'Beweglich', '90 % betriebliche Nutzung nachweisen'],
            ['PV-Module', 'Meist beweglich', 'Steuerfreiheit und Eigenverbrauch prüfen'],
            ['Batteriespeicher', 'Als eigene Einheit meist beweglich', 'Teile gemeinsamer Anlagen sind strittig'],
            ['Tiny House auf Trailer', 'Meist beweglich', 'Tatsächliche Mobilität'],
            ['Lagercontainer', 'In der Regel beweglich', 'Kein dauerhaftes Gebäude'],
            ['Lastenaufzug für die Produktion', 'Oft Betriebsvorrichtung', 'Dient er dem Betrieb oder dem Gebäude?'],
            ['Halle, Büro, Carport', 'Gebäude oder Bauwerk', 'Einzelfall, meist nicht begünstigt'],
            ['Standardsoftware, Lizenz', 'Immateriell', 'Ausnahme Trivialprogramme'],
            ['Grundstück, Beteiligung', 'Nicht begünstigt', 'Kein abnutzbares bewegliches Gut'],
          ],
          note: 'Allgemeine Orientierung. Im Einzelfall können andere Merkmale entscheiden.',
        },
        after: [
          'Die Einordnung wirkt auch über den IAB hinaus. Nur für bewegliche Güter gibt es die Sonderabschreibung nach § 7g und die befristete [degressive Abschreibung](/degressive-afa) mit bis zu 30 %. Ein Gebäudeteil folgt dagegen den Regeln für Gebäude und wird oft über Jahrzehnte abgeschrieben. Eine sorgfältige Trennung in der Rechnung kann deshalb mehrfach nützlich sein.',
        ],
      },
      {
        h: 'Betriebsvorrichtungen und Scheinbestandteile',
        p: [
          'Zwei Begriffe helfen bei der Abgrenzung. **Betriebsvorrichtungen** sind Anlagen, die unmittelbar dem Betrieb dienen und nicht dem Gebäude, auch wenn sie fest eingebaut sind. Typische Beispiele sind Maschinen, Lastenaufzüge in Produktionshallen oder bestimmte technische Anlagen. Sie gelten steuerlich als bewegliche Wirtschaftsgüter.',
          '**Scheinbestandteile** sind Sachen, die nur zu einem vorübergehenden Zweck mit einem Grundstück oder Gebäude verbunden werden. Ein Container, der auf einem Grundstück abgestellt wird, oder eine Anlage, die nach Ablauf eines Mietvertrags wieder entfernt werden soll, kann ein Scheinbestandteil sein und bleibt damit beweglich.',
        ],
        sub: [
          {
            h: 'Wie die Abgrenzung in der Praxis läuft',
            p: [
              'Die Finanzverwaltung fragt zuerst, ob etwas ein Gebäude ist. Dafür sprechen räumliche Umschließung, Schutz gegen das Wetter, feste Verbindung mit dem Boden, Beständigkeit und die Möglichkeit, dass sich Menschen darin aufhalten. Sind diese Merkmale erfüllt, handelt es sich regelmäßig um ein Gebäude, auch wenn es klein ist.',
              'Ist es kein Gebäude, oder geht es um einen Teil davon, folgt die zweite Frage: Dient der Teil dem Gebäude oder unmittelbar dem Betrieb? Eine normale Heizung wärmt die Räume und gehört zum Gebäude. Ein Trockenofen in einer Lackiererei dient der Produktion. Ein Personenaufzug gehört meist zum Haus, ein Lastenaufzug für die Fertigung kann eine Betriebsvorrichtung sein.',
              'Bei gemischten Anlagen wird nach dem überwiegenden Zweck geschaut. Lassen Sie den Handwerker Positionen getrennt abrechnen. Steht auf der Rechnung nur „Umbau pauschal 80.000 €“, wird die spätere Zuordnung zum Ratespiel.',
            ],
          },
          {
            h: 'Einbauten in gemieteten Räumen',
            p: [
              'Mieter bauen oft Theken, Trennwände, Klimageräte oder Kühlzellen ein. Je nachdem, wem sie gehören, ob sie wieder entfernt werden und wozu sie dienen, sind es Scheinbestandteile, Betriebsvorrichtungen oder unbewegliche Einbauten. Ein Blick in den Mietvertrag lohnt sich: Die Pflicht zum Rückbau am Ende kann ein Argument für einen vorübergehenden Zweck sein.',
            ],
          },
        ],
      },
      {
        h: 'Photovoltaik und Batteriespeicher',
        p: [
          '**Photovoltaikmodule** gelten nach Auffassung der Finanzverwaltung als eigenständige bewegliche Wirtschaftsgüter, auch wenn sie auf einem Dach oder in einem Solarpark montiert sind. Das macht [PV-Direktinvestments](/photovoltaik-iab) für den IAB interessant, bei denen Sie eigene, eindeutig zugeordnete Module in einem Park erwerben.',
          'Für **Batteriespeicher** gilt Ähnliches. Ein Speicher, der als eigenständige technische Einheit betrieben wird, etwa in einem Container-Großspeicher, ist in der Regel ein bewegliches Wirtschaftsgut. Mehr zur Kategorie finden Sie unter [Batteriespeicher mit IAB](/batteriespeicher-iab). Zu beachten ist allerdings: Kleine PV-Anlagen bis 30 kWp sind seit 2022 in vielen Fällen einkommensteuerfrei. Wo kein steuerpflichtiger Gewinn entsteht, ergibt ein IAB keinen Sinn.',
        ],
        sub: [
          {
            h: 'Was bei gemeinschaftlichen Anlagen umstritten ist',
            p: [
              'Bei großen Speichern kaufen Anleger manchmal nicht einen ganzen Container, sondern einzelne Racks, Module oder Batteriepakete darin. Ob ein solcher Teil ein selbstständiges Wirtschaftsgut ist, wird unterschiedlich beurteilt. Wenn er ohne die gemeinsame Steuerung und den Wechselrichter nicht funktioniert, spricht das gegen die Selbstständigkeit. Eine eindeutige Seriennummer allein löst diese Frage nicht.',
              'Bitten Sie den Anbieter um eine schriftliche steuerliche Einschätzung und legen Sie sie Ihrer Kanzlei vor. Mehr zu den technischen und wirtschaftlichen Fragen steht im Artikel [Batteriespeicher-Investment](/batteriespeicher-investment).',
              'Bei Solaranlagen ist außerdem die Nutzung wichtig. Dachintegrierte Module, die gleichzeitig Dachziegel ersetzen, verdienen eine genauere Prüfung. Wird viel Strom privat verbraucht, kann die 90-%-Grenze ein Problem werden. Dazu sind Verfahren anhängig, die unter [IAB Photovoltaik](/iab-photovoltaik) beschrieben werden.',
            ],
          },
        ],
      },
      {
        h: 'Tiny Houses und Container',
        p: [
          'Bei **Tiny Houses** kommt es auf die Bauweise an. Ein Tiny House auf einem zugelassenen Trailer oder auf Kufen, das ohne größeren Aufwand versetzt werden kann, ist beweglich. Ein Haus auf einem festen Fundament mit dauerhaftem Anschluss an Ver- und Entsorgung kann dagegen als Gebäude gelten. Achten Sie bei [Tiny Houses für den IAB](/tiny-house-iab) deshalb auf die Mobilität und auf eine entsprechende Dokumentation.',
          '**Container** wie Büro-, Lager- oder Sanitärcontainer sind transportabel und in der Regel bewegliche Wirtschaftsgüter. Sie werden häufig über Vermietpools betrieben, siehe [Container und Modulräume](/mietcontainer-iab).',
        ],
        sub: [
          {
            h: 'Woran sich die Mobilität eines Tiny Houses zeigt',
            p: [
              'Räder allein sind kein Zauberwort. Wenn ein Haus jahrelang an derselben Stelle steht, verkleidet ist, eine gemauerte Terrasse hat und fest angeschlossen wurde, kann es trotz Fahrgestell wie ein Gebäude wirken. Für die Beweglichkeit sprechen lösbare Anschlüsse, eine tatsächliche Transportmöglichkeit, ein befristeter Stellplatz und das Fehlen eines Fundaments.',
              'Machen Sie Fotos vom Aufbau, heben Sie Transportunterlagen auf und vermeiden Sie bauliche Veränderungen, die einen späteren Umzug verhindern. Das Baurecht ist eine eigene Frage. Auch ein steuerlich bewegliches Haus kann eine Genehmigung brauchen.',
            ],
          },
          {
            h: 'Container: auf den Einsatz kommt es an',
            p: [
              'Ein einzelner Lagercontainer ist unkompliziert. Werden zwanzig Container zu einem dauerhaften Bürogebäude verbunden, gedämmt, verkleidet und auf Fundamente gesetzt, sieht die Sache anders aus. Dann kann der Zweck wichtiger sein als die Bauweise. Bei vermieteten Containern zeigt ein befristeter Mietvertrag, dass der Standort nur vorübergehend gedacht ist.',
            ],
          },
        ],
      },
      {
        h: 'Ladesäulen und Werbeflächen',
        p: [
          '**Ladesäulen und Wallboxen** sind technische Anlagen, die nicht dem Gebäude, sondern dem Laden von Fahrzeugen dienen. Sie gelten in der Regel als bewegliche Wirtschaftsgüter. Mehr dazu unter [Ladeinfrastruktur mit IAB](/ladeinfrastruktur-iab).',
          '**Digitale Werbeflächen** wie LED-Screens oder Stelen sind ebenfalls meist beweglich. Bei großen Anlagen mit eigenem Fundament oder Mast kann die Abgrenzung im Einzelfall schwieriger sein, siehe [digitale Werbeflächen](/werbeflaechen-iab).',
        ],
        sub: [
          {
            h: 'Tiefbau und Anschlüsse getrennt betrachten',
            p: [
              'Eine Ladesäule besteht oft aus mehreren Leistungen: dem Gerät, dem Kabel, dem Fundament, einem neuen Hausanschluss und der Pflasterung des Parkplatzes. Nicht alles davon muss gleich behandelt werden. Platzbefestigungen können eine eigenständige unbewegliche Außenanlage sein. Aufwand, der unmittelbar dem Betrieb der Säule dient, gehört eher zur technischen Anlage.',
              'Das klingt kleinlich, kann aber große Beträge betreffen. Sind von 60.000 € Gesamtkosten nur 45.000 € begünstigt, reicht das für einen IAB von höchstens 22.500 € statt 30.000 €. Planen Sie deshalb etwas Reserve ein.',
            ],
          },
        ],
      },
      {
        h: 'Neu oder gebraucht?',
        p: [
          'Seit 2008 sind auch **gebrauchte** bewegliche Wirtschaftsgüter für den IAB begünstigt. Das kann bei kurzen Fristen helfen, weil gebrauchte Güter oft sofort verfügbar sind. Achten Sie aber auf die Restnutzungsdauer und darauf, dass die 90-%-Nutzung im Anschaffungs- und Folgejahr sichergestellt ist.',
          'Bei Investitionen in Betreibermodelle ist außerdem wichtig, dass Sie das Wirtschaftsgut tatsächlich erwerben und es Ihnen eindeutig zugeordnet ist, etwa über Seriennummern. Welche Unterlagen dafür sinnvoll sind, beschreibt der Artikel [IAB-Direktinvestments und Betreibermodelle](/ratgeber/iab-direktinvestment-betreibermodell).',
        ],
        sub: [
          {
            h: 'Was Sie bei gebrauchten Gütern dokumentieren sollten',
            p: [
              'Verlangen Sie eine Rechnung mit genauer Bezeichnung, Baujahr, Seriennummer und Zustand. Beim Kauf von Privat gibt es keine ausgewiesene Umsatzsteuer, also auch keinen Vorsteuerabzug. Dafür ist der Preis manchmal niedriger. Schätzen Sie die verbleibende Nutzungsdauer nachvollziehbar, denn daraus ergibt sich die Abschreibung.',
              'Vorsicht ist beim Kauf von nahestehenden Personen geboten. Der Preis muss dem entsprechen, was Fremde zahlen würden. Ein Verkauf der eigenen privaten Maschine an den eigenen Betrieb ist steuerlich kein gewöhnlicher Kauf. Er hilft dem Einzelunternehmer bei einem offenen IAB nicht.',
            ],
          },
        ],
      },
      {
        h: 'Drei Grenzfälle aus dem Alltag',
        p: [
          '**Die Küche im Café.** Herd, Spülmaschine und Kühltheke dienen dem Betrieb und sind in der Regel beweglich oder Betriebsvorrichtungen. Fliesen, Wandfarbe und allgemeine Beleuchtung gehören zum Raum. Eine Rechnung über eine komplette Einrichtung sollte daher nicht nur eine Endsumme enthalten, sondern mindestens diese Gruppen trennen.',
          '**Das Zelt auf dem Betriebsgelände.** Ein Partyzelt, das für Veranstaltungen auf- und abgebaut wird, ist beweglich. Eine Leichtbauhalle aus Plane, die dauerhaft auf Fundamenten steht und als Lager dient, kann die Merkmale eines Gebäudes erfüllen. Das Material allein entscheidet nicht.',
          '**Die Werbeanlage an der Hauswand.** Ein Bildschirm, der zur Vermietung von Werbezeit dient und abgebaut werden kann, hat eine klare betriebliche Funktion. Eine fest integrierte Fassadenbeleuchtung kann dagegen dem Gebäude dienen. Wird für den Bildschirm ein Mast mit großem Fundament gebaut, sollten die einzelnen Teile gesondert beurteilt werden. Mehr zu solchen Anlagen steht unter [digitale Werbeflächen](/werbeflaechen-iab).',
          'In allen drei Fällen hilft dieselbe Frage: Was würde fehlen, wenn der Gegenstand entfernt wird? Fehlt dem Haus etwas, deutet das auf einen Gebäudeteil hin. Fehlt nur dem Betrieb etwas, spricht das eher für eine Betriebsvorrichtung oder ein bewegliches Gut. Die Antwort ist kein Beweis, aber ein guter Anfang für das Gespräch mit der Kanzlei.',
        ],
      },
      {
        h: 'Warum ein eigenes Wirtschaftsgut so wichtig ist',
        p: [
          'Das Gut muss nicht nur beweglich sein. Es muss auch als selbstständiger Gegenstand gelten und Ihnen gehören. Drei Merkmale helfen dabei: Es ist einzeln zu bewerten, es bringt einen eigenen Nutzen, und es lässt sich gegenüber anderen Gegenständen abgrenzen.',
          'Ein Ersatzmotor für eine vorhandene Maschine ist häufig kein neues Wirtschaftsgut, sondern Reparaturaufwand. Er kann sofort abziehbar sein, aber nicht für den IAB verwendet werden. Eine zusätzliche Maschine ist dagegen eindeutig neu. Bei umfangreichen Erweiterungen können nachträgliche Anschaffungs- oder Herstellungskosten entstehen, die gesondert geprüft werden müssen.',
          'Wirtschaftlich gehört Ihnen das Gut, wenn Sie Chancen und Risiken tragen und andere von der Nutzung ausschließen können. Beim normalen Leasing ist das nicht der Fall. Beim Kauf mit Eigentumsvorbehalt dagegen meist schon, sobald Ihnen die Sache übergeben wurde. Eine feste Rückkaufvereinbarung kann die Beurteilung verändern, wenn dadurch der Verkäufer wirtschaftlich Eigentümer bleibt. Lesen Sie solche Klauseln deshalb besonders aufmerksam.',
        ],
      },
      {
        h: 'So gehen Sie in Zweifelsfällen vor',
        p: [
          'Beschreiben Sie den Gegenstand in wenigen Sätzen. Wo steht er, wie ist er befestigt, wozu dient er, wie lange bleibt er dort, und lässt er sich ohne Zerstörung entfernen? Legen Sie Fotos, Zeichnungen und das Angebot dazu. Mit diesen Informationen kann eine Steuerkanzlei meist rasch sagen, ob eine genauere Prüfung nötig ist.',
          'Suchen Sie nicht nur nach dem Namen des Produkts. „Modulgebäude“, „Container“ und „Tiny House“ sind Verkaufsbegriffe. Zwei Produkte mit demselben Namen können steuerlich verschieden sein. Auch ein Hinweis im Prospekt, das Gut sei „IAB-fähig“, bindet das Finanzamt nicht.',
          'Bei hohen Beträgen kommt eine verbindliche Auskunft des Finanzamts in Betracht. Sie kostet Zeit und je nach Wert eine Gebühr. Kurz vor Ablauf der Frist ist sie deshalb selten eine Lösung. Wählen Sie in diesem Fall lieber ein Gut, bei dem die Einordnung eindeutig ist.',
          'Und falls Sie noch nach Ideen suchen: Der [IAB-Rechner](/iab-rechner) zeigt passende Kategorien nach Betrag. Welche Bedingungen nach dem Kauf gelten, steht unter [IAB-Voraussetzungen](/iab-voraussetzungen).',
        ],
        sub: [
          {
            h: 'Welche Nachweise die Einordnung stützen',
            p: [
              'Für bewegliche Güter genügt häufig die Rechnung. In Grenzfällen sollten Sie mehr sammeln: eine Beschreibung der Montage, Angaben zur Demontage, Fotos vor und nach dem Einbau sowie Verträge über den Standort. Ist ein Rückbau vorgesehen, bewahren Sie die Vereinbarung auf. Bei Technik, die in Gebäude eingebaut wird, hilft eine kurze Erklärung des Herstellers, welchem Produktionsschritt sie dient.',
              'Diese Unterlagen entstehen beim Kauf fast nebenbei. Jahre später sind sie kaum noch zu beschaffen, weil Firmen verschwinden und Ansprechpartner wechseln.',
              'Wenn zwei Antworten gleich plausibel erscheinen, planen Sie vorsichtig. Verwenden Sie den IAB zuerst für eindeutige Güter wie Geräte, Möbel oder Fahrzeuge mit klarer Nutzung. Den Grenzfall behandeln Sie als zusätzliche Chance und nicht als tragende Säule Ihrer Planung. So gefährdet eine spätere andere Beurteilung nicht den gesamten Abzug, sondern höchstens einen Teil davon. Das entspannt auch das Gespräch mit dem Finanzamt.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Ist Software für den IAB begünstigt?',
        a: 'In der Regel nein, denn Software ist meist ein immaterielles Wirtschaftsgut. Eine Ausnahme macht die Finanzverwaltung für Trivialprogramme, also einfache Programme, die sie als bewegliche Güter behandelt.',
      },
      {
        q: 'Ist ein Tiny House ein bewegliches Wirtschaftsgut?',
        a: 'Ein Tiny House auf einem Trailer oder auf Kufen, das ohne größeren Aufwand versetzt werden kann, gilt in der Regel als bewegliches Wirtschaftsgut. Ein Tiny House auf festem Fundament kann dagegen als Gebäude eingestuft werden und ist dann nicht begünstigt.',
      },
      {
        q: 'Sind PV-Module in einem Solarpark für den IAB begünstigt?',
        a: 'PV-Module gelten in der Regel als eigenständige bewegliche Wirtschaftsgüter, auch wenn sie in einem Solarpark montiert sind. Wichtig ist, dass Sie die Module tatsächlich erwerben und sie Ihnen eindeutig zugeordnet sind.',
      },
      {
        q: 'Zählen geringwertige Wirtschaftsgüter für den IAB?',
        a: 'Ja. Auch geringwertige Wirtschaftsgüter und Güter im Sammelposten können begünstigt sein. Sie müssen beweglich sein, zum Anlagevermögen gehören und die Nutzungsbedingungen erfüllen.',
      },
      {
        q: 'Sind fest eingebaute Maschinen beweglich?',
        a: 'Sie können es steuerlich sein. Betriebsvorrichtungen, die unmittelbar dem Betrieb und nicht dem Gebäude dienen, gelten auch dann als beweglich, wenn sie fest verbunden sind.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 243 BewG (Betriebsvorrichtungen)', url: 'https://www.gesetze-im-internet.de/bewg/__243.html' },
      { label: '§ 95 BGB (Scheinbestandteile)', url: 'https://www.gesetze-im-internet.de/bgb/__95.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'iab-direktinvestment-betreibermodell',
    title: 'IAB-Direktinvestments und Betreibermodelle',
    seoTitle: 'IAB-Direktinvestment: So funktioniert das Betreibermodell',
    description:
      'Direktinvestments und Betreibermodelle für den Investitionsabzugsbetrag: Eigentum, Miet- und Betreiberverträge, Risiken und Fragen an jeden Anbieter.',
    teaser: 'Kaufen, vermieten, Erträge erhalten: wie Betreibermodelle funktionieren und welche Fragen Sie jedem Anbieter stellen sollten.',
    icon: '🤝',
    categories: ['photovoltaik-iab', 'mietcontainer-iab', 'tiny-house-iab', 'batteriespeicher-iab', 'werbeflaechen-iab'],
    related: ['bewegliche-wirtschaftsgueter', 'iab-voraussetzungen', 'iab-checkliste-jahresende', 'investitionsabzugsbetrag'],
    intro:
      'Nicht jeder Betrieb hat eine passende Investition in der Schublade, wenn die IAB-Frist näher rückt. Für diesen Fall gibt es Direktinvestments: Sie kaufen ein bewegliches Wirtschaftsgut, und ein Betreiber kümmert sich um Nutzung und Vermietung. Das kann eine sinnvolle Lösung sein, setzt aber voraus, dass Sie das Modell verstehen. Dieser Artikel erklärt die Grundzüge und gibt Ihnen Fragen an die Hand, die Sie jedem Anbieter stellen sollten.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Beim Direktinvestment kaufen Sie ein **konkretes bewegliches Wirtschaftsgut**, ein Betreiber nutzt oder vermietet es für Sie.',
      'Für den IAB zählt Ihr **wirtschaftliches Eigentum**. Anteile an Fonds oder Gesellschaften reichen nicht.',
      'Der Vertrag sollte mindestens das **Anschaffungsjahr und das ganze Folgejahr** abdecken.',
      'Im Beispiel mit 125.000 € Batteriespeicher werden vor dem Kauf **26.250 € Steuern gestundet**.',
      'Der Steuervorteil ist überwiegend eine Stundung. Das Investment muss sich auch ohne ihn rechnen.',
    ],
    sections: [
      {
        h: 'Wie ein Betreibermodell funktioniert',
        p: [
          'Bei einem Direktinvestment erwerben Sie ein konkretes Wirtschaftsgut, zum Beispiel ein Paket [PV-Module](/photovoltaik-iab), mehrere [Container](/mietcontainer-iab) oder ein [Tiny House](/tiny-house-iab). Das Wirtschaftsgut gehört anschließend Ihnen und wird in Ihrem Betriebsvermögen aktiviert.',
          'Parallel schließen Sie mit einem Betreiber einen Miet-, Pacht- oder Betreibervertrag. Der Betreiber nutzt das Wirtschaftsgut, vermietet es weiter oder vermarktet seine Leistung, etwa den Strom einer PV-Anlage oder die Kapazität eines [Batteriespeichers](/batteriespeicher-iab). Sie erhalten dafür eine feste Miete oder eine Beteiligung an den Erlösen. Manche Anbieter bieten am Ende der Laufzeit einen Rückkauf an.',
          'Der Unterschied zu einer Geldanlage ist größer, als er auf den ersten Blick wirkt. Wer eine Anleihe kauft, hat eine Forderung gegen den Herausgeber. Wer ein Direktinvestment kauft, hat eine Sache im Betriebsvermögen, mit Rechnung, Anlagenverzeichnis und Abschreibung. Sie sind Unternehmer mit einem weiteren Wirtschaftsgut und nicht bloß Geldgeber.',
        ],
        sub: [
          {
            h: 'Wer in einem Betreibermodell welche Rolle hat',
            p: [
              'Meist sind drei Parteien beteiligt, auch wenn alles aus einer Hand angeboten wird. Der **Verkäufer** liefert das Wirtschaftsgut und stellt die Rechnung. Der **Betreiber** schließt mit Ihnen den Miet- oder Betreibervertrag und kümmert sich um Technik, Kunden und Abrechnung. Dazu kommt oft ein **Grundstückseigentümer**, auf dessen Fläche die Anlage steht, etwa bei Solarparks, Speichern oder Werbeflächen.',
              'Schauen Sie nach, ob Verkäufer und Betreiber zum selben Konzern gehören. Das ist üblich und nicht per se schlecht. Es bedeutet aber, dass Sie mit einem einzigen Ausfall gleich zwei Vertragspartner verlieren können: den, der die Gewährleistung schuldet, und den, der die Miete zahlt.',
            ],
          },
          {
            h: 'Feste Miete oder Erlösbeteiligung',
            p: [
              'Bei einer **festen Miete** wissen Sie im Voraus, was der Betreiber Ihnen schuldet. Er trägt das Marktrisiko, Sie tragen sein Ausfallrisiko. Bei einer **Erlösbeteiligung** schwankt Ihr Ertrag mit dem Geschäft. Läuft es gut, verdienen Sie mit, läuft es schlecht, sinken Ihre Einnahmen, obwohl der Betreiber seinen Vertrag erfüllt.',
              'Dazwischen gibt es Mischformen, zum Beispiel eine niedrige Grundmiete mit einem Aufschlag ab einer bestimmten Auslastung. Vergleichen Sie Angebote deshalb nie nur über eine Prozentzahl. Zwei Modelle mit derselben beworbenen Rendite können völlig unterschiedliche Risiken haben.',
            ],
          },
        ],
      },
      {
        h: 'Die Modelle im Vergleich: PV, Speicher, Container und Tiny House',
        p: [
          'Welche Güter sich für ein Betreibermodell eignen, hängt von drei Dingen ab: Das Gut muss beweglich sein, es muss sich ohne Ihr Zutun betreiben lassen, und es braucht einen Markt, der dafür zahlt. Die folgende Übersicht stellt die vier häufigsten Kategorien nebeneinander.',
        ],
        table: {
          head: ['Modell', 'Einstieg netto', 'Laufzeit bzw. Nutzungsdauer', 'Woher die Einnahmen kommen', 'Aufwand', 'Rückkauf'],
          rows: [
            ['[PV-Direktinvestment](/photovoltaik-iab)', 'meist ab ca. 100.000 €', '20 Jahre laut AfA-Tabelle', 'Einspeisung, Direktvermarktung oder Pacht', 'gering', 'laut Vertrag'],
            ['[Batteriespeicher](/batteriespeicher-iab)', 'meist ab ca. 100.000 €', 'meist 10 bis 15 Jahre Lebensdauer', 'Stromhandel, Netzdienstleistungen oder Miete', 'gering', 'laut Vertrag'],
            ['[Container](/mietcontainer-iab)', 'ab ca. 25.000 €', 'oft 15 Jahre und länger', 'Mieten aus dem Vermietpool', 'gering', 'laut Vertrag'],
            ['[Tiny House](/tiny-house-iab)', 'ab ca. 75.000 €', 'je nach Bauart und Vertrag', 'Mieteinnahmen über den Betreiber', 'mittel', 'laut Vertrag'],
          ],
          note: 'Typische Werte der Kategorien auf iab.investments, keine Aussage zu einem einzelnen Angebot.',
        },
        after: [
          'Auffällig ist die letzte Spalte. Ob es einen Rückkauf gibt, zu welchem Preis und wer dafür geradesteht, steht immer nur im einzelnen Vertrag. Eine pauschale Aussage wie „Container werden zurückgekauft“ gibt es nicht.',
          'Auch der Einstiegsbetrag sagt allein wenig. Entscheidend ist, ob er zu Ihrem offenen IAB passt. Weil der Abzug höchstens 50 % der Anschaffungskosten beträgt, brauchen Sie für einen IAB von 40.000 € eine Investition von mindestens 80.000 € netto. Diese Summe dürfen Sie auf mehrere Güter und Kategorien verteilen und damit auch das Betreiberrisiko streuen.',
        ],
      },
      {
        h: 'Eigentum muss eindeutig sein',
        p: [
          'Für den IAB ist entscheidend, dass Sie tatsächlich **wirtschaftlicher Eigentümer** eines bestimmten Wirtschaftsguts werden. Eine bloße Beteiligung an einer Gesellschaft, die ihrerseits die Anlagen besitzt, ist kein Erwerb eines beweglichen Wirtschaftsguts und für den IAB nicht geeignet.',
          'Achten Sie deshalb auf eine eindeutige Zuordnung: einen Kaufvertrag über konkret bezeichnete Gegenstände, Seriennummern oder Anlagenlisten und ein Übergabe- oder Lieferprotokoll mit Datum. Das Datum ist wichtig, weil es den Zeitpunkt der Anschaffung und damit die Einhaltung der [IAB-Frist](/ratgeber/iab-frist) dokumentiert.',
          'Wirtschaftliches Eigentum bedeutet: Sie tragen die Chancen und Risiken des Wirtschaftsguts. Geht es kaputt, ist es Ihr Schaden. Steigt sein Wert, ist es Ihr Gewinn. Nehmen Verträge Ihnen beides vollständig ab, etwa durch einen von Anfang an fest vereinbarten Rückkauf zu einem Preis, der die Wertentwicklung bedeutungslos macht, kann das Finanzamt das Eigentum infrage stellen. Dann sieht das Geschäft eher wie ein Darlehen aus. Solche Klauseln gehören vor der Unterschrift auf den Tisch Ihres Steuerberaters.',
          'Achten Sie auch darauf, ob Sie ein **einzelnes** Gut oder einen **Bruchteil** erwerben. „Container Nr. 4711“ ist etwas anderes als „0,8 % einer Containerflotte“. Im zweiten Fall halten Sie womöglich nur einen Anteil an einer Gemeinschaft. Für den IAB gelten dann andere Regeln, weil bei einer Mitunternehmerschaft die Gesellschaft an die Stelle des einzelnen Steuerpflichtigen tritt.',
        ],
      },
      {
        h: 'Vermietung erfüllt die Nutzungsvoraussetzung',
        p: [
          'Seit 2020 ist gesetzlich klargestellt, dass auch vermietete Wirtschaftsgüter für den IAB begünstigt sind. Der Miet- oder Betreibervertrag sollte mindestens das Jahr der Anschaffung und das gesamte Folgejahr abdecken, denn in diesem Zeitraum muss die Nutzungsvoraussetzung erfüllt sein. Endet die Vermietung früher, droht die rückwirkende Korrektur von IAB und [Sonderabschreibung](/sonderabschreibung-7g).',
          'Klären Sie außerdem mit Ihrem Steuerberater, ob das Wirtschaftsgut zu Ihrem Betrieb passt. Für Freiberufler und Personengesellschaften kann die Vermietung von Wirtschaftsgütern steuerliche Folgen für den gesamten Betrieb haben. Mehr dazu im Artikel [IAB für GmbH, Freiberufler und Einzelunternehmer](/ratgeber/iab-rechtsform-gmbh-freiberufler).',
          'Die Finanzverwaltung verlangt, dass die Miete als Betriebseinnahme erfasst ist. Ob sie angemessen ist, spielt für die Nutzungsvoraussetzung selbst keine Rolle. Wichtig ist außerdem das Anlagenverzeichnis: Dort sollte das Wirtschaftsgut mit Anschaffungsdatum und Kosten stehen, denn das ist der erste Anhaltspunkt für das Finanzamt.',
          'Was geschieht, wenn der Betreiber im Folgejahr ausfällt? Der Gesetzestext verlangt Vermietung oder betriebliche Nutzung bis zum Ende dieses Jahres. Suchen Sie in einem solchen Fall zügig einen neuen Mieter und dokumentieren Sie Ihre Bemühungen. Ausnahmen kennt die Finanzverwaltung etwa bei höherer Gewalt oder wirtschaftlichem Verbrauch, aber nicht jeder Vertragsausfall gehört dazu.',
        ],
      },
      {
        h: 'Rechenbeispiel: Batteriespeicher für 125.000 € mit IAB',
        p: [
          'Wie sich ein Direktinvestment steuerlich auswirkt, zeigt ein durchgehendes Beispiel. Eine Einzelunternehmerin kauft im Januar eine eigenständige Batteriespeicher-Einheit für **125.000 € netto** und vermietet sie an einen Betreiber. Im Vorjahr hat sie dafür einen IAB von **62.500 €** gebildet. Ihr Grenzsteuersatz beträgt 42 %, Solidaritätszuschlag, Kirchensteuer und Gewerbesteuer bleiben außen vor. Als Nutzungsdauer nehmen wir zehn Jahre an, abgeschrieben wird linear.',
        ],
        table: {
          head: ['Zeitpunkt', 'Steuerlicher Abzug', 'Steuerwirkung bei 42 %'],
          rows: [
            ['Jahr vor dem Kauf: IAB', '62.500 €', '26.250 €'],
            ['Kaufjahr: Sonder-AfA 25.000 € und AfA 6.250 €', '31.250 €', '13.125 €'],
            ['Jahr 2 bis 5: AfA je 6.250 €', '25.000 €', '10.500 €'],
            ['Jahr 6 bis 10: AfA je 1.250 €', '6.250 €', '2.625 €'],
            ['**Summe**', '**125.000 €**', '**52.500 €**'],
          ],
          note: 'Vereinfachte Rechnung. Im Kaufjahr heben sich die Hinzurechnung des IAB (+62.500 €) und die Kürzung der Anschaffungskosten (−62.500 €) auf.',
        },
        after: [
          'Bis zum Ende des Kaufjahres sind also 93.750 € der 125.000 € abgezogen. Das entspricht 39.375 € weniger Steuer, davon 26.250 € schon vor dem Kauf. Über alle Jahre gerechnet kommt genau das heraus, was auch ohne IAB herauskäme, nämlich 42 % von 125.000 €. Der Vorteil liegt in der Zeit.',
        ],
        sub: [
          {
            h: 'Was die Miete dazu beiträgt',
            p: [
              'Nehmen wir für die Rechnung an, der Betreiber zahlt 7.500 € Miete im Jahr. Das ist eine **reine Annahme** und keine Aussage über marktübliche Erträge. Die Miete ist eine Betriebseinnahme. Von 7.500 € bleiben nach 42 % Steuer 4.350 € übrig, in zehn Jahren also 43.500 €.',
              'Zusammen mit der Steuerwirkung von 52.500 € wären das 96.000 € Rückfluss auf 125.000 € Einsatz. In diesem Beispiel trägt sich das Investment nach zehn Jahren also nur, wenn der Speicher danach noch einen Restwert hat oder die Miete höher ausfällt. Genau deshalb lohnt es sich, jedes Angebot so nachzurechnen. Ein hoher Steuereffekt im ersten Jahr sagt nichts darüber, ob am Ende ein Gewinn bleibt.',
            ],
          },
          {
            h: 'Der Vorbehalt bei Batteriecontainern',
            p: [
              'Im Beispiel steht bewusst „eigenständige Einheit“. Kaufen Sie nur einzelne Racks oder Packs in einem gemeinschaftlichen Container, ist derzeit umstritten, ob das ein selbständiges Wirtschaftsgut ist. Wird das verneint, kann der IAB wegfallen. Was dahintersteckt, erklärt der Artikel [Batteriespeicher-Investment](/batteriespeicher-investment).',
            ],
          },
        ],
      },
      {
        h: 'Risiken realistisch einschätzen',
        p: [
          'Ein Steuervorteil ersetzt keine wirtschaftlich tragfähige Investition. Prüfen Sie jedes Modell so, als gäbe es den IAB nicht. Die wichtigsten Risiken:',
        ],
        list: [
          '**Betreiberrisiko:** Fällt der Betreiber aus, fehlen die Mieteinnahmen. Sie besitzen dann zwar das Wirtschaftsgut, müssen sich aber selbst um Nutzung oder Verwertung kümmern.',
          '**Ertragsrisiko:** Erlöse aus Stromhandel, Vermietung oder Werbung schwanken. Renditeangaben stammen von den Anbietern und sind nicht garantiert.',
          '**Wertrisiko:** Technische Güter verlieren an Wert. Ein Rückkaufversprechen ist nur so viel wert wie die Bonität des Anbieters.',
          '**Liquiditätsrisiko:** Direktinvestments lassen sich oft nicht kurzfristig verkaufen.',
        ],
        after: [
          'Manche Direktinvestments mit festen Miet- oder Rückkaufzusagen können als Vermögensanlage gelten und unterliegen dann besonderen Prospekt- und Informationspflichten. Fragen Sie den Anbieter, wie das Angebot rechtlich eingeordnet ist.',
        ],
      },
      {
        h: 'Was im Betreibervertrag stehen sollte',
        p: [
          'Der Kaufvertrag verschafft Ihnen das Wirtschaftsgut, der Betreibervertrag entscheidet über Ihr Geld. Trotzdem wird er oft nur überflogen. Nehmen Sie sich für vier Punkte besonders viel Zeit.',
          'Der erste ist die **Laufzeit samt Kündigungsrechten**. Steht dort eine Laufzeit von zehn Jahren, kann der Betreiber aber mit drei Monaten Frist kündigen, haben Sie in Wahrheit einen Vertrag über drei Monate. Der zweite Punkt sind die **Kosten**: Verwaltung, Versicherung, Reparaturen, Standortmiete. Jede davon sollte einen Betrag oder eine nachvollziehbare Formel haben, auch für künftige Erhöhungen.',
          'Drittens geht es um die **Abrechnung**. Bei einer Erlösbeteiligung müssen Sie prüfen können, was tatsächlich eingenommen wurde. Ein Recht auf Einsicht in die Unterlagen kostet den Betreiber nichts, wenn er sauber arbeitet. Viertens gehört das **Ende** in den Vertrag: Wer baut ab, wer transportiert, wohin, und was kostet das? Bei Anlagen auf fremdem Grund kann der Rückbau den Restwert aufzehren.',
          'Ein Rückkaufangebot ist dabei nur ein Versprechen für die Zukunft. Fragen Sie, aus welchen Mitteln es bezahlt werden soll, wenn viele Verträge gleichzeitig auslaufen. Lassen Sie sich auch die letzten Jahresabschlüsse des Betreibers geben, die bei einer GmbH meist ohnehin im Unternehmensregister stehen.',
        ],
      },
      {
        h: 'Fragen, die Sie jedem Anbieter stellen sollten',
        p: ['Diese Fragen helfen Ihnen, Angebote vergleichbar zu machen. Lassen Sie sich die Antworten schriftlich geben:'],
        list: [
          'Welches konkrete Wirtschaftsgut erwerbe ich, und wie ist es mir zugeordnet?',
          'Wann geht das wirtschaftliche Eigentum über, und ist der Termin vertraglich zugesichert?',
          'Wie lange läuft der Miet- oder Betreibervertrag, und wer kann ihn kündigen?',
          'Wie werden die Erträge berechnet, und auf welchen Annahmen beruhen sie?',
          'Wer trägt Versicherung, Wartung und Reparaturen?',
          'Was passiert bei Insolvenz des Betreibers?',
          'Gibt es einen Rückkauf, und zu welchen Bedingungen?',
          'Welche Unterlagen erhalte ich für meine Buchhaltung und meinen Steuerberater?',
        ],
        after: [
          'Geben Sie die Fragen am besten vorab per E-Mail weiter. So hat der Anbieter Zeit für genaue Antworten, und Sie haben sie später schwarz auf weiß. Mündliche Zusagen helfen Ihnen im Streitfall kaum, weil viele Verträge Nebenabreden ausschließen.',
        ],
      },
      {
        h: 'Wie iab.investments dabei hilft',
        p: [
          'Wir stellen den Kontakt zu Anbietern von beweglichen Wirtschaftsgütern her und helfen Ihnen, die passende Kategorie für Ihren Betrag, Ihre Frist und Ihr Ziel zu finden. Zu konkreten Angeboten beraten wir nicht, und wir leisten keine Steuerberatung. Wie das im Einzelnen abläuft, lesen Sie auf der Seite [So funktioniert iab.investments](/so-funktionierts).',
          'Einen schnellen Überblick über die Kategorien und ihre Einstiegsbeträge gibt Ihnen der [IAB-Rechner](/iab-rechner). Welche Wirtschaftsgüter grundsätzlich infrage kommen, zeigt der Artikel [Bewegliche Wirtschaftsgüter für den IAB](/ratgeber/bewegliche-wirtschaftsgueter).',
        ],
      },
      {
        h: 'Für wen ein Betreibermodell passt und für wen nicht',
        p: [
          'Ein Betreibermodell passt vor allem zu Unternehmern, die einen IAB offen haben, im eigenen Betrieb nichts Sinnvolles anschaffen müssen und Kapital für viele Jahre entbehren können. Es passt auch zu Betrieben, die ihre Einnahmen auf eine zweite, vom Kerngeschäft unabhängige Quelle stellen möchten.',
          'Weniger geeignet ist es, wenn Sie das Geld in zwei oder drei Jahren wieder brauchen. Direktinvestments haben keinen Börsenkurs und oft keinen geregelten Zweitmarkt. Auch wer das Investment komplett auf Kredit kaufen will, sollte vorsichtig sein. Die Rate läuft weiter, selbst wenn die Miete ausbleibt.',
          'Besondere Vorsicht gilt für Freiberufler-Gesellschaften. Eine gewerbliche Vermietung kann dort die übrigen Einkünfte gewerblich färben. Und schließlich gibt es den Fall, dass die beste Entscheidung keine Investition ist: Wenn kein Angebot überzeugt, kann die [Auflösung des IAB](/iab-aufloesen) günstiger sein als ein schlechtes Investment. Die Zinsen von 0,15 % pro Monat sind überschaubar, ein Totalverlust ist es nicht.',
        ],
      },
      {
        h: 'Vom ersten Gespräch bis zur Übergabe: ein realistischer Ablauf',
        p: [
          'Beginnen Sie mit Ihren eigenen Zahlen: Wie hoch ist der offene IAB, aus welchem Jahr stammt er und wann endet die Frist? Daraus ergibt sich der Betrag, den Sie mindestens investieren müssten. Danach wählen Sie eine oder zwei Kategorien aus, die Sie verstehen. Wer nicht erklären kann, womit ein Batteriespeicher Geld verdient, sollte keinen kaufen.',
          'Holen Sie anschließend mindestens zwei Angebote ein und lassen Sie sich die kompletten Verträge geben, nicht nur die Präsentation. Ihr Steuerberater prüft, ob das Wirtschaftsgut zu Ihrem Betrieb passt und ob das Eigentum sauber geregelt ist. Bei größeren Summen lohnt sich zusätzlich ein Anwalt, der den Betreibervertrag liest.',
          'Erst danach folgt die Bestellung. Planen Sie zwischen Unterschrift und Übergabe genügend Zeit ein, denn für die Frist zählt der Übergang des wirtschaftlichen Eigentums. Zum Schluss wandern Rechnung, Übergabeprotokoll, Seriennummern und Betreibervertrag in eine Mappe, die Sie bei einer Prüfung sofort zur Hand haben. Welche Schritte kurz vor dem Jahresende wichtig sind, zeigt die [Checkliste zum Jahresende](/ratgeber/iab-checkliste-jahresende).',
          'Egal, über welchen Weg Sie Angebote finden: Nehmen Sie sich die Zeit, die Antworten auf die Fragenliste nebeneinanderzulegen. Meist zeigt sich schon nach zwei Angeboten, wer konkret antwortet und wer ausweicht. Ein Anbieter, der Verträge, Zahlen und Referenzen bereitwillig offenlegt, ist keine Garantie für ein gutes Investment. Einer, der das verweigert, ist aber ein guter Grund, weiterzusuchen.',
          'Und lassen Sie sich nicht von der Frist drängen. Der Satz „nur noch bis Freitag“ gehört zum Verkauf, nicht zur Steuerplanung.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kann ich mit einem IAB in einen Fonds investieren?',
        a: 'Nein. Eine Beteiligung an einem Fonds oder einer Gesellschaft ist kein Erwerb eines beweglichen Wirtschaftsguts. Für den IAB müssen Sie selbst wirtschaftlicher Eigentümer eines konkreten Wirtschaftsguts werden.',
      },
      {
        q: 'Wie lange muss ein Betreibervertrag mindestens laufen?',
        a: 'Steuerlich muss das Wirtschaftsgut im Jahr der Anschaffung und im gesamten Folgejahr vermietet oder betrieblich genutzt werden. Der Vertrag sollte diesen Zeitraum mindestens abdecken. Viele Betreibermodelle laufen wirtschaftlich deutlich länger.',
      },
      {
        q: 'Sind die Renditeangaben der Anbieter garantiert?',
        a: 'Nein. Renditeangaben stammen von den Anbietern und beruhen auf Annahmen, etwa zu Auslastung oder Strompreisen. Lassen Sie sich die Annahmen erklären und prüfen Sie, was passiert, wenn sie nicht eintreten.',
      },
      {
        q: 'Wie viel Steuern stundet ein IAB bei einem Direktinvestment über 125.000 €?',
        a: 'Bei einem IAB von 62.500 € und einem Grenzsteuersatz von 42 % werden 26.250 € Einkommensteuer gestundet, zuzüglich Solidaritätszuschlag, falls er anfällt. Die Abschreibung nach dem Kauf fällt dafür niedriger aus.',
      },
      {
        q: 'Kann ich einen IAB auf mehrere Direktinvestments verteilen?',
        a: 'Ja. Der IAB ist nicht an ein bestimmtes Wirtschaftsgut gebunden. Sie können ihn auf mehrere begünstigte Güter verteilen, solange Sie je Gut höchstens 50 % der Anschaffungskosten hinzurechnen.',
      },
      {
        q: 'Was passiert mit meinem Wirtschaftsgut, wenn der Betreiber insolvent wird?',
        a: 'Bei eindeutig zugeordnetem Eigentum gehört es weiter Ihnen. Die laufenden Einnahmen können aber ausfallen, und Sie müssen Betrieb, Standort oder Verkauf neu organisieren. Lassen Sie vorab prüfen, wie Zuordnung und Herausgabe geregelt sind.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 7a EStG', url: 'https://www.gesetze-im-internet.de/estg/__7a.html' },
      { label: '§ 39 AO', url: 'https://www.gesetze-im-internet.de/ao_1977/__39.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'iab-rechtsform-gmbh-freiberufler',
    title: 'IAB für GmbH, Freiberufler und Einzelunternehmer',
    seoTitle: 'IAB für GmbH, Freiberufler und Einzelunternehmer',
    description:
      'Investitionsabzugsbetrag je nach Rechtsform: IAB in GmbH, Personengesellschaft, für Freiberufler und Einzelunternehmer, mit Gewerbesteuer und Abfärbung.',
    teaser: 'Einzelunternehmen, GbR, GmbH oder freier Beruf: wie stark der IAB wirkt und wo Fallstricke liegen.',
    icon: '🏢',
    categories: ['ladeinfrastruktur-iab', 'mietcontainer-iab'],
    related: ['iab-voraussetzungen', 'investitionsabzugsbetrag', 'iab-direktinvestment-betreibermodell', 'iab-faq'],
    intro:
      'Der IAB steht allen Betrieben mit Gewinneinkünften offen, unabhängig von der Rechtsform. Wie stark er wirkt und worauf Sie achten müssen, hängt aber sehr wohl davon ab, ob Sie als Einzelunternehmer, als Freiberufler, in einer Personengesellschaft oder über eine GmbH investieren.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Die **Gewinngrenze von 200.000 €** gilt pro Betrieb, unabhängig von der Rechtsform.',
      'Einzelunternehmer stunden mit einem IAB bis zu **42 bis 45 %** plus Zuschläge, eine GmbH rund 30 %.',
      'Ein IAB der Gesellschaft lässt sich **nicht** für Ihren privaten Einzelbetrieb verwenden.',
      'Freiberufler-Gesellschaften müssen auf die gewerbliche **Abfärbung** achten.',
    ],
    sections: [
      {
        h: 'Einzelunternehmer: der stärkste Hebel',
        p: [
          'Für Einzelunternehmer wirkt der IAB in der Regel am stärksten. Der Gewinn unterliegt der Einkommensteuer mit einem Grenzsteuersatz von bis zu 42 % bzw. 45 % zuzüglich Solidaritätszuschlag und gegebenenfalls Kirchensteuer. Ein IAB von 50.000 € kann die Steuerlast im Jahr der Bildung entsprechend deutlich senken.',
          'Weil Gewerbetreibende zusätzlich Gewerbesteuer zahlen, mindert der IAB auch den Gewerbeertrag. Die Gewerbesteuer wird zwar zu einem großen Teil auf die Einkommensteuer angerechnet, der Liquiditätseffekt bleibt aber spürbar.',
        ],
        sub: [
          {
            h: 'Was ein IAB von 50.000 € konkret bringt',
            p: [
              'Eine ledige Einzelunternehmerin mit 120.000 € zu versteuerndem Einkommen senkt ihre Steuer 2026 durch einen IAB von 50.000 € um rund **23.160 €** (mit Soli, ohne Kirchensteuer). Das entspricht im Schnitt gut 46 % des Abzugs, weil ein Teil in die Übergangszone des Solidaritätszuschlags fällt.',
              'Bei einem Einkommen von 60.000 € und einem IAB von 30.000 € sind es rund 10.020 €, also ein Drittel. Der Vorteil hängt weniger von der Rechtsform selbst als vom persönlichen Einkommen ab. Ein Einzelunternehmer mit niedrigem Gewinn kann sogar unter die Entlastung einer GmbH kommen.',
            ],
          },
          {
            h: 'Gewerbesteuer und Freibetrag',
            p: [
              'Für Einzelunternehmer und Personengesellschaften sind die ersten **24.500 €** Gewerbeertrag steuerfrei. Darüber werden 3,5 % mit dem Hebesatz der Gemeinde multipliziert. Angerechnet wird das Vierfache des Messbetrags auf die Einkommensteuer, höchstens die tatsächlich gezahlte Gewerbesteuer. Bei einem Hebesatz bis 400 % gleicht sich beides oft vollständig aus.',
              'Der IAB wirkt hier zweimal: Er senkt die Gewerbesteuer und zugleich den Betrag, der angerechnet werden kann. In Städten mit hohem Hebesatz bleibt ein zusätzlicher Vorteil, in Gemeinden mit niedrigem Satz meistens nicht. Rechnen Sie deshalb nicht beide Ersparnisse einfach zusammen.',
            ],
          },
          {
            h: 'Mehrere Betriebe nebeneinander',
            p: [
              'Wer ein Architekturbüro und getrennt davon einen Handel betreibt, hat zwei Betriebe. Für jeden gelten Gewinngrenze und Höchstbetrag von 200.000 € gesondert. Voraussetzung ist, dass es sich wirklich um selbstständige Betriebe handelt und nicht um zwei Abteilungen desselben Unternehmens. Ein IAB aus Betrieb A darf nicht für ein Gut in Betrieb B verwendet werden.',
            ],
          },
        ],
      },
      {
        h: 'Freiberufler: Vorsicht bei Vermietung',
        p: [
          'Freiberufler wie Ärzte, Architekten, Berater oder Rechtsanwälte können den IAB ebenso nutzen. Für Investitionen im eigenen Betrieb, etwa in Praxisausstattung oder Fahrzeuge, ist das unproblematisch.',
          'Anders kann es bei Investitionen in Wirtschaftsgüter aussehen, die vermietet werden. Eine gewerbliche Vermietungstätigkeit passt nicht ohne Weiteres zu einer freiberuflichen Praxis. Bei Personengesellschaften von Freiberuflern kann eine gewerbliche Tätigkeit sogar auf die gesamten Einkünfte **abfärben** und diese gewerbesteuerpflichtig machen. Ob und wie ein Betreibermodell für Sie infrage kommt, sollte deshalb unbedingt vorab mit dem Steuerberater geklärt werden. Hintergründe zu Betreibermodellen finden Sie im Artikel [IAB-Direktinvestments und Betreibermodelle](/ratgeber/iab-direktinvestment-betreibermodell).',
        ],
        sub: [
          {
            h: 'Einzelpraxis und Gemeinschaftspraxis sind zweierlei',
            p: [
              'In einer **Einzelpraxis** lassen sich freiberufliche und gewerbliche Tätigkeit grundsätzlich trennen, wenn sie nicht untrennbar miteinander verflochten sind. Eine Ärztin kann neben ihrer Praxis einen eigenständigen Gewerbebetrieb führen und dort Container oder Ladepunkte vermieten. Die Praxis bleibt davon im Regelfall unberührt. Nötig sind saubere Trennung, eigene Aufzeichnungen und ein eigener IAB im passenden Betrieb.',
              'In einer **Gemeinschaftspraxis oder Sozietät** gilt die Abfärberegelung des § 15 Abs. 3 Nr. 1 EStG. Übt die Gesellschaft auch eine gewerbliche Tätigkeit aus, können sämtliche Einkünfte gewerblich werden. Die Rechtsprechung lässt eine Geringfügigkeit zu. Als Orientierung gelten gewerbliche Umsätze von höchstens 3 % der gesamten Nettoumsätze und höchstens 24.500 € im Jahr. Wer sich darauf stützt, sollte die Werte laufend überwachen.',
              'Häufig wird deshalb eine zweite Gesellschaft gegründet, die nur die gewerbliche Tätigkeit ausübt. Das ist machbar, führt aber zu einem eigenen Betrieb. Der IAB aus der Praxis kann dort nicht verwendet werden.',
            ],
          },
          {
            h: 'Was sich in der Praxis gut eignet',
            p: [
              'Medizintechnik, Laborgeräte, Büroausstattung, Server und Messinstrumente sind für Freiberufler die naheliegenden Investitionen. Sie werden selbst genutzt, stehen in der Praxis und werfen kaum Abgrenzungsfragen auf. Bei Fahrzeugen scheitert es häufiger, weil die private Nutzung höchstens 10 % betragen darf. Einzelheiten dazu stehen unter [IAB für Pkw](/iab-pkw).',
              'Die Gewinngrenze trifft gut verdienende Praxen schnell. Seit der neueren Rechtsprechung des Bundesfinanzhofs sind dabei auch außerbilanzielle Korrekturen zu berücksichtigen, etwa nicht abziehbare Betriebsausgaben. Wer knapp unter 200.000 € liegt, sollte diesen Punkt vor der Bildung prüfen lassen.',
            ],
          },
        ],
      },
      {
        h: 'Personengesellschaften: GbR, OHG, KG',
        p: [
          'Bei Personengesellschaften wird der IAB auf Ebene der Gesellschaft gebildet und mindert den gemeinsamen Gewinn. Die Gewinngrenze von 200.000 € gilt für den Betrieb der Gesellschaft insgesamt, nicht für jeden Gesellschafter einzeln. Bei Gesellschaften mit mehreren Gesellschaftern ist die Grenze deshalb schneller erreicht.',
          'Ein IAB kann außerdem für Wirtschaftsgüter im Sonderbetriebsvermögen eines Gesellschafters gebildet werden. Die Rechtsprechung stellt hier strenge Anforderungen daran, in welchem Vermögensbereich der IAB gebildet und die Investition vorgenommen wird. Das sollte sorgfältig geplant werden.',
        ],
        sub: [
          {
            h: 'So wirkt der IAB bei mehreren Gesellschaftern',
            p: [
              'Eine GbR mit zwei Gesellschaftern erzielt 160.000 € Gewinn und bildet einen IAB von 60.000 €. Der verbleibende Gewinn von 100.000 € wird nach dem vereinbarten Schlüssel verteilt. Bei hälftiger Beteiligung versteuert jeder 50.000 statt 80.000 €. Wie viel jeder spart, hängt von seinem übrigen Einkommen ab. Hat einer der beiden zusätzlich hohe Einkünfte, profitiert er stärker.',
              'Das kann zu Spannungen führen. Während der eine möglichst viel abziehen will, rechnet der andere in einigen Jahren mit höheren Gewinnen und hätte die Abschreibung lieber später. Sprechen Sie das vor dem Jahresabschluss an. Der IAB wird von der Gesellschaft geltend gemacht und nicht von jedem Gesellschafter nach Wunsch.',
            ],
          },
          {
            h: 'Gesamthand und Sonderbetriebsvermögen',
            p: [
              'Ein Gegenstand kann der Gesellschaft gehören oder einem einzelnen Gesellschafter, der ihn der Gesellschaft überlässt. Im zweiten Fall spricht man von **Sonderbetriebsvermögen**. § 7g Abs. 7 EStG stellt klar: Ein IAB, der vom gemeinsamen Gewinn abgezogen wurde, darf nur für Investitionen der Gesellschaft verwendet werden. Ein IAB aus dem Sonderbetriebsgewinn eines Gesellschafters gilt nur für dessen eigenes Sonderbetriebsvermögen.',
              'Für die Gewinngrenze werden dagegen gemeinsamer Gewinn und Sonderbetriebsergebnisse zusammengerechnet. Auch der Höchstbetrag von 200.000 € gilt für den gesamten Betrieb der Mitunternehmerschaft. Wer also glaubt, bei vier Gesellschaftern viermal 200.000 € abziehen zu können, irrt.',
            ],
          },
          {
            h: 'Wenn jemand ein- oder aussteigt',
            p: [
              'Ein Gesellschafterwechsel kann offene Abzüge berühren, vor allem bei Sonderbetriebsvermögen und entgeltlichen Übertragungen. Legen Sie im Gesellschaftsvertrag fest, wer eine spätere Nachzahlung wirtschaftlich trägt. Sonst muss jemand für Steuern aufkommen, deren Vorteil ein ehemaliger Partner hatte.',
            ],
          },
        ],
      },
      {
        h: 'GmbH und UG',
        p: [
          'Auch eine GmbH oder UG kann einen IAB bilden, sofern ihr Gewinn die Grenze von 200.000 € nicht überschreitet. Der Effekt ist geringer als bei Einzelunternehmern, weil die Steuerbelastung einer Kapitalgesellschaft aus Körperschaftsteuer, Solidaritätszuschlag und Gewerbesteuer zusammen meist bei rund 30 % liegt. Ein IAB von 50.000 € stundet also etwa 15.000 €.',
          'Für eine GmbH kann der IAB trotzdem interessant sein, etwa um Liquidität für die Investition zu schaffen oder um Gewinnschwankungen zu glätten. Zu beachten ist, dass der Körperschaftsteuersatz nach aktuellem Stand ab 2028 schrittweise sinken soll. Ein Steueraufschub in Jahre mit niedrigerem Satz kann dann einen zusätzlichen Vorteil bringen.',
        ],
        sub: [
          {
            h: 'Rechenbeispiel für eine GmbH',
            p: [
              'Eine GmbH in einer Gemeinde mit 400 % Hebesatz erzielt 120.000 € Gewinn. Ohne IAB zahlt sie rund 29,8 % Steuern, also etwa 35.800 €. Mit einem IAB von 50.000 € versteuert sie nur 70.000 € und zahlt knapp 20.900 €. Die Liquidität steigt um rund **14.900 €**.',
              'Kehrt sich der Vorteil ab 2028 Schritt für Schritt um, wirkt der geplante niedrigere Körperschaftsteuersatz zugunsten der GmbH. Er soll 2028 auf 14 % sinken und danach jährlich um einen weiteren Punkt, bis 2032 **10 %** erreicht sind. Werden 50.000 € Gewinn aus einem Jahr mit 15 % in ein Jahr mit 12 % verschoben, bleiben rund 1.580 € einschließlich Soli dauerhaft in der Gesellschaft.',
            ],
          },
          {
            h: 'GmbH oder Gesellschafter: Wer sollte investieren?',
            p: [
              'Bei vielen Unternehmern liegt der Gewinn in der GmbH, während das Gehalt privat versteuert wird. Dann gibt es zwei Möglichkeiten. Investiert die GmbH, mindert der IAB ihren Gewinn mit rund 30 % Entlastung. Investiert der Gesellschafter mit einem eigenen Einzelbetrieb, wirkt ein anerkannter Abzug gegen das Gehalt mit bis zu 42 oder 45 %.',
              'Die zweite Variante klingt attraktiver, braucht aber Geld im Privatvermögen. Muss es erst als Gewinn ausgeschüttet werden, kostet die Ausschüttung in der Regel rund 26,4 % Abgeltungsteuer mit Soli. Außerdem gelten dieselben Fragen zur Gewinnerzielungsabsicht und zu § 15b EStG wie bei jedem neuen Betrieb. In vielen Fällen ist die Investition deshalb dort sinnvoller, wo das Geld bereits liegt.',
            ],
          },
          {
            h: 'Holding, Schwestergesellschaft und Betriebsaufspaltung',
            p: [
              'Jede GmbH ist ein eigener Betrieb mit eigener Grenze. Ein IAB der operativen GmbH kann nicht in der Holding verwendet werden. Bei einer **Betriebsaufspaltung** können nach dem BMF-Schreiben sowohl das Besitz- als auch das Betriebsunternehmen die Förderung in Anspruch nehmen, jeweils für eigene Investitionen. Verträge zwischen den Gesellschaften müssen fremdüblich sein, damit keine verdeckte Gewinnausschüttung entsteht.',
            ],
          },
        ],
      },
      {
        h: 'Land- und Forstwirte',
        p: [
          'Land- und Forstwirte können den IAB ebenfalls nutzen. Seit 2020 gilt auch für sie die einheitliche Gewinngrenze von 200.000 €. Viele landwirtschaftliche Betriebe nutzen den IAB für Maschinen. Daneben sind Anlagen wie Agri-PV, Batteriespeicher oder Ladeinfrastruktur auf dem Hof denkbar.',
          'Eine Übersicht über geeignete Wirtschaftsgüter finden Sie im Artikel [Bewegliche Wirtschaftsgüter für den IAB](/ratgeber/bewegliche-wirtschaftsgueter).',
        ],
        sub: [
          {
            h: 'Besonderheiten auf dem Hof',
            p: [
              'Wer seinen Gewinn nach **Durchschnittssätzen** (§ 13a EStG) ermittelt, kann keinen IAB abziehen. Nötig ist eine Gewinnermittlung durch Bilanz oder Einnahmenüberschussrechnung. Vor einem Wechsel sollten alle Folgen berechnet werden, denn er wirkt sich auf viel mehr als den IAB aus.',
              'Das Wirtschaftsjahr läuft in der Landwirtschaft oft vom 1. Juli bis zum 30. Juni. Entsprechend enden die Fristen nicht am 31. Dezember. Die Lieferung im Juli kann dann zu spät sein, obwohl das Kalenderjahr noch lange läuft. Eine gewerbliche Stromerzeugung oder Vermietung bildet außerdem unter Umständen einen eigenen Betrieb neben der Landwirtschaft. Der IAB muss dann in diesem Betrieb gebildet worden sein.',
            ],
          },
        ],
      },
      {
        h: 'Rechtsformen im Vergleich',
        p: [],
        table: {
          head: ['Rechtsform', 'Wer bildet den IAB?', 'Typische Entlastung', 'Besonderheit'],
          rows: [
            ['Einzelunternehmen', 'Inhaber', '14 bis 45 % plus Zuschläge', 'Gewerbesteuer wird angerechnet'],
            ['Freiberufliche Einzelpraxis', 'Inhaber', '14 bis 45 % plus Zuschläge', 'Keine Gewerbesteuer'],
            ['GbR, OHG, KG', 'Gesellschaft', 'Je nach Gesellschafter', 'Sonderbetriebsvermögen getrennt'],
            ['GmbH, UG', 'Gesellschaft', 'Rund 30 %', 'Sätze sollen ab 2028 sinken'],
            ['Land- und Forstwirtschaft', 'Inhaber oder Gesellschaft', '14 bis 45 % plus Zuschläge', 'Nicht bei § 13a EStG'],
          ],
          note: 'Vereinfachte Übersicht. Gewinngrenze 200.000 € und Höchstbetrag 200.000 € je Betrieb gelten überall.',
        },
        after: [
          'Die Tabelle zeigt die Entlastung im Jahr der Bildung. Sie ist keine dauerhafte Ersparnis, sondern wird durch niedrigere spätere Abschreibungen wieder ausgeglichen. Dieses Grundprinzip gilt in jeder Rechtsform. Wie der Ablauf vom Abzug bis zur Investition funktioniert, erklärt der Grundlagenartikel zum [Investitionsabzugsbetrag](/investitionsabzugsbetrag).',
        ],
      },
      {
        h: 'Welche Investition zu welcher Rechtsform passt',
        p: [
          'Grundsätzlich gilt: Je näher die Investition am eigenen Betrieb liegt, desto einfacher ist sie steuerlich. [Ladepunkte](/ladeinfrastruktur-iab) für Kunden und Mitarbeiter oder [Container](/mietcontainer-iab) als Lager oder Büro passen zu vielen Betrieben gut.',
          'Wenn keine Investition für den eigenen Betrieb ansteht, kommen Betreibermodelle infrage. Bei Freiberuflern und Personengesellschaften sollte die Wahl hier besonders sorgfältig mit dem Steuerberater abgestimmt werden. Mit dem [IAB-Rechner](/iab-rechner) sehen Sie in 30 Sekunden, welche Kategorien zu Ihrem Betrag passen.',
          'Für viele Betriebe ist die ehrliche Antwort: zunächst das kaufen, was ohnehin gebraucht wird. Ein Betreibermodell ist die zweite Wahl, wenn die eigene Investition erledigt ist und trotzdem ein offener IAB bleibt.',
        ],
        sub: [
          {
            h: 'Drei typische Fälle',
            p: [
              '**Die Physiotherapeutin mit Einzelpraxis** hat einen IAB von 20.000 € offen. Sie braucht zwei Behandlungsliegen, ein Lasergerät und eine neue Telefonanlage. Zusammen kommen 40.000 € netto zusammen. Mehr Aufwand ist nicht nötig, und ein Betreibermodell wäre eine unnötige Verkomplizierung.',
              '**Das Ingenieurbüro als GbR** hat alles, was es braucht, und trotzdem 50.000 € offen. Die vier Gesellschafter überlegen, PV-Module zu kaufen. Hier steht die Abfärbung im Vordergrund. Ohne eine genaue Prüfung könnte eine kleine gewerbliche Tätigkeit das gesamte Büro gewerbesteuerpflichtig machen.',
              '**Die Handwerks-GmbH** hat 60.000 € offen und einen großen Parkplatz. Ladepunkte für Firmenwagen und Kunden, ein Lagercontainer und ein Anhänger passen unmittelbar zum Betrieb. Weil die Gesellschaft ohnehin gewerblich ist, spielt die Abfärbung keine Rolle.',
            ],
          },
        ],
      },
      {
        h: 'Wenn sich die Rechtsform ändert',
        p: [
          'Aus dem Einzelunternehmen wird eine GmbH, die Tochter übernimmt den Betrieb, oder ein Käufer steht vor der Tür. Solche Schritte sind gerade bei einem offenen IAB heikel, weil der Abzug an den Betrieb gebunden ist.',
          'Bei einer **unentgeltlichen Übertragung** des ganzen Betriebs, etwa auf die nächste Generation, führt der Nachfolger den Betrieb fort. Nach dem BMF-Schreiben ist das für den IAB grundsätzlich unschädlich. Der Nachfolger kann die geplante Investition vornehmen. Er übernimmt damit aber auch die Frist.',
          'Bei einem **Verkauf des gesamten Betriebs** können offene Abzüge, die bis dahin nicht verwendet wurden, nicht stehen bleiben. Sie werden im Jahr der Bildung rückgängig gemacht. Die Nachzahlung und mögliche Zinsen sollten Sie deshalb in Ihre Kaufpreisvorstellung einrechnen.',
          'Bei der **Einbringung in eine GmbH** kommt es darauf an, zu welchem Wert und nach welchen Vorschriften sie erfolgt. Auch die Nutzungspflicht bereits gekaufter Güter bis zum Ende des Folgejahres ist zu beachten. Klären Sie das, bevor der Notartermin steht. In vielen Fällen genügt es, die Investition vorzuziehen oder die Umwandlung um einige Monate zu verschieben.',
        ],
        sub: [
          {
            h: 'Frühzeitig an die Nachfolge denken',
            p: [
              'Wer in den nächsten drei Jahren übergeben möchte, sollte neue Abzüge nur noch mit Bedacht bilden. Fragen Sie sich, wer die Investition vornehmen wird und ob sie zur Planung des Nachfolgers passt. Ein IAB, der nur den letzten eigenen Gewinn senkt, kann für die nächste Generation zur Verpflichtung werden. Eine kurze schriftliche Absprache verhindert spätere Diskussionen. Dazu gehören der offene Betrag, das Ende der Frist und die Frage, wer bei einer Rückgängigmachung die Steuer trägt. Besonders in Familien bleibt das oft unausgesprochen, obwohl es um fünfstellige Beträge geht.',
              'Auch für den umgekehrten Fall lohnt ein Plan: Wer einen Betrieb neu gründet, kann einen IAB schon vor der Eröffnung prüfen, wenn die Gründung ernsthaft vorbereitet wird.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Kann eine GmbH einen Investitionsabzugsbetrag bilden?',
        a: 'Ja. Seit 2020 gilt für alle Betriebe einschließlich Kapitalgesellschaften eine einheitliche Gewinngrenze von 200.000 €. Der Effekt ist bei einer GmbH geringer als bei Einzelunternehmern, weil die Steuerbelastung meist bei rund 30 % liegt.',
      },
      {
        q: 'Mindert der IAB auch die Gewerbesteuer?',
        a: 'Ja. Der IAB mindert den Gewinn und damit auch den Gewerbeertrag. Bei Einzelunternehmern und Personengesellschaften wird die Gewerbesteuer zu einem großen Teil auf die Einkommensteuer angerechnet.',
      },
      {
        q: 'Dürfen Freiberufler mit dem IAB in Betreibermodelle investieren?',
        a: 'Grundsätzlich ja, aber eine gewerbliche Vermietungstätigkeit kann steuerliche Folgen für die freiberufliche Tätigkeit haben, bei Personengesellschaften bis hin zur Abfärbung auf alle Einkünfte. Das sollte vorab mit dem Steuerberater geklärt werden.',
      },
      {
        q: 'Kann ich den IAB meiner GmbH für ein privates Direktinvestment verwenden?',
        a: 'Nein. Der Abzug ist an den Betrieb der GmbH gebunden. Die GmbH müsste das Wirtschaftsgut selbst kaufen. Ihr eigener Einzelbetrieb braucht einen eigenen IAB.',
      },
      {
        q: 'Gilt die Gewinngrenze bei einer GbR pro Gesellschafter?',
        a: 'Nein. Maßgeblich ist der Gewinn der Gesellschaft einschließlich der Sonderbetriebsergebnisse. Die Grenze von 200.000 € gilt für den gesamten Betrieb.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 15 EStG', url: 'https://www.gesetze-im-internet.de/estg/__15.html' },
      { label: '§ 23 KStG', url: 'https://www.gesetze-im-internet.de/kstg_1977/__23.html' },
      { label: '§ 11 GewStG', url: 'https://www.gesetze-im-internet.de/gewstg/__11.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'iab-checkliste-jahresende',
    title: 'Checkliste: IAB-Investition vor dem Jahresende',
    seoTitle: 'IAB-Checkliste Jahresende: Frist sicher einhalten',
    description:
      'Die IAB-Frist endet am 31.12.? Mit dieser Checkliste planen Sie Investition, Lieferung, Rechnung und Nachweise rechtzeitig und vermeiden Zinsen.',
    teaser: 'Schritt für Schritt zur rechtzeitigen Investition: Lieferzeiten, Anschaffungszeitpunkt, Rechnung und Nachweise.',
    icon: '📋',
    categories: ['ladeinfrastruktur-iab', 'mietcontainer-iab', 'batteriespeicher-iab'],
    related: ['iab-frist', 'iab-direktinvestment-betreibermodell', 'degressive-afa-investitionsbooster', 'iab-voraussetzungen'],
    intro:
      'Jedes Jahr im Herbst stellen viele Unternehmer fest, dass ein IAB zum Jahresende ausläuft. Dann wird es oft hektisch. Mit dieser Checkliste gehen Sie Schritt für Schritt vor und vermeiden die typischen Fehler, die zur Rückgängigmachung des IAB führen.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Es zählt die **Lieferung oder Übergabe**, nicht die Bestellung und nicht die Zahlung.',
      'Für einen IAB aus 2023 endet die Frist am **31.12.2026**, aus 2024 am **31.12.2027**.',
      'Für die volle Verwendung sind Investitionen in Höhe des **Doppelten des IAB** nötig.',
      'Starten Sie spätestens im **September**. Im Dezember entscheidet oft die Spedition.',
    ],
    sections: [
      {
        h: '1. Frist und Betrag bestimmen',
        p: [
          'Klären Sie zuerst, welcher IAB wann ausläuft. Bei kalendergleichem Wirtschaftsjahr endet die Frist für einen IAB aus 2023 am 31.12.2026, für einen IAB aus 2024 am 31.12.2027. Bei einem abweichenden Wirtschaftsjahr gelten andere Daten. Die aktuelle Fristen-Tabelle finden Sie im Ratgeber [IAB-Frist](/ratgeber/iab-frist).',
          'Prüfen Sie dann den Betrag. Weil der IAB höchstens 50 % der Anschaffungskosten betragen darf, müssen Sie mindestens das **Doppelte des IAB** investieren, um ihn vollständig zu verwenden. Bei einem IAB von 40.000 € sind das 80.000 € netto. Investieren Sie weniger, wird der nicht genutzte Teil rückgängig gemacht.',
        ],
        sub: [
          {
            h: 'Wo Sie den Betrag finden',
            p: [
              'Der offene IAB steht nicht in jeder Bilanz. Er wird außerhalb der Buchführung abgezogen. Schauen Sie in die Anlage EÜR, die übermittelte E-Bilanz oder die steuerliche Gewinnermittlung des betreffenden Jahres. Ihre Steuerkanzlei kann Ihnen sagen, wann welcher Abzug gebildet und wie viel davon schon verwendet wurde.',
              'Haben Sie in mehreren Jahren einen IAB gebildet, ordnen Sie die Beträge nach Ablauf. Wird 2026 investiert, muss in der Steuererklärung stehen, aus welchem Abzugsjahr die Hinzurechnung stammt. Sinnvoll ist es fast immer, den ältesten Betrag zuerst zu verwenden.',
            ],
          },
          {
            h: 'Ein Beispiel mit zwei Beträgen',
            p: [
              'Ein Betrieb hat noch 20.000 € aus 2023 und 30.000 € aus 2024 offen. Er kauft im November 2026 eine Maschine für 60.000 € netto. Davon kann er bis zu 30.000 € hinzurechnen: zuerst die 20.000 € aus 2023 und dann 10.000 € aus 2024. Offen bleiben 20.000 € aus 2024, für die er bis Ende 2027 noch 40.000 € investieren kann. Würde er stattdessen nur den IAB aus 2024 verwenden, liefe der Betrag aus 2023 zum Jahresende ab.',
            ],
          },
        ],
      },
      {
        h: '2. Passende Kategorie wählen',
        p: [
          'Überlegen Sie, ob eine Investition für den eigenen Betrieb ansteht. Das ist steuerlich meist die einfachste Lösung. Wenn nicht, kommen Wirtschaftsgüter infrage, die vermietet oder über einen Betreiber genutzt werden. Kurz vor Fristende zählen vor allem Lieferfähigkeit und ein klarer Anschaffungszeitpunkt.',
          'Kurze Lieferzeiten gibt es oft bei [Ladeinfrastruktur](/ladeinfrastruktur-iab) und [Containern](/mietcontainer-iab). Einen Überblick nach Budget und Ziel gibt der [IAB-Rechner](/iab-rechner).',
        ],
        sub: [
          {
            h: 'Was kurzfristig realistisch ist',
            p: [
              'Ware, die beim Händler steht, ist wenige Wochen vor der Frist viel wert. Werkzeuge, Maschinen, IT, Möbel, Anhänger und fertige Container lassen sich oft noch beschaffen. Alles, was Genehmigungen, Tiefbau oder einen Netzanschluss braucht, ist im November schwierig. Eine Wallbox im Karton ist zwar schnell geliefert, aber unter Umständen noch nicht betriebsbereit, wenn die Installation Teil des Auftrags ist.',
              'Mehrere kleine Güter sind erlaubt. Der IAB ist nicht an einen bestimmten Gegenstand gebunden. Zehn Laptops, drei Regalsysteme und ein Gabelstapler können zusammen denselben Betrag erreichen wie eine große Anlage. Auch geringwertige Wirtschaftsgüter zählen mit.',
            ],
          },
          {
            h: 'Wenn Sie nur einen Teil schaffen',
            p: [
              'Eine halbe Lösung ist besser als keine. Jeder Euro begünstigte Investition sichert bis zu 50 Cent des Abzugs. Wer 40.000 € offen hat und im Dezember noch für 30.000 € netto sinnvoll einkaufen kann, behält 15.000 € des IAB und löst nur 25.000 € auf. Es geht also nicht um alles oder nichts. Das nimmt Druck aus der Entscheidung und verhindert, dass aus Angst vor der Frist zu viel gekauft wird.',
              'Schreiben Sie dafür zwei Listen. Auf die erste kommt alles, was der Betrieb in den nächsten zwölf Monaten ohnehin anschaffen wollte. Auf die zweite kommt, was vermietet oder über einen Betreiber genutzt werden könnte. Arbeiten Sie die erste Liste vollständig ab, bevor Sie die zweite überhaupt öffnen. Häufig stellt sich heraus, dass Ersatzgeräte, Werkzeuge und IT bereits einen großen Teil des Betrags abdecken.',
              'Achten Sie bei der zweiten Liste auf den laufenden Aufwand. Ein Gut, das vermietet wird, braucht Verträge, Versicherung und eine jährliche Abrechnung. Wer das im Dezember nicht mehr ordentlich prüfen kann, sollte es lassen.',
            ],
          },
        ],
      },
      {
        h: '3. Lieferzeit und Anschaffungszeitpunkt absichern',
        p: [
          'Für die Frist zählt die **Anschaffung**, also der Zeitpunkt, an dem Sie das wirtschaftliche Eigentum erlangen. Das ist in der Regel die Lieferung bzw. Übergabe, nicht die Bestellung und nicht die Zahlung. Eine Anzahlung im Dezember reicht nicht, wenn die Ware erst im Januar kommt.',
          'Lassen Sie sich den Liefer- oder Übergabetermin deshalb vertraglich zusichern und planen Sie einen Puffer ein. Im Dezember sind Lieferketten und Speditionen oft ausgelastet, und viele Betriebe machen zwischen den Jahren Pause.',
        ],
        sub: [
          {
            h: 'Formulierungen, auf die es im Vertrag ankommt',
            p: [
              '„Lieferung voraussichtlich KW 51“ ist keine Zusage. Besser ist ein fester Termin mit einer Regelung, was bei Verspätung passiert. Denkbar sind ein Rücktrittsrecht oder Schadenersatz. Ob ein Verkäufer Ihren Steuernachteil übernimmt, ist allerdings Verhandlungssache und in vorgedruckten Bedingungen oft ausgeschlossen.',
              'Muss der Verkäufer auch **montieren und in Betrieb nehmen**, reicht die Anlieferung der Einzelteile meist nicht. Hier kommt es auf die Abnahme an. Bei einem Kauf, bei dem Sie selbst montieren lassen, kann dagegen schon die Lieferung des betriebsbereiten Geräts zählen. Lassen Sie diesen Punkt vor der Unterschrift klären, wenn der Termin knapp ist.',
            ],
          },
          {
            h: 'Selbst abholen kann die Frist retten',
            p: [
              'Ist die Ware fertig, aber keine Spedition mehr verfügbar, können Sie sie selbst abholen oder abholen lassen. Dokumentieren Sie die Übergabe mit Datum, Unterschriften und Fotos. Bei größeren Objekten kommt auch in Betracht, dass der Verkäufer sie für Sie verwahrt und Ihnen der Besitz vertraglich eingeräumt wird. Solche Konstruktionen müssen sorgfältig formuliert und tatsächlich gelebt werden. Verlassen Sie sich darauf nicht ohne steuerlichen Rat.',
            ],
          },
        ],
      },
      {
        h: '4. Unterlagen vollständig sammeln',
        p: ['Für Ihre Buchhaltung und eine mögliche Prüfung durch das Finanzamt sollten Sie folgende Unterlagen haben:'],
        list: [
          'Kaufvertrag oder Auftragsbestätigung mit genauer Bezeichnung des Wirtschaftsguts',
          'Rechnung mit Nettobetrag und ausgewiesener Umsatzsteuer',
          'Liefer- oder Übergabeprotokoll mit Datum',
          'Seriennummern oder Anlagenliste bei Direktinvestments',
          'Miet- oder Betreibervertrag, falls das Wirtschaftsgut vermietet wird',
          'Nachweis über die betriebliche Nutzung, bei Fahrzeugen ein Fahrtenbuch',
        ],
        sub: [
          {
            h: 'Ein Ordner pro Investition',
            p: [
              'Legen Sie einen digitalen Ordner an und benennen Sie die Dateien verständlich: „2026-12-04 Lieferschein Container“. Fotos vom Typenschild und vom Standort ergänzen die Papiere. Prüfer schauen manchmal erst Jahre später. Dann erinnert sich niemand mehr, warum die Rechnung im Januar geschrieben wurde, obwohl die Lieferung im Dezember stattfand.',
              'Das Rechnungsdatum allein entscheidet nicht. Wurde im Dezember geliefert und im Januar berechnet, kann die Anschaffung trotzdem noch im alten Jahr liegen. Umgekehrt rettet eine Rechnung vom Dezember keine Lieferung im Januar. Deshalb ist der Lieferschein das wichtigste Dokument der ganzen Akte.',
            ],
          },
        ],
      },
      {
        h: '5. Nutzung für zwei Jahre sicherstellen',
        p: [
          'Mit der Anschaffung ist der IAB noch nicht endgültig gesichert. Im Jahr der Anschaffung und im Folgejahr muss das Wirtschaftsgut vermietet oder zu mindestens 90 % betrieblich genutzt werden. Ein Verkauf, eine Entnahme oder eine überwiegend private Nutzung in diesem Zeitraum führen zur rückwirkenden Korrektur.',
          'Bei Betreibermodellen sollte der Vertrag diese Zeit mindestens abdecken. Mehr dazu im Artikel [IAB-Direktinvestments und Betreibermodelle](/ratgeber/iab-direktinvestment-betreibermodell).',
        ],
        sub: [
          {
            h: 'Termine nach dem Kauf',
            p: [
              'Tragen Sie sich das Ende der Bindung in den Kalender ein. Bei einer Anschaffung im Dezember 2026 ist das der 31.12.2027. Vorher sollten Sie das Gut weder verkaufen noch verschenken, ins Privatvermögen nehmen oder in einen anderen Betrieb überführen. Wird ein Gerät gestohlen oder durch einen Brand zerstört, sieht das BMF-Schreiben Ausnahmen vor. Sichern Sie in einem solchen Fall Polizeibericht und Versicherungsunterlagen.',
              'Bei einer Vermietung prüfen Sie, ob der Mietvertrag lückenlos läuft. Wird das Gut zwischendurch frei, sollte es weiter zur Vermietung bereitstehen und nicht privat genutzt werden. Wie streng die Grenze ist, steht unter [IAB-Voraussetzungen](/iab-voraussetzungen).',
            ],
          },
        ],
      },
      {
        h: '6. Steuerberater frühzeitig einbinden',
        p: [
          'Ihr Steuerberater kennt Ihre Zahlen und kann einschätzen, ob die geplante Investition zu Ihrem Betrieb passt, wie sich IAB, [Sonderabschreibung](/sonderabschreibung-7g) und gegebenenfalls die [degressive Abschreibung](/degressive-afa) auswirken und ob eine Teilverwendung oder eine freiwillige Rückgängigmachung sinnvoller ist.',
          'Wer früh plant, hat mehr Auswahl. Wer erst im Dezember sucht, muss oft nehmen, was noch lieferbar ist.',
        ],
        sub: [
          {
            h: 'Diese Fragen sparen im Gespräch Zeit',
            p: [
              'Kommen Sie mit einer kurzen Liste: Welche Beträge laufen ab? Ist die Hinzurechnung in voller Höhe sinnvoll? Nehmen wir die Sonderabschreibung sofort oder verteilt? Linear oder degressiv? Reicht der Vertrag als Nachweis? Ändern sich die Vorauszahlungen? Mit diesen Fragen dauert das Gespräch oft keine halbe Stunde.',
              'Schicken Sie Angebot und Vertragsentwurf vorab. Im Dezember sind Kanzleien ausgelastet. Wer am 20. Dezember einen zwanzigseitigen Betreibervertrag zur Prüfung sendet, bekommt vermutlich keine gründliche Antwort mehr.',
            ],
          },
        ],
      },
      {
        h: 'Der Zeitplan von September bis Silvester',
        p: [
          'Die sechs Schritte lassen sich gut auf vier Monate verteilen. So könnte ein entspannter Ablauf aussehen:',
        ],
        table: {
          head: ['Zeitraum', 'Aufgabe', 'Ergebnis'],
          rows: [
            ['September', 'Offene Beträge und Fristen klären', 'Liste mit Beträgen'],
            ['Oktober', 'Angebote einholen, Lieferzeiten vergleichen', 'Zwei bis drei Angebote'],
            ['Anfang November', 'Verträge prüfen lassen', 'Freigabe durch die Kanzlei'],
            ['Mitte November', 'Bestellen, Termin bestätigen lassen', 'Vertrag mit festem Datum'],
            ['Anfang Dezember', 'Lieferung, Abnahme, Fotos', 'Übergabeprotokoll'],
            ['Bis 20. Dezember', 'Unterlagen vervollständigen', 'Vollständiger Ordner'],
            ['Zwischen den Jahren', 'Nur noch Notfälle', 'Puffer'],
          ],
          note: 'Beispiel für ein kalendergleiches Wirtschaftsjahr. Bei abweichendem Wirtschaftsjahr verschieben sich die Termine.',
        },
        after: [
          'Der Plan enthält bewusst Luft. Geht ein Angebot nicht auf, bleibt im Oktober Zeit für ein anderes. Steigt ein Lieferant im November aus, lässt sich vielleicht noch ein Gerät aus dem Lager finden. Fällt dieselbe Absage erst am 18. Dezember, ist die Frist wahrscheinlich verloren.',
          'Wer diesen Artikel erst im Dezember liest, sollte die Reihenfolge umdrehen. Beginnen Sie mit der Frage, was bis zu welchem Tag geliefert werden kann. Rufen Sie an, statt E-Mails zu schreiben. Fragen Sie nach Lagerware, Vorführgeräten und gebrauchten Maschinen, denn auch Gebrauchtes ist beim IAB begünstigt. Und setzen Sie sich einen letzten Entscheidungstag, an dem Sie ohne gute Lösung die [Auflösung](/iab-aufloesen) vorbereiten.',
        ],
      },
      {
        h: 'Und wenn es nicht mehr klappt?',
        p: [
          'Wenn absehbar ist, dass keine passende Investition rechtzeitig erfolgt, können Sie den IAB auch [freiwillig vorzeitig auflösen](/iab-aufloesen). Die Steuernachzahlung fällt dann ebenfalls an, aber der Zinslauf lässt sich unter Umständen begrenzen. Ob das sinnvoll ist, klären Sie mit Ihrem Steuerberater.',
          'Wenn Sie noch Zeit haben, lohnt sich ein Blick auf die verfügbaren Kategorien. Über unser [Anfrageformular](/so-funktionierts#anfrage) melden sich passende Anbieter bei Ihnen, kostenlos und unverbindlich.',
        ],
        sub: [
          {
            h: 'Was der Verzicht kostet',
            p: [
              'Ein Beispiel: Ein lediger Unternehmer hat 2023 einen IAB von 50.000 € gebildet und damals 120.000 € zu versteuern gehabt. Wird der Abzug rückgängig gemacht, zahlt er die damalige Ersparnis von rund 23.000 € nach. Dazu kommen Zinsen von 0,15 % pro Monat, die für 2023 seit dem 1. Juli 2025 laufen. Wird der Bescheid Ende Juni 2027 geändert, sind das 24 Monate oder 3,6 % auf 21.000 € Einkommensteuer, also rund 760 €.',
              'Die Zinsen sind damit überschaubar. Das eigentliche Problem ist die Liquidität. Wer die 23.000 € nicht zurückgelegt hat, braucht kurzfristig Geld. Trotzdem kann das günstiger sein, als 100.000 € in eine Anlage zu stecken, die nicht zum Betrieb passt und jedes Jahr Verlust macht. Rechnen Sie beide Wege nebeneinander.',
            ],
          },
        ],
      },
      {
        h: 'Die häufigsten Fehler kurz vor der Frist',
        p: [
          '**Zu wenig investiert.** Ein IAB von 40.000 € und eine Anschaffung für 60.000 € passen nicht zusammen. Verwendbar sind höchstens 30.000 €, der Rest wird aufgelöst. Vielleicht fehlen nur 20.000 € für ein zweites sinnvolles Gut.',
          '**Brutto statt netto gerechnet.** Wer zum Vorsteuerabzug berechtigt ist, rechnet mit den Nettokosten. 80.000 € brutto sind bei 19 % Umsatzsteuer nur rund 67.200 € netto.',
          '**Das falsche Gut gekauft.** Gebäude, Grundstücke, Rechte und Beteiligungen sind nicht begünstigt. Bei Software kommt es auf die Art an. Im Zweifel hilft die Übersicht [Bewegliche Wirtschaftsgüter](/ratgeber/bewegliche-wirtschaftsgueter).',
          '**Im falschen Betrieb gekauft.** Hat die GmbH den IAB gebildet, muss die GmbH kaufen. Eine Rechnung auf den Geschäftsführer persönlich hilft ihr nicht.',
          '**Geleast statt gekauft.** Beim üblichen Leasing bleibt die Leasinggesellschaft Eigentümerin. Dann haben Sie nichts angeschafft. Ein Mietkauf oder eine Bankfinanzierung kann anders zu beurteilen sein.',
          '**Die Hinzurechnung vergessen.** Auch nach einer rechtzeitigen Investition muss der IAB in der Steuererklärung ausdrücklich hinzugerechnet werden. Fehlt das und ist der Bescheid nicht mehr änderbar, kann der Abzug verloren gehen.',
          '**Unter Druck unterschrieben.** Im Dezember werden überteuerte Anlagen gern mit dem Hinweis auf die Frist verkauft. Prüfen Sie auch jetzt, was vergleichbare Güter kosten. Die Frist ist ein Grund zur Eile, aber kein Grund für einen schlechten Preis.',
        ],
      },
      {
        h: 'Nach dem Jahreswechsel: was noch zu tun ist',
        p: [
          'Wenn das Gut rechtzeitig im Betrieb steht, ist der schwierigste Teil geschafft. Im Januar folgt die Nacharbeit. Prüfen Sie, ob die Rechnung richtig adressiert ist und die Bezeichnung zum Lieferschein passt. Fehler lassen sich jetzt leichter korrigieren als zwei Jahre später.',
          'Geben Sie die Unterlagen an die Kanzlei weiter und vermerken Sie ausdrücklich, aus welchem Jahr der verwendete IAB stammt. Klären Sie, ob die Kürzung der Anschaffungskosten vorgenommen wird und welche Abschreibung danach sinnvoll ist. Wie das in der Buchhaltung aussieht, zeigt der Artikel [IAB buchen](/iab-buchen).',
          'Planen Sie anschließend das neue Jahr. Wer wieder investieren möchte, kann prüfen, ob ein neuer IAB für das abgelaufene Wirtschaftsjahr in Betracht kommt. Dann haben Sie bis zu drei Jahre Zeit und müssen nicht noch einmal im Dezember telefonieren. Notieren Sie das neue Fristende sofort im Kalender, mit einer Erinnerung zwölf und sechs Monate vorher.',
          'Hat die Lieferung trotz aller Mühe nicht geklappt, warten Sie nicht auf eine Nachfrage des Finanzamts. Besprechen Sie mit Ihrer Kanzlei, wie der Abzug korrigiert und die Nachzahlung finanziert wird. Je früher die Korrektur erfolgt, desto kürzer ist der Zeitraum, für den Zinsen anfallen. Den Ablauf beschreibt der Artikel zur [Rückgängigmachung](/iab-rueckgaengigmachung).',
          'Notieren Sie sich zum Schluss, was dieses Jahr gehakt hat. Kam ein Angebot zu spät? Fehlte eine Unterschrift? War die Spedition ausgebucht? Drei Stichworte genügen. Sie sind die beste Vorbereitung auf den nächsten IAB, weil sich dieselben Engpässe erfahrungsgemäß wiederholen. Und wenn alles glattging, heben Sie diese Liste als Vorlage auf.',
        ],
      },
    ],
    faq: [
      {
        q: 'Reicht eine Bestellung im Dezember, um die IAB-Frist einzuhalten?',
        a: 'In der Regel nicht. Entscheidend ist die Anschaffung, also der Übergang des wirtschaftlichen Eigentums mit Lieferung oder Übergabe. Eine Bestellung oder Anzahlung allein genügt meist nicht.',
      },
      {
        q: 'Wie viel muss ich investieren, um meinen IAB voll zu nutzen?',
        a: 'Mindestens das Doppelte des IAB, weil der IAB höchstens 50 % der Anschaffungskosten betragen darf. Bei einem IAB von 40.000 € sind also mindestens 80.000 € netto nötig.',
      },
      {
        q: 'Kann ich einen IAB freiwillig rückgängig machen?',
        a: 'Ja, ein IAB kann auch vor Ablauf der Frist freiwillig rückgängig gemacht werden. Die Steuer wird dann nachgezahlt, der Zinslauf lässt sich unter Umständen begrenzen. Klären Sie das mit Ihrem Steuerberater.',
      },
      {
        q: 'Zählt das Rechnungsdatum oder das Lieferdatum?',
        a: 'In der Regel das Datum der Lieferung oder Übergabe, weil dann das wirtschaftliche Eigentum übergeht. Die Rechnung ist ein wichtiger Beleg, ersetzt die Lieferung aber nicht.',
      },
      {
        q: 'Kann ich den IAB mit mehreren kleinen Anschaffungen verwenden?',
        a: 'Ja. Der Abzug ist nicht an ein bestimmtes Wirtschaftsgut gebunden. Für jedes begünstigte Gut können bis zu 50 % der Anschaffungskosten hinzugerechnet werden, bis der Betrag verbraucht ist.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 9a EStDV', url: 'https://www.gesetze-im-internet.de/estdv_1955/__9a.html' },
      { label: '§ 233a AO', url: 'https://www.gesetze-im-internet.de/ao_1977/__233a.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // Wissenswertes: broader topics around investing and taxes
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'photovoltaik-investment',
    path: '/pv-direktinvestment',
    group: 'wissenswertes',
    title: 'Photovoltaik-Investment: So funktioniert das Direktinvestment',
    seoTitle: 'Photovoltaik-Investment: Direktinvestment in einen Solarpark',
    description:
      'Photovoltaik-Investment für Unternehmer: So investieren Sie per Direktinvestment in einen Solarpark. Einnahmen, Kosten, Abschreibung und Risiken erklärt.',
    teaser: 'Module kaufen, Strom verkaufen lassen: wie PV-Direktinvestments funktionieren und worauf es bei Erträgen und Risiken ankommt.',
    icon: '☀️',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab'],
    related: ['iab-photovoltaik', 'batteriespeicher-investment', 'iab-direktinvestment-betreibermodell', 'degressive-afa-investitionsbooster'],
    intro:
      'Photovoltaik gehört zu den bekanntesten Sachwertinvestitionen für Unternehmer. Statt eine Anlage auf das eigene Dach zu setzen, können Sie auch Module in einem größeren Solarpark oder auf fremden Dächern erwerben und von einem Betreiber bewirtschaften lassen. Dieser Artikel erklärt, wie solche Modelle aufgebaut sind, woher die Erträge kommen und welche Risiken Sie kennen sollten.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Beim PV-Direktinvestment gehören Ihnen **bestimmte Module oder Anlagenteile**, ein Betreiber kümmert sich um den Rest.',
      'Einnahmen kommen aus Einspeisevergütung, Direktvermarktung, Stromlieferverträgen oder einer **festen Pacht**.',
      'Laut AfA-Tabelle beträgt die Nutzungsdauer **20 Jahre**. Planen Sie auch Ihr Kapital für einen langen Zeitraum ein.',
      'Die wichtigsten Stellschrauben sind **Kaufpreis je kWp, Ertrag, Strompreis, Kosten** und die Qualität der Verträge.',
    ],
    sections: [
      {
        h: 'Zwei Wege: eigene Anlage oder in einen Solarpark investieren',
        p: [
          'Bei einer **eigenen Anlage** installieren Sie Module auf Ihrem Betriebsgebäude und nutzen den Strom selbst oder speisen ihn ein. Sie kümmern sich um Planung, Netzanschluss und Betrieb oder beauftragen einen Installateur.',
          'Bei einem **Direktinvestment** kaufen Sie ein konkret bezeichnetes Paket von [PV-Modulen](/photovoltaik-iab) in einer bestehenden oder geplanten Anlage. Ein Betreiber pachtet oder mietet die Module, verkauft den Strom und zahlt Ihnen eine feste Pacht oder eine Beteiligung an den Erlösen. Sie werden Eigentümer der Module, müssen sich aber nicht um den Betrieb kümmern. Wie solche Betreibermodelle allgemein funktionieren, erklärt der Artikel [IAB-Direktinvestments und Betreibermodelle](/ratgeber/iab-direktinvestment-betreibermodell).',
          'Beide Wege haben ihre Berechtigung. Für das eigene Dach spricht, dass jede selbst verbrauchte Kilowattstunde den Einkauf aus dem Netz ersetzt. Das ist oft der wirtschaftlichste Teil einer Solaranlage. Für das Direktinvestment spricht, dass Sie weder ein geeignetes Dach noch Zeit für Bau und Betrieb brauchen. Wer zur Miete arbeitet oder ein verschattetes Gebäude hat, kann auf diesem Weg trotzdem in Photovoltaik investieren.',
        ],
        sub: [
          {
            h: 'Freifläche oder fremdes Dach',
            p: [
              'Innerhalb der Direktinvestments gibt es zwei Bauarten. **Freiflächenanlagen** stehen auf Äckern, Grünland oder ehemaligen Gewerbeflächen. Sie sind gut zugänglich, lassen sich optimal ausrichten und profitieren von ihrer Größe. Dafür hängen sie von Baurecht und Pachtvertrag ab.',
              '**Dachanlagen** auf Hallen, Ställen oder Supermärkten nutzen Flächen, die ohnehin da sind. Hier kommt ein weiterer Vertragspartner ins Spiel, der Gebäudeeigentümer. Was geschieht, wenn das Dach saniert werden muss, das Gebäude verkauft wird oder der Mieter insolvent ist, der den Strom vor Ort abnehmen sollte? Solche Fragen stellen sich auf der Freifläche nicht.',
            ],
          },
          {
            h: 'Neubau oder Bestandsanlage',
            p: [
              'Bei einem **Neubauprojekt** kaufen Sie, bevor oder während gebaut wird. Sie tragen ein gewisses Fertigstellungsrisiko, bekommen dafür neue Technik mit voller Herstellergarantie. Bei einer **Bestandsanlage** gibt es echte Ertragsdaten aus mehreren Jahren, was jede Prognose verbessert. Dafür sind Garantien und Vergütung teilweise schon abgelaufen. Für den IAB sind neue und gebrauchte Wirtschaftsgüter gleichermaßen möglich.',
            ],
          },
        ],
      },
      {
        h: 'Was Kilowattpeak, Ertrag und Kaufpreis miteinander zu tun haben',
        p: [
          'Angebote für Solarmodule lassen sich vergleichen, sobald man drei Größen kennt. Die **Leistung** wird in Kilowattpeak (kWp) angegeben. Sie beschreibt, was die Module unter genormten Bedingungen liefern. Der **spezifische Ertrag** sagt, wie viele Kilowattstunden ein kWp pro Jahr am konkreten Standort bringt. Und der **Preis je kWp** zeigt, was Sie dafür bezahlen.',
          'Ein einfaches Rechenbeispiel: Sie kaufen 60 kWp für 60.000 € netto, also für 1.000 € je kWp. Bei einem angenommenen Ertrag von 1.000 kWh je kWp erzeugt Ihr Paket 60.000 kWh im Jahr. Bei einem angenommenen Erlös von 7 Cent je Kilowattstunde sind das 4.200 € Einnahmen vor Kosten. Ziehen Sie 1.200 € für Pacht, Wartung, Versicherung und Verwaltung ab, bleiben 3.000 €.',
          'Diese 3.000 € entsprechen 5 % des Kaufpreises. Das ist aber **nicht Ihre Rendite**, denn in den 5 % steckt auch die Rückzahlung Ihres eigenen Geldes. Fließen 20 Jahre lang jeweils 3.000 € und ist die Anlage danach nichts mehr wert, haben Sie genau Ihren Einsatz zurück. Alle Werte sind Annahmen. Wie Sie daraus eine echte Rendite berechnen, zeigt der Artikel [Photovoltaik-Rendite](/photovoltaik-rendite).',
          'Das Beispiel macht deutlich, wo die Hebel liegen. Sinkt der Kaufpreis von 1.000 auf 800 € je kWp, zahlen Sie 12.000 € weniger für denselben Strom. Steigt der Erlös um 1 Cent, nehmen Sie 600 € im Jahr mehr ein. Fragen Sie deshalb immer nach diesen drei Zahlen, bevor Sie über Prozentwerte reden.',
        ],
      },
      {
        h: 'Woher die Erträge kommen',
        p: ['Eine PV-Anlage verdient Geld mit dem erzeugten Strom. Je nach Modell gibt es unterschiedliche Erlösquellen:'],
        list: [
          '**Einspeisevergütung:** ein gesetzlich festgelegter Preis pro Kilowattstunde, meist für kleinere Anlagen. Seit dem Solarspitzengesetz von 2025 erhalten neue Anlagen in Zeiten negativer Börsenstrompreise keine Vergütung.',
          '**Direktvermarktung:** Der Strom wird an der Börse verkauft. Dazu kommt die Marktprämie, wenn der Börsenpreis unter dem anzulegenden Wert liegt.',
          '**Stromlieferverträge (PPA):** Ein Abnehmer kauft den Strom über viele Jahre zu einem vereinbarten Preis.',
          '**Feste Pacht:** Bei vielen Direktinvestments zahlt der Betreiber eine fixe Pacht, unabhängig vom Stromertrag. Das Ertragsrisiko liegt dann beim Betreiber, Sie tragen dafür sein Ausfallrisiko.',
        ],
        after: [
          'Wie Sie aus den beworbenen Prozentzahlen die echte Rendite machen und welche Kosten oft fehlen, zeigt [Photovoltaik-Rendite](/photovoltaik-rendite).',
        ],
        sub: [
          {
            h: 'Warum der Zeitpunkt der Einspeisung immer wichtiger wird',
            p: [
              'Solarstrom entsteht, wenn die Sonne scheint, und zwar bei allen Anlagen im Land gleichzeitig. An sonnigen Tagen drückt das den Börsenpreis am Mittag, manchmal bis unter null. Der durchschnittliche Preis, den Solarstrom erzielt, liegt deshalb oft unter dem allgemeinen Durchschnittspreis an der Börse. Wenn ein Angebot mit dem allgemeinen Strompreis rechnet, ist es zu optimistisch.',
              'Gegenmittel gibt es mehrere. Anlagen, die nach Osten und Westen ausgerichtet sind, liefern mehr Strom am Morgen und am Abend. Ein [Batteriespeicher](/batteriespeicher-investment) verschiebt die Mittagsspitze. Ein langfristiger Stromliefervertrag legt den Preis für Jahre fest, bindet Sie aber an die Zahlungsfähigkeit des Abnehmers. Und eine feste Pacht nimmt Ihnen das Thema ganz ab, solange der Pächter zahlt.',
            ],
          },
          {
            h: 'Was nach der gesetzlichen Förderung kommt',
            p: [
              'Eine nach dem EEG geförderte Anlage erhält ihre Unterstützung in der Regel für 20 Jahre. Danach läuft sie technisch meist weiter, muss ihren Strom aber ohne diese Absicherung verkaufen. Ob sich der Weiterbetrieb lohnt, hängt dann von Strompreis, Pacht und Reparaturbedarf ab. Seriöse Prognosen weisen diese Phase getrennt aus und rechnen dort besonders vorsichtig.',
            ],
          },
        ],
      },
      {
        h: 'Kosten und Abschreibung',
        p: [
          'Neben dem Kaufpreis fallen laufende Kosten an: Flächenpacht, Wartung, Versicherung, Direktvermarktung und Verwaltung. Bei Betreibermodellen sind diese Kosten oft in der Pacht verrechnet. Lassen Sie sich genau aufschlüsseln, was enthalten ist. Alle Beträge auf iab.investments sind netto.',
          'PV-Anlagen werden laut amtlicher AfA-Tabelle in der Regel über **20 Jahre** abgeschrieben. Für bewegliche Wirtschaftsgüter, die zwischen Juli 2025 und Ende 2027 angeschafft werden, ist zusätzlich die [degressive Abschreibung von bis zu 30 %](/degressive-afa) möglich. Wie sich ein Investitionsabzugsbetrag auf eine PV-Investition auswirkt, lesen Sie im Artikel [IAB für Photovoltaik](/iab-photovoltaik).',
          'Auch die Umsatzsteuer gehört in die Planung. Als umsatzsteuerpflichtiger Unternehmer bekommen Sie die Vorsteuer aus dem Kauf in der Regel zurück, müssen sie bei größeren Beträgen aber zunächst vorstrecken. Bei 60.000 € netto sind das 11.400 €. Planen Sie diese Zwischenfinanzierung ein. Wer als Kleinunternehmer keine Vorsteuer ziehen darf, zahlt den Bruttopreis. Für kleine Anlagen an Wohngebäuden gilt ein eigener Steuersatz von 0 %, der bei Solarparks in der Regel nicht hilft.',
        ],
        sub: [
          {
            h: 'Gewerbe, Kammer und Versicherungen',
            p: [
              'Mit einem Direktinvestment, bei dem Sie Strom verkaufen, üben Sie in der Regel eine gewerbliche Tätigkeit aus. Das kann eine Gewerbeanmeldung, eine zusätzliche Gewinnermittlung und einen Eintrag im Marktstammdatenregister nach sich ziehen. Verpachten Sie nur die Module, kann die Einordnung anders ausfallen. Wer bisher freiberuflich oder angestellt arbeitet, sollte auch prüfen, ob sich etwas bei Krankenversicherung oder Nebentätigkeitsgenehmigung ändert. Das sind keine Gründe gegen ein Investment, aber sie kosten Zeit und etwas Geld.',
            ],
          },
        ],
      },
      {
        h: 'Risiken realistisch einschätzen',
        p: ['Photovoltaik gilt als etablierte Technik, ist aber kein risikoloses Investment:'],
        list: [
          '**Preisrisiko:** Börsenstrompreise schwanken, und zur Mittagszeit sinken sie bei viel Solarstrom immer häufiger stark ab.',
          '**Ertragsrisiko:** Sonnenstunden, Verschattung und die jährliche Leistungsminderung der Module beeinflussen die Strommenge.',
          '**Betreiberrisiko:** Fällt der Betreiber aus, fehlen Pacht oder Erlöse.',
          '**Standortrisiko:** Netzanschluss, Flächenpacht und Genehmigungen müssen für die ganze Laufzeit gesichert sein.',
        ],
        after: [
          'Renditeangaben stammen von den Anbietern und sind nicht garantiert. Prüfen Sie jedes Angebot so, als gäbe es keinen Steuervorteil.',
        ],
        sub: [
          {
            h: 'Technische Prüfung: Darauf achten Gutachter',
            p: [
              'Einen Solarpark erkennt man nicht am Prospektfoto. Aussagekräftig sind ein unabhängiges **Ertragsgutachten**, die Datenblätter der Module und Wechselrichter sowie das Protokoll der Abnahme. Bei Bestandsanlagen kommen die Ertragsdaten der letzten Jahre hinzu. Weichen sie deutlich vom Gutachten ab, gibt es dafür hoffentlich eine gute Erklärung.',
              'Wechselrichter halten oft nicht so lange wie Module. In einer Kalkulation über 20 Jahre muss deshalb mindestens ein Austausch oder eine Rücklage auftauchen. Dasselbe gilt für den Rückbau, zu dem Pachtverträge und Baugenehmigungen den Eigentümer häufig verpflichten. Fragen Sie, wer dafür zahlt und ob das Geld bereits hinterlegt ist.',
            ],
          },
          {
            h: 'Rechtliche Prüfung: Eigentum, Fläche, Netz',
            p: [
              'Bei den Verträgen zählen drei Fragen. Gehören Ihnen **bestimmte Module**, erkennbar an Seriennummern und einem Lageplan? Ist die **Fläche** für die gesamte Laufzeit gesichert, am besten auch im Grundbuch? Und ist der **Netzanschluss** vorhanden oder verbindlich zugesagt? Fehlt eine dieser drei Säulen, steht das ganze Projekt schief, egal wie gut die Sonne scheint.',
            ],
          },
        ],
      },
      {
        h: 'Vom Angebot zum eigenen Modulpaket',
        p: [
          'Der Weg beginnt mit dem Betrag. Haben Sie einen IAB offen, rechnen Sie rückwärts: Das Doppelte des IAB ist die Summe, die Sie netto investieren müssten, um ihn vollständig zu verwenden. Entscheiden Sie dann, ob Ihnen eine feste Pacht oder eine Erlösbeteiligung lieber ist. Diese Entscheidung prägt das Risiko stärker als die Wahl des Standorts.',
          'Vergleichen Sie mindestens zwei Projekte anhand derselben Liste: Preis je kWp, spezifischer Ertrag, Erlösannahme, Kosten, Laufzeit, Rückbau, Regelung bei Ausfall des Betreibers. Tragen Sie die Werte in eine kleine Tabelle ein. Lücken sind dabei genauso wertvoll wie Zahlen, denn sie zeigen, wo Sie nachfragen müssen.',
          'Nach der Auswahl prüfen Steuerberater und gegebenenfalls Anwalt die Verträge. Erst dann folgen Unterschrift, Zahlung und Übergabe. Achten Sie darauf, dass Zahlungen an nachvollziehbare Schritte geknüpft sind, zum Beispiel an Lieferung und Montage. Wer den vollen Preis Monate vor Baubeginn überweist, gibt dem Verkäufer faktisch einen ungesicherten Kredit.',
          'Nach dem Kauf ist Ihr Aufwand überschaubar: Abrechnungen prüfen, Belege ablegen, einmal im Jahr die Erträge mit der Prognose vergleichen. Bleiben sie ohne erkennbaren Grund zurück, fragen Sie früh nach. Ein defekter Wechselrichter, der erst mit der Jahresabrechnung auffällt, hat Sie bereits einen Sommer gekostet.',
        ],
      },
      {
        h: 'Typische Denkfehler beim Solarinvestment',
        p: [
          'Der erste Denkfehler lautet: „Die Sonne schickt keine Rechnung.“ Das stimmt, aber Verpächter, Versicherung, Wartungsfirma, Netzbetreiber und Vermarkter tun es. Laufende Kosten entscheiden über einen großen Teil des Ergebnisses, und sie steigen meist mit der allgemeinen Teuerung, während eine feste Vergütung gleich bleibt.',
          'Der zweite: „Der Staat garantiert die Einnahmen.“ Das EEG sichert bei geförderten Anlagen unter bestimmten Bedingungen einen Wert je Kilowattstunde ab. Es garantiert nicht, wie viele Kilowattstunden Ihre Anlage erzeugt, und für neue Anlagen fällt die Förderung in Stunden mit negativen Preisen weg. Auch ob eine Anlage überhaupt gefördert wird oder ihren Strom frei verkauft, steht im Einzelfall fest und nicht im Werbetext.',
          'Der dritte Denkfehler betrifft die Steuer: „Das Finanzamt bezahlt die Hälfte.“ Durch IAB und Sonderabschreibung zahlen Sie zunächst weniger Steuern. Später fehlen Ihnen dafür Abschreibungen, und die Einnahmen werden stärker besteuert. Was bleibt, ist ein Zeitvorteil und manchmal ein niedrigerer Steuersatz. Wie das genau funktioniert, lesen Sie unter [IAB für Photovoltaik](/iab-photovoltaik).',
          'Der vierte ist der teuerste: „Das Modell ist so verbreitet, da wird schon nichts passieren.“ Verbreitung ersetzt keine Prüfung. Fragen Sie nach Parks, die der Betreiber seit mindestens fünf Jahren führt, und lassen Sie sich mit Eigentümern verbinden, die dort investiert haben. Eine halbe Stunde Telefonat mit einem Bestandskunden sagt oft mehr als dreißig Seiten Hochglanz.',
          'Wenn Sie alle vier Punkte im Kopf behalten, sind Sie für das Gespräch mit einem Anbieter gut gerüstet. Notieren Sie sich vorab, welche Antwort Sie zum Aussteigen bringen würde. Diese Grenze zu ziehen ist leichter, solange noch niemand am Tisch sitzt, der verkaufen möchte.',
        ],
      },
      {
        h: 'Für wen sich ein PV-Direktinvestment eignet',
        p: [
          'Photovoltaik eignet sich für Unternehmer, die eine ausgereifte Technik und ein langes Engagement einem schnellen Gewinn vorziehen. Sie ist verständlich, gut dokumentiert und in kleineren Paketen erhältlich als manch anderes Sachgut. Die lange Nutzungsdauer macht sie auch steuerlich interessant, weil [Sonderabschreibung](/sonderabschreibung-7g) und degressive AfA hier besonders viel Aufwand vorziehen.',
          'Ungeeignet ist sie für Geld, das Sie in wenigen Jahren brauchen, und für Anleger, die schwankende Einnahmen schlecht schlafen lassen. Setzen Sie auch nicht Ihr gesamtes freies Kapital auf einen einzigen Park. Ein Hagelschaden ist versicherbar, ein insolventer Betreiber nur sehr bedingt.',
          'Wer lieber Anteile oder Aktien möchte, findet den Vergleich im Artikel [Solarpark-Anteile kaufen](/solarpark-anteile-kaufen).',
        ],
      },
      {
        h: 'PV-Angebote finden',
        p: [
          'Unter [Aktuelle Projekte](/angebote) finden Sie Projekte für [PV-Direktinvestments](/photovoltaik-iab) mit Einstiegspreis und Eckdaten. Viele Anbieter kombinieren Module inzwischen mit [Batteriespeichern](/batteriespeicher-investment), um Strom in teure Abendstunden zu verschieben. Wir stellen den Kontakt zu Anbietern her und beraten nicht zu konkreten Angeboten.',
          'Auf den Projektseiten sehen Sie zuerst die allgemeinen Eckdaten. Die ausführlichen Kennzahlen und der direkte Kontakt folgen nach Ihrer Anfrage. Nutzen Sie die Preise je kWp und die Angaben zur Einspeisung, um eine Vorauswahl zu treffen, und klären Sie alles Weitere im Gespräch mit dem Anbieter.',
          'Schreiben Sie uns, wenn Sie unsicher sind, ob Module, Speicher oder ein ganz anderes Wirtschaftsgut zu Ihrem Betrag und Ihrer Frist passt. Wir helfen bei der Orientierung und stellen den Kontakt her. Die Prüfung der Verträge und die Entscheidung bleiben bei Ihnen und Ihrem Steuerberater. Das ist uns wichtig, weil eine Investition über zwanzig Jahre nicht auf der Empfehlung eines Portals beruhen sollte.',
        ],
      },
    ],
    faq: [
      {
        q: 'Werde ich bei einem PV-Direktinvestment Eigentümer der Module?',
        a: 'Bei einem echten Direktinvestment ja: Sie kaufen konkret bezeichnete Module, die Ihnen zugeordnet sind. Bei einer Beteiligung an einer Gesellschaft oder einem Fonds sind Sie dagegen nur Gesellschafter. Lassen Sie sich die Zuordnung im Kaufvertrag zeigen.',
      },
      {
        q: 'Über wie viele Jahre wird eine PV-Anlage abgeschrieben?',
        a: 'Laut amtlicher AfA-Tabelle in der Regel über 20 Jahre linear. Für Anschaffungen von Juli 2025 bis Ende 2027 kommt die degressive Abschreibung von bis zu 30 % in Betracht. Welche Variante für Sie günstiger ist, klären Sie mit Ihrem Steuerberater.',
      },
      {
        q: 'Was passiert bei negativen Strompreisen?',
        a: 'Neue Anlagen erhalten seit 2025 in Stunden mit negativen Börsenpreisen keine Einspeisevergütung. Bei Direktvermarktung wird die Anlage in solchen Zeiten oft abgeregelt. Fragen Sie den Anbieter, wie diese Stunden in der Ertragsprognose berücksichtigt sind.',
      },
      {
        q: 'Wie viel kostet ein PV-Direktinvestment mindestens?',
        a: 'Viele Angebote beginnen bei 100.000 bis 200.000 €, einzelne schon ab rund 50.000 €. Entscheidend ist der Preis je Kilowattpeak, denn erst er macht unterschiedlich große Pakete vergleichbar.',
      },
      {
        q: 'Muss ich für ein PV-Direktinvestment ein Gewerbe anmelden?',
        a: 'Wenn Sie den Strom selbst verkaufen oder verkaufen lassen, liegt in der Regel eine gewerbliche Tätigkeit vor. Bei reiner Verpachtung der Module kann das anders sein. Klären Sie die Einordnung vor dem Kauf mit Ihrem Steuerberater.',
      },
      {
        q: 'Was passiert mit den Modulen am Ende der Laufzeit?',
        a: 'Je nach Vertrag werden sie weiterbetrieben, verkauft oder zurückgebaut. Fragen Sie, wer den Rückbau bezahlt und ob dafür eine Rücklage oder Bürgschaft besteht.',
      },
    ],
    sources: [
      { label: '§ 7 EStG', url: 'https://www.gesetze-im-internet.de/estg/__7.html' },
      { label: 'EEG 2023', url: 'https://www.gesetze-im-internet.de/eeg_2014/' },
      { label: '§ 12 UStG', url: 'https://www.gesetze-im-internet.de/ustg_1980/__12.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'batteriespeicher-investment',
    path: '/batteriespeicher-investment',
    group: 'wissenswertes',
    title: 'Batteriespeicher-Investment: Chancen und Risiken',
    seoTitle: 'Batteriespeicher Investment (BESS): Erlöse, Risiken, IAB',
    description:
      'Wie verdienen Batteriespeicher (BESS) Geld? Stromhandel, Regelenergie und Betreibermodelle erklärt, mit den wichtigsten Risiken und Fragen an Anbieter.',
    teaser: 'Strom günstig laden, teuer verkaufen: wie Großspeicher Erlöse erzielen und welche Risiken dabei zählen.',
    icon: '🔋',
    categories: ['batteriespeicher-iab', 'photovoltaik-iab'],
    related: ['photovoltaik-investment', 'iab-direktinvestment-betreibermodell', 'bewegliche-wirtschaftsgueter', 'iab-photovoltaik'],
    intro:
      'Je mehr Solar- und Windstrom im Netz ist, desto stärker schwanken die Strompreise im Tagesverlauf. Batteriespeicher nutzen genau diese Schwankungen: Sie laden, wenn Strom günstig ist, und geben ihn ab, wenn er teuer ist. In der Branche heißen solche Großspeicher **BESS**, kurz für Battery Energy Storage System. Für Unternehmer gibt es Betreibermodelle, bei denen Sie Speichermodule erwerben und ein Betreiber sie vermarktet. Dieser Artikel erklärt, wie das funktioniert und worauf Sie achten sollten.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Batteriespeicher verdienen vor allem an **Preisunterschieden am Strommarkt** und an Netzdienstleistungen.',
      'Für den IAB zählt, ob Sie ein **selbständiges bewegliches Wirtschaftsgut** kaufen. Bei einzelnen Racks oder Packs im Gemeinschaftscontainer ist das umstritten.',
      'Für die Abschreibung gibt es **keinen amtlichen Wert**. In der Praxis werden für die Batterie oft 10 bis 12 Jahre angesetzt.',
      'Die Befreiung von Netzentgelten steht vor einer Änderung. Fragen Sie nach der Rechtslage **für genau dieses Projekt**.',
    ],
    sections: [
      {
        h: 'Wie ein Speicher-Direktinvestment aufgebaut ist',
        p: [
          'Sie kaufen eine konkret bezeichnete Speichereinheit, zum Beispiel einen Batteriecontainer oder Module in einem größeren Speicherpark. Ein Betreiber übernimmt Netzanschluss, Steuerung und Vermarktung und zahlt Ihnen eine feste Miete oder einen Anteil an den Erlösen. Das Grundprinzip entspricht anderen Betreibermodellen, die wir im Artikel [IAB-Direktinvestments und Betreibermodelle](/ratgeber/iab-direktinvestment-betreibermodell) beschreiben.',
          'Daneben gibt es den **Gewerbespeicher im eigenen Betrieb**. Er kappt teure Lastspitzen, nimmt Strom von der eigenen Solaranlage auf und hilft, den Eigenverbrauch zu erhöhen. Hier verdienen Sie kein Geld am Markt, sondern sparen Stromkosten. Ob sich das lohnt, zeigt nur Ihr Lastprofil, also der Stromverbrauch im Viertelstundentakt. Anbieter werten ihn meist kostenlos aus.',
          'Beide Wege haben wenig miteinander gemein, auch wenn in beiden Fällen ein Batterieschrank gekauft wird. Beim Gewerbespeicher kennen Sie den Nutzer, nämlich sich selbst. Beim Investment hängt alles an einem Betreiber und an Märkten, die Sie nicht beeinflussen. Dieser Artikel konzentriert sich auf das Investment.',
        ],
        sub: [
          {
            h: 'Ganzer Speicher oder Teil eines Speichers',
            p: [
              'Am Markt finden sich drei Varianten. Sie können einen **kompletten Speicher** erwerben, also einen Container oder einen eigenständigen Schrank mit eigener Technik. Sie können **einzelne Racks oder Packs** in einem Container kaufen, den sich mehrere Investoren teilen. Oder Sie beteiligen sich an einer **Gesellschaft**, der der Speicher gehört.',
              'Wirtschaftlich können alle drei funktionieren. Steuerlich liegen Welten dazwischen. Bei der Gesellschaftsbeteiligung erwerben Sie selbst kein bewegliches Wirtschaftsgut und können dafür keinen eigenen IAB verwenden. Bei Racks und Packs ist die Lage unsicher. Dazu gleich mehr.',
            ],
          },
        ],
      },
      {
        h: 'Was ein Speicher eigentlich verkauft',
        p: [
          'Ein Solarpark verkauft Strom. Ein Batteriespeicher verkauft **Zeit und Schnelligkeit**. Er erzeugt keine einzige Kilowattstunde, sondern verschiebt sie von einer Stunde in eine andere, oder er reagiert in Sekundenbruchteilen auf Schwankungen im Netz.',
          'Zwei Kennzahlen beschreiben, was er leisten kann. Die **Leistung** in Kilowatt oder Megawatt sagt, wie schnell er laden und entladen kann. Die **Kapazität** in Kilowattstunden oder Megawattstunden sagt, wie viel hineinpasst. Ein Speicher mit 1 MW Leistung und 2 MWh Kapazität kann zwei Stunden lang unter Volllast abgeben. Fachleute sprechen von einem Zwei-Stunden-Speicher.',
          'Ob ein Zwei-Stunden-Speicher oder einer mit vier Stunden mehr einbringt, hängt von den Preiskurven ab. Längere Speicher können breitere Preistäler und Preisspitzen ausnutzen, kosten aber mehr pro Kilowatt. Ein Angebot, das nur den Preis pro Einheit nennt, ohne Leistung und Kapazität offenzulegen, lässt sich nicht beurteilen.',
        ],
        sub: [
          {
            h: 'Ein vereinfachtes Beispiel für den Stromhandel',
            p: [
              'Angenommen, ein Speicher lädt mittags 1.000 kWh zu 3 Cent und entlädt abends zu 13 Cent. Bei einem Wirkungsgrad von 88 % kommen 880 kWh wieder heraus. Der Einkauf kostet 30 €, der Verkauf bringt 114,40 €. Der Rohertrag dieses einen Zyklus beträgt 84,40 €.',
              'Die Preise sind frei gewählt und dienen nur der Veranschaulichung. Davon gehen noch der Anteil des Vermarkters, Betriebskosten und der Verschleiß der Batterie ab. Und nicht jeder Tag bietet einen solchen Preisunterschied. Das Beispiel zeigt aber, welche drei Größen Sie in einer Prognose suchen sollten: den angenommenen **Preisabstand**, die **Zahl der Zyklen** pro Jahr und den **Wirkungsgrad**.',
            ],
          },
        ],
      },
      {
        h: 'Die wichtigsten Erlösquellen',
        p: ['Großspeicher kombinieren meist mehrere Einnahmequellen, um möglichst viele Stunden des Jahres Geld zu verdienen:'],
        list: [
          '**Stromhandel (Arbitrage):** Laden bei niedrigen, Entladen bei hohen Preisen am Day-Ahead- und Intraday-Markt.',
          '**Regelenergie:** Netzbetreiber bezahlen Speicher dafür, dass sie Leistung bereithalten, um Frequenzschwankungen auszugleichen.',
          '**Kombination mit Photovoltaik:** Ein Speicher am Solarpark verschiebt Mittagsstrom in die teureren Abendstunden. Mehr dazu im Artikel [Photovoltaik-Investment](/pv-direktinvestment).',
        ],
        after: [
          'Speicher, die bis Anfang August 2029 in Betrieb gehen, sind nach dem Gesetz (§ 118 Abs. 6 EnWG) für 20 Jahre beim Strombezug von Netzentgelten befreit. Die Bundesnetzagentur will das für neue Projekte ändern, siehe unten. Die Befreiung ist ein wichtiger Teil vieler Kalkulationen. Fragen Sie nach, welche Annahmen ein Anbieter dazu trifft.',
        ],
        sub: [
          {
            h: 'Wer den Speicher steuert',
            p: [
              'Kaum ein Investor handelt selbst mit Strom. Das übernimmt ein spezialisierter Vermarkter, oft Optimierer genannt. Seine Software entscheidet laufend, ob der Speicher gerade am Strommarkt oder bei der Regelenergie mehr verdient. Üblich ist eine Beteiligung am Erlös, manchmal garantiert der Vermarkter auch einen festen Betrag und behält dafür mehr vom Überschuss.',
              'Für Sie heißt das: Sie haben nicht nur mit einem Betreiber zu tun, sondern indirekt auch mit dessen Vermarkter. Fragen Sie, wer das ist, wie lange der Vertrag läuft und welche Ergebnisse vergleichbare Anlagen in den letzten Jahren tatsächlich erzielt haben. Ist-Zahlen sind aussagekräftiger als jede Prognose.',
            ],
          },
        ],
      },
      {
        h: 'Netzentgelte: Was sich für neue Speicher ändern kann',
        p: [
          'Wer Strom aus dem Netz bezieht, zahlt normalerweise Netzentgelte. Für Speicher wäre das doppelt ungünstig, weil sie den Strom nicht verbrauchen, sondern wieder abgeben. Deshalb stellt das Energiewirtschaftsgesetz neue Speicher bisher für 20 Jahre frei, wenn sie rechtzeitig in Betrieb gehen.',
          'Die Bundesnetzagentur überarbeitet die Netzentgelte im Verfahren „AgNes“. Nach dem im August 2026 veröffentlichten Entwurf sollen neue Speicher die volle Befreiung nur noch erhalten, wenn die **endgültige Investitionsentscheidung** vor der Bekanntgabe der neuen Festlegung gefallen ist. Geplant ist das Inkrafttreten zum Jahresbeginn 2027. Nach dem Entwurf gehört zur Investitionsentscheidung, dass Komponenten im Umfang von mindestens der Hälfte der Investitionssumme verbindlich bestellt sind. Auch dann bleibt die Inbetriebnahme bis zum 4. August 2029 Voraussetzung.',
          'Das ist ein Entwurf, und Einzelheiten können sich noch ändern. Für Ihre Prüfung genügen drei Fragen an den Anbieter: Auf welcher Rechtsgrundlage ist dieses Projekt befreit? Welcher Nachweis liegt vor? Und wie sieht die Rechnung aus, wenn die Befreiung entfällt? Fehlt die dritte Antwort, fehlt der Prognose ein wichtiger Teil.',
        ],
      },
      {
        h: 'Risiken, die Sie kennen sollten',
        p: ['Speicher sind ein junger Markt mit hohem Wachstum. Das bringt Chancen, aber auch Unsicherheiten:'],
        list: [
          '**Marktsättigung:** Je mehr Speicher gebaut werden, desto kleiner werden die Preisunterschiede, von denen sie leben. Erlöse aus Regelenergie sind in den letzten Jahren bereits deutlich gesunken.',
          '**Alterung:** Batterien verlieren mit jedem Ladezyklus Kapazität. Garantien des Herstellers und Rücklagen für den Austausch von Zellen gehören in die Kalkulation.',
          '**Regulierung:** Netzentgelte, Baukostenzuschüsse und Marktregeln können sich ändern.',
          '**Betreiberrisiko:** Die Vermarktung ist anspruchsvoll. Erfahrung und Bonität des Betreibers sind entscheidend.',
        ],
        after: ['Renditeangaben stammen von den Anbietern und sind nicht garantiert.',
          'Dazu kommt ein praktisches Risiko, das in Prospekten selten groß geschrieben wird: der **Netzanschluss**. Ohne Anschlusszusage ist ein Speicher nur ein teurer Container. In vielen Regionen gibt es mehr Anfragen als freie Kapazität. Verlangen Sie die Zusage des Netzbetreibers schriftlich und prüfen Sie, ob sie an Fristen oder Auflagen gebunden ist.',
          'Auch Einschränkungen beim Betrieb gehören in die Prüfung. Manche Netzbetreiber erlauben den Anschluss nur, wenn der Speicher zu bestimmten Zeiten nicht oder nur gedrosselt laden oder einspeisen darf. Das kann genau die Stunden treffen, in denen am meisten zu verdienen wäre.'],
        sub: [
          {
            h: 'Warum die besten Jahre keine Prognose sind',
            p: [
              'Speichererlöse schwanken stark. Ein einzelnes Jahr mit hohen Preisausschlägen lässt jede Anlage glänzen. Wer dieses Jahr als Grundlage für eine Zehnjahresprognose nimmt, rechnet sich reich. Fragen Sie nach mindestens drei Szenarien: einem vorsichtigen, einem mittleren und einem guten. Aussagekräftig ist vor allem das vorsichtige. Wenn das Investment dort nicht einmal den Kaufpreis zurückbringt, wissen Sie, worauf Sie sich einlassen.',
            ],
          },
        ],
      },
      {
        h: 'IAB beim Speicher: Wann er sicher ist und wann nicht',
        p: [
          'Für den [Investitionsabzugsbetrag](/investitionsabzugsbetrag) brauchen Sie ein abnutzbares, bewegliches und **selbständiges** Wirtschaftsgut. Dass eine Batterie beweglich ist, bestreitet kaum jemand. Der Streit dreht sich um die Selbständigkeit.',
        ],
        sub: [
          {
            h: 'Eigenständige Speicher',
            p: [
              'Ein freistehender Schrank oder Container mit eigenem Wechselrichter, eigener Kühlung und eigener Steuerung kann für sich allein arbeiten. Solche Anlagen gelten in der Regel als eigenständige Wirtschaftsgüter. Das ist der steuerlich ruhigere Weg, vorausgesetzt, der Kaufvertrag weist Ihnen genau diese Einheit zu.',
            ],
          },
          {
            h: 'Racks und Packs im Gemeinschaftscontainer',
            p: [
              'Anders sieht es aus, wenn sich mehrere Käufer einen Container teilen. Ein einzelnes Rack funktioniert nicht ohne die gemeinsame Kühlung, den gemeinsamen Wechselrichter und die gemeinsame Steuerung. Steuerfachleute weisen deshalb darauf hin, dass es als unselbständiger Teil des Containers angesehen werden könnte. Sie stützen sich auf allgemeine Kriterien des Bundesfinanzhofs (Urteil vom 14.4.2011, IV R 46/09), etwa wie fest die Teile verbunden und wie eng sie technisch aufeinander abgestimmt sind.',
              'Eine Entscheidung speziell zu Batteriecontainern ist uns nicht bekannt. Im ungünstigen Fall bilden die Käufer steuerlich eine Gemeinschaft, und der IAB des einzelnen Unternehmers geht ins Leere. Verlangen Sie hier mehr als einen Satz im Prospekt: Lassen Sie sich die steuerliche Stellungnahme geben, und lassen Sie sie von Ihrem eigenen Steuerberater lesen.',
            ],
          },
          {
            h: 'Speicher an einer Solaranlage',
            p: [
              'Bei der Kombination mit Photovoltaik kommt es darauf an, wo der Speicher sitzt. Nach Hinweisen des Bayerischen Landesamts für Steuern ist ein Speicher **hinter** dem Wechselrichter, also auf der Wechselstromseite, ein eigenes Wirtschaftsgut. Auf der Gleichstromseite, vor dem Wechselrichter, gehört er dagegen zur PV-Anlage. Das beeinflusst Nutzungsdauer, Abschreibung und Zuordnung des IAB.',
            ],
          },
        ],
      },
      {
        h: 'Abschreibung und IAB',
        p: [
          'Ein Batteriespeicher ist ein [bewegliches Wirtschaftsgut](/ratgeber/bewegliche-wirtschaftsgueter) und kann damit grundsätzlich für den [Investitionsabzugsbetrag](/investitionsabzugsbetrag) infrage kommen. Für die Nutzungsdauer gibt es keinen eigenen Eintrag in der amtlichen AfA-Tabelle. In der Praxis wird sie oft aus Herstellerangaben und Zyklenzahl abgeleitet. Welche Nutzungsdauer und Abschreibungsmethode für Sie gilt, klären Sie mit Ihrem Steuerberater.',
          'Fachbeiträge nennen als Orientierung etwa 10 bis 12 Jahre für die Batterie, rund 15 Jahre für die Leistungselektronik und etwa 20 Jahre für Netzanschluss und Infrastruktur. Das sind keine amtlichen Werte. Ob ein Speicher als Ganzes oder in Bestandteilen abgeschrieben wird, hängt vom Aufbau und von der Begründung ab.',
          'Für Anschaffungen bis Ende 2027 kann zusätzlich die [degressive Abschreibung](/degressive-afa) genutzt werden. Bei zehn Jahren Nutzungsdauer wären das bis zu 30 % vom Restwert. Dazu kommt bei Betrieben unter der Gewinngrenze die [Sonderabschreibung von bis zu 40 %](/sonderabschreibung-7g). Eine vollständige Rechnung mit 50.000 € Kaufpreis finden Sie im Artikel über [Betreibermodelle](/ratgeber/iab-direktinvestment-betreibermodell).',
        ],
        sub: [
          {
            h: 'Wann der Speicher als angeschafft gilt',
            p: [
              'Für die IAB-Frist zählt, wann Sie die wirtschaftliche Verfügungsmacht erhalten, also Besitz, Gefahr, Nutzen und Lasten auf Sie übergehen. Das kann vor der Inbetriebnahme liegen. Bestellung, Auftragsbestätigung oder Anzahlung genügen nicht. Weil bei Speichern viele Gewerke zusammenkommen, ist ein Kauf im Dezember riskant. Lassen Sie im Vertrag festhalten, wann und wodurch das Eigentum übergeht.',
            ],
          },
        ],
      },
      {
        h: 'Fragen an jeden Speicher-Anbieter',
        p: ['Diese Fragen machen Angebote vergleichbar:'],
        list: [
          'Welche Erlösquellen sind in der Prognose enthalten, und mit welchen Preisannahmen?',
          'Wie viele Ladezyklen pro Jahr sind geplant, und welche Kapazitätsgarantie gibt der Hersteller?',
          'Wer trägt Kosten für Austausch, Wartung und Versicherung?',
          'Ist der Netzanschluss bereits zugesagt?',
          'Wie lange läuft der Betreibervertrag, und was passiert bei Insolvenz des Betreibers?',
        ],
        after: [
          'Aktuelle Angebote finden Sie in der Kategorie [Batteriespeicher](/batteriespeicher-iab). Wir stellen den Kontakt zu Anbietern her und beraten nicht zu konkreten Angeboten.',
          'Bewahren Sie alle Unterlagen so auf, dass die gekaufte Einheit eindeutig erkennbar ist: Seriennummer, Standort, Schaltplan und Übergabeprotokoll. Je klarer sich Ihr Speicher technisch und vertraglich abgrenzen lässt, desto leichter fällt die Begründung gegenüber dem Finanzamt.',
        ],
      },
      {
        h: 'So lesen Sie eine Speicher-Prognose',
        p: [
          'Eine Erlösprognose besteht aus vielen Annahmen, die sich zu einer einzigen schönen Zahl verdichten. Zerlegen Sie diese Zahl wieder. Beginnen Sie oben: Wie hoch ist der angenommene Erlös je Megawatt und Jahr, und wie entwickelt er sich? Bleibt er zehn Jahre gleich oder steigt er sogar, obwohl immer mehr Speicher ans Netz gehen, ist Skepsis angebracht.',
          'Gehen Sie dann die Abzüge durch. Der Vermarkter erhält seinen Anteil, der Betreiber seine Gebühr. Dazu kommen Versicherung, Wartung, Fernüberwachung, Pacht und Strom für die Kühlung. Fehlt einer dieser Posten, ist er entweder im Betreiberanteil enthalten oder vergessen worden. Beides sollten Sie schriftlich wissen.',
          'Prüfen Sie schließlich die Batterie selbst. Mit jedem Zyklus nimmt die nutzbare Kapazität ab. Eine Prognose, die im zehnten Jahr noch mit der vollen Kapazität des ersten rechnet, ist technisch falsch. Passt die Zahl der geplanten Zyklen überhaupt zur Herstellergarantie? Wer zwei Zyklen am Tag einplant, kommt auf 730 im Jahr und hat 6.000 garantierte Zyklen nach gut acht Jahren verbraucht.',
          'Am Ende steht eine einfache Gegenprobe: Rechnen Sie mit zwei Dritteln der versprochenen Erlöse. Wenn Sie mit diesem Ergebnis noch leben könnten, lohnt sich das nächste Gespräch. Ob eine Prozentzahl ein Rückfluss oder eine echte Rendite ist, erklärt der Artikel [Photovoltaik-Rendite](/photovoltaik-rendite). Die Rechenlogik ist bei Speichern dieselbe.',
          'Beides lässt sich übrigens verbinden: Ein kleinerer Betrag in einen Speicher, der größere in ein bewährtes Gut.',
        ],
      },
      {
        h: 'Für wen sich ein Speicher-Investment eignet',
        p: [
          'Ein Speicher-Investment eignet sich für Unternehmer, die einen schwankenden Ertrag aushalten und das Geld viele Jahre nicht brauchen. Es hilft, wenn Sie sich für Energiemärkte interessieren. Sie müssen nicht selbst handeln, sollten eine Monatsabrechnung aber verstehen können.',
          'Wer dagegen planbare Einnahmen sucht, sollte gezielt nach Modellen mit fester Miete fragen und dann vor allem den Schuldner dieser Miete prüfen. Wer in erster Linie eine knappe IAB-Frist retten will, ist mit einem Gut besser bedient, das im Lager steht und dessen Einordnung unstrittig ist. Ein unsicherer Abzug, der nach drei Jahren gestrichen wird, ist teurer als ein kleinerer, der hält.',
        ],
      },
    ],
    faq: [
      {
        q: 'Was bedeutet BESS?',
        a: 'BESS steht für Battery Energy Storage System, auf Deutsch Batteriespeichersystem. Gemeint sind meist große Speicher in Containern, die am Stromnetz hängen und Strom zwischenspeichern. Wenn Anbieter von einem BESS-Investment sprechen, geht es um genau die Speicher, die dieser Artikel beschreibt.',
      },
      {
        q: 'Wie verdient ein Batteriespeicher Geld?',
        a: 'Vor allem durch Stromhandel (günstig laden, teuer verkaufen) und durch Regelenergie, für die Netzbetreiber die Bereitstellung von Leistung bezahlen. Bei Betreibermodellen erhalten Sie daraus eine feste Miete oder einen Erlösanteil.',
      },
      {
        q: 'Wie lange hält ein Batteriespeicher?',
        a: 'Das hängt von Zelltechnik und Zyklenzahl ab. Viele Hersteller garantieren eine bestimmte Restkapazität nach zehn bis fünfzehn Jahren. Lassen Sie sich die Garantiebedingungen zeigen.',
      },
      {
        q: 'Kann ich einen Batteriespeicher mit dem IAB finanzieren?',
        a: 'Ein Batteriespeicher ist ein bewegliches Wirtschaftsgut und kommt grundsätzlich für den IAB infrage, wenn Sie Eigentümer werden und die übrigen Voraussetzungen erfüllen. Ob das in Ihrem Fall passt, klären Sie mit Ihrem Steuerberater.',
      },
      {
        q: 'Sind einzelne Racks in einem Batteriecontainer IAB-fähig?',
        a: 'Das ist umstritten. Ein Rack könnte als unselbständiger Teil des Containers gelten, weil es ohne gemeinsame Technik nicht arbeitet. Eine Entscheidung speziell zu Batteriecontainern ist uns nicht bekannt. Lassen Sie das Modell vor dem Kauf von Ihrem Steuerberater prüfen.',
      },
      {
        q: 'Sind Batteriespeicher weiterhin von Netzentgelten befreit?',
        a: 'Nach § 118 Abs. 6 EnWG sind Speicher, die bis Anfang August 2029 in Betrieb gehen, für 20 Jahre befreit. Nach einem Entwurf der Bundesnetzagentur soll die volle Befreiung für neue Projekte nur noch bei rechtzeitiger Investitionsentscheidung gelten. Fragen Sie nach dem Status des konkreten Projekts.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 118 EnWG', url: 'https://www.gesetze-im-internet.de/enwg_2005/__118.html' },
      { label: 'pv magazine: Container-Risiken beim IAB', url: 'https://www.pv-magazine.de/2026/07/23/batteriespeicher-investments-und-der-investitionsabzugsbetrag-die-container-risiken/' },
      { label: 'pv magazine: Abschreibung von Batteriespeichern', url: 'https://www.pv-magazine.de/2026/03/23/bess-abschreibung-nutzungsdauer-komponentenansatz-und-steuerliche-besonderheiten-im-ueberblick/' },
      { label: 'Raue: Investitionsentscheidung im AgNes-Verfahren', url: 'https://raue.com/aktuell/branchen/energie-und-klimaschutz/erneuerbare-energien/agnes-fid-frist-zum-jahresende-praxishinweise-zur-si-cherung-der-bess-netzentgeltbefreiung/' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'iab-photovoltaik',
    path: '/iab-photovoltaik',
    group: 'wissenswertes',
    title: 'IAB für Photovoltaik: Was Sie wissen sollten',
    seoTitle: 'IAB Photovoltaik: Investitionsabzugsbetrag für PV',
    description:
      'Investitionsabzugsbetrag für Photovoltaik: Wann der IAB für PV-Anlagen und PV-Direktinvestments möglich ist und wie IAB und Sonder-AfA wirken.',
    teaser: 'Wann der IAB für PV-Anlagen funktioniert, warum kleine Dachanlagen meist ausscheiden und wie die Rechnung aussieht.',
    icon: '🔆',
    categories: ['photovoltaik-iab'],
    related: ['photovoltaik-investment', 'investitionsabzugsbetrag', 'sonderabschreibung-7g', 'iab-frist'],
    intro:
      'Photovoltaik ist eine der häufigsten Investitionen, für die Unternehmer einen Investitionsabzugsbetrag bilden. Seit 2022 gibt es dabei aber eine wichtige Einschränkung: Kleine Anlagen auf Gebäuden sind steuerfrei und damit für den IAB in der Regel nicht geeignet. Dieser Artikel zeigt, wann der IAB für Photovoltaik funktioniert und wie er sich auswirkt.',
    updated: 'Dezember 2026',
    keyFacts: [
      '**Große Anlagen und Direktinvestments** in Solarparks kommen grundsätzlich für den IAB infrage.',
      '**Kleine Gebäudeanlagen** sind meist steuerfrei. Ohne steuerpflichtigen Gewinn gibt es keinen IAB.',
      'Beim Eigenverbrauch von mehr als 10 % ist die Rechtslage **derzeit umstritten**.',
      'Bei der Gewinngrenze von 200.000 € zählen auch **außerbilanzielle Korrekturen** wie die Gewerbesteuer.',
      '**Angestellte** brauchen für den IAB einen eigenen Betrieb, etwa den PV-Betrieb selbst.',
      'Der **Anbietervergleich** zeigt Einstieg und Renditeangaben so, wie die Anbieter sie selbst veröffentlichen.',
    ],
    sections: [
      {
        h: 'Kleine Dachanlagen: steuerfrei, deshalb meist kein IAB',
        p: [
          'Seit 2022 sind Einnahmen aus kleinen PV-Anlagen auf, an oder in Gebäuden einkommensteuerfrei (§ 3 Nr. 72 EStG). Nach der heutigen Fassung gilt das bis **30 kWp je Wohn- oder Gewerbeeinheit**, insgesamt höchstens 100 kWp je Steuerpflichtigem. Für Anlagen, die bis Ende 2024 angeschafft wurden, galten je nach Gebäude teils niedrigere Grenzen. Wo kein steuerpflichtiger Gewinn entsteht, kann in der Regel auch kein IAB gebildet werden. Ein IAB, der früher für eine solche Anlage gebildet wurde, kann rückgängig zu machen sein.',
          'Für größere Anlagen, Freiflächenanlagen und PV-Direktinvestments in Solarparks gilt die Steuerbefreiung dagegen nicht. Hier bleibt der IAB grundsätzlich möglich. Klären Sie im Einzelfall mit Ihrem Steuerberater, unter welche Regel Ihre Anlage fällt.',
          'Die Befreiung ist keine Wahlmöglichkeit. Sie können nicht auf sie verzichten, um IAB und Abschreibung nutzen zu können. Fällt Ihre Anlage unter § 3 Nr. 72 EStG, bleiben die Einnahmen außen vor und die Ausgaben auch. Für viele Hausbesitzer ist das eine Erleichterung, für Unternehmer mit hohem Gewinn manchmal ein Nachteil.',
        ],
        sub: [
          {
            h: 'Wie die Grenzen gezählt werden',
            p: [
              'Es gibt zwei Grenzen, die beide eingehalten sein müssen. Die erste betrifft das einzelne Gebäude: 30 kWp je Wohn- oder Gewerbeeinheit. Die zweite betrifft Sie als Person oder Ihre Mitunternehmerschaft: insgesamt höchstens 100 kWp. Maßgeblich ist die Bruttoleistung laut Marktstammdatenregister.',
              'Für die Planung bedeutet das: Eine 28-kWp-Anlage auf dem Einfamilienhaus ist steuerfrei, ein IAB ist dafür nicht vorgesehen. Eine 250-kWp-Anlage auf der Betriebshalle überschreitet die Grenze deutlich, sie ist steuerpflichtig und damit grundsätzlich geeignet. Freiflächenanlagen stehen nicht auf einem Gebäude und fallen schon deshalb nicht unter die Befreiung.',
            ],
          },
          {
            h: 'Alte IAB für inzwischen steuerfreie Anlagen',
            p: [
              'Ein Sonderfall betrifft Unternehmer, die vor 2022 einen IAB gebildet und danach eine nun steuerfreie Anlage gekauft haben. Das Bundesfinanzministerium verlangt in einem Schreiben vom 17.7.2023, solche Abzüge rückgängig zu machen. Der Bundesfinanzhof hat mit Beschluss vom 15.10.2024 (III B 24/24 (AdV)) ernstliche Zweifel daran geäußert, dass das im Abzugsjahr geschehen muss. Es handelte sich um ein Eilverfahren, nicht um ein abschließendes Urteil. Haben Sie einen solchen Bescheid, sprechen Sie mit Ihrem Steuerberater über den aktuellen Stand und die Einspruchsfrist.',
            ],
          },
        ],
      },
      {
        h: 'Welche PV-Anlagen für den IAB infrage kommen',
        p: [
          'Hinter dem Wort Photovoltaik verbergen sich sehr unterschiedliche Investitionen. Für den IAB lassen sie sich grob in vier Gruppen einteilen.',
        ],
        table: {
          head: ['Anlage', 'IAB grundsätzlich möglich?', 'Worauf es ankommt'],
          rows: [
            ['Kleine Dachanlage am Wohnhaus bis 30 kWp', 'In der Regel nein', 'Einnahmen sind steuerfrei'],
            ['Größere Anlage auf dem Betriebsgebäude', 'Ja', 'Steuerpflicht und betriebliche Nutzung des Stroms'],
            ['Freiflächenanlage im eigenen Betrieb', 'Ja', 'Gewerblicher Betrieb, rechtzeitige Anschaffung'],
            ['Module im Solarpark als Direktinvestment', 'Ja', 'Eindeutig zugeordnetes Eigentum und passender Vertrag'],
            ['Fondsanteil oder Solaraktie', 'Nein', 'Kein eigenes Wirtschaftsgut'],
          ],
          note: 'Vereinfachte Übersicht. Die Einordnung Ihrer Anlage prüft Ihr Steuerberater.',
        },
        after: [
          'Module gelten nach Auffassung der Finanzverwaltung in der Regel als bewegliche Wirtschaftsgüter, auch wenn sie fest auf einem Gestell sitzen. Anders ist es bei **dachintegrierten Lösungen**, die die Dachhaut ersetzen. Dort muss zwischen Dach und Stromerzeugung unterschieden werden. Auch Fundamente, Zäune oder Wege können eigene Wirtschaftsgüter sein, für die kein IAB möglich ist. Eine aufgeschlüsselte Rechnung erleichtert diese Trennung.',
          'Ein **Batteriespeicher** kann Teil der PV-Anlage oder ein eigenes Wirtschaftsgut sein. Entscheidend ist vor allem, ob er vor oder hinter dem Wechselrichter angeschlossen ist. Näheres steht im Artikel [Batteriespeicher-Investment](/batteriespeicher-investment).',
        ],
      },
      {
        h: 'Eigenverbrauch: Warum die 10-%-Grenze hier Streit auslöst',
        p: [
          'Der IAB verlangt, dass das Wirtschaftsgut zu mindestens 90 % betrieblich genutzt wird. Was bedeutet das, wenn ein Teil des Solarstroms in den Privathaushalt fließt?',
          'Die **Finanzverwaltung** sieht das entspannt. Nach dem BMF-Schreiben vom 15.6.2022 (Randnummer 44) kommt es auf die Nutzung der Anlage an und nicht auf die Verwendung des Stroms. Der private Verbrauch ist danach eine Entnahme des erzeugten Produkts und unschädlich, solange die Anlage gewerblich betrieben wird.',
          'Das **Hessische Finanzgericht** hat das am 22.10.2025 anders gesehen (10 K 162/24) und den IAB bei hohem privaten Verbrauch abgelehnt. Die Frage liegt beim Bundesfinanzhof, eine Entscheidung ist uns nicht bekannt. Wer plant, einen erheblichen Teil des Stroms privat zu verbrauchen, sollte das Risiko kennen und den IAB nicht als sicher verbuchen.',
          'Bei einem Direktinvestment im Solarpark stellt sich die Frage praktisch nicht. Der Strom wird vollständig verkauft oder die Module werden verpachtet. Auch wenn der Strom im eigenen Betrieb verbraucht wird, liegt keine private Nutzung vor.',
        ],
      },
      {
        h: 'Voraussetzungen für den IAB bei PV',
        p: ['Es gelten die allgemeinen Regeln des [Investitionsabzugsbetrags](/investitionsabzugsbetrag):'],
        list: [
          'Ihr Betrieb liegt unter der **Gewinngrenze von 200.000 €**.',
          'Sie werden **Eigentümer** einer konkreten Anlage oder konkret bezeichneter Module. Eine Fondsbeteiligung genügt nicht.',
          'Die Anlage wird im Jahr der Anschaffung und im Folgejahr fast ausschließlich betrieblich genutzt oder vermietet.',
          'Sie investieren innerhalb der [IAB-Frist](/ratgeber/iab-frist), also bis zum Ende des dritten Folgejahres.',
        ],
        after: ['Alle Voraussetzungen im Detail finden Sie im Artikel [IAB-Voraussetzungen](/iab-voraussetzungen).'],
        sub: [
          {
            h: 'Die Gewinngrenze genau berechnen',
            p: [
              'Viele schauen nur auf das Ergebnis der Bilanz oder der Einnahmen-Überschuss-Rechnung. Der Bundesfinanzhof hat am 1.10.2025 (X R 16/23 und X R 17/23) aber entschieden, dass **außerbilanzielle Korrekturen** mitzählen. Dazu gehört die Gewerbesteuer, die den Gewinn steuerlich nicht mindern darf.',
              'Ein Betrieb mit 195.000 € Gewinn laut Steuerbilanz und 12.000 € gebuchter Gewerbesteuer liegt damit bei 207.000 € und über der Grenze. Wer sich in diesem Bereich bewegt, sollte vor dem Jahresende rechnen und nicht erst mit der Steuererklärung.',
            ],
          },
          {
            h: 'Wenn es noch keinen PV-Betrieb gibt',
            p: [
              'Ein IAB ist auch möglich, wenn der Betrieb, der die Anlage später hält, erst **im Aufbau** ist. Die Finanzverwaltung verlangt in Zweifelsfällen, dass Sie die ernsthafte Absicht belegen. Als Hinweise nennt das BMF eine Gewerbeanmeldung, Kreditanträge, Kostenvoranschläge, konkrete Verhandlungen oder Bestellungen. Sammeln Sie solche Belege mit Datum.',
              'Wichtig ist außerdem, welchem Betrieb der IAB zugeordnet ist. Ein Arzt, der in seiner Praxis einen IAB bildet, kann ihn nicht ohne Weiteres für eine Solaranlage in einem getrennten Gewerbebetrieb verwenden. Die Grenzen und die Investition werden je Betrieb geprüft. Klären Sie deshalb zuerst die Zuordnung und danach den Betrag.',
            ],
          },
        ],
      },
      {
        h: 'Angestellte und Privatpersonen: IAB nur mit eigenem Betrieb',
        p: [
          'Den IAB gibt es nur für Gewinneinkünfte, also für Gewerbe, freie Berufe sowie Land- und Forstwirtschaft. Wer nur Lohn bezieht, kann ihn nicht bilden. Der Weg für Angestellte führt deshalb über einen eigenen Betrieb. Wer Solarmodule kauft und den Strom verkauft oder die Module verpachtet, betreibt in der Regel genau so einen Gewerbebetrieb.',
          'Der IAB ist schon möglich, bevor die Anlage da ist, wenn der Betrieb erkennbar im Aufbau ist. Welche Belege dafür zählen, steht oben unter „Wenn es noch keinen PV-Betrieb gibt“. Der Abzug erzeugt in diesem Betrieb zunächst einen Verlust. Den verrechnet das Finanzamt in der Einkommensteuer grundsätzlich mit dem Gehalt. Deshalb werben viele Anbieter gezielt um Angestellte mit hohem Einkommen, Boni oder einer [Abfindung](/ratgeber/abfindung-anlegen).',
        ],
        list: [
          '**Gewinnabsicht:** Das Finanzamt erkennt den Betrieb nur an, wenn er über die gesamte Laufzeit einen Gewinn erwarten lässt. Eine Kalkulation, die nur durch den Steuereffekt aufgeht, reicht nicht.',
          '**Fertige Steuersparmodelle:** Bei vorkonzipierten Angeboten kann § 15b EStG die Verrechnung mit dem Gehalt beschränken. Lassen Sie das vor dem Kauf prüfen.',
          '**Pflichten:** Gewerbeanmeldung, Gewinnermittlung, Umsatzsteuer-Voranmeldungen und gegebenenfalls Gewerbesteuer gehören dazu. Das kostet Zeit oder Steuerberaterhonorar.',
        ],
        after: [
          'Kurz gesagt: Als Privatperson ohne Betrieb geht es nicht. Mit einem eigenen PV-Betrieb ist es grundsätzlich möglich, wenn das Projekt auch ohne Steuer trägt.',
        ],
      },
      {
        h: 'Rechenbeispiel',
        p: [
          'Ein Unternehmer plant ein PV-Direktinvestment über **100.000 € netto**. Im Jahr 2025 bildet er einen IAB von 50.000 €. Sein Gewinn sinkt um diesen Betrag. Bei einem Grenzsteuersatz von 42 % zuzüglich Solidaritätszuschlag stundet er damit rund 22.000 € Steuern.',
          'Im Jahr der Anschaffung, etwa 2027, wird der IAB dem Gewinn wieder hinzugerechnet. Gleichzeitig dürfen die Anschaffungskosten um bis zu 50.000 € gemindert werden, sodass sich beides ausgleicht. Auf die verbleibenden 50.000 € kommen bis zu **40 % [Sonderabschreibung](/sonderabschreibung-7g)** und die reguläre Abschreibung hinzu. Das Beispiel ist vereinfacht und ersetzt keine Berechnung durch Ihren Steuerberater. Eine eigene Überschlagsrechnung machen Sie im [IAB-Rechner](/iab-rechner).',
        ],
        sub: [
          {
            h: 'Was im Jahr der Anschaffung zusammenkommt',
            p: [
              'Rechnen wir das Beispiel weiter. Nach der Kürzung stehen 50.000 € zur Abschreibung an. Die Sonderabschreibung beträgt bis zu 20.000 €. Wird die Anlage im Januar 2027 angeschafft, kommen degressiv bis zu 15 % hinzu, also 7.500 €. Bei 20 Jahren Nutzungsdauer ist der lineare Satz 5 %, und degressiv ist höchstens das Dreifache erlaubt. Die oft genannten 30 % gelten hier also nicht.',
              'Im Anschaffungsjahr ergibt das **27.500 €** Abzug. Zusammen mit dem IAB sind Ende 2027 **77.500 € von 100.000 €** steuerlich berücksichtigt. Für die restlichen 22.500 € bleiben die Jahre 2028 bis 2046. Dort sind die Abschreibungen klein, während die Stromerlöse weiterlaufen und versteuert werden.',
              'Das ist der Punkt, den viele Rechnungen weglassen. Nach zwei Jahren mit kräftiger Entlastung folgen viele Jahre, in denen die Anlage steuerlich fast abgeschrieben ist. Legen Sie einen Teil der frühen Steuerersparnis zurück, dann treffen Sie die späteren Zahlungen nicht unvorbereitet.',
            ],
          },
          {
            h: 'Und die Gewerbesteuer?',
            p: [
              'Für Einzelunternehmer und Personengesellschaften gibt es einen Freibetrag von 24.500 € Gewerbeertrag. Viele kleinere PV-Betriebe bleiben darunter und zahlen keine Gewerbesteuer. Für eine GmbH gilt dieser Freibetrag nicht. Ob mehrere Tätigkeiten zu einem Gewerbebetrieb zusammengefasst werden, hängt von ihrer Verbindung ab.',
            ],
          },
        ],
      },
      {
        h: 'Typische Fehler',
        list: [
          'IAB für eine kleine, steuerfreie Dachanlage gebildet.',
          'Anschaffung zu spät: Maßgeblich ist die Lieferung bzw. der Übergang des wirtschaftlichen Eigentums, nicht die Bestellung.',
          'Pachtvertrag zu kurz: Er muss mindestens das Anschaffungsjahr und das gesamte Folgejahr abdecken.',
          'Nur eine Beteiligung statt Eigentum an konkreten Modulen erworben.',
        ],
        p: ['Vier Fehler sollten Sie kennen, bevor Sie einen IAB für Photovoltaik planen:'],
        after: ['Vor dem Jahresende hilft die [IAB-Checkliste](/ratgeber/iab-checkliste-jahresende), nichts zu vergessen.'],
        sub: [
          {
            h: 'Wie Sie die Übergabe belegen',
            p: [
              'Beim Solarpark sehen Sie Ihre Module oft nie. Umso wichtiger sind Papiere. Ins Dossier gehören der Kaufvertrag mit Modulliste, die Rechnung, das Übergabeprotokoll mit Datum, der Lageplan und der Pacht- oder Betreibervertrag. Vermerken Sie das Anschaffungsdatum im Anlagenverzeichnis, denn daran orientiert sich das Finanzamt bei Frist und Nutzung.',
              'Achten Sie darauf, was im Vertrag den Übergang auslöst. Steht dort „mit vollständiger Zahlung“, „mit Anlieferung“ oder „mit Inbetriebnahme“? Das Gesetz fragt danach, wann Sie tatsächlich über das Wirtschaftsgut verfügen und das Risiko tragen. Ein vorgezogenes Datum auf dem Papier rettet keine Frist, wenn die Module noch nicht existieren.',
            ],
          },
        ],
      },
      {
        h: 'Wann sich der IAB für Photovoltaik lohnt',
        p: [
          'Am stärksten wirkt der IAB, wenn drei Dinge zusammenkommen: ein Gewinn im Spitzensteuersatz, eine konkrete Absicht zu investieren und die Erwartung, dass der Steuersatz später sinkt. Ein Unternehmer, der in fünf Jahren in den Ruhestand geht, verlagert Einkommen aus Jahren mit 42 % in Jahre mit vielleicht 25 oder 30 %. Hier entsteht ein echter und dauerhafter Vorteil.',
          'Bleibt der Steuersatz dauerhaft gleich, haben Sie im Wesentlichen einen zinslosen Kredit vom Finanzamt. Auch das ist etwas wert, vor allem wenn Sie damit einen Teil des Kaufpreises bezahlen und weniger Bankkredit brauchen. Steigt Ihr Gewinn dagegen stark, kann die Verschiebung sogar nachteilig sein, weil Sie heute mit einem niedrigeren Satz entlastet und später mit einem höheren belastet werden.',
          'Stellen Sie deshalb zwei Rechnungen auf. Die erste zeigt das Projekt ganz ohne Steuern, die zweite mit. Überzeugt die erste nicht, sollte die zweite Sie nicht umstimmen. Wie PV-Modelle wirtschaftlich funktionieren, beschreibt der Artikel [Photovoltaik-Investment](/pv-direktinvestment), und wie Sie Renditeangaben prüfen, steht unter [Photovoltaik-Rendite](/photovoltaik-rendite).',
        ],
      },
      {
        h: 'PV-Anbieter für den IAB im Vergleich',
        p: [
          'Der Markt für PV-Direktinvestments ist unübersichtlich. Jeder Anbieter rechnet anders: Die einen nennen den Rohertrag vor Kosten, andere eine Rendite nach Kosten nur für das erste Jahr, wieder andere gar keine Zahl. Auch der Einstieg reicht von rund 50.000 € bis weit über 200.000 €. Die folgende Übersicht stellt deshalb nur nebeneinander, was die Anbieter selbst veröffentlichen.',
          '**Offenlegung:** iab.investments erhält von Anbietern eine Vergütung für vermittelte Kontakte. Damit der Vergleich trotzdem prüfbar bleibt, steht hier keine eigene Bewertung, sondern nur, was öffentlich nachzulesen ist, mit Quelle und Stand. Hat sich etwas geändert, schreiben Sie uns an info@iab.investments.',
        ],
        table: {
          head: ['Anbieter', 'Modell laut Anbieter', 'Einstieg', 'Renditeangabe', 'Quelle, Stand'],
          rows: [
            ['OHANA Invest', 'Anteil an Freiflächenanlagen, Betrieb über eine Servicegesellschaft', 'ab etwa 200.000 €', 'auf der IAB-Seite keine', 'Website, Dez. 2026'],
            ['PVA Invest (von Feder Consult GmbH)', 'Marktplatz für Projekte verschiedener Anbieter, der Anbieter wird nach der Kontaktaufnahme genannt', 'Projekte ab 46.256 €, die meisten über 100.000 €', '„Rohertrag vor Kosten“, bei PV-Projekten 7,1 bis 11,6 % p. a.', 'Website, Dez. 2026'],
            ['valuteo', 'PV-Direktinvestment', '50.000 €', 'nicht ausgewertet', 'Anbieterregister, Okt. 2026'],
            ['Sachwert Gruppe', 'PV-Direktinvestment mit eigener Installationsfirma', '100.000 €', 'nicht ausgewertet', 'Anbieterregister, Okt. 2026'],
            ['Projecta Solar', 'Schlüsselfertige PV-Anlage mit Speicher, Betrieb beim Anbieter', '100.000 €', 'nicht ausgewertet', 'Anbieterregister, Okt. 2026'],
            ['Photoseo', 'Kauf von Anlagenteilen aus eigenen Projekten, Betrieb und Verpachtung inklusive', '205.000 €', 'nicht ausgewertet', 'Anbieterregister, Okt. 2026'],
            ['iab.investments (diese Seite)', 'Marktplatz, Kontakt zu Anbietern', '[Projekte](/photovoltaik-iab) ab rund 100.000 €, teils Schätzwerte', 'laut Anbieter, nach der Anfrage', 'laufend'],
          ],
          note: 'Beträge netto, soweit angegeben. Das Anbieterregister nennt nicht immer, ob netto oder brutto. Keine Empfehlung für oder gegen einen Anbieter. Quellen am Ende des Artikels.',
        },
        after: [
          'Fünf Fragen machen Angebote vergleichbar, egal bei wem Sie anfragen:',
          '**Rendite vor oder nach Kosten?** Nach Pacht, Wartung, Versicherung und Vermarktung liegt die Rendite spürbar unter dem Rohertrag. Bei einem Speicherprojekt auf PVA Invest etwa standen 15,0 % vor Kosten 12,1 % nach Kosten im ersten Jahr gegenüber. Fragen Sie nach der Rendite nach Kosten über die gesamte Laufzeit, nicht nur für das erste Jahr.',
          '**Netto oder brutto?** Für den IAB zählen die Nettokosten. Manche Seiten zeigen beide Werte nebeneinander, ohne es zu sagen.',
          '**Preis je kWp:** Erst er macht unterschiedlich große Pakete vergleichbar. Bei den Freiflächenprojekten, die wir im Dezember 2026 ausgewertet haben, lag er meist zwischen etwa 650 und 1.000 €.',
          '**Wer ist wer?** Verkäufer, Betreiber und Vermittler sind oft verschiedene Firmen. Lassen Sie sich alle drei nennen, bevor Sie unterschreiben.',
          '**Eigentum an konkreten Modulen?** Ohne eindeutig zugeordnetes Eigentum gibt es keinen IAB. Ein Anteil an einer Gesellschaft reicht nicht.',
        ],
      },
      {
        h: 'Schritt für Schritt: IAB für eine Solaranlage planen',
        p: [
          '**Erstens: Steuerpflicht klären.** Fragen Sie vor allem anderen, ob die geplante Anlage unter die Befreiung des § 3 Nr. 72 EStG fällt. Lautet die Antwort Ja, ist das Thema IAB für diese Anlage erledigt, und Sie können sich die weiteren Schritte sparen.',
          '**Zweitens: Gewinn und Jahr bestimmen.** Der IAB gehört in das Jahr, in dem er am meisten bewirkt. Das ist meist das Jahr mit dem höchsten Steuersatz, solange der Gewinn unter 200.000 € bleibt. Eine Überschlagsrechnung liefert der [IAB-Rechner](/iab-rechner). Dort sehen Sie auch, ab welchem Betrag jeder weitere Euro nur noch wenig bringt.',
          '**Drittens: Höhe festlegen.** Die Hälfte der voraussichtlichen Nettokosten ist die Obergrenze, kein Pflichtwert. Wenn Sie noch nicht sicher sind, ob Sie 60.000 oder 100.000 € investieren, kann ein vorsichtiger Ansatz sinnvoll sein. Was nicht gebraucht wird, muss rückgängig gemacht werden und kostet Zinsen.',
          '**Viertens: Projekt auswählen.** Prüfen Sie Lage, Ertrag, Vertragspartner und Kosten unabhängig von der Steuer. Lassen Sie sich mindestens zwei Angebote geben. Achten Sie dabei auf den realistischen Termin der Übergabe. Solarprojekte verzögern sich gern, weil Netzanschluss, Trafo oder Genehmigung auf sich warten lassen.',
          '**Fünftens: Anschaffen und dokumentieren.** Im Jahr der Übergabe wird der IAB hinzugerechnet und die Kürzung vorgenommen. Vergessen Sie die Hinzurechnung nicht. Wird sie nicht erklärt und ist der Bescheid später nicht mehr änderbar, muss der IAB nach dem BMF-Schreiben trotz rechtzeitiger Investition rückgängig gemacht werden.',
          '**Sechstens: Folgejahr überstehen.** Verkaufen Sie die Anlage nicht, und beenden Sie den Pachtvertrag nicht, bevor das Jahr nach der Anschaffung vollständig vorbei ist. Wer im Dezember 2026 kauft, ist nach dem 31.12.2027 aus der Bindung heraus. Wer im Januar 2027 kauft, erst nach dem 31.12.2028. Ein Kauf kurz vor dem Jahreswechsel verkürzt die Bindung also fast um ein Jahr.',
          'Dieser letzte Punkt sollte aber nicht den Ausschlag geben. Ein Solarinvestment ist ohnehin auf viele Jahre angelegt. Wer schon beim Kauf an den schnellen Ausstieg denkt, sollte ein anderes Wirtschaftsgut wählen. Und wer die Frist nur noch mit einem unfertigen Projekt halten könnte, findet in der [Übersicht beweglicher Wirtschaftsgüter](/ratgeber/bewegliche-wirtschaftsgueter) Alternativen, die schneller lieferbar sind.',
        ],
        sub: [
          {
            h: 'Ein zweites Beispiel: kleineres Paket, niedrigerer Steuersatz',
            p: [
              'Eine Handwerkerin hat 2026 ein zu versteuerndes Einkommen von 60.000 € und plant ein Modulpaket für 60.000 € netto. Mit einem IAB von 30.000 € sinkt ihre Einkommensteuer im Bildungsjahr um rund **10.000 €** (Grundtarif, ohne Kirchensteuer). Das sind im Schnitt rund 33 % und nicht 42 %, weil der Abzug durch die niedrigeren Stufen des Tarifs wandert.',
              'Verteilt sie den IAB auf zwei Jahre mit gleichem Einkommen, also je 15.000 €, wird jeder Abzug nur mit den höheren Stufen verrechnet. Die gesamte Entlastung fällt dann größer aus. Solange die Frist reicht, kann das Aufteilen also mehr bringen als ein einziger großer Abzug.',
              'Heben Sie zum Schluss alle Unterlagen an einem Ort auf: Kaufvertrag, Rechnung, Zahlungsbeleg, Übergabeprotokoll, Lageplan und die Aufzeichnungen zur Nutzung. Bei einer Nachfrage des Finanzamts, die auch Jahre später kommen kann, ist das die halbe Arbeit. Für den Nachweis im Folgejahr reicht bei einer vermieteten oder im Park betriebenen Anlage meist die laufende Abrechnung. Bei Eigenverbrauch braucht es zusätzlich einen Zähler, der privat und betrieblich genutzten Strom nachvollziehbar trennt. Besprechen Sie vor dem Kauf, wie diese Trennung in Ihrem Fall aussehen soll, denn nachträglich lässt sie sich kaum rekonstruieren.',
              'Prüfen Sie außerdem einmal im Jahr, ob der Ertrag zur Prognose passt. Eine Abweichung in einem trüben Sommer ist normal. Liegt die Anlage mehrere Jahre darunter, sollten Sie Ursachen wie Verschattung, verschmutzte Module oder einen defekten Wechselrichter klären lassen.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Kann ich als Angestellter einen IAB für Photovoltaik nutzen?',
        a: 'Nicht als Privatperson. Den IAB gibt es nur für Betriebe. Wer Solarmodule kauft und den Strom verkauft oder verpachtet, betreibt in der Regel ein Gewerbe und kann dafür einen IAB bilden. Der Verlust daraus wird grundsätzlich mit dem Gehalt verrechnet. Voraussetzung ist, dass das Projekt über die Laufzeit einen Gewinn erwarten lässt.',
      },
      {
        q: 'Kann ich für meine PV-Anlage auf dem Hausdach einen IAB bilden?',
        a: 'Bei Anlagen bis 30 kWp auf Gebäuden in der Regel nicht, weil die Einnahmen seit 2022 steuerfrei sind. Für größere Anlagen und PV-Direktinvestments in Solarparks ist der IAB grundsätzlich möglich.',
      },
      {
        q: 'Wann gilt eine PV-Anlage als angeschafft?',
        a: 'Wenn das wirtschaftliche Eigentum auf Sie übergeht, in der Regel mit Lieferung oder Übergabe. Bestellung oder Anzahlung allein reichen nicht. Lassen Sie sich den Termin vertraglich zusichern.',
      },
      {
        q: 'Kann ich IAB und Sonderabschreibung für dieselbe PV-Anlage nutzen?',
        a: 'Ja. Der IAB wirkt vor der Anschaffung, die Sonderabschreibung von bis zu 40 % im Jahr der Anschaffung und in den vier Folgejahren. Beides lässt sich kombinieren.',
      },
      {
        q: 'Ist der IAB für eine PV-Anlage mit Eigenverbrauch möglich?',
        a: 'Nach dem BMF-Schreiben vom 15.6.2022 ist der private Verbrauch des Stroms unschädlich, wenn die Anlage gewerblich betrieben wird. Das Hessische Finanzgericht hat 2025 anders entschieden. Die Frage liegt beim Bundesfinanzhof. Bei reinem Verkauf oder Verpachtung stellt sie sich nicht.',
      },
      {
        q: 'Wie hoch ist die degressive AfA bei Photovoltaik?',
        a: 'Bei 20 Jahren Nutzungsdauer höchstens 15 % vom Restwert, weil der Satz auf das Dreifache der linearen Abschreibung begrenzt ist. Sie gilt für Anschaffungen vom 1.7.2025 bis 31.12.2027.',
      },
    ],
    sources: [
      { label: '§ 3 Nr. 72 EStG', url: 'https://www.gesetze-im-internet.de/estg/__3.html' },
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: 'BMF-Schreiben vom 15.6.2022', url: 'https://betriebs-berater.ruw.de/news/media/2/BMF-Schreiben-15695.pdf' },
      { label: 'FG Hessen 10 K 162/24 (beck-aktuell)', url: 'https://www.beck-aktuell.de/heute-im-recht/rechtsprechung/fg-kassel-10k16224-kein-investitionsabzugsbetrag-photovoltaik-hoher-eigenverbrauch-2025-12-03' },
      { label: 'BFH III B 24/24 (PwC)', url: 'https://blogs.pwc.de/de/steuern-und-recht/article/245838/rueckgaengigmachung-eines-investitionsabzugsbetrags-fuer-eine-photovoltaikanlage/' },
      { label: '§ 15b EStG', url: 'https://www.gesetze-im-internet.de/estg/__15b.html' },
      { label: 'OHANA Invest: IAB Photovoltaik', url: 'https://www.ohana-invest.de/iab-photovoltaik/' },
      { label: 'PVA Invest: Anlagen', url: 'https://pva-invest.de/anlagen' },
      { label: 'Anbieterregister batteriespeicher-report.de', url: 'https://batteriespeicher-report.de/anbieter-vergleich' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'abfindung-anlegen',
    group: 'wissenswertes',
    noindex: true,
    title: 'Abfindung anlegen: Was mit Sachwerten möglich ist',
    seoTitle: 'Abfindung: Steuern sparen mit Photovoltaik und IAB?',
    description:
      'Abfindung steuerlich clever investieren? Fünftelregelung, Photovoltaik und Solaranlage mit Investitionsabzugsbetrag: was die Steuer wirklich senkt und wo die Grenzen liegen.',
    teaser: 'Fünftelregelung, Sachwertinvestments, Unternehmerrolle: was bei einer Abfindung steuerlich zählt und wo die Grenzen liegen.',
    icon: '💼',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab'],
    related: ['spitzensteuersatz-senken', 'steuern-sparen-gutverdiener', 'iab-voraussetzungen', 'iab-direktinvestment-betreibermodell'],
    intro:
      'Eine Abfindung ist oft der größte Einmalbetrag, den Arbeitnehmer je erhalten. Weil sie in einem Jahr zusätzlich zum Gehalt zufließt, kann sie die Steuerlast deutlich erhöhen. Viele fragen sich deshalb, wie sie die Abfindung sinnvoll anlegen und dabei Steuern sparen können. Dieser Artikel ordnet die gängigen Ansätze ein, auch die Frage, ob Sachwertinvestments mit Investitionsabzugsbetrag dabei helfen.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Die **Fünftelregelung** wirkt am stärksten, wenn das übrige Einkommen im Auszahlungsjahr niedrig ist.',
      'Seit 2025 gibt es sie nur noch über die **Steuererklärung**, nicht mehr im Lohnsteuerabzug.',
      'Einen **IAB** können nur Betriebe bilden, nicht Arbeitnehmer.',
      'Zuerst kommen **Reserve und Schulden**, dann die Geldanlage, zuletzt der Steuervorteil.',
    ],
    sections: [
      {
        h: 'Die Fünftelregelung',
        p: [
          'Abfindungen gelten als außerordentliche Einkünfte. Mit der **Fünftelregelung** (§ 34 EStG) wird die Steuer so berechnet, als wäre die Abfindung über fünf Jahre verteilt zugeflossen. Das mildert die Progression, wirkt aber vor allem dann, wenn das übrige Einkommen im Jahr der Auszahlung niedrig ist.',
          'Seit 2025 berücksichtigt der Arbeitgeber die Fünftelregelung nicht mehr beim Lohnsteuerabzug. Sie wird erst mit der Einkommensteuererklärung angewendet. Bis dahin ist zunächst mehr Lohnsteuer einbehalten.',
        ],
        sub: [
          {
            h: 'So rechnet die Fünftelregelung',
            p: [
              'Das Finanzamt berechnet zuerst die Steuer auf Ihr übriges Einkommen. Dann addiert es ein Fünftel der Abfindung und rechnet erneut. Die Differenz wird mit fünf multipliziert und ergibt die Steuer auf die Abfindung. Das Geld müssen Sie dafür nicht über fünf Jahre verteilt erhalten. Im Gegenteil: Eine Auszahlung in mehreren Jahren kann die Begünstigung kosten.',
            ],
          },
          {
            h: 'Wann die Begünstigung ganz ausfällt',
            p: [
              'Die Regelung setzt eine **Zusammenballung** voraus. Die Abfindung muss grundsätzlich in einem Kalenderjahr zufließen. Kleine Nebenleistungen in einem anderen Jahr sind meist unschädlich, nach der Verwaltungsauffassung bis zu 10 % der Hauptleistung. Außerdem müssen Sie im Jahr der Auszahlung insgesamt mehr Einkünfte haben, als Sie ohne die Kündigung gehabt hätten. Bei einer kleinen Abfindung früh im Jahr kann das scheitern, wenn kein neuer Verdienst folgt.',
              'Auch eine Entschädigung, die Sie freiwillig und ohne jeden Druck ausgehandelt haben, kann Fragen aufwerfen. Üblicherweise geht die Finanzverwaltung bei einer Abfindung des Arbeitgebers aber von einer ausreichenden Drucksituation aus. Lassen Sie den Aufhebungsvertrag vor der Unterschrift arbeitsrechtlich und steuerlich prüfen. Danach sind Änderungen kaum möglich.',
            ],
          },
        ],
      },
      {
        h: 'Die Wirkung der Fünftelregelung in Zahlen',
        p: [
          'Nehmen wir eine Abfindung von **100.000 €** und eine ledige Person. Die Tabelle zeigt die gesamte Einkommensteuer des Jahres, je nachdem, wie viel daneben zu versteuern ist.',
        ],
        table: {
          head: ['Übriges Einkommen', 'Steuer ohne Fünftelregelung', 'Steuer mit Fünftelregelung', 'Unterschied'],
          rows: [
            ['10.000 €', '35.064 €', '21.085 €', '13.979 €'],
            ['20.000 €', '39.264 €', '29.765 €', '9.499 €'],
            ['40.000 €', '47.664 €', '42.329 €', '5.335 €'],
            ['60.000 €', '56.064 €', '55.388 €', '676 €'],
            ['80.000 €', '64.464 €', '64.464 €', '0 €'],
          ],
          note: 'Abfindung 100.000 €, ledig, Tarif 2026, Einkommensteuer ohne Soli und Kirchensteuer. Eigene Berechnung.',
        },
        after: [
          'Der Trend ist eindeutig. Wer neben der Abfindung kaum Einkommen hat, spart fast 14.000 €. Wer bereits im Spitzensteuersatz liegt, spart nichts. Das liegt daran, dass auch das rechnerische Fünftel dann mit 42 % besteuert wird.',
          'Bei Ehepaaren wirkt die Regelung länger, weil der Splittingtarif später ansteigt. Mit 60.000 € gemeinsamem übrigem Einkommen sinkt die Steuer im selben Beispiel von 44.928 auf 38.354 €, also um 6.574 €. Wer verheiratet ist, sollte deshalb immer beide Einkommen in die Rechnung aufnehmen.',
        ],
        sub: [
          {
            h: 'Warum das Auszahlungsjahr so wichtig ist',
            p: [
              'Endet das Arbeitsverhältnis im Dezember, haben Sie in diesem Jahr bereits zwölf Gehälter bezogen. Wird die Abfindung stattdessen im Januar ausgezahlt und ist im neuen Jahr weniger Einkommen zu erwarten, kann das einen fünfstelligen Unterschied machen. Bei 60.000 € übrigem Einkommen entfallen auf die Abfindung im Beispiel rund 41.200 € Einkommensteuer. Bei nur 10.000 € sind es rund 21.100 €.',
              'Der Auszahlungstermin lässt sich im Aufhebungsvertrag grundsätzlich vereinbaren, solange die Regelung vor der Fälligkeit getroffen wird. Nicht jeder Arbeitgeber macht mit, und wer sofort eine neue Stelle antritt, gewinnt durch das Verschieben womöglich nichts. Fragen lohnt sich aber fast immer.',
            ],
          },
          {
            h: 'Sozialabgaben und Arbeitslosengeld',
            p: [
              'Eine echte Abfindung für den Verlust des Arbeitsplatzes ist in der Regel frei von Beiträgen zur Sozialversicherung. Nachgezahlter Lohn oder Urlaubsabgeltung gehören nicht dazu. Beim Arbeitslosengeld ist entscheidend, ob die Kündigungsfrist eingehalten wurde. Wurde sie verkürzt, kann der Anspruch eine Zeit lang ruhen. Wer ohne wichtigen Grund einen Aufhebungsvertrag schließt, riskiert zusätzlich eine Sperrzeit. Holen Sie dazu vorab Auskunft bei der Agentur für Arbeit ein.',
            ],
          },
        ],
      },
      {
        h: 'Kann ein IAB die Steuer auf die Abfindung senken?',
        p: [
          'Den [Investitionsabzugsbetrag](/investitionsabzugsbetrag) können nur **Betriebe** nutzen. Als Arbeitnehmer haben Sie keinen Betrieb und damit auch keinen IAB. Manche Abfindungsempfänger werden deshalb selbst unternehmerisch tätig, etwa indem sie ein [PV-Direktinvestment](/pv-direktinvestment) oder einen [Batteriespeicher](/batteriespeicher-investment) erwerben und daraus gewerbliche Einkünfte erzielen.',
          'Ein IAB darf auch zu einem Verlust führen, der grundsätzlich mit anderen Einkünften verrechnet werden kann. Ob und in welcher Höhe das im Gründungsjahr anerkannt wird, hängt von vielen Faktoren ab: Gewinnerzielungsabsicht, glaubhafte Absicht zur Betriebseröffnung, Ausgestaltung des Modells. Die Absicht, ein bestimmtes Gut zu kaufen, muss für den IAB dagegen nicht mehr nachgewiesen werden. Diese Fragen sollten Sie vor der Investition mit einem Steuerberater klären.',
        ],
        sub: [
          {
            h: 'Was rechnerisch passiert',
            p: [
              'Ein vereinfachtes Beispiel: Eine ledige Person erhält 100.000 € Abfindung und hat daneben 40.000 € zu versteuerndes Einkommen. Mit Fünftelregelung beträgt die Einkommensteuer 42.329 €. Gelingt es, das übrige Einkommen durch einen anerkannten Verlust aus einem neuen Betrieb um 20.000 € zu senken, sind es noch **29.765 €**. Die Entlastung beträgt also 12.564 € bei einem Abzug von 20.000 €.',
              'Das ist mehr als der Spitzensteuersatz und klingt fast zu gut. Der Grund ist die Mechanik der Fünftelregelung: Ein niedrigeres übriges Einkommen verbilligt gleichzeitig die Steuer auf die Abfindung. Genau deshalb werben Vermittler gern damit. Im Gegenzug fehlen später 20.000 € Abschreibung. Und wird der Verlust nicht anerkannt, müssen Sie die gesamte Entlastung zurückzahlen, gegebenenfalls mit Zinsen.',
            ],
          },
          {
            h: 'Drei Prüfungen vor dem ersten Euro',
            p: [
              'Erstens: Entsteht wirklich ein **eigener Betrieb**? Dafür brauchen Sie eine selbstständige, nachhaltige Tätigkeit mit der Absicht, auf Dauer Gewinn zu erzielen. Die reine Vermietung eines einzelnen beweglichen Gegenstands ist nicht in jedem Fall gewerblich.',
              'Zweitens: Greift **§ 15b EStG**? Wenn Ihnen jemand ein fertiges Paket aus Kauf, Vermietung, Steuerberechnung und Finanzierung anbietet und mit Anfangsverlusten wirbt, liegt die Frage auf dem Tisch. Ist die Vorschrift anwendbar, hilft der Verlust bei der Abfindung nicht.',
              'Drittens: Passt der **Zeitpunkt**? Der IAB muss für das Jahr gebildet werden, in dem die Abfindung zufließt, und der Betrieb muss wenigstens nachweislich in Gründung sein. Wer erst nach der Steuererklärung an einen Betrieb denkt, kommt in der Regel zu spät.',
            ],
          },
        ],
      },
      {
        h: 'Die wichtigsten Fallstricke',
        list: [
          '**§ 15b EStG (Steuerstundungsmodelle):** Bei vorgefertigten Konzepten, die auf Anfangsverluste ausgelegt sind, dürfen Verluste unter Umständen nur mit späteren Gewinnen aus demselben Modell verrechnet werden.',
          '**Wechselwirkung mit der Fünftelregelung:** Sinken die übrigen Einkünfte, ändert sich auch die Wirkung der Fünftelregelung. Beides muss zusammen gerechnet werden.',
          '**Steuerstundung, kein Steuererlass:** Der IAB verschiebt Steuern nur in spätere Jahre. Ein Vorteil entsteht vor allem, wenn Ihr Steuersatz später niedriger ist, etwa im Ruhestand.',
          '**Wirtschaftlichkeit:** Ein Investment muss sich auch ohne Steuervorteil rechnen.',
        ],
        p: ['Wer eine Abfindung in Sachwerte investiert, sollte diese Punkte kennen:'],
        sub: [
          {
            h: 'Was Verkäufer gern weglassen',
            p: [
              'Nach der Anschaffung müssen Sie das Wirtschaftsgut bis zum Ende des Folgejahres im Betrieb halten und vermieten oder fast ausschließlich betrieblich nutzen. Sie tragen Haftung, Buchhaltung und das Risiko, dass ein Mieter ausfällt. Und Sie haben Kapital gebunden, das Sie vielleicht bald für die Zeit ohne Gehalt brauchen.',
              'Fragen Sie auch, was mit der Krankenversicherung geschieht. Wer freiwillig gesetzlich versichert ist, zahlt Beiträge auf weitere Einkünfte, also möglicherweise auch auf Gewinne aus dem neuen Betrieb. Bei Arbeitslosigkeit muss eine selbstständige Tätigkeit der Agentur für Arbeit gemeldet werden. Umfasst sie 15 Stunden pro Woche oder mehr, entfällt in der Regel der Anspruch auf Arbeitslosengeld.',
            ],
          },
        ],
      },
      {
        h: 'Andere Wege, die Steuer auf die Abfindung zu senken',
        p: [
          'Bevor Sie einen Betrieb gründen, sollten Sie die einfacheren Möglichkeiten kennen. Sie nutzen denselben Hebel, nämlich ein niedrigeres übriges Einkommen, und kommen ohne unternehmerisches Risiko aus.',
          '**Basisrente:** Ein Einmalbeitrag im Jahr der Abfindung senkt das übrige Einkommen innerhalb des Höchstbetrags. Dafür ist das Geld bis zur Rente fest gebunden.',
          '**Ausgleich von Rentenabschlägen:** Ab 50 Jahren können Sie bei der gesetzlichen Rentenversicherung eine Auskunft verlangen, wie viel Sie zusätzlich einzahlen dürfen, um Abschläge bei einem früheren Rentenbeginn auszugleichen. Zahlt der Arbeitgeber einen Teil der Abfindung direkt dafür ein, ist die Hälfte dieser Beiträge unter den gesetzlichen Voraussetzungen steuerfrei.',
          '**Betriebliche Altersvorsorge:** Anlässlich des Ausscheidens können Beiträge steuerfrei in die bAV eingezahlt werden. Begrenzt ist das auf 4 % der Beitragsbemessungsgrenze je Dienstjahr, höchstens zehn Jahre. Bei langer Betriebszugehörigkeit geht es also um nennenswerte Beträge.',
          '**Ausgaben vorziehen:** Fortbildung, Arbeitsmittel, Bewerbungskosten, Krankenversicherungsbeiträge und geplante Spenden wirken im Jahr der Abfindung stärker als sonst.',
          'Alle vier Wege lassen sich miteinander verbinden. Wichtig ist der Zeitpunkt: Was über den Arbeitgeber läuft, muss vor der Auszahlung vereinbart sein. Was Sie selbst zahlen, muss bis zum 31. Dezember des Auszahlungsjahres erfolgt sein. Weitere Möglichkeiten finden Sie im Überblick [Steuern sparen für Gutverdiener](/steuern-sparen-selbststaendige).',
        ],
      },
      {
        h: 'Die Abfindung breit aufstellen',
        p: [
          'Für die meisten Menschen ist es sinnvoll, eine Abfindung nicht vollständig in eine einzige Anlage zu stecken. Eine Liquiditätsreserve für die Zeit bis zum nächsten Job, die Tilgung teurer Kredite und eine breit gestreute Anlage gehören in den Plan. Sachwertinvestments wie Photovoltaik oder Speicher können einen Teil davon abdecken. Lassen Sie sich zur Gesamtstrategie von einem unabhängigen Finanz- oder Steuerberater beraten.',
          'iab.investments stellt den Kontakt zu Anbietern beweglicher Wirtschaftsgüter her. Wir beraten nicht zu konkreten Angeboten und leisten keine Steuer- oder Anlageberatung. Bei Fragen zur Suche nach der passenden Kategorie helfen wir gern über den Kontakt-Button.',
        ],
        sub: [
          {
            h: 'Eine Reihenfolge, die sich bewährt',
            p: [
              '**Zuerst die Steuer zurücklegen.** Wird zunächst zu viel Lohnsteuer einbehalten, gibt es mit der Erklärung Geld zurück. Haben Sie weitere Einkünfte oder Arbeitslosengeld erhalten, kann aber auch eine Nachzahlung entstehen. Planen Sie mit einer vorsichtigen Schätzung.',
              '**Dann die Reserve.** Sechs bis zwölf Monatsausgaben auf einem täglich verfügbaren Konto geben Ihnen die Freiheit, nicht den erstbesten Job annehmen zu müssen. Diese Freiheit ist oft mehr wert als jede Rendite.',
              '**Danach teure Schulden.** Ein Dispokredit mit zweistelligen Zinsen sollte vor jeder Geldanlage verschwinden. Bei einem Immobiliendarlehen kommt es auf Zinssatz, Sondertilgungsrechte und Restlaufzeit an.',
              '**Erst jetzt die Anlage.** Entscheiden Sie, wann Sie das Geld brauchen. Was in den nächsten fünf Jahren gebraucht wird, gehört weder in Aktien noch in einen Solarpark. Für den langfristigen Teil ist eine breite Streuung der naheliegende Ausgangspunkt. Sachwerte können eine Ergänzung sein.',
            ],
          },
          {
            h: 'Ein Aufteilungsbeispiel',
            p: [
              'Von 100.000 € brutto bleiben einer ledigen Person mit 20.000 € weiterem Einkommen ungefähr 70.000 € nach Einkommensteuer auf die Abfindung. Denkbar wäre: 25.000 € Reserve, 10.000 € zur Ablösung eines Kredits, 25.000 € langfristig gestreut und 10.000 € für Weiterbildung oder Neustart. Das ist keine Empfehlung, sondern zeigt, wie schnell aus einer großen Summe mehrere vernünftige kleine Beträge werden. Ein Direktinvestment, das bei 25.000 € netto beginnt, würde hier bereits einen unverhältnismäßig großen Teil binden.',
            ],
          },
          {
            h: 'Teilzeit, Auszeit und Elternzeit mitdenken',
            p: [
              'Nicht jeder geht nach einer Kündigung sofort in die nächste Vollzeitstelle. Wer ohnehin eine Auszeit, eine längere Weiterbildung oder den Übergang in den Ruhestand plant, hat im Folgejahr häufig ein niedriges Einkommen. Genau dann entfaltet die Fünftelregelung ihre größte Wirkung. Es kann sich lohnen, die persönliche Planung und das Auszahlungsjahr aufeinander abzustimmen.',
              'Vergessen Sie dabei Leistungen wie Arbeitslosengeld und Elterngeld nicht. Sie sind steuerfrei, unterliegen aber dem Progressionsvorbehalt und können den Steuersatz auf die Abfindung erhöhen. In manchen Fällen frisst das einen spürbaren Teil des Vorteils wieder auf. Eine Vergleichsrechnung mit zwei oder drei Varianten kostet wenig und verhindert Überraschungen.',
              'Auch die Krankenversicherung braucht einen Plan. Solange Sie Arbeitslosengeld beziehen, sind Sie in der Regel darüber versichert. Wer keinen Anspruch hat oder verzichtet, muss die Beiträge meist selbst zahlen. Rechnen Sie diese Monate in Ihre Reserve ein. Bei Verheirateten kann eine Familienversicherung in Betracht kommen, wobei die Abfindung je nach Auszahlung als Einkommen angerechnet werden kann. Fragen Sie Ihre Krankenkasse, bevor Sie den Auszahlungstermin festlegen.',
              'Schreiben Sie sich alle Termine an einer Stelle auf, denn in den Wochen nach einer Kündigung kommt vieles gleichzeitig. Die wichtigsten sind die Meldung bei der Agentur für Arbeit, das Datum der Auszahlung, der 31. Dezember für Einzahlungen und die Abgabefrist der Steuererklärung.',
            ],
          },
        ],
      },
      {
        h: 'Was Sie jetzt der Reihe nach tun können',
        p: [
          '**Vor der Unterschrift:** Lassen Sie Kündigungsfrist, Höhe und Auszahlungstermin prüfen. Fragen Sie nach einer Einzahlung in die Altersvorsorge. Rechnen Sie zwei Auszahlungsjahre durch.',
          '**Vor der Auszahlung:** Melden Sie sich rechtzeitig arbeitsuchend. Eröffnen Sie ein separates Konto, auf das die Abfindung fließt. So vermischt sie sich nicht mit dem Alltag.',
          '**In den ersten drei Monaten:** Treffen Sie keine großen Anlageentscheidungen. Sie müssen sich erst neu sortieren, und gute Gelegenheiten kommen wieder. Ein Tagesgeldkonto ist völlig ausreichend, bis Sie wissen, wie es beruflich weitergeht.',
          '**Bis zum Jahresende:** Entscheiden Sie mit steuerlicher Beratung, welche Abzüge in dieses Jahr gehören. Das ist auch der späteste vernünftige Zeitpunkt, um eine Betriebsgründung zu prüfen.',
          '**Im Folgejahr:** Geben Sie die Steuererklärung zeitnah ab, wenn Sie eine Erstattung erwarten. Halten Sie Aufhebungsvertrag und Abrechnung bereit, und kontrollieren Sie im Bescheid, ob die ermäßigte Besteuerung tatsächlich berücksichtigt wurde. Gegen einen falschen Bescheid haben Sie grundsätzlich einen Monat Zeit für den Einspruch.',
        ],
        sub: [
          {
            h: 'Für wen ein Sachwertinvestment in Frage kommt',
            p: [
              'Ein Direktinvestment kann zu Ihnen passen, wenn Reserve und Altersvorsorge stehen, Sie ohnehin selbstständig arbeiten möchten und den Betrag zehn Jahre oder länger entbehren können. Ideal ist es, wenn Sie bereits einen Betrieb haben und das Gut dort sinnvoll eingesetzt wird.',
              'Es passt nicht, wenn Sie das Geld zur Überbrückung brauchen, die Abrechnungen nicht prüfen wollen oder nur wegen der Steuer darüber nachdenken. Auch eine anstehende Baufinanzierung spricht dagegen, weil die Bank verfügbares Eigenkapital sehen will. In allen diesen Fällen ist eine etwas höhere Steuer der kleinere Nachteil.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Kann ich als Arbeitnehmer einen IAB bilden?',
        a: 'Nein. Der IAB steht nur Betrieben zu, also Gewerbetreibenden, Freiberuflern und Land- und Forstwirten. Wer daneben unternehmerisch tätig ist, kann für diesen Betrieb einen IAB bilden, wenn die Voraussetzungen erfüllt sind.',
      },
      {
        q: 'Wird die Fünftelregelung noch automatisch angewendet?',
        a: 'Seit 2025 nicht mehr beim Lohnsteuerabzug durch den Arbeitgeber. Sie wird erst mit Ihrer Einkommensteuererklärung berücksichtigt.',
      },
      {
        q: 'Ist ein PV-Investment mit Abfindung ein Steuersparmodell?',
        a: 'Es kann steuerliche Effekte haben, ist aber vor allem eine unternehmerische Investition mit eigenen Risiken. Ob und wie Verluste anerkannt werden, hängt von der Ausgestaltung ab. Lassen Sie das vor der Investition prüfen.',
      },
      {
        q: 'Sollte die Abfindung im Dezember oder Januar ausgezahlt werden?',
        a: 'Oft ist das Jahr mit dem niedrigeren übrigen Einkommen besser. Ob das neue Jahr dazugehört, hängt von der nächsten Stelle, dem Einkommen des Partners und weiteren Einkünften ab. Die Vereinbarung muss vor der Fälligkeit getroffen werden.',
      },
      {
        q: 'Muss ich auf eine Abfindung Sozialabgaben zahlen?',
        a: 'Eine echte Abfindung für den Verlust des Arbeitsplatzes ist in der Regel beitragsfrei. Für nachgezahlten Lohn, Boni und Urlaubsabgeltung gilt das nicht. Bei freiwillig gesetzlich Versicherten können Krankenkassenbeiträge anfallen.',
      },
    ],
    sources: [
      { label: '§ 34 EStG', url: 'https://www.gesetze-im-internet.de/estg/__34.html' },
      { label: '§ 15b EStG', url: 'https://www.gesetze-im-internet.de/estg/__15b.html' },
      { label: '§ 187a SGB VI', url: 'https://www.gesetze-im-internet.de/sgb_6/__187a.html' },
      { label: '§ 158 SGB III', url: 'https://www.gesetze-im-internet.de/sgb_3/__158.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'steuern-sparen-gutverdiener',
    path: '/steuern-sparen-selbststaendige',
    group: 'wissenswertes',
    title: 'Steuern sparen als Selbstständiger und Gutverdiener',
    seoTitle: 'Steuern sparen als Gutverdiener und Selbstständiger',
    description:
      'Wie Gutverdiener ihre Steuerlast legal senken: Altersvorsorge, Werbungskosten, IAB und Sachwertinvestments im Überblick, mit Grenzen und Risiken.',
    teaser: 'Altersvorsorge, Werbungskosten, IAB und Sachwerte: ein Überblick, welche Hebel es gibt und für wen sie passen.',
    icon: '📈',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'mietcontainer-iab'],
    related: ['spitzensteuersatz-senken', 'abfindung-anlegen', 'investitionsabzugsbetrag', 'sonderabschreibung-7g'],
    intro:
      'Wer gut verdient, zahlt auf jeden zusätzlichen Euro schnell 42 % Einkommensteuer plus Solidaritätszuschlag. Entsprechend groß ist das Interesse an legalen Wegen, die Steuerlast zu senken. Welche Möglichkeiten es gibt, hängt vor allem davon ab, ob Sie angestellt oder unternehmerisch tätig sind. Dieser Überblick zeigt die wichtigsten Hebel und ihre Grenzen.',
    updated: 'Dezember 2026',
    keyFacts: [
      '42 % Spitzensteuersatz beginnen 2026 bei **69.879 €** zu versteuerndem Einkommen (Ledige).',
      'Angestellte sparen vor allem über **Altersvorsorge, Werbungskosten und Sonderausgaben**.',
      'Unternehmer können zusätzlich den **Zeitpunkt** von Gewinnen und Ausgaben beeinflussen.',
      'Eine **Stundung** hilft der Liquidität, ist aber noch keine dauerhafte Ersparnis.',
    ],
    sections: [
      {
        h: 'Für Angestellte',
        p: ['Angestellte haben vor allem diese Möglichkeiten:'],
        list: [
          '**Altersvorsorge:** Beiträge zur Basisrente (Rürup) und zur betrieblichen Altersvorsorge mindern innerhalb bestimmter Höchstbeträge das zu versteuernde Einkommen.',
          '**Werbungskosten:** Arbeitszimmer bzw. Homeoffice-Pauschale, Fortbildung, Arbeitsmittel und Fahrtkosten über dem Pauschbetrag.',
          '**Spenden und Sonderausgaben:** Spenden an gemeinnützige Organisationen sind innerhalb der Grenzen abziehbar.',
        ],
        after: [
          'Den Investitionsabzugsbetrag können Angestellte nicht nutzen, solange sie keinen eigenen Betrieb haben. Warum das auch bei Abfindungen eine Rolle spielt, erklärt der Artikel [Abfindung anlegen](/ratgeber/abfindung-anlegen).',
        ],
        sub: [
          {
            h: 'Wie viel Altersvorsorge bringt',
            p: [
              'Für die Basisrente gilt 2026 ein gemeinsamer Höchstbetrag von **30.826 €** für Ledige und dem Doppelten bei Zusammenveranlagung. Darin sind die Beiträge zur gesetzlichen Rentenversicherung bereits enthalten, auch der Anteil des Arbeitgebers. Wer 100.000 € verdient, hat dort also schon einen großen Teil ausgeschöpft und sollte den freien Rest genau berechnen lassen.',
              'Ein Beispiel: Bei einem zu versteuernden Einkommen von 100.000 € senkt ein zusätzlicher Beitrag von 10.000 € die Steuer um rund **4.700 €** (Ledige, 2026, mit Soli, ohne Kirchensteuer). Im Ruhestand ist die Rente daraus zu versteuern. Ein Vorteil bleibt, wenn der Steuersatz dann niedriger ist. Der Preis dafür: Eine Basisrente kann nicht gekündigt und ausgezahlt, beliehen oder frei vererbt werden. Das Geld ist bis zum Rentenbeginn gebunden.',
              'Bei der betrieblichen Altersvorsorge durch Entgeltumwandlung sind Beiträge bis 8 % der Beitragsbemessungsgrenze steuerfrei, bis 4 % auch frei von Sozialabgaben. Der Arbeitgeber muss in der Regel 15 % zuschießen, soweit er selbst Sozialbeiträge spart. Bei Gehältern über den Bemessungsgrenzen fällt dieser Zuschuss entsprechend kleiner aus oder ganz weg. Fragen Sie deshalb nach der genauen Höhe.',
            ],
          },
          {
            h: 'Werbungskosten: erst über der Pauschale zählt jeder Euro',
            p: [
              'Das Finanzamt berücksichtigt automatisch 1.230 €. Nur was darüber liegt, senkt Ihre Steuer zusätzlich. Wer 15 km zur Arbeit fährt und an 200 Tagen dort ist, kommt bei 38 Cent je Entfernungskilometer ab 2026 auf 1.140 €. Mit einem Fachbuch und einem Arbeitsmittel ist die Pauschale bereits überschritten. Ab da spart jeder Euro im Spitzensteuersatz rund 42 bis 44 Cent.',
              'Für Tage im Homeoffice gibt es 6 €, höchstens 1.260 € im Jahr. Fortbildungen, berufliche Versicherungen, Gewerkschaftsbeiträge und Bewerbungskosten kommen hinzu. Größere Ausgaben lassen sich manchmal bündeln. Wer den Laptop und die Weiterbildung in dasselbe Jahr legt, bleibt nicht in zwei Jahren knapp unter der Pauschale.',
            ],
          },
          {
            h: 'Haushalt, Kinder und Kirchensteuer',
            p: [
              'Handwerkerleistungen im eigenen Haushalt mindern die Steuer direkt um 20 % der Arbeitskosten, höchstens 1.200 € im Jahr. Für haushaltsnahe Dienstleistungen sind es bis zu 4.000 €. Bezahlen Sie per Überweisung, denn Barzahlungen werden nicht anerkannt. Kinderbetreuungskosten sind zu 80 % abziehbar, höchstens 4.800 € pro Kind unter 14 Jahren. Die gezahlte Kirchensteuer ist als Sonderausgabe abziehbar. Alle drei Posten werden erstaunlich oft vergessen.',
            ],
          },
          {
            h: 'Sachleistungen statt Gehaltserhöhung',
            p: [
              'Wer ohnehin verhandelt, sollte auch über steuerlich begünstigte Leistungen sprechen. Das Deutschlandticket als Jobticket, ein Dienstrad oder ein elektrischer Firmenwagen können netto mehr bringen als dieselbe Summe als Gehalt. Beim reinen Elektroauto wird der private Nutzungsvorteil unter bestimmten Voraussetzungen nur mit 0,25 % des Listenpreises pro Monat angesetzt. Umwandlungen von Gehalt können allerdings gesetzliche Ansprüche wie Rente, Krankengeld oder Elterngeld verringern, sofern Ihr Verdienst unter den jeweiligen Grenzen liegt.',
            ],
          },
        ],
      },
      {
        h: 'Für Unternehmer und Selbstständige',
        p: [
          'Unternehmer haben deutlich mehr Gestaltungsspielraum, weil sie den Zeitpunkt von Investitionen und damit von Betriebsausgaben steuern können:',
        ],
        list: [
          '**[Investitionsabzugsbetrag](/investitionsabzugsbetrag):** bis zu 50 % einer geplanten Investition vorab abziehen, sofern der Gewinn unter 200.000 € liegt.',
          '**[Sonderabschreibung](/sonderabschreibung-7g):** zusätzlich bis zu 40 % im Jahr der Anschaffung und den vier Folgejahren.',
          '**[Degressive Abschreibung](/degressive-afa):** bis zu 30 % pro Jahr für bewegliche Wirtschaftsgüter, die von Juli 2025 bis Ende 2027 angeschafft werden.',
          '**Altersvorsorge:** Basisrente und für GmbH-Geschäftsführer die betriebliche Altersvorsorge.',
        ],
        after: [
          'Wer keine eigene Investition im Betrieb plant, kann [bewegliche Wirtschaftsgüter](/ratgeber/bewegliche-wirtschaftsgueter) wie PV-Module, Speicher oder Container erwerben und über einen Betreiber vermieten. Wie das funktioniert, beschreibt der Artikel [Betreibermodelle](/ratgeber/iab-direktinvestment-betreibermodell).',
        ],
        sub: [
          {
            h: 'Ein Beispiel: 120.000 € Gewinn',
            p: [
              'Eine Beraterin mit eigenem Büro hat 2026 ein zu versteuerndes Einkommen von 120.000 €. Sie plant, 2027 neue Technik und Einrichtung für 80.000 € netto zu kaufen, und bildet dafür einen IAB von 40.000 €. Ihre Steuer sinkt dadurch um rund **18.700 €** (ledig, mit Soli, ohne Kirchensteuer). Dieses Geld steht für die Anschaffung bereit.',
              'Im Jahr 2027 gleichen sich Hinzurechnung und Kürzung aus, wenn sie beides in voller Höhe vornimmt. Von den verbleibenden 40.000 € kann sie die Sonderabschreibung und die laufende Abschreibung abziehen. In den Jahren danach ist entsprechend weniger übrig. Über alle Jahre gerechnet wird dieselbe Summe abgeschrieben, nur viel früher.',
              'Interessant ist das vor allem, wenn 2026 ein außergewöhnlich gutes Jahr war. Rechnet die Beraterin dagegen mit stetig steigenden Gewinnen, verschiebt sie Abzüge möglicherweise in Jahre, in denen sie weniger wert sind. Beides lässt sich mit dem [IAB-Rechner](/iab-rechner) überschlagen.',
            ],
          },
          {
            h: 'Kleine Stellschrauben zum Jahreswechsel',
            p: [
              'Wer seinen Gewinn mit einer Einnahmenüberschussrechnung ermittelt, versteuert Einnahmen grundsätzlich bei Zufluss und zieht Ausgaben bei Zahlung ab. Eine Rechnung, die erst im Januar bezahlt wird, gehört ins neue Jahr. Eine im Dezember bezahlte Reparatur mindert noch den alten Gewinn. Für regelmäßig wiederkehrende Zahlungen rund um den Jahreswechsel gilt eine Sonderregel. Bei einer Bilanz zählt dagegen, wann eine Leistung wirtschaftlich erbracht wurde.',
              'Geringwertige Wirtschaftsgüter bis 800 € netto können sofort abgezogen werden. Computer und Software dürfen nach der Verwaltungsauffassung oft innerhalb eines Jahres abgeschrieben werden. Solche Käufe sind sinnvoll, wenn Sie die Geräte ohnehin brauchen.',
            ],
          },
        ],
      },
      {
        h: 'Welche Hebel zu welcher Situation passen',
        p: [
          'Nicht jeder Hebel steht jedem offen. Die folgende Übersicht ordnet die wichtigsten danach, für wen sie gedacht sind und ob sie Steuern dauerhaft senken oder verschieben.',
        ],
        table: {
          head: ['Hebel', 'Für wen', 'Wirkung', 'Bindung des Geldes'],
          rows: [
            ['Werbungskosten', 'Angestellte', 'Dauerhaft', 'Keine'],
            ['Handwerkerleistungen', 'Alle mit eigenem Haushalt', 'Dauerhaft', 'Keine'],
            ['Basisrente', 'Alle', 'Abzug heute, Besteuerung der Rente', 'Bis zum Ruhestand'],
            ['Betriebliche Altersvorsorge', 'Angestellte, GmbH-Geschäftsführer', 'Abzug heute, Besteuerung später', 'Bis zum Ruhestand'],
            ['Investitionsabzugsbetrag', 'Betriebe bis 200.000 € Gewinn', 'Verschiebung', 'Investition nötig'],
            ['Sonder- und degressive AfA', 'Betriebe', 'Verschiebung', 'Investition nötig'],
            ['Vermietete Immobilie', 'Alle mit Eigenkapital', 'Überwiegend Verschiebung', 'Viele Jahre'],
          ],
          note: 'Vereinfachte Übersicht. Voraussetzungen und Höchstbeträge sind im Einzelfall zu prüfen.',
        },
        after: [
          'Eine sinnvolle Reihenfolge beginnt oben. Kosten, die ohnehin entstehen, sollten zuerst vollständig erklärt werden. Das kostet nur etwas Ordnung und keinen Euro zusätzlich. Danach folgt die Altersvorsorge, sofern sie zu Ihrer Planung passt. Erst am Schluss stehen Investitionen, weil sie Kapital binden und eigene Risiken mitbringen.',
          'Bei Immobilien kommt es auf Lage, Preis und Finanzierung mehr an als auf die Abschreibung. Was dort abziehbar ist, erklären die Artikel [Steuern sparen mit Immobilien](/steuern-sparen-immobilien) und [Immobilien-Abschreibung](/immobilien-abschreibung).',
        ],
      },
      {
        h: 'Steuerstundung ist kein Steuererlass',
        p: [
          'IAB und Abschreibungen verschieben Steuern in die Zukunft. Spätere Gewinne sind entsprechend höher. Ein echter Vorteil entsteht vor allem durch Liquidität, die Sie heute zur Verfügung haben, und durch Progression: Wenn Ihr Steuersatz in späteren Jahren niedriger ist, sparen Sie dauerhaft. Wie das funktioniert, erklärt der Artikel [Spitzensteuersatz senken](/ratgeber/spitzensteuersatz-senken).',
        ],
        sub: [
          {
            h: 'Was die Stundung in Zahlen wert ist',
            p: [
              'Nehmen wir an, Sie verschieben 18.000 € Steuern um durchschnittlich fünf Jahre. Könnten Sie das Geld zu 3 % anlegen, ergibt das vor Steuern rund 2.900 € Vorteil. Ersetzen Sie damit einen Kredit zu 6 %, sind es etwa 6.100 €. Für Betriebe, die ohnehin finanzieren müssen, ist eine Stundung also deutlich wertvoller als für jemanden, dessen Geld auf dem Girokonto liegt.',
              'Rücklagen nicht vergessen: Wer die Ersparnis ausgibt, muss die spätere höhere Steuer aus dem laufenden Gewinn bezahlen. Sinnvoll ist es, sie entweder in die geplante Investition zu stecken oder auf einem getrennten Konto zu lassen.',
            ],
          },
          {
            h: 'Wenn das Finanzamt anders entscheidet',
            p: [
              'Selbst eine gut geplante Gestaltung kann anders beurteilt werden als gedacht. Häufig wird ein Verlust zunächst nur vorläufig anerkannt, und erst nach einigen Jahren entscheidet sich, ob es dabei bleibt. Nachzahlungen werden ab einem bestimmten Zeitpunkt mit **0,15 % pro Monat** verzinst. Halten Sie deshalb eine Reserve in Höhe der erwarteten Ersparnis bereit, solange die Frage offen ist.',
              'Wer Sicherheit möchte, kann vor der Umsetzung eine verbindliche Auskunft beim Finanzamt beantragen. Sie kostet je nach Wert der Frage eine Gebühr und braucht Zeit, schafft aber Klarheit, wenn der Sachverhalt genau wie beschrieben umgesetzt wird. Bei sechsstelligen Investitionen kann sich das lohnen.',
            ],
          },
        ],
      },
      {
        h: 'Angestellt und nebenbei selbstständig',
        p: [
          'Viele Gutverdiener sind beides: fest angestellt und daneben mit einem kleinen Betrieb, einer Beratungstätigkeit oder einer gewerblichen Anlage aktiv. Für diesen Betrieb stehen ihnen grundsätzlich dieselben Regeln offen wie jedem anderen Unternehmer. Die Gewinngrenze von 200.000 € bezieht sich auf den Gewinn des Betriebs und nicht auf das Gehalt.',
          'Ein Investitionsabzugsbetrag kann auch einen Verlust im Nebenbetrieb erzeugen. Dieser wird grundsätzlich mit dem Gehalt verrechnet und wirkt dann mit dem persönlichen Steuersatz. Das macht die Konstruktion für Angestellte interessant und zugleich anfällig für Streit mit dem Finanzamt.',
        ],
        sub: [
          {
            h: 'Die drei Hürden',
            p: [
              'Erstens muss eine **Gewinnerzielungsabsicht** bestehen. Über die gesamte Dauer muss ein Überschuss zu erwarten sein. Wer dauerhaft Verluste macht, betreibt steuerlich ein Hobby, und der Abzug entfällt.',
              'Zweitens darf kein **Steuerstundungsmodell** im Sinne des § 15b EStG vorliegen. Davon spricht das Gesetz, wenn aufgrund eines vorgefertigten Konzepts Verluste in der Anfangsphase angeboten werden. Die Beschränkung greift, wenn die prognostizierten Verluste 10 % des eingesetzten Kapitals übersteigen.',
              'Drittens muss der Betrieb **tatsächlich eröffnet** werden. Für einen IAB vor der Eröffnung verlangt die Finanzverwaltung, dass diese Absicht glaubhaft gemacht wird, etwa durch Gewerbeanmeldung, Kreditantrag oder konkrete Angebote. Welche Voraussetzungen im Einzelnen gelten, steht im Artikel zu den [IAB-Voraussetzungen](/iab-voraussetzungen).',
            ],
          },
          {
            h: 'Was Sie außerdem beachten sollten',
            p: [
              'Eine Nebentätigkeit kann dem Arbeitgeber anzuzeigen sein. Prüfen Sie Ihren Arbeitsvertrag. Auch Krankenversicherung und Umsatzsteuer verdienen einen kurzen Blick. Bei umsatzsteuerlichen Kleinunternehmern entfällt der Vorsteuerabzug, was eine Anschaffung um 19 % verteuern kann.',
            ],
          },
        ],
      },
      {
        h: 'Vorsicht bei reinen Steuersparmodellen',
        p: [
          'Angebote, die vor allem mit dem Steuereffekt werben, sollten Sie besonders kritisch prüfen. Ein Investment muss sich auch ohne Steuervorteil rechnen. Bei vorgefertigten Konzepten mit hohen Anfangsverlusten kann zudem § 15b EStG die Verlustverrechnung einschränken. Renditeangaben stammen von den Anbietern und sind nicht garantiert.',
          'Welche Kombination für Sie sinnvoll ist, hängt von Einkommen, Rechtsform und Lebensplanung ab. Diese Fragen gehören zu Ihrem Steuerberater. Wir stellen den Kontakt zu Anbietern beweglicher Wirtschaftsgüter her und leisten keine Steuerberatung.',
        ],
        sub: [
          {
            h: 'Fünf Fragen an jedes Angebot',
            p: [
              'Bevor Sie einem Steuersparangebot zustimmen, sollten Sie diese Fragen beantworten können. Was verdient die Anlage ohne jeden Steuereffekt? Wer trägt das Risiko, wenn ein Vertragspartner ausfällt? Wie kommen Sie vorzeitig heraus? Wie viel verdient der Vermittler daran? Und was geschieht, wenn das Finanzamt den Abzug nicht anerkennt?',
              'Bleibt eine Antwort aus, ist das ein Grund zu warten. Seriöse Gestaltung hält es aus, dass jemand drei Wochen darüber nachdenkt und einen Steuerberater hinzuzieht.',
            ],
          },
          {
            h: 'Wann sich der eigene Betrieb nicht lohnt',
            p: [
              'Ein zusätzlicher Betrieb bringt Papierarbeit mit sich: Gewinnermittlung, Steuererklärungen, Belege und gelegentlich Post von der Kammer. Wer dafür jährlich 1.000 € an eine Kanzlei zahlt und 25.000 € investiert hat, verliert allein dadurch 4 % pro Jahr vor Steuern. Bei kleinen Beträgen sind ein günstiger Fonds und eine sorgfältige Steuererklärung meist die bessere Wahl.',
              'Auch emotional sollte es passen. Eine Beteiligung am Wirtschaftsleben bedeutet, dass Mieter kündigen, Geräte ausfallen und Preise fallen können. Wer bei jeder schlechten Nachricht unruhig schläft, sollte diese Art von Investment nicht nur wegen der Steuer eingehen.',
            ],
          },
        ],
      },
      {
        h: 'Typische Fehler gut verdienender Steuerzahler',
        p: [
          '**Nur auf den Dezember schauen.** Viele Entscheidungen brauchen Vorlauf. Eine Maschine lässt sich im Dezember nicht mehr rechtzeitig liefern, und ein Vorsorgevertrag sollte nicht zwischen Weihnachten und Neujahr unterschrieben werden. Ein Termin mit dem Steuerberater im September bringt mehr als drei Anrufe kurz vor Silvester.',
          '**Geld ausgeben, um Steuern zu sparen.** Eine Ausgabe von 1.000 € senkt die Steuer bei 42 % um 420 €. Die übrigen 580 € sind weg, wenn der Gegenstand keinen Nutzen hat.',
          '**Den Durchschnittssatz mit dem Grenzsteuersatz verwechseln.** Für die Wirkung eines Abzugs zählt der Satz auf die letzten Euro. Bei sehr großen Abzügen sinkt dieser Satz unterwegs, sodass jeder weitere Euro weniger bringt.',
          '**Vorauszahlungen nicht anpassen.** Sinkt der Gewinn durch einen IAB oder ein schwächeres Jahr, können Sie beim Finanzamt eine Herabsetzung der Vorauszahlungen beantragen. Andernfalls wartet die Ersparnis bis zum Steuerbescheid, also oft weit über ein Jahr.',
          '**Alles auf ein Pferd setzen.** Wer Beruf, Immobilie und Geldanlage an dieselbe Branche oder Region knüpft, spart vielleicht Steuern, trägt aber ein großes Klumpenrisiko. Streuen Sie auch bei steuerlich geförderten Anlagen.',
          '**Unterlagen erst im Frühjahr suchen.** Viele Abzüge scheitern daran, dass niemand mehr weiß, wofür ein Beleg war. Ein Ordner auf dem Handy, in dem Sie jede Rechnung sofort fotografieren und kurz beschriften, spart am Jahresende Stunden.',
          '**Steuererklärung als Pflicht statt als Planung sehen.** Der Bescheid des Vorjahres ist die beste Grundlage für das nächste Jahr. Schauen Sie nach, wie hoch Ihr zu versteuerndes Einkommen war und welche Posten gestrichen wurden. Daraus ergeben sich meistens zwei oder drei konkrete Verbesserungen.',
        ],
      },
      {
        h: 'In fünf Schritten zur eigenen Steuerplanung',
        p: [
          'Wer zum ersten Mal plant, braucht kein kompliziertes Modell. Ein Abend mit dem letzten Steuerbescheid, einem Blatt Papier und einer Tasse Tee reicht für den Anfang.',
          '**Schritt 1: Ausgangswert notieren.** Suchen Sie im Bescheid die Zeile „zu versteuerndes Einkommen“. Schätzen Sie, ob der Wert im laufenden Jahr höher oder niedriger liegen wird.',
          '**Schritt 2: Grenzsteuersatz bestimmen.** Liegt der Wert über rund 70.000 € bei Ledigen oder 140.000 € bei Paaren, spart jeder abziehbare Euro mindestens 42 Cent. Darunter wird es stufenweise weniger. Wie das genau funktioniert, erklärt der Artikel [Spitzensteuersatz senken](/ratgeber/spitzensteuersatz-senken).',
          '**Schritt 3: Vorhandene Kosten sammeln.** Fahrten, Fortbildung, Handwerker, Kinderbetreuung, Spenden und Versicherungen gehören auf eine Liste. Dieser Schritt kostet nichts und wird am häufigsten unterschätzt.',
          '**Schritt 4: Größere Entscheidungen prüfen.** Steht eine Investition an, ein Jobwechsel, eine Abfindung oder der Ruhestand? Dann kommt es auf das richtige Jahr an. Ein Gespräch mit der Steuerkanzlei vor der Unterschrift ist hier Gold wert.',
          '**Schritt 5: Wirkung kontrollieren.** Schreiben Sie auf, welche Ersparnis Sie erwarten, und vergleichen Sie das später mit dem Bescheid. So lernen Sie, welche Hebel bei Ihnen wirklich etwas bewegen und welche nur gut klingen.',
          'Wiederholen Sie das jedes Jahr im Herbst. Dann bleiben noch einige Wochen, um Beiträge zu zahlen, Anschaffungen vorzuziehen oder Unterlagen anzufordern. Und falls Sie unternehmerisch tätig sind und eine Investition suchen, gibt der [IAB-Rechner](/iab-rechner) einen ersten Überblick über Betrag und passende Kategorien.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ab wann gilt man steuerlich als Gutverdiener?',
        a: 'Eine feste Grenze gibt es nicht. Ab einem zu versteuernden Einkommen von rund 70.000 € (Ledige, 2026) greift der Spitzensteuersatz von 42 %. Spätestens dann lohnt sich ein genauer Blick auf die eigenen Möglichkeiten.',
      },
      {
        q: 'Können Angestellte in PV investieren und Steuern sparen?',
        a: 'Als Privatperson profitieren Sie nicht vom IAB. Wer ein PV-Direktinvestment erwirbt, wird damit in der Regel gewerblich tätig. Ob und wie sich das steuerlich auswirkt, hängt vom Einzelfall ab und sollte vorher mit einem Steuerberater geklärt werden.',
      },
      {
        q: 'Was bringt mehr: IAB oder Altersvorsorge?',
        a: 'Das lässt sich nicht pauschal sagen. Der IAB stundet Steuern und setzt eine betriebliche Investition voraus, Altersvorsorgebeiträge mindern die Steuer dauerhaft, werden aber später besteuert. Ihr Steuerberater kann beides für Ihre Situation durchrechnen.',
      },
      {
        q: 'Kann ich als Angestellter mit Nebengewerbe einen IAB bilden?',
        a: 'Grundsätzlich ja, für den eigenen Betrieb. Nötig sind eine Gewinnerzielungsabsicht und eine begünstigte Investition. Ob Verluste mit dem Gehalt verrechnet werden dürfen, hängt auch von § 15b EStG ab.',
      },
      {
        q: 'Wie viel spare ich mit 10.000 € Altersvorsorge?',
        a: 'Bei 100.000 € zu versteuerndem Einkommen rund 4.700 € im Jahr der Zahlung (Ledige, 2026, mit Soli, ohne Kirchensteuer). Voraussetzung ist, dass der Höchstbetrag noch nicht ausgeschöpft ist. Die spätere Rente ist steuerpflichtig.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 10 EStG', url: 'https://www.gesetze-im-internet.de/estg/__10.html' },
      { label: '§ 15b EStG', url: 'https://www.gesetze-im-internet.de/estg/__15b.html' },
      { label: '§ 35a EStG', url: 'https://www.gesetze-im-internet.de/estg/__35a.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'spitzensteuersatz-senken',
    group: 'wissenswertes',
    title: 'Spitzensteuersatz senken: So funktioniert die Progression',
    seoTitle: 'Spitzensteuersatz 2026 senken: Progression und IAB',
    description:
      'Ab wann gilt der Spitzensteuersatz 2026? Grenz- vs. Durchschnittssteuersatz und wie Unternehmer mit IAB und Abschreibungen die Progression nutzen.',
    teaser: 'Grenz- oder Durchschnittssteuersatz? Wie die Progression funktioniert und wie Unternehmer Gewinne zeitlich verlagern.',
    icon: '📉',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab', 'mietcontainer-iab'],
    related: ['steuern-sparen-gutverdiener', 'investitionsabzugsbetrag', 'sonderabschreibung-7g', 'degressive-afa-investitionsbooster'],
    intro:
      'Der Spitzensteuersatz von 42 % greift in Deutschland früher, als viele denken. Wichtig ist aber zu verstehen, dass er nur für den Teil des Einkommens gilt, der über der Grenze liegt. Dieser Artikel erklärt die Progression, zeigt die Werte für 2026 und wie Unternehmer mit Investitionsabzugsbetrag und Abschreibungen Gewinne aus Jahren mit hohem Steuersatz verlagern können.',
    updated: 'Dezember 2026',
    keyFacts: [
      '42 % gelten 2026 erst **ab 69.879 €** (Ledige) und nur für den Teil darüber.',
      'Bei 100.000 € beträgt die durchschnittliche Belastung rund **32 %**, nicht 42 %.',
      'Verlagern lohnt sich vor allem bei **schwankenden oder bald sinkenden** Gewinnen.',
      'Sehr hohe Abzüge verlieren an Wirkung, sobald sie in **niedrigere Tarifzonen** reichen.',
    ],
    sections: [
      {
        h: 'Die Steuersätze 2026',
        p: ['Der Einkommensteuertarif steigt stufenlos. Für Ledige gelten 2026 diese Eckwerte (bei Zusammenveranlagung jeweils das Doppelte):'],
        list: [
          'Bis **12.348 €** zu versteuerndes Einkommen: keine Einkommensteuer (Grundfreibetrag).',
          'Danach steigt der Grenzsteuersatz von 14 % bis 42 %.',
          'Ab **69.879 €**: Spitzensteuersatz von 42 %.',
          'Ab **277.826 €**: sogenannte Reichensteuer von 45 %.',
        ],
        after: [
          'Hinzu kommt bei höheren Einkommen der Solidaritätszuschlag von 5,5 % der Einkommensteuer und gegebenenfalls Kirchensteuer.',
          'Maßgeblich ist das **zu versteuernde Einkommen**, nicht der Umsatz, der Gewinn oder das Bruttogehalt. Vom Gewinn gehen unter anderem noch Krankenversicherung, Altersvorsorge und andere Sonderausgaben ab. Ein Selbstständiger mit 85.000 € Gewinn liegt deshalb häufig noch unter der Grenze von 69.879 €.',
        ],
        sub: [
          {
            h: 'Wann der Solidaritätszuschlag dazukommt',
            p: [
              'Bis zu einer Einkommensteuer von 20.350 € (Ledige, 2026) fällt kein Soli an. Das entspricht einem zu versteuernden Einkommen von knapp 75.000 €. Danach folgt eine Übergangszone, in der der Zuschlag schneller wächst als die Steuer selbst. Jeder zusätzliche Euro wird dort mit etwa **47 %** belastet. Erst bei höheren Einkommen sind es 5,5 % auf die gesamte Einkommensteuer und damit 44,3 % auf den nächsten Euro.',
              'Das führt zu einer Besonderheit: In unserer Beispieltabelle ist die Belastung des nächsten Euros bei 90.000 € höher als bei 150.000 €. Ein Abzug kann also in der Übergangszone etwas mehr bringen als weiter oben.',
            ],
          },
          {
            h: 'Warum der Tarif jedes Jahr wandert',
            p: [
              'Grundfreibetrag und Tarifgrenzen werden regelmäßig angehoben. Damit soll verhindert werden, dass Gehaltserhöhungen, die nur die Inflation ausgleichen, zu einer höheren Steuerlast führen. Fachleute sprechen von der **kalten Progression**. Für Ihre Planung bedeutet das, dass derselbe Gewinn in zwei Jahren etwas niedriger besteuert werden kann als heute, wenn der Gesetzgeber die Werte weiter anpasst. Verlassen sollten Sie sich darauf aber nicht. Rechnen Sie mit dem geltenden Tarif und betrachten Sie Entlastungen als Zugabe.',
              'Die Grenze für die 45 % wurde dagegen seit Jahren nicht erhöht. Sie betrifft nur sehr hohe Einkommen und spielt bei einem Gewinn unter 200.000 €, wie ihn der IAB voraussetzt, selten eine Rolle. Ausnahmen sind Personen mit mehreren Betrieben oder hohen weiteren Einkünften.',
            ],
          },
        ],
      },
      {
        h: 'Grenzsteuersatz und Durchschnittssteuersatz',
        p: [
          'Der **Grenzsteuersatz** gibt an, wie viel Steuer auf den nächsten verdienten Euro fällt. Der **Durchschnittssteuersatz** ist der Anteil der Steuer am gesamten Einkommen. Wer 100.000 € zu versteuern hat, zahlt auf jeden zusätzlichen Euro 42 %, insgesamt aber deutlich weniger, weil die ersten Euro niedriger oder gar nicht besteuert werden.',
          'Für Steuerplanung zählt der Grenzsteuersatz: Jeder Euro Betriebsausgabe, der den Gewinn im Spitzenbereich mindert, spart 42 % plus Solidaritätszuschlag. Im [IAB-Rechner](/iab-rechner) sehen Sie, wie viel das für Ihren Gewinn ausmacht.',
        ],
        sub: [
          {
            h: 'So finden Sie Ihren eigenen Satz',
            p: [
              'Nehmen Sie Ihren letzten Steuerbescheid und teilen Sie die festgesetzte Einkommensteuer durch das zu versteuernde Einkommen. Das Ergebnis ist Ihr Durchschnittssatz. Für den Grenzsteuersatz berechnen Sie die Steuer einmal mit Ihrem Einkommen und einmal mit 100 € mehr. Die Differenz entspricht dem Satz in Prozent. Das Bundesfinanzministerium bietet dafür einen kostenlosen Rechner im Internet an.',
              'Ein häufiger Irrtum betrifft die Kirchensteuer. Sie beträgt 8 oder 9 % der Einkommensteuer und nicht des Einkommens. Im Spitzensteuersatz erhöht sie die Belastung des nächsten Euros daher nur um gut drei Prozentpunkte, und ein Teil kommt über den Abzug als Sonderausgabe zurück.',
            ],
          },
        ],
      },
      {
        h: 'Was Sie 2026 tatsächlich zahlen',
        p: [
          'Die Werte der folgenden Tabelle sind nach dem Tarif 2026 für Ledige gerechnet, mit Solidaritätszuschlag und ohne Kirchensteuer. Sie zeigen, wie weit Grenz- und Durchschnittssatz auseinanderliegen.',
        ],
        table: {
          head: ['Zu versteuerndes Einkommen', 'Steuer mit Soli', 'Durchschnitt'],
          rows: [
            ['50.000 €', '10.548 €', '21,1 %'],
            ['70.000 €', '18.264 €', '26,1 %'],
            ['100.000 €', '32.115 €', '32,1 %'],
            ['150.000 €', '54.717 €', '36,5 %'],
            ['200.000 €', '76.872 €', '38,4 %'],
            ['300.000 €', '121.883 €', '40,6 %'],
          ],
          note: 'Ledige, Grundtarif 2026, auf volle Euro gerundet. Eigene Berechnung.',
        },
        after: [
          'Selbst bei 300.000 € liegt die durchschnittliche Belastung noch unter 42 %. Der Satz „Die Hälfte geht ans Finanzamt“ stimmt für die Einkommensteuer also nicht. Dass es sich manchmal so anfühlt, liegt an Sozialabgaben, Kirchensteuer und daran, dass man bei Verhandlungen und Überstunden immer den Grenzsteuersatz spürt.',
        ],
        sub: [
          {
            h: 'Was sich bei Ehepaaren ändert',
            p: [
              'Bei Zusammenveranlagung wird das gemeinsame Einkommen halbiert, die Steuer berechnet und verdoppelt. Verdienen beide gleich viel, bringt das keinen Vorteil. Je größer der Unterschied, desto stärker wirkt der Splittingtarif. Ein Paar mit zusammen 100.000 € zahlt 21.096 €, eine ledige Person mit demselben Einkommen 32.115 €. Der Spitzensteuersatz beginnt für das Paar erst bei 139.758 €.',
              'Für die Planung heißt das: Ein gemeinsames Einkommen von 120.000 € liegt noch unter dem Spitzensteuersatz. Ein großer IAB wirkt hier schwächer als bei einer alleinstehenden Person mit demselben Gewinn. Eine Heirat, eine Trennung oder die Geburt eines Kindes können deshalb wichtiger für den richtigen Zeitpunkt sein als das Datum der Investition.',
            ],
          },
        ],
      },
      {
        h: 'Gewinne verlagern mit IAB und Abschreibungen',
        p: [
          'Unternehmer können die Progression nutzen, indem sie Aufwand in Jahre mit hohem Gewinn legen. Dafür gibt es drei Instrumente, die sich kombinieren lassen:',
        ],
        list: [
          '**[Investitionsabzugsbetrag](/investitionsabzugsbetrag):** bis zu 50 % einer geplanten Investition schon vor dem Kauf abziehen.',
          '**[Sonderabschreibung](/sonderabschreibung-7g):** bis zu 40 % zusätzlich im Jahr der Anschaffung und den Folgejahren.',
          '**[Degressive AfA](/degressive-afa):** höhere Abschreibung in den ersten Jahren für Anschaffungen bis Ende 2027.',
        ],
        after: [
          'Der Effekt ist eine Steuerstundung: Die Steuer fällt später an. Dauerhaft sparen Sie, wenn der spätere Steuersatz niedriger ist, etwa weil der Gewinn sinkt oder Sie in den Ruhestand gehen. Bei gleichbleibend hohem Einkommen bleibt vor allem der Liquiditätsvorteil.',
        ],
        sub: [
          {
            h: 'Beispiel: gutes Jahr, ruhigere Jahre',
            p: [
              'Ein selbstständiger Planer hat 2026 ein zu versteuerndes Einkommen von 150.000 €, weil ein Großprojekt abgerechnet wird. Danach erwartet er rund 60.000 € pro Jahr. Er bildet einen IAB von 40.000 € und zahlt 2026 statt 54.717 € nur 36.815 €. Die Entlastung beträgt **17.902 €**.',
              'Durch die vorgezogene Abschreibung fehlen ihm später 40.000 € Abzug. Wir nehmen an, dass sich das auf vier Jahre mit je 10.000 € verteilt. Sein Einkommen steigt in diesen Jahren steuerlich von 60.000 auf 70.000 €, was jeweils 4.031 € zusätzliche Steuer kostet, zusammen 16.124 €. Dauerhaft gespart sind also rund **1.780 €**, dazu kommt der Zinsvorteil. Die Werte sind vereinfacht mit dem Tarif 2026 gerechnet.',
              'Würden sich dieselben 40.000 € auf Jahre mit 45.000 € Einkommen verteilen, etwa im Ruhestand, betrüge die spätere Mehrsteuer nur 14.048 €. Der dauerhafte Vorteil wüchse auf gut 3.850 €. Das Beispiel zeigt beides: Der Effekt ist real, aber viel kleiner als die auffällige Zahl im ersten Jahr.',
            ],
          },
          {
            h: 'Gegenbeispiel: alles auf einmal umgekehrt',
            p: [
              'Läuft es ungünstig, bleibt gar nichts übrig. Fallen die 40.000 € in einem einzigen späteren Jahr wieder an und steigt das Einkommen dadurch von 60.000 auf 100.000 €, kostet das 17.882 €. Der Vorteil aus dem ersten Jahr ist damit fast auf den Euro verschwunden. Deshalb lohnt es sich, nicht nur das Jahr des Abzugs zu planen, sondern auch die Jahre danach.',
            ],
          },
          {
            h: 'Wie viel Abzug sinnvoll ist',
            p: [
              'Wer 80.000 € zu versteuern hat und 30.000 € abzieht, senkt die Steuer um rund 12.170 €. Das sind im Schnitt 40,6 % des Abzugs. Bei 60.000 € Einkommen bringt derselbe Abzug nur noch rund 10.020 €, also 33,4 %. Je tiefer der Abzug in den Tarif hineinreicht, desto weniger bewirkt der letzte Euro. Bei einem Einkommen knapp über der Grenze kann ein kleinerer IAB, verteilt auf zwei Jahre, sinnvoller sein als ein großer.',
            ],
          },
        ],
      },
      {
        h: 'Andere Wege, den Grenzsteuersatz zu beeinflussen',
        p: [
          'Nicht jeder Weg führt über eine Investition. Einige Möglichkeiten sind einfacher, werden aber seltener beworben, weil niemand daran verdient.',
          '**Altersvorsorge:** Beiträge zur Basisrente oder in ein Versorgungswerk mindern das Einkommen genau an der Spitze. Die spätere Rente wird besteuert, meistens mit einem niedrigeren Satz. Die Grenzen und ein Beispiel stehen im Artikel [Steuern sparen für Gutverdiener](/steuern-sparen-selbststaendige).',
          '**Krankenversicherung im Voraus:** Beiträge zur Basisabsicherung können innerhalb gesetzlicher Grenzen für künftige Jahre vorausgezahlt werden. Abziehbar ist höchstens das Dreifache des Jahresbeitrags. So lassen sich Abzüge in ein starkes Jahr ziehen, während in den Folgejahren Platz für andere Versicherungsbeiträge entsteht.',
          '**Spenden:** Zuwendungen an gemeinnützige Organisationen sind bis 20 % des Gesamtbetrags der Einkünfte abziehbar. Was darüber liegt, kann in spätere Jahre übertragen werden. Eine ohnehin geplante Spende gehört also in ein Jahr mit hohem Satz.',
          '**Aufteilung in der Familie:** Arbeitet der Partner oder ein erwachsenes Kind wirklich im Betrieb mit, ist ein marktübliches Gehalt eine Betriebsausgabe. Der Vertrag muss dem entsprechen, was unter Fremden üblich wäre, und tatsächlich gelebt werden.',
          '**Gewinne im Unternehmen lassen:** Einzelunternehmer mit Bilanz können für nicht entnommene Gewinne einen ermäßigten Satz von 28,25 % beantragen (§ 34a EStG). Bei einer späteren Entnahme wird nachversteuert. Das lohnt sich meist nur bei dauerhaft hohen Gewinnen. Auch der Wechsel in eine GmbH wird in diesem Zusammenhang diskutiert. Was sich dabei für den IAB ändert, beschreibt der Artikel zu [Rechtsformen](/ratgeber/iab-rechtsform-gmbh-freiberufler).',
        ],
      },
      {
        h: 'So planen Sie über mehrere Jahre',
        p: [
          'Gute Steuerplanung passt auf ein Blatt Papier. Schreiben Sie für das laufende und die nächsten drei Jahre das erwartete zu versteuernde Einkommen auf. Ein grober Wert genügt. Markieren Sie Jahre mit Besonderheiten: ein Großauftrag, eine Elternzeit, der Verkauf eines Betriebsteils, der geplante Ruhestand.',
          'Im zweiten Schritt ergänzen Sie ohnehin geplante Anschaffungen. Liegt ein starkes Jahr vor einer größeren Investition, kommt der IAB ins Spiel. Liegt die Investition im starken Jahr selbst, helfen Sonderabschreibung und degressive Abschreibung. Folgt auf ein schwaches Jahr ein starkes, kann es besser sein, auf schnelle Abschreibungen zu verzichten und die Abzüge für später aufzuheben.',
          'Im dritten Schritt prüfen Sie, wie weit ein Abzug reichen soll. Für Alleinstehende bringt er oberhalb von rund 70.000 € am meisten. Darunter nimmt die Wirkung stufenlos ab. Für Ehepaare verdoppelt sich diese Schwelle ungefähr.',
          'Zum Schluss legen Sie Geld für die Umkehr zurück. Die vorgezogene Abschreibung fehlt später. Wer das vergisst, erlebt einige Jahre nach der Investition eine unangenehm hohe Steuerzahlung, obwohl der Betrieb gar nicht besser läuft. Passen Sie deshalb die Vorauszahlungen in beide Richtungen an.',
          'Wiederholen Sie diese Übung jeden Herbst. Gewinne entwickeln sich selten wie geplant, und ein bereits gebildeter IAB hat eine Frist. Was passiert, wenn Sie ihn doch nicht verwenden, zeigt der [Auflösungsrechner](/iab-aufloesen).',
        ],
        sub: [
          {
            h: 'Verluste gezielt einsetzen',
            p: [
              'Entsteht in einem Jahr ein Verlust, kann er bis zu bestimmten Höchstbeträgen in die beiden Vorjahre zurückgetragen oder in spätere Jahre vorgetragen werden. Der Rücktrag bringt sofort Geld, wirkt aber mit dem Steuersatz des alten Jahres. War dieses schwächer als das kommende, kann der Vortrag mehr bringen. Auf den Rücktrag können Sie auf Antrag insgesamt verzichten. Eine teilweise Auswahl einzelner Beträge ist seit einigen Jahren nicht mehr möglich.',
              'Vorsicht ist geboten, wenn durch den Verlustabzug das Einkommen unter den Grundfreibetrag fällt. Dann verpuffen Sonderausgaben und Freibeträge, die ohne den Verlust die Steuer gesenkt hätten.',
            ],
          },
        ],
      },
      {
        h: 'Was nicht funktioniert',
        p: [
          'Ein Investment nur wegen des Steuereffekts lohnt sich selten. Wer 10.000 € ausgibt, um 4.430 € Steuern zu sparen, hat trotzdem 5.570 € weniger, wenn die Investition selbst keinen Ertrag bringt. Entscheidend ist, dass das Wirtschaftsgut wirtschaftlich sinnvoll ist. Welche Güter für den IAB infrage kommen, zeigt der Artikel [Bewegliche Wirtschaftsgüter](/ratgeber/bewegliche-wirtschaftsgueter).',
          'Dieser Artikel dient der allgemeinen Information und ersetzt keine Steuerberatung. Welche Gestaltung für Sie passt, klären Sie mit Ihrem Steuerberater. Einen Überblick über weitere Möglichkeiten gibt der Artikel [Steuern sparen für Gutverdiener](/steuern-sparen-selbststaendige).',
        ],
        sub: [
          {
            h: 'Den Spitzensteuersatz um jeden Preis vermeiden',
            p: [
              'Manche verzichten auf einen Auftrag, um nicht „in den Spitzensteuersatz zu rutschen“. Das beruht auf einem Missverständnis. Von 1.000 € zusätzlichem Einkommen bleiben auch dort rund 560 € nach Einkommensteuer und Soli übrig. Es gibt keinen Punkt im Tarif, an dem Sie durch einen höheren Verdienst insgesamt weniger haben. Anders kann es nur sein, wenn durch das höhere Einkommen eine Förderung oder ein Zuschuss wegfällt.',
            ],
          },
          {
            h: 'Gewinn verschieben ohne wirtschaftlichen Grund',
            p: [
              'Rechnungen monatelang zurückzuhalten, um Einnahmen ins nächste Jahr zu bringen, kostet Liquidität und verärgert manchmal sogar Kunden. Wer bilanziert, erreicht damit steuerlich ohnehin nichts, weil der Gewinn mit der erbrachten Leistung entsteht.',
            ],
          },
          {
            h: 'Den Progressionsvorbehalt übersehen',
            p: [
              'Elterngeld, Kurzarbeitergeld und Arbeitslosengeld sind steuerfrei, erhöhen aber den Steuersatz auf das übrige Einkommen. Wer in einem Jahr Elterngeld und hohe Einkünfte hat, erlebt oft eine Nachzahlung. Für die Planung kann das sogar ein Grund sein, Abzüge in dieses Jahr zu legen, weil jeder übrige Euro mit einem höheren Satz belastet wird. Lassen Sie sich das vorab ausrechnen.',
            ],
          },
        ],
      },
      {
        h: 'Für wen sich das Verlagern lohnt und für wen nicht',
        p: [
          '**Es lohnt sich häufig**, wenn Ihr Einkommen stark schwankt. Das betrifft Planer mit Großprojekten, Handwerksbetriebe mit Auftragsspitzen, Freiberufler kurz vor dem Ruhestand und Unternehmer, die einen Betriebsteil verkaufen. Dort treffen hohe Steuersätze heute auf niedrigere morgen. Je größer der Unterschied und je sicherer die Erwartung, desto mehr bleibt dauerhaft übrig.',
          '**Es lohnt sich manchmal**, wenn Ihr Einkommen stabil im Spitzensteuersatz liegt. Dann sparen Sie keinen Steuersatz, sondern gewinnen Zeit. Das ist besonders wertvoll, wenn Sie ohnehin eine Investition finanzieren und weniger Kredit brauchen.',
          '**Es lohnt sich selten**, wenn Ihr Betrieb gerade wächst. Wer heute mit 30 % und in drei Jahren mit 42 % besteuert wird, sollte Abzüge eher aufheben. Für Gründer mit kleinen Gewinnen ist ein IAB deshalb nicht automatisch sinnvoll, auch wenn er erlaubt ist.',
          'Und es lohnt sich gar nicht, wenn eine Anschaffung nur der Steuer wegen erfolgt. Eine Maschine, die niemand bedient, wird durch die beste Abschreibung nicht nützlich. Die Reihenfolge sollte immer lauten: erst der Bedarf oder eine tragfähige Investition, dann der passende Zeitpunkt, zuletzt die Abschreibungsmethode. Welche Güter im Alltag häufig in Frage kommen, zeigt die Übersicht zu [Investments mit IAB](/ratgeber/iab-direktinvestment-betreibermodell).',
        ],
      },
    ],
    faq: [
      {
        q: 'Ab welchem Einkommen gilt 2026 der Spitzensteuersatz?',
        a: 'Für Ledige ab einem zu versteuernden Einkommen von 69.879 €, bei Zusammenveranlagung ab 139.758 €. Ab 277.826 € (Ledige) gilt der Steuersatz von 45 %.',
      },
      {
        q: 'Zahle ich auf mein ganzes Einkommen 42 % Steuern?',
        a: 'Nein. Die 42 % gelten nur für den Teil des Einkommens über der Grenze. Ihr durchschnittlicher Steuersatz liegt deshalb deutlich darunter.',
      },
      {
        q: 'Spare ich mit dem IAB dauerhaft Steuern?',
        a: 'Der IAB ist zunächst eine Steuerstundung. Dauerhaft sparen Sie, wenn Ihr Steuersatz in dem Jahr, in dem sich der Effekt umkehrt, niedriger ist als im Jahr der Bildung.',
      },
      {
        q: 'Wie hoch ist der Grenzsteuersatz mit Soli?',
        a: 'Im Bereich des Spitzensteuersatzes mit vollem Soli beträgt er 44,3 %, in der Übergangszone des Soli rund 47 %. Kirchensteuer kommt gegebenenfalls hinzu und ist selbst als Sonderausgabe abziehbar.',
      },
      {
        q: 'Lohnt sich mehr Verdienst im Spitzensteuersatz noch?',
        a: 'Ja. Der höhere Satz gilt nur für den zusätzlichen Teil. Von 1.000 € bleiben nach Einkommensteuer und Soli grob 530 bis 560 € übrig, vor etwaigen Sozialabgaben und Kirchensteuer.',
      },
    ],
    sources: [
      { label: '§ 32a EStG', url: 'https://www.gesetze-im-internet.de/estg/__32a.html' },
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 34a EStG', url: 'https://www.gesetze-im-internet.de/estg/__34a.html' },
      { label: '§ 4 SolzG', url: 'https://www.gesetze-im-internet.de/solzg_1995/__4.html' },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: 'solarpark-anteile-kaufen',
    path: '/solarpark-anteile-kaufen',
    group: 'wissenswertes',
    title: 'Solarpark kaufen oder Anteile erwerben: Direktinvestment, Fonds oder Aktie?',
    seoTitle: 'Solarpark-Anteile kaufen: Direktinvestment oder Fonds?',
    description:
      'Solarpark kaufen oder Anteile erwerben: PV-Direktinvestment, Fonds und Solar-Aktie im Vergleich, mit Kosten, Erträgen und wann der IAB möglich ist.',
    teaser: 'Eigene Module im Solarpark, Fondsanteil oder Aktie: Was Sie wirklich besitzen und wann der IAB greift.',
    icon: '🏞️',
    categories: ['photovoltaik-iab', 'batteriespeicher-iab'],
    related: ['iab-photovoltaik', 'photovoltaik-investment', 'iab-direktinvestment-betreibermodell', 'iab-frist'],
    intro:
      'Einen ganzen Solarpark kaufen nur wenige. Wer in Solarparks investieren will, hat drei Wege: eigene PV-Module in einem Park als **Direktinvestment**, eine **Beteiligung** an einer Solarpark-Gesellschaft oder **Aktien** eines Solarpark-Betreibers. Für Unternehmer mit Investitionsabzugsbetrag macht der Unterschied viel aus, denn nur einer der drei Wege führt zu einem eigenen beweglichen Wirtschaftsgut.',
    updated: 'Dezember 2026',
    keyFacts: [
      'Nur beim **Direktinvestment** gehören Ihnen Module. Fondsanteil und Aktie sind Beteiligungen.',
      'Der **IAB** ist nur beim Erwerb eines eigenen beweglichen Wirtschaftsguts möglich.',
      'Direktinvestments beginnen oft bei **100.000 bis 200.000 €**, Fonds und Aktien bei deutlich kleineren Beträgen.',
      'Je konkreter das Eigentum, desto größer die eigene Verantwortung für **Prüfung und Verträge**.',
    ],
    sections: [
      {
        h: 'Drei Wege, in einen Solarpark zu investieren',
        p: ['Der wichtigste Unterschied ist, was Ihnen am Ende gehört:'],
        list: [
          '**PV-Direktinvestment:** Sie kaufen eine bestimmte Anzahl Module in einem Solarpark und werden Eigentümer. Ein Betreiber übernimmt Betrieb, Wartung und Stromvermarktung, Sie erhalten die Erlöse Ihrer Module abzüglich der Betriebskosten.',
          '**Beteiligung an einer Solarpark-Gesellschaft:** Sie werden Kommanditist oder Anleger eines Fonds. Ihnen gehört ein Anteil an der Gesellschaft, nicht die Module selbst.',
          '**Solar-Aktie:** Sie kaufen Aktien eines börsennotierten Betreibers wie 7C Solarparken. Der Kurs schwankt mit dem Markt, Dividenden sind nicht garantiert.',
        ],
        after: [
          'Auf den ersten Blick führen alle drei Wege zum selben Ziel: Die Sonne scheint, Strom wird verkauft, und ein Teil des Geldes landet bei Ihnen. Bei genauem Hinsehen unterscheiden sich Mitsprache, Haftung, Steuern und Verkaufbarkeit erheblich. Deshalb lohnt es sich, vor der Suche nach einem konkreten Park den passenden Weg auszuwählen.',
        ],
        sub: [
          {
            h: 'Der Weg über eine Gesellschaft',
            p: [
              'Bei einem Solarfonds zahlen viele Anleger in eine Gesellschaft ein, häufig eine GmbH & Co. KG. Die Gesellschaft kauft einen oder mehrere Parks und schüttet Überschüsse aus. Als Kommanditist haften Sie in der Regel nur mit Ihrer Einlage. Werden allerdings Ausschüttungen gezahlt, die nicht aus Gewinnen stammen, kann ein Teil davon unter Umständen zurückgefordert werden.',
              'Fonds kosten Geld, bevor die erste Kilowattstunde verkauft ist. Vertrieb, Konzeption und Verwaltung werden aus den Einlagen bezahlt. Suchen Sie im Prospekt nach der Investitionsübersicht und rechnen Sie aus, wie viel Prozent Ihrer Einlage tatsächlich in Anlagen fließen. Diese Zahl sagt mehr als die prognostizierte Ausschüttung.',
              'Auch **Energiegenossenschaften** gehören in diese Gruppe. Sie ermöglichen den Einstieg oft schon mit wenigen hundert Euro und geben jedem Mitglied eine Stimme. Wer Solarenergie in der eigenen Region unterstützen will und nicht auf einen Steuervorteil aus ist, findet hier einen überschaubaren Weg.',
            ],
          },
          {
            h: 'Der Weg über die Börse',
            p: [
              'Mit einer Aktie beteiligen Sie sich an einem Unternehmen und nicht an einem bestimmten Park. Dessen Wert hängt auch von Zinsen, Schulden, Management und der Stimmung an den Märkten ab. Ein sonniger Sommer kann mit einem fallenden Kurs zusammentreffen. Dafür können Sie in Sekunden verkaufen und Ihr Geld über mehrere Unternehmen oder einen Fonds streuen. Dividenden und Kursgewinne im Privatvermögen unterliegen der Abgeltungsteuer.',
            ],
          },
        ],
      },
      {
        h: 'Die drei Wege im direkten Vergleich',
        p: [
          'Eine Tabelle ersetzt keine Prüfung, zeigt aber schnell, welcher Weg überhaupt in Frage kommt. Lesen Sie zuerst die Zeilen, die Ihnen am wichtigsten sind. Für viele Unternehmer sind das der IAB und der Verkauf vor Ablauf.',
        ],
        table: {
          head: ['Merkmal', 'Direktinvestment', 'Fonds / Gesellschaft', 'Aktie'],
          rows: [
            ['Was Ihnen gehört', 'Bestimmte Module', 'Anteil an einer Gesellschaft', 'Anteil an einem Konzern'],
            ['Typischer Einstieg', 'meist 100.000 bis 200.000 €', '5.000 bis 10.000 €', 'Preis einer Aktie'],
            ['IAB möglich', 'Grundsätzlich ja', 'Nicht für Ihren Betrieb', 'Nein'],
            ['Verkauf vor Ablauf', 'Käufer selbst suchen', 'Meist schwierig', 'An Börsentagen möglich'],
            ['Streuung', 'Gering', 'Je nach Fonds', 'Meist viele Anlagen'],
            ['Eigener Aufwand', 'Prüfung, Buchhaltung, Abrechnung', 'Gering', 'Sehr gering'],
          ],
          note: 'Typische Merkmale. Maßgeblich sind immer die Unterlagen des einzelnen Angebots.',
        },
        after: [
          'Kein Weg gewinnt in jeder Zeile. Wer den IAB nutzen will, nimmt eine lange Bindung und eigene Verwaltung in Kauf. Wer jederzeit verkaufen möchte, verzichtet auf den Abzug.',
        ],
      },
      {
        h: 'Wann der IAB beim Solarpark möglich ist',
        p: [
          'Ein Investitionsabzugsbetrag setzt ein **eigenes bewegliches Wirtschaftsgut** im Betriebsvermögen voraus, das im Jahr der Anschaffung und im Folgejahr fast ausschließlich betrieblich genutzt wird. Das erfüllt das **Direktinvestment in Module**: PV-Module in einem Freiflächenpark sind bewegliche Wirtschaftsgüter, und der Betrieb zur Stromerzeugung ist eine gewerbliche Tätigkeit.',
          'Bei Fondsanteilen und Aktien kaufen Sie dagegen eine Beteiligung bzw. ein Wertpapier. Dafür können Sie selbst **keinen IAB** nutzen. Wie das Betreibermodell aufgesetzt sein muss, erklärt der Artikel [Direktinvestment und Betreibermodell](/ratgeber/iab-direktinvestment-betreibermodell). Die Steuerwirkung für PV im Detail zeigt [IAB für Photovoltaik](/iab-photovoltaik).',
          'Auch die Gesellschaft selbst kann unter Umständen einen IAB bilden, wenn ihr Gewinn die Grenze einhält. Dann mindert er den Gewinn auf Gesellschaftsebene und wirkt sich über die Beteiligung bei allen Gesellschaftern aus. Einen IAB, den **Sie** in Ihrem Einzelunternehmen gebildet haben, können Sie dafür aber nicht einsetzen. § 7g Abs. 7 EStG trennt die Bereiche ausdrücklich.',
          'Hinzu kommt bei Fonds eine zweite Hürde. Ist ein Konzept darauf angelegt, Anlegern in der Anfangsphase Verluste zuzuweisen, kann es als **Steuerstundungsmodell** gelten (§ 15b EStG). Die Verluste lassen sich dann nur mit späteren Gewinnen aus derselben Quelle verrechnen. Diese Vorschrift kann auch Einzelinvestitionen nach einem vorgefertigten Konzept treffen. Fragen Sie deshalb auch bei einem Direktinvestment, wie der Anbieter dazu steht.',
        ],
        sub: [
          {
            h: 'Warum „Anteil“ nicht gleich „Anteil“ ist',
            p: [
              'Im Alltag spricht man von einem Solarpark-Anteil, auch wenn 120 eigene Module gemeint sind. Im Vertrag muss es genauer zugehen. Werden Ihnen **konkrete Module** übereignet, oder erhalten Sie einen **ideellen Anteil** von beispielsweise 2 % an einer Gesamtanlage? Im zweiten Fall bilden die Eigentümer womöglich eine Gemeinschaft, und die Regeln für Mitunternehmerschaften greifen.',
              'Auch die Technik dahinter verdient eine Frage. Module allein liefern Gleichstrom. Wechselrichter, Trafostation und Netzanschluss werden oft von allen genutzt und gehören dem Betreiber oder allen Eigentümern gemeinsam. Lassen Sie sich erklären, welche Rechte Sie daran haben, vor allem für den Fall, dass der Betreiber wechselt.',
            ],
          },
          {
            h: 'Die letzte Meile der IAB-Frist',
            p: [
              'Ein Solarpark entsteht nicht über Nacht. Zwischen Kaufvertrag und fertiger Anlage liegen Genehmigung, Lieferung, Montage und Netzanschluss. Für Ihre Frist kommt es darauf an, wann Sie das wirtschaftliche Eigentum an betriebsbereiten Modulen erlangen. Ein im September unterschriebener Vertrag hilft wenig, wenn der Park erst im Frühjahr gebaut wird. Lassen Sie sich den geplanten Übergang schriftlich nennen und fragen Sie, was bei einer Verspätung gilt. Wie lange Ihr IAB noch offen ist, zeigt der Ratgeber zur [IAB-Frist](/ratgeber/iab-frist).',
            ],
          },
        ],
      },
      {
        h: 'Was ein Solarpark-Anteil kostet',
        p: [
          'PV-Direktinvestments starten bei vielen Anbietern bei **100.000 bis 200.000 €**, einzelne schon ab rund 50.000 €. Größere Tickets ab 200.000 € sind oft individuell verhandelbar, etwa mit eigenem Teilfeld. Fondsbeteiligungen beginnen meist bei 5.000 bis 10.000 €, Aktien schon mit einem Stück.',
          'Für den IAB gilt: Er beträgt höchstens 50 % der Anschaffungskosten. Wer einen IAB von 25.000 € voll nutzen will, braucht ein Modulpaket von mindestens 50.000 € netto.',
        ],
        sub: [
          {
            h: 'Nebenkosten nicht vergessen',
            p: [
              'Zum Kaufpreis kommen weitere Ausgaben. Für die steuerliche Prüfung eines Vertrags fällt ein Honorar an, und jedes Jahr verursacht ein zusätzlicher Betrieb etwas Aufwand für Buchhaltung und Erklärungen. Bei einem Paket für 25.000 € fallen solche Fixkosten stärker ins Gewicht als bei 100.000 €. Wenn die Steuerkanzlei jährlich 500 € mehr berechnet, sind das bei 25.000 € Einsatz schon 2 % pro Jahr.',
              'Auch die Umsatzsteuer will finanziert sein. Bei einem Nettopreis von 50.000 € überweisen Sie bei 19 % zunächst 59.500 €. Sind Sie zum Vorsteuerabzug berechtigt, bekommen Sie 9.500 € über die Umsatzsteuer-Voranmeldung zurück, allerdings erst nach einigen Wochen.',
            ],
          },
          {
            h: 'Ganzer Park, Teilfeld oder Modulpaket',
            p: [
              'Ein **ganzer Park** gibt Ihnen volle Kontrolle über Betreiber, Vermarktung und Technik. Dafür tragen Sie alle Aufgaben und Risiken allein, und die Summen sprengen meist den Rahmen eines mittelständischen Betriebs. Ein **Teilfeld** mit eigenem Wechselrichter und eigenem Zähler ist ein Mittelweg: technisch gut abgrenzbar und einzeln abrechenbar. Ein **Modulpaket** ist der kleinste Einstieg, verlangt aber die sorgfältigste Regelung, weil vieles gemeinsam genutzt wird.',
              'Für den IAB ist die gute Abgrenzbarkeit ein Vorteil. Kann Ihr Teil unabhängig gemessen und beschrieben werden, fällt der Nachweis des eigenen Wirtschaftsguts leichter.',
            ],
          },
        ],
      },
      {
        h: 'Ein Beispiel: 50.000 € auf drei Wegen',
        p: [
          'Stellen Sie sich einen Einzelunternehmer vor, der 50.000 € in Solarstrom stecken möchte und einen IAB von 25.000 € aus dem Vorjahr offen hat. Sein Grenzsteuersatz liegt bei 42 %, Soli und Kirchensteuer lassen wir weg.',
          'Kauft er ein **Modulpaket für 50.000 € netto**, kann er den IAB vollständig verwenden. Die damals gestundeten 10.500 € Steuer muss er nicht nachzahlen. Zusätzlich sind im Kaufjahr eine Sonderabschreibung von bis zu 10.000 € und die laufende Abschreibung auf den gekürzten Betrag möglich. Dafür werden die späteren Abschreibungen kleiner, und die Stromerlöse sind als gewerbliche Einkünfte zu versteuern.',
          'Zeichnet er einen **Fondsanteil über 50.000 €**, bleibt der IAB offen. Findet er bis zum Ende der Frist kein anderes Wirtschaftsgut, wird der Abzug im Ursprungsjahr rückgängig gemacht. Er zahlt die 10.500 € nach, je nach Jahr zuzüglich Zinsen. Die Ausschüttungen des Fonds werden nach dem steuerlichen Ergebnis der Gesellschaft besteuert, das ihm jährlich mitgeteilt wird.',
          'Kauft er **Aktien**, ist es beim IAB genauso. Dafür kann er jederzeit verkaufen und unterliegt mit Dividenden und Gewinnen im Privatvermögen grundsätzlich der Abgeltungsteuer von 25 % zuzüglich Soli.',
          'Was ist nun besser? Steuerlich führt das Modulpaket klar, solange der IAB genutzt werden soll. Wirtschaftlich ist das noch keine Antwort. Wenn das Modulpaket 15 % zu teuer ist, kostet der Aufschlag 7.500 € und damit einen großen Teil dessen, was der IAB nur vorübergehend bringt. Deshalb sollte der Preisvergleich immer vor der Steuerrechnung stehen. Zwei unabhängige Angebote und ein Blick auf den Preis je Kilowattpeak genügen oft, um überteuerte Pakete zu erkennen.',
        ],
        sub: [
          {
            h: 'Was nach dem Kauf auf Sie zukommt',
            p: [
              'Mit dem Direktinvestment beginnt ein Gewerbebetrieb, sofern Sie noch keinen passenden haben. Dazu gehören in der Regel eine Gewerbeanmeldung, der Fragebogen zur steuerlichen Erfassung und eine jährliche Gewinnermittlung. Außerdem muss die Anlage im Marktstammdatenregister eingetragen sein. Klären Sie, ob der Betreiber das übernimmt.',
              'Einmal im Jahr sollten Sie die Abrechnung prüfen: Stimmen Stromerzeugung, Vergütung und Kosten mit dem Vertrag überein? Wurden Ausfallzeiten erklärt? Eine halbe Stunde reicht meist aus. Wer diese Aufgabe nicht übernehmen will, ist mit einem Fonds oder einer Aktie wahrscheinlich glücklicher.',
            ],
          },
        ],
      },
      {
        h: 'Worauf Sie vor dem Kauf achten sollten',
        p: ['Prüfen Sie bei einem Direktinvestment vor allem diese Punkte, idealerweise gemeinsam mit Ihrem Steuerberater:'],
        list: [
          'Eigentum: Werden Ihnen bestimmte Module konkret zugeordnet (Seriennummern, Lageplan)?',
          'Betreibervertrag: Laufzeit, Kosten, Rückkaufoption, Regelung bei Insolvenz des Betreibers',
          'Erlöse: EEG-Vergütung, Direktvermarktung oder Stromabnahmevertrag, und wie realistisch die Ertragsprognose ist',
          'Fläche: gesicherte Pacht für die gesamte Laufzeit',
          'Lieferung: Wann geht das wirtschaftliche Eigentum über? Für die IAB-Frist zählt dieses Datum.',
        ],
        after: [
          'Diese Liste klingt nach viel Papier. Tatsächlich lassen sich die meisten Punkte in einem einzigen Gespräch klären, wenn die Unterlagen vorher auf dem Tisch liegen. Fordern Sie deshalb Kaufvertrag, Betreibervertrag, Pachtvertrag der Fläche, Ertragsgutachten und Netzanschlusszusage gemeinsam an.',
        ],
        sub: [
          {
            h: 'Woran Sie einen soliden Betreiber erkennen',
            p: [
              'Ein solider Betreiber kann Ihnen Parks zeigen, die seit Jahren laufen, und liefert deren Erträge im Vergleich zur damaligen Prognose. Er erklärt, welche Anlagen schlechter abgeschnitten haben und warum. Er veröffentlicht seine Jahresabschlüsse pünktlich und hat eine technische Betriebsführung, die Störungen in Stunden und nicht in Wochen bemerkt.',
              'Misstrauisch machen sollte Sie ein Vertrieb, der jede kritische Frage mit dem Steuervorteil beantwortet. Das gilt auch für Erträge, die unabhängig vom Wetter immer gleich hoch sind, ohne dass jemand erklärt, wer die Lücke füllt.',
            ],
          },
          {
            h: 'Was bei einer Insolvenz geschieht',
            p: [
              'Wird der Betreiber insolvent, bleiben eindeutig übereignete Module grundsätzlich Ihr Eigentum. Das hilft aber nur, wenn die Anlage weiterläuft. Dafür braucht es Zugang zur Fläche, zum Netzanschluss und zu den Daten. Gute Verträge enthalten deshalb **Eintrittsrechte**: Die Eigentümer dürfen Pacht- und Vermarktungsverträge übernehmen und einen neuen Betreiber bestimmen. Fehlt so eine Regelung, kann der Park mitten im Sommer stillstehen.',
            ],
          },
        ],
      },
      {
        h: 'Welcher Weg zu wem passt',
        p: [
          'Das **Direktinvestment** passt zu Unternehmern, die einen IAB verwenden, Verträge prüfen lassen und ihr Geld lange binden können. Sie nehmen mehr Arbeit und ein konzentriertes Risiko in Kauf und bekommen dafür ein eigenes Wirtschaftsgut mit Abschreibung.',
          'Die **Gesellschaft oder Genossenschaft** passt, wenn Sie kleinere Beträge anlegen, sich nicht um die Buchhaltung kümmern und trotzdem an konkreten Anlagen beteiligt sein wollen. Lesen Sie hier vor allem die Kosten und die Regeln für den Ausstieg.',
          'Die **Aktie oder ein Aktienfonds** passt zu Menschen, denen es wichtig ist, jederzeit verkaufen zu können. Sie müssen dafür Kursschwankungen aushalten, die mit dem Solarstrom selbst oft wenig zu tun haben.',
          'Natürlich lassen sich die Wege kombinieren. Wer 80.000 € für den IAB investieren muss, kann sie auf ein Modulpaket und ein anderes Gut wie [Container](/mietcontainer-iab) verteilen und daneben privat in börsengehandelte Werte investieren. So hängt nicht alles an einem Standort und einem Vertragspartner.',
          'Bevor Sie sich festlegen, lohnt ein Blick auf die Zahlen hinter der Werbung. Wie aus einer beworbenen Ausschüttung eine echte Rendite wird, zeigt der Artikel [Photovoltaik-Rendite](/photovoltaik-rendite). Wie der Kauf eines Modulpakets Schritt für Schritt abläuft, steht unter [Photovoltaik-Investment](/pv-direktinvestment). Und wenn Ihnen selbst eine geeignete Fläche gehört, können Sie auch die andere Seite einnehmen und Ihr [Grundstück für einen Solarpark verpachten](/solarpark-flaeche-verpachten).',
        ],
        sub: [
          {
            h: 'Bestandspark oder Neubau',
            p: [
              'Ein **laufender Park** hat einen großen Vorzug: Es gibt echte Ertragsdaten. Sie können vergleichen, was prognostiziert und was tatsächlich erzeugt wurde. Dafür ist ein Teil der Förderdauer verbraucht, und Technik wie Wechselrichter nähert sich dem Austausch. Für den IAB ist das kein Hindernis, denn auch gebrauchte bewegliche Wirtschaftsgüter sind begünstigt. Die Sonderabschreibung nach § 7g EStG steht gebrauchten Gütern ebenfalls offen.',
              'Beim **Neubau** beginnt alles frisch, einschließlich Garantie und Förderdauer. Sie tragen aber das Risiko, dass sich der Bau verzögert, die Kosten steigen oder der Netzanschluss später kommt. Zahlen Sie nicht den gesamten Kaufpreis, bevor die Module geliefert und Ihnen zugeordnet sind. Ein Zahlungsplan nach Baufortschritt ist üblich und fair.',
              'Egal für welchen Weg Sie sich entscheiden: Investieren Sie nur Geld, das Sie für die gesamte Laufzeit entbehren können. Halten Sie daneben eine Reserve für Steuernachzahlungen, Reparaturen im eigenen Betrieb und unerwartete Ausgaben. Solarparks laufen ruhig und langfristig. Genau so sollte auch das Geld sein, das darin steckt. Wer es eilig hat, verkauft im falschen Moment.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Kann ich einen ganzen Solarpark kaufen?',
        a: 'Ja, Bestandsparks und Projektrechte werden gehandelt, meist ab mehreren Millionen Euro. Für die meisten Unternehmer ist ein Modulpaket in einem Park als Direktinvestment der passendere Einstieg.',
      },
      {
        q: 'Solarpark-Direktinvestment oder Aktien kaufen: was ist besser?',
        a: 'Das hängt vom Ziel ab. Aktien sind jederzeit handelbar, schwanken aber und bringen keinen IAB. Das Direktinvestment ist langfristig gebunden, macht Sie zum Eigentümer der Module und kann mit IAB und Sonderabschreibung kombiniert werden.',
      },
      {
        q: 'Welche Rendite bringt ein Solarpark-Anteil?',
        a: 'Anbieter nennen für Direktinvestments häufig 4 bis 7 % pro Jahr vor Steuern. Das sind Prognosen der Anbieter, keine Garantie. Entscheidend sind Strompreis, Vermarktungsvertrag und Betriebskosten.',
      },
      {
        q: 'Kann ich meinen IAB für einen Solarfonds verwenden?',
        a: 'Nein. Mit einem Fondsanteil erwerben Sie kein eigenes bewegliches Wirtschaftsgut. Ein in Ihrem Betrieb gebildeter IAB kann nur für begünstigte Investitionen dieses Betriebs verwendet werden.',
      },
      {
        q: 'Kann ich Solarpark-Anteile vorzeitig verkaufen?',
        a: 'Aktien lassen sich an Börsentagen verkaufen. Bei Direktinvestments und Fondsanteilen müssen Sie meist selbst einen Käufer finden, oft mit Abschlag. Beachten Sie beim Direktinvestment zusätzlich die Bindung bis zum Ende des Folgejahres.',
      },
    ],
    sources: [
      { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
      { label: '§ 15b EStG', url: 'https://www.gesetze-im-internet.de/estg/__15b.html' },
      { label: '§ 172 HGB', url: 'https://www.gesetze-im-internet.de/hgb/__172.html' },
    ],
  },
  // Second wave (December 2026): lib/wissen-themen.ts
  ...MORE_ARTICLES,
]

/** The two hand-built guides under /ratgeber, listed in the hub and in related links */
export const STATIC_GUIDES: { slug: string; title: string; teaser: string; icon: string }[] = [
  {
    slug: 'iab-frist',
    title: 'IAB-Frist: Bis wann muss investiert werden?',
    teaser: 'Fristen-Tabelle für alle laufenden IAB-Jahrgänge und was passiert, wenn die Frist verstreicht.',
    icon: '⏳',
  },
  {
    slug: 'iab-faq',
    title: 'Häufige Fragen zum Investitionsabzugsbetrag',
    teaser: 'Alle wichtigen Fragen zu Höhe, Frist, Gewinngrenze und begünstigten Investitionen, kurz beantwortet.',
    icon: '❓',
  },
]

export type GuideLink = { slug: string; title: string; teaser: string; icon: string; href: string; image?: string }

/** Card cover per guide (photos already in /public, spread so neighbours differ) */
const GUIDE_IMAGES: Record<string, string> = {
  investitionsabzugsbetrag: '/images/anfrage.jpg',
  'investitionsabzugsbetrag-beispiel': '/images/categories/mietcontainer-iab-2.webp',
  '7g-estg': '/images/photovoltaik/de-freiflaechensolar-.jpg',
  'iab-voraussetzungen': '/images/tinyhouses/tinyhouse4.jpg',
  'sonderabschreibung-7g': '/images/categories/ladeinfrastruktur-iab-2.jpg',
  'degressive-afa-investitionsbooster': '/images/photovoltaik/photovoltaik3.jpg',
  investitionsbooster: '/images/categories/batteriespeicher-iab.webp',
  'bewegliche-wirtschaftsgueter': '/images/categories/mietcontainer-iab-2.webp',
  'iab-direktinvestment-betreibermodell': '/images/categories/batteriespeicher-iab.webp',
  'iab-rechtsform-gmbh-freiberufler': '/images/categories/werbeflaechen-iab.jpg',
  'iab-checkliste-jahresende': '/images/categories/tiny-house-iab.webp',
  'iab-frist': '/images/categories/photovoltaik-iab.jpg',
  'iab-faq': '/images/photovoltaik/photovoltaik1.jpg',
  'photovoltaik-investment': '/images/categories/photovoltaik-iab.jpg',
  'batteriespeicher-investment': '/images/categories/batteriespeicher-iab.webp',
  'iab-photovoltaik': '/images/photovoltaik/photovoltaik1.jpg',
  'abfindung-anlegen': '/images/tinyhouses/tinyhouse3.jpg',
  'steuern-sparen-gutverdiener': '/images/anfrage.jpg',
  'spitzensteuersatz-senken': '/images/categories/ladeinfrastruktur-iab-2.jpg',
  'solarpark-anteile-kaufen': '/images/photovoltaik/photovoltaik3.jpg',
  'iab-pkw': '/images/categories/ladeinfrastruktur-iab-2.jpg',
  'iab-buchen': '/images/categories/werbeflaechen-iab.jpg',
  'iab-rueckgaengigmachung': '/images/tinyhouses/tinyhouse4.jpg',
  'iab-und-sonderabschreibung': '/images/categories/batteriespeicher-iab.webp',
  sonderabschreibung: '/images/categories/mietcontainer-iab-2.webp',
  'afa-rechner': '/images/anfrage.jpg',
  'photovoltaik-rendite': '/images/photovoltaik/photovoltaik1.jpg',
  'immobilien-abschreibung': '/images/tinyhouses/tinyhouse4.jpg',
  'steuern-sparen-immobilien': '/images/tinyhouses/tinyhouse3.jpg',
}

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']

/** 'Dezember 2026' → '2026-12-01' for schema.org dateModified; undefined if the string has another format */
export function isoMonth(month: string): string | undefined {
  const [name, year] = month.split(' ')
  const m = MONTHS.indexOf(name) + 1
  return m && /^\d{4}$/.test(year ?? '') ? `${year}-${String(m).padStart(2, '0')}-01` : undefined
}

export function articlePath(a: Article): string {
  return a.path ?? `/ratgeber/${a.slug}`
}

function toLink(a: Article): GuideLink {
  return { slug: a.slug, title: a.title, teaser: a.teaser, icon: a.icon, href: articlePath(a), image: GUIDE_IMAGES[a.slug] }
}

/** IAB guides (core knowledge) – without the "Wissenswertes" topics */
export function iabGuides(): GuideLink[] {
  return [...ARTICLES.filter((a) => !a.group).map(toLink), ...STATIC_GUIDES.map((g) => ({ ...g, href: `/ratgeber/${g.slug}`, image: GUIDE_IMAGES[g.slug] }))]
}

/** Broader topics: PV and storage as investments, severance, high earners, top tax rate */
export function wissenswertes(): GuideLink[] {
  return ARTICLES.filter((a) => a.group === 'wissenswertes').map(toLink)
}

export function allGuides(): GuideLink[] {
  return [
    ...ARTICLES.map(toLink),
    ...STATIC_GUIDES.map((g) => ({ ...g, href: `/ratgeber/${g.slug}`, image: GUIDE_IMAGES[g.slug] })),
  ]
}

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug)
}

export function guidesBySlug(slugs: string[]): GuideLink[] {
  const all = allGuides()
  return slugs.map((s) => all.find((g) => g.slug === s)).filter((g): g is GuideLink => Boolean(g))
}

/** Articles that list this category – shown on the category page */
export function articlesForCategory(slug: string): GuideLink[] {
  return allGuides().filter((g) => ARTICLES.find((a) => a.slug === g.slug)?.categories.includes(slug))
}

export function readingMinutes(a: Article): number {
  const text = [
    a.intro,
    ...(a.keyFacts ?? []),
    ...a.sections.flatMap((s) => [
      ...s.p,
      ...(s.list ?? []),
      ...(s.table?.rows.flat() ?? []),
      ...(s.after ?? []),
      ...(s.sub ?? []).flatMap((x) => [x.h, ...x.p, ...(x.list ?? [])]),
    ]),
  ].join(' ')
  return Math.max(3, Math.round(text.split(/\s+/).length / 200))
}
