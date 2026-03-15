export default function ImprintPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brown mb-8">Impressum</h1>

      <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">Angaben gemäß § 5 DDG</h2>
          <p className="text-warm-gray leading-relaxed">
            Oma's Strickwaren<br />
            Musterstraße 1<br />
            12345 Musterstadt<br />
            Deutschland
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">Kontakt</h2>
          <p className="text-warm-gray leading-relaxed">
            Telefon: +49 (0) 123 456789<br />
            E-Mail: info@omas-strickwaren.de
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">Vertreten durch</h2>
          <p className="text-warm-gray leading-relaxed">
            [Name der Inhaberin]
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">Umsatzsteuer-Identifikationsnummer</h2>
          <p className="text-warm-gray leading-relaxed">
            gemäß §27a Umsatzsteuergesetz:<br />
            DE XXX XXX XXX
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">
            Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
          </h2>
          <p className="text-warm-gray leading-relaxed">
            [Name der Inhaberin]<br />
            Musterstraße 1<br />
            12345 Musterstadt
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">EU-Streitschlichtung</h2>
          <p className="text-warm-gray leading-relaxed text-sm">
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit.
            Diese finden Sie unter{" "}
            <a
              href="https://ec.europa.eu/consumers/odr/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracotta no-underline hover:underline"
            >
              https://ec.europa.eu/consumers/odr/
            </a>.
          </p>
          <p className="text-warm-gray leading-relaxed text-sm mt-2">
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren
            vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </section>
      </div>
    </div>
  );
}
