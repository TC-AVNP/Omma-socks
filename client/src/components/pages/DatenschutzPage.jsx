export default function DatenschutzPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brown mb-8">Datenschutzerklärung</h1>

      <div className="bg-white rounded-xl shadow-sm p-6 space-y-6 text-warm-gray text-sm leading-relaxed">
        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">1. Datenschutz auf einen Blick</h2>
          <h3 className="font-semibold text-brown mt-3 mb-1">Allgemeine Hinweise</h3>
          <p>
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
            personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten
            sind alle Daten, mit denen Sie persönlich identifiziert werden können.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">2. Verantwortliche Stelle</h2>
          <p>
            Verantwortlich für die Datenverarbeitung auf dieser Website ist:<br /><br />
            Oma's Strickwaren<br />
            Musterstraße 1<br />
            12345 Musterstadt<br />
            E-Mail: info@omas-strickwaren.de
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">3. Datenerfassung auf dieser Website</h2>

          <h3 className="font-semibold text-brown mt-3 mb-1">Kontaktformular</h3>
          <p>
            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem
            Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung
            der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben
            wir nicht ohne Ihre Einwilligung weiter. Die Verarbeitung dieser Daten erfolgt auf
            Grundlage von Art. 6 Abs. 1 lit. b DSGVO.
          </p>

          <h3 className="font-semibold text-brown mt-3 mb-1">Bestelldaten</h3>
          <p>
            Bei einer Bestellung erheben wir folgende Daten: Name, E-Mail-Adresse, Lieferadresse,
            ggf. Telefonnummer. Diese Daten sind zur Vertragserfüllung erforderlich (Art. 6 Abs. 1
            lit. b DSGVO). Ihre Bestelldaten werden für die Dauer der gesetzlichen
            Aufbewahrungsfristen (in der Regel 10 Jahre gemäß HGB/AO) gespeichert.
          </p>

          <h3 className="font-semibold text-brown mt-3 mb-1">Cookies und Sessions</h3>
          <p>
            Diese Website verwendet technisch notwendige Session-Cookies zur Verwaltung des
            Warenkorbs und des Admin-Bereichs. Diese Cookies sind für den Betrieb der Website
            erforderlich und können nicht deaktiviert werden. Sie enthalten keine
            personenbezogenen Daten und werden beim Schließen des Browsers gelöscht.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">4. Zahlungsabwicklung</h2>
          <p>
            Bei Zahlung per Überweisung werden Ihre Bankdaten direkt von Ihrer Bank verarbeitet.
            Wir speichern lediglich die Bestellnummer als Verwendungszweck. Bei zukünftiger
            Kreditkartenzahlung wird die Abwicklung über einen zertifizierten Zahlungsdienstleister
            erfolgen. Ihre Kreditkartendaten werden nicht auf unseren Servern gespeichert.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">5. Ihre Rechte</h2>
          <p>Sie haben jederzeit das Recht auf:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Auskunft über Ihre gespeicherten personenbezogenen Daten (Art. 15 DSGVO)</li>
            <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
            <li>Löschung Ihrer Daten (Art. 17 DSGVO)</li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
          </ul>
          <p className="mt-2">
            Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit
            an uns wenden.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">6. Beschwerderecht</h2>
          <p>
            Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die
            Verarbeitung Ihrer personenbezogenen Daten zu beschweren.
          </p>
        </section>
      </div>
    </div>
  );
}
