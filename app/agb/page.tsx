import type { Metadata } from 'next'
import Link from 'next/link'
import { CONTACT } from '@/lib/site'

export const metadata: Metadata = { title: 'AGB', robots: { index: false } }

// VORLAGE – vor dem Livegang anwaltlich prüfen lassen.
export default function AgbPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 text-slate-700">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Allgemeine Geschäftsbedingungen</h1>
      <p className="mt-2 text-sm text-slate-500">für die Nutzung von iab.investments · Stand: Dezember 2026</p>
      <div className="mt-8 space-y-6 leading-relaxed">
        <section>
          <h2 className="font-bold text-slate-900">1. Geltungsbereich</h2>
          <p>
            Diese Bedingungen gelten für die Nutzung der Website iab.investments und der dort angebotenen Dienste. Betreiber ist Michael
            Rautenberg, Unterlindau 71, 60323 Frankfurt am Main (siehe <Link href="/impressum" className="underline">Impressum</Link>).
          </p>
          <p className="mt-2">
            Die Dienste richten sich an Unternehmer im Sinne von § 14 BGB, also an Personen, die in Ausübung ihrer gewerblichen oder
            selbstständigen beruflichen Tätigkeit handeln, z. B. weil sie einen Investitionsabzugsbetrag nach § 7g EStG gebildet haben oder
            bilden wollen.
          </p>
          <p className="mt-2">
            Für Anbieter von Investitionsgütern und für Steuerberater im Partnerprogramm gelten zusätzlich die mit ihnen gesondert
            geschlossenen Vereinbarungen. Diese gehen bei Widersprüchen vor.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">2. Leistungen</h2>
          <p>iab.investments ist eine Plattform, die</p>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>Angebote von Investitionsgütern dritter Anbieter darstellt,</li>
            <li>auf Anfrage den Kontakt zwischen Nutzern und passenden Anbietern herstellt,</li>
            <li>Rechner und Informationen rund um den Investitionsabzugsbetrag bereitstellt.</li>
          </ul>
          <p className="mt-2">
            Die Nutzung ist für Nutzer kostenlos. Für die Vermittlung von Kontakten erhalten wir eine Vergütung von den Anbietern.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">3. Keine Beratung</h2>
          <p>
            Wir erbringen keine Steuer-, Rechts- oder Anlageberatung und beraten nicht zu konkreten Angeboten. Ob ein Wirtschaftsgut für
            Ihren Investitionsabzugsbetrag oder eine Sonderabschreibung geeignet ist und welche steuerlichen Folgen eine Investition hat,
            klären Sie bitte mit Ihrem Steuerberater.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">4. Angebote und Angaben der Anbieter</h2>
          <p>
            Die dargestellten Angebote stammen von den Anbietern. Wir nehmen Anbieter nach eigenen Kriterien auf, prüfen deren Angaben aber
            nicht vollständig. Für die Richtigkeit und Vollständigkeit der Angaben, insbesondere zu Preisen, Erträgen, Renditen,
            Liefer- und Fertigstellungsterminen, übernehmen wir keine Gewähr. Renditeangaben sind Prognosen der Anbieter und nicht
            garantiert. Wir können Angebote jederzeit ändern, als ausverkauft kennzeichnen oder entfernen.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">5. Verträge über Investitionsgüter</h2>
          <p>
            Verträge über Investitionsgüter schließen Sie ausschließlich direkt mit dem jeweiligen Anbieter. Wir sind weder Verkäufer noch
            Vertreter der Anbieter, wirken nicht am Vertragsschluss mit und haften nicht für die Erfüllung dieser Verträge. Es gelten die
            Bedingungen des Anbieters.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">6. Anfragen</h2>
          <p>
            Mit einer Anfrage bitten Sie uns, Ihre Angaben an passende Anbieter weiterzugeben. Die Weitergabe erfolgt nur mit Ihrer
            Einwilligung und nach Bestätigung Ihrer E-Mail-Adresse. Einzelheiten stehen in der{' '}
            <Link href="/datenschutz" className="underline">Datenschutzerklärung</Link>. Ein Anspruch darauf, dass ein Anbieter Ihnen ein
            Angebot macht oder ein Projekt verfügbar ist, besteht nicht.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">7. Rechner und Inhalte</h2>
          <p>
            Die Ergebnisse unserer Rechner beruhen auf vereinfachten Annahmen und Ihren Eingaben. Sie sind unverbindlich und ersetzen keine
            Berechnung durch Ihren Steuerberater. Ratgeber-Inhalte geben einen allgemeinen Überblick zum Zeitpunkt ihrer Veröffentlichung;
            Gesetze und Verwaltungsauffassungen können sich ändern.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">8. Kundenkonto</h2>
          <p>
            Für einige Funktionen können Sie ein kostenloses Konto anlegen. Ihre Angaben müssen zutreffen. Halten Sie Ihre Zugangsdaten
            geheim und informieren Sie uns, wenn Sie einen Missbrauch vermuten. Sie können Ihr Konto jederzeit per E-Mail an{' '}
            {CONTACT.email} löschen lassen. Wir können Konten sperren oder löschen, wenn sie missbräuchlich genutzt werden oder gegen diese
            Bedingungen verstoßen.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">9. Pflichten der Nutzer</h2>
          <p>
            Freigeschaltete Angebotsdetails dürfen Sie für Ihre eigene Investitionsentscheidung und die Abstimmung mit Ihren Beratern
            nutzen. Eine Veröffentlichung, Weitergabe an Dritte zu gewerblichen Zwecken oder ein automatisiertes Auslesen der Website ist
            nicht gestattet.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">10. Verfügbarkeit</h2>
          <p>
            Wir bemühen uns um eine möglichst unterbrechungsfreie Verfügbarkeit, können diese aber nicht garantieren. Wir können die Dienste
            jederzeit ändern, einschränken oder einstellen.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">11. Haftung</h2>
          <p>
            Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder Gesundheit sowie nach dem
            Produkthaftungsgesetz. Bei leicht fahrlässiger Verletzung einer wesentlichen Vertragspflicht, also einer Pflicht, deren
            Erfüllung die Nutzung der Dienste überhaupt erst ermöglicht und auf deren Einhaltung Sie regelmäßig vertrauen dürfen, ist die
            Haftung auf den vorhersehbaren, typischerweise eintretenden Schaden begrenzt. Im Übrigen ist die Haftung für leichte
            Fahrlässigkeit ausgeschlossen. Insbesondere haften wir nicht für steuerliche Nachteile, etwa die Rückgängigmachung eines
            Investitionsabzugsbetrags, und nicht für Leistungen der Anbieter.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">12. Änderungen</h2>
          <p>
            Wir können diese Bedingungen mit Wirkung für die Zukunft ändern. Für registrierte Nutzer gilt: Wir informieren Sie per E-Mail
            mindestens vier Wochen vor Inkrafttreten. Widersprechen Sie nicht innerhalb dieser Frist, gelten die Änderungen als angenommen;
            auf diese Folge weisen wir in der Mitteilung hin.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-slate-900">13. Schlussbestimmungen</h2>
          <p>
            Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Ist der Nutzer Kaufmann, juristische Person
            des öffentlichen Rechts oder öffentlich-rechtliches Sondervermögen, ist Gerichtsstand Frankfurt am Main. Sollte eine Bestimmung
            unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.
          </p>
        </section>
      </div>
    </div>
  )
}
