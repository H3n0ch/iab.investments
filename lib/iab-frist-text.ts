// Long-form text of /ratgeber/iab-frist, rendered with components/ArticleSections.
// The table of all years and the intro sections live in the page itself.
// Abgrenzung: costs of lapsing → /iab-aufloesen, procedure → /iab-rueckgaengigmachung, year-end plan → /ratgeber/iab-checkliste-jahresende.

import type { ArticleSection } from './wissen'

export const FRIST_SECTIONS: ArticleSection[] = [
  {
    h: 'So rechnen Sie Ihre Frist selbst aus',
    p: [
      'Die Rechnung ist einfacher, als das Gesetz klingt. Nehmen Sie das Wirtschaftsjahr, für das der IAB abgezogen wurde, und zählen Sie drei weitere Wirtschaftsjahre dazu. Der letzte Tag des dritten Jahres ist Ihr Stichtag. Das Datum der Steuererklärung spielt keine Rolle. Wer den IAB für 2024 erst im Sommer 2026 in der Erklärung angibt, hat trotzdem nur bis zum 31.12.2027 Zeit.',
      'Genau hier entsteht der häufigste Irrtum. Viele zählen ab dem Steuerbescheid oder ab dem Gespräch mit der Steuerkanzlei. Dadurch fehlt am Ende ein ganzes Jahr. Schreiben Sie deshalb neben jeden IAB immer das **Abzugsjahr** und nicht das Jahr, in dem die Erklärung abgegeben wurde.',
    ],
    sub: [
      {
        h: 'Mehrere Jahrgänge nebeneinander',
        p: [
          'Ein Betrieb kann für 2023, 2024 und 2025 jeweils einen IAB gebildet haben. Jeder Betrag hat seine eigene Frist. Nehmen wir 20.000 € aus 2023, 30.000 € aus 2024 und 10.000 € aus 2025. Bis Ende 2026 müssen zunächst 40.000 € investiert werden, um den ältesten Betrag vollständig zu verwenden. Für die beiden anderen bleibt mehr Zeit.',
          'Kauft der Betrieb 2026 eine Anlage für 100.000 €, können bis zu 50.000 € hinzugerechnet werden. Er verwendet die 20.000 € aus 2023 und die 30.000 € aus 2024. Offen bleiben 10.000 € aus 2025. In der Steuererklärung wird jeder Betrag mit seinem Jahr angegeben.',
        ],
      },
      {
        h: 'Abweichendes Wirtschaftsjahr',
        p: [
          'Nicht jeder Betrieb rechnet vom 1. Januar bis zum 31. Dezember. In der Landwirtschaft läuft das Wirtschaftsjahr häufig vom 1. Juli bis zum 30. Juni. Ein IAB für das Wirtschaftsjahr 2023/2024 muss dann bis zum 30.06.2027 verwendet werden. Wer automatisch den 31. Dezember einträgt, verpasst die Frist um sechs Monate.',
          'Wird das Wirtschaftsjahr umgestellt, kann ein kurzes Rumpfwirtschaftsjahr entstehen. Auch das ist ein eigenes Wirtschaftsjahr und kann die verfügbare Zeit verkürzen. Prüfen Sie offene Abzüge deshalb vor jeder Umstellung, vor der Gründung einer GmbH und vor einer Betriebsübergabe.',
        ],
      },
    ],
  },
  {
    h: 'Welches Datum beim Kauf wirklich zählt',
    p: [
      'Für die Frist kommt es auf die Anschaffung oder Herstellung an. Angeschafft ist ein Gut grundsätzlich, wenn Sie wirtschaftlich darüber verfügen können. Besitz, Nutzen, Lasten und Gefahr gehen auf Sie über. Bei einem gewöhnlichen Gerät ist das meist der Tag der Lieferung.',
    ],
    table: {
      head: ['Vorgang', 'Reicht das für die Frist?', 'Warum'],
      rows: [
        ['Angebot angenommen', 'Nein', 'Es gibt zunächst nur einen Vertrag.'],
        ['Anzahlung geleistet', 'Nein', 'Geld ersetzt die Anschaffung nicht.'],
        ['Rechnung im Dezember', 'Allein nicht', 'Entscheidend ist die Verschaffung der Verfügungsmacht.'],
        ['Gerät betriebsbereit geliefert', 'In der Regel ja', 'Das wirtschaftliche Eigentum geht über.'],
        ['Montage durch den Verkäufer offen', 'Oft noch nicht', 'Bei geschuldeter Montage kommt es meist auf die Abnahme an.'],
        ['Eigene Maschine fertiggestellt', 'Ja', 'Bei der Herstellung zählt die Fertigstellung.'],
      ],
      note: 'Allgemeine Orientierung. Der Vertrag und der tatsächliche Ablauf entscheiden.',
    },
    after: [
      'Lassen Sie sich die Übergabe mit Datum bestätigen. Ein Lieferschein, Fotos und die Seriennummer sind wertvoller als eine Rechnung, die nur zufällig noch im Dezember geschrieben wurde. Bei größeren Anlagen hilft ein Abnahmeprotokoll, in dem auch kleine Restarbeiten getrennt aufgeführt sind.',
    ],
    sub: [
      {
        h: 'Ein Beispiel: zwei Maschinen, zwei Ergebnisse',
        p: [
          'Ein Betrieb hat einen IAB aus 2023 offen. Die erste Maschine wird am 18. Dezember 2026 geliefert und läuft ab dem nächsten Tag. Die Rechnung kommt am 5. Januar 2027. Hier kann die Frist eingehalten sein, weil die Maschine rechtzeitig angeschafft wurde.',
          'Die zweite Maschine wird am 10. Dezember vollständig bezahlt. Wegen eines fehlenden Bauteils verlässt sie das Werk aber erst im Februar. Trotz Zahlung und Rechnung ist sie zum Stichtag noch nicht angeschafft. Der Unterschied liegt nicht im Geld, sondern in der Übergabe.',
        ],
      },
      {
        h: 'Direktinvestments und Anlagen an fremden Orten',
        p: [
          'Kaufen Sie Solarmodule, Container oder Speicher, die nie zu Ihnen nach Hause geliefert werden, brauchen Sie eine andere Dokumentation. Der Vertrag sollte das Gut genau bezeichnen und den Übergang regeln. Seriennummern, Lageplan und ein Übergabeprotokoll zeigen, dass ein bestimmtes Wirtschaftsgut vorhanden ist.',
          'Bei einem Projekt, das noch gebaut wird, reicht eine Zuordnung auf dem Papier möglicherweise nicht. Fragen Sie nach Bauzustand, Betriebsbereitschaft und dem tatsächlichen Termin. Welche weiteren Punkte wichtig sind, erklärt der Artikel [Direktinvestment und Betreibermodell](/ratgeber/iab-direktinvestment-betreibermodell).',
        ],
      },
    ],
  },
  {
    h: 'Reicht eine kleinere Investition?',
    p: [
      'Ja, teilweise. Für jedes begünstigte Gut können Sie höchstens 50 % der Anschaffungskosten aus offenen IAB hinzurechnen. Bei einem IAB von 40.000 € brauchen Sie also 80.000 € netto für die vollständige Verwendung. Investieren Sie nur 50.000 €, sind 25.000 € gedeckt. Die restlichen 15.000 € werden nach Ablauf der Frist rückgängig gemacht.',
      'Mehrere Güter dürfen zusammenkommen. Ein Anhänger für 18.000 €, Werkzeug für 12.000 € und IT für 10.000 € decken zusammen einen IAB von 20.000 €. Sie müssen nicht genau das kaufen, woran Sie bei der Bildung gedacht haben. Das macht kurz vor dem Fristende vieles leichter.',
      'Achten Sie darauf, dass alle Güter in denselben Betrieb gehören, der den IAB gebildet hat. Ein Abzug der GmbH lässt sich nicht mit einem privaten Kauf des Geschäftsführers retten. Auch ein zweiter eigener Betrieb ist nicht automatisch der richtige Käufer.',
    ],
  },
  {
    h: 'Kann die Frist verlängert werden?',
    p: [
      'Eine Verlängerung auf Antrag gibt es beim IAB nicht. Auch Krankheit, Lieferprobleme, ein Wasserschaden oder eine abgelehnte Finanzierung verschieben den Stichtag grundsätzlich nicht. Während der Corona-Pandemie hatte der Gesetzgeber einzelne Fristen für Abzüge aus 2017 bis 2019 verlängert. Diese Sonderregel lässt sich nicht auf heutige Jahrgänge übertragen.',
      'Auch das Finanzamt kann aus Kulanz keinen späteren Kauf anerkennen, denn die drei Jahre stehen im Gesetz. Ein freundlicher Brief verschiebt deshalb höchstens den Termin einer Zahlung und nicht das Ende der Investitionsfrist. Wenn die Nachzahlung Ihre Liquidität gefährdet, können Sie über eine Stundung oder Ratenzahlung sprechen. Dafür gelten eigene Voraussetzungen, und es können Zinsen anfallen. Stellen Sie einen solchen Antrag möglichst vor der Fälligkeit und legen Sie eine einfache Übersicht Ihrer Einnahmen und Ausgaben bei.',
      'Vorsicht ist auch bei dem Gedanken geboten, einen abgelaufenen IAB einfach neu zu bilden. Die Rücknahme des alten Abzugs und ein neuer Abzug sind zwei getrennte Vorgänge. Ein neuer IAB kann sinnvoll sein, wenn im aktuellen Jahr die Voraussetzungen erfüllt sind und wirklich investiert werden soll. Er löscht aber nicht die Nachzahlung für das alte Jahr.',
    ],
    sub: [
      {
        h: 'Was stattdessen hilft',
        p: [
          'Gehen Sie zuerst das Anlagenverzeichnis durch. Vielleicht wurden begünstigte Güter gekauft, für die noch kein IAB verwendet wurde. Solange die betreffenden Steuerbescheide änderbar sind, kann eine Hinzurechnung noch möglich sein. Das ist kein Schlupfloch, sondern eine Frage der richtigen Zuordnung.',
          'Suchen Sie danach nach Gütern, die ohnehin bald gebraucht werden und kurzfristig verfügbar sind. Gebrauchte Güter sind erlaubt. Ist nichts Passendes dabei, sollten Sie die [Auflösung des IAB](/iab-aufloesen) durchrechnen. Eine Nachzahlung ist ärgerlich, aber oft weniger schlimm als ein überhasteter Kauf.',
        ],
      },
    ],
  },
  {
    h: 'Nach dem Kauf beginnt die zweite Frist',
    p: [
      'Viele streichen den IAB nach der Lieferung von ihrer Liste. Das ist zu früh. Das Gut muss bis zum Ende des Wirtschaftsjahres, das auf die Anschaffung folgt, vermietet oder zu mindestens 90 % betrieblich genutzt werden. Bei einem Kauf am 20. Dezember 2026 endet diese Bindung am 31. Dezember 2027.',
      'In dieser Zeit können Verkauf, Entnahme oder zu viel private Nutzung den Vorteil wieder kosten. Vermerken Sie das Datum bei jedem Gut. Wer ein Fahrzeug kauft, sollte sofort mit den Aufzeichnungen beginnen. Wer vermietet, sollte den Vertrag und regelmäßige Abrechnungen aufbewahren.',
      'Wird ein Gut zerstört oder gestohlen, gelten nach dem Schreiben des Bundesfinanzministeriums Ausnahmen. Sichern Sie Unterlagen von Polizei, Versicherung oder Werkstatt. Ein freiwilliger Tausch gegen ein neueres Modell ist dagegen nicht automatisch unschädlich. Mehr dazu steht unter [IAB-Voraussetzungen](/iab-voraussetzungen).',
    ],
  },
  {
    h: 'Was eine verpasste Frist kostet',
    p: [
      'Die Nachzahlung entspricht ungefähr der Steuer, die Sie im Abzugsjahr gespart haben. Ein Beispiel: Für 2023 wurden 30.000 € abgezogen, bei 90.000 € zu versteuerndem Einkommen und Einzelveranlagung. Ohne Kirchensteuer liegt die Nachzahlung bei rund **13.810 €**. Wird der Bescheid Ende Juni 2027 geändert, kommen rund **450 €** Zinsen hinzu.',
      'Die Zinsen betragen 0,15 % für jeden vollen Monat. Für 2023 begann der Zinslauf wegen verlängerter Abgabefristen am 1. Juli 2025. Für 2024 begann er am 1. Juni 2026. Für 2025 beginnt er am 1. April 2027. Je früher ein unnötiger IAB zurückgenommen wird, desto weniger Monate sammeln sich an.',
      'Für Gewerbetreibende kann eine Nachforderung der Gemeinde hinzukommen. Gleichzeitig kann sich die Anrechnung auf die Einkommensteuer verändern. Mit dem Rechner unter [IAB auflösen](/iab-aufloesen) erhalten Sie eine erste Größenordnung. Den Ablauf und ein Musterschreiben finden Sie unter [Rückgängigmachung des IAB](/iab-rueckgaengigmachung).',
    ],
  },
  {
    h: 'Wie viel Vorlauf verschiedene Güter brauchen',
    p: [
      'Eine feste Lieferzeit gibt es nicht, aber die Arbeitsschritte lassen sich gut unterscheiden. Ein Gerät aus dem Lager braucht Auswahl, Bezahlung und Transport. Eine individuell gebaute Anlage braucht zusätzlich Planung, Fertigung, Montage und Abnahme. Jeder Schritt kann sich verschieben.',
    ],
    list: [
      '**Werkzeuge, Möbel und IT** sind häufig kurzfristig verfügbar. Prüfen Sie den tatsächlichen Lagerbestand und nicht nur die Angabe im Online-Shop.',
      '**Container und Anhänger** können aus dem Bestand kommen. Bei Sonderfarben und Umbauten dauert es länger.',
      '**Fahrzeuge** gibt es als Lagerwagen oder gebraucht. Klären Sie Zulassung, Übergabe und die strenge betriebliche Nutzung.',
      '**Ladesäulen** brauchen oft Elektriker, Netzanschluss oder Tiefbau. Ein gelieferter Karton ist noch keine fertige Ladestation.',
      '**Photovoltaik und Batteriespeicher** hängen häufig von Genehmigungen und dem Netzbetreiber ab. Planen Sie hier besonders früh.',
    ],
    after: [
      'Fragen Sie den Anbieter nicht nur nach dem Liefertermin, sondern nach den offenen Schritten bis zur Betriebsbereitschaft. Wer diese Schritte klar benennen kann, hat meist auch den Zeitplan im Griff. Einen Ablauf für die letzten Monate enthält die [Checkliste zum Jahresende](/ratgeber/iab-checkliste-jahresende).',
    ],
  },
  {
    h: 'Drei Betriebe kurz vor dem Fristende',
    p: [
      'Wie unterschiedlich eine gute Entscheidung aussehen kann, zeigen drei erfundene, aber realistische Situationen. Alle haben einen IAB aus 2023 und wenige Wochen Zeit.',
      '**Die Schreinerei** hat 12.000 € offen. Eine Absauganlage für 24.000 € netto steht ohnehin auf der Wunschliste, und ein Händler hat sie auf Lager. Die Inhaberin lässt sich den Liefertermin schriftlich bestätigen und plant die Montage in der ersten Dezemberhälfte. Zusätzlich notiert sie ein zweites Gerät, das sie im Notfall innerhalb weniger Tage abholen kann. Hier passt die Investition zum Betrieb, und die Frist ist gut zu schaffen.',
      '**Der IT-Berater** hat 40.000 € offen und arbeitet mit einem Notebook. Er braucht keine Anlage für 80.000 €. Er kauft die neue Technik, die er wirklich benötigt, für 6.000 € netto und deckt damit 3.000 €. Für den Rest prüft er mit seiner Kanzlei zwei Wege: eine vermietete Anlage oder die freiwillige Rücknahme. Weil ihm die Unterlagen des Anbieters zu dünn sind, entscheidet er sich für die Rücknahme. Das kostet Geld, aber er behält die Kontrolle.',
      '**Die Arztpraxis** hat 25.000 € offen und im Sommer ein Ultraschallgerät für 52.000 € gekauft. Niemand hat dabei an den IAB gedacht. Das Gerät ist rechtzeitig geliefert worden und wird nur in der Praxis genutzt. Die Hinzurechnung kann in der Steuererklärung für das Kaufjahr angegeben werden. Aus einem vermeintlichen Problem wird eine einfache Notiz an die Kanzlei.',
      'Die drei Fälle haben dieselbe Reihenfolge: zuerst vorhandene Käufe prüfen, dann den echten Bedarf, danach fremdbetriebene Sachwerte und zuletzt die Rücknahme. Mit dieser Reihenfolge vermeiden Sie den teuersten Fehler, nämlich etwas Unnötiges nur wegen eines Datums zu kaufen.',
    ],
  },
  {
    h: 'Typische Fehler bei der IAB-Frist',
    p: [
      '**Vom falschen Jahr aus gerechnet.** Maßgeblich ist das Wirtschaftsjahr des Abzugs und nicht das Datum des Bescheids.',
      '**Nur den neuesten IAB beachtet.** Verwenden Sie möglichst zuerst den ältesten offenen Betrag. Er verfällt auch dann, wenn ein jüngerer noch lange läuft.',
      '**Den Kaufpreis brutto gerechnet.** Bei Vorsteuerabzug zählen die Nettokosten. Für einen IAB von 25.000 € sind daher 50.000 € netto nötig.',
      '**Die Hinzurechnung vergessen.** Ein rechtzeitiger Kauf allein genügt nicht. Der IAB muss in der Erklärung des Anschaffungsjahres mit dem passenden Abzugsjahr hinzugerechnet werden.',
      '**Auf mündliche Zusagen vertraut.** Lassen Sie sich Liefertermin und Folgen einer Verspätung schriftlich geben.',
      '**Die Frist nur der Kanzlei überlassen.** Ihre Steuerkanzlei kennt die Beträge. Ob eine Maschine verspätet ist, erfährt sie meist erst von Ihnen.',
    ],
  },
  {
    h: 'Ein ruhiger Plan über drei Jahre',
    p: [
      '**Im ersten Jahr** klären Sie den Bedarf. Schreiben Sie drei mögliche Anschaffungen auf und holen Sie grobe Preise ein. Legen Sie die gesparte Steuer auf ein eigenes Konto.',
      '**Im zweiten Jahr** treffen Sie die Auswahl. Vergleichen Sie Kauf, Finanzierung und Lieferzeit. Bei Anlagen mit Genehmigung oder Netzanschluss sollte die Planung spätestens jetzt beginnen.',
      '**Im dritten Jahr** wird geliefert. Ein guter persönlicher Stichtag ist der 30. September. Was bis dahin nicht sicher bestellt ist, braucht eine zweite Möglichkeit. So wird aus dem Dezember ein normaler Monat und kein Wettlauf gegen die Uhr.',
      'Wenn Sie schon im letzten Jahr sind, verkürzen Sie den Plan. Ermitteln Sie heute den offenen Betrag, morgen die verfügbaren Güter und noch in dieser Woche die Meinung Ihrer Steuerkanzlei. Treffen Sie dann eine klare Entscheidung: investieren, teilweise investieren oder auflösen. Alle drei Wege sind besser als abwarten.',
    ],
  },
]
