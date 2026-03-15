export default function AGBPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brown mb-8">Allgemeine Geschäftsbedingungen</h1>

      <div className="bg-white rounded-xl shadow-sm p-6 space-y-6 text-warm-gray text-sm leading-relaxed">
        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">§ 1 Geltungsbereich</h2>
          <p>
            Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Bestellungen, die über
            den Online-Shop von Oma's Strickwaren (nachfolgend „Verkäufer") getätigt werden.
            Maßgeblich ist die jeweils zum Zeitpunkt der Bestellung gültige Fassung.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">§ 2 Vertragspartner</h2>
          <p>
            Der Kaufvertrag kommt zustande mit:<br /><br />
            Oma's Strickwaren<br />
            Musterstraße 1<br />
            12345 Musterstadt<br />
            E-Mail: info@omas-strickwaren.de
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">§ 3 Vertragsschluss</h2>
          <p>
            Die Darstellung der Produkte im Online-Shop stellt kein rechtlich bindendes Angebot,
            sondern eine Aufforderung zur Bestellung dar. Durch Anklicken des Buttons „Jetzt
            bestellen" geben Sie eine verbindliche Bestellung der im Warenkorb enthaltenen Waren
            ab. Die Bestätigung des Eingangs der Bestellung erfolgt unmittelbar nach dem Absenden
            der Bestellung und stellt noch keine Vertragsannahme dar. Der Kaufvertrag kommt erst
            durch die Versandbestätigung oder Zahlungsbestätigung zustande.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">§ 4 Preise und Versandkosten</h2>
          <p>
            Alle angegebenen Preise sind Endpreise und enthalten die gesetzliche Mehrwertsteuer.
            Zusätzlich fallen Versandkosten an, die auf der Seite „Versandinformationen" und
            im Bestellprozess deutlich angegeben werden.
          </p>
          <p className="mt-2">
            Versandkosten: Deutschland 4,99 €, EU 9,99 €, International 14,99 €.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">§ 5 Zahlung</h2>
          <p>
            Folgende Zahlungsarten stehen Ihnen zur Verfügung:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>Überweisung:</strong> Sie überweisen den Rechnungsbetrag nach Bestelleingang auf unser Bankkonto. Die Ware wird nach Zahlungseingang versendet.</li>
            <li><strong>Kreditkarte:</strong> Die Belastung Ihrer Kreditkarte erfolgt bei Bestellung (in Kürze verfügbar).</li>
          </ul>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">§ 6 Lieferung</h2>
          <p>
            Die Lieferung erfolgt an die vom Kunden angegebene Lieferadresse. Bei Artikeln aus
            dem Lagerbestand beträgt die Lieferzeit 3 Werktage zzgl. Versandlaufzeit. Bei
            Maßanfertigungen beträgt die Produktionszeit ca. 2 Wochen zzgl. Versandlaufzeit.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">§ 7 Eigentumsvorbehalt</h2>
          <p>
            Die Ware bleibt bis zur vollständigen Bezahlung Eigentum des Verkäufers.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">§ 8 Gewährleistung und Mängelhaftung</h2>
          <p>
            Es gelten die gesetzlichen Gewährleistungsrechte. Bitte beachten Sie, dass es sich
            um Handarbeit handelt und jedes Stück ein Unikat ist. Kleine Unregelmäßigkeiten
            sind kein Mangel, sondern Ausdruck der handwerklichen Fertigung.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">§ 9 Maßanfertigungen</h2>
          <p>
            Individuell angefertigte Waren (Maßanfertigungen) sind vom Widerrufsrecht
            ausgenommen (§ 312g Abs. 2 Nr. 1 BGB), da sie nach Kundenspezifikation angefertigt
            werden und eindeutig auf die persönlichen Bedürfnisse zugeschnitten sind.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">§ 10 Anwendbares Recht</h2>
          <p>
            Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des
            UN-Kaufrechts. Bei Verbrauchern gilt diese Rechtswahl nur insoweit, als nicht
            der gewährte Schutz durch zwingende Bestimmungen des Rechts des Staates, in dem
            der Verbraucher seinen gewöhnlichen Aufenthalt hat, entzogen wird.
          </p>
        </section>
      </div>
    </div>
  );
}
