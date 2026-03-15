export default function WiderrufPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brown mb-8">Widerrufsbelehrung</h1>

      <div className="bg-white rounded-xl shadow-sm p-6 space-y-6 text-warm-gray text-sm leading-relaxed">
        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">Widerrufsrecht</h2>
          <p>
            Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag
            zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem Sie oder
            ein von Ihnen benannter Dritter, der nicht der Beförderer ist, die Waren in Besitz
            genommen haben bzw. hat.
          </p>
          <p className="mt-3">
            Um Ihr Widerrufsrecht auszuüben, müssen Sie uns
          </p>
          <p className="mt-2 pl-4 border-l-2 border-terracotta">
            Oma's Strickwaren<br />
            Musterstraße 1<br />
            12345 Musterstadt<br />
            E-Mail: info@omas-strickwaren.de<br />
            Telefon: +49 (0) 123 456789
          </p>
          <p className="mt-3">
            mittels einer eindeutigen Erklärung (z.B. ein mit der Post versandter Brief oder
            E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können
            dafür das beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht
            vorgeschrieben ist.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">Folgen des Widerrufs</h2>
          <p>
            Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von
            Ihnen erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen
            Kosten, die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von
            uns angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und
            spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung
            über Ihren Widerruf dieses Vertrags bei uns eingegangen ist.
          </p>
          <p className="mt-3">
            Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der
            ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde
            ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser
            Rückzahlung Entgelte berechnet.
          </p>
          <p className="mt-3">
            Wir können die Rückzahlung verweigern, bis wir die Waren wieder zurückerhalten
            haben oder bis Sie den Nachweis erbracht haben, dass Sie die Waren zurückgesandt
            haben, je nachdem, welches der frühere Zeitpunkt ist.
          </p>
          <p className="mt-3">
            Sie haben die Waren unverzüglich und in jedem Fall spätestens binnen vierzehn Tagen
            ab dem Tag, an dem Sie uns über den Widerruf dieses Vertrags unterrichten, an uns
            zurückzusenden oder zu übergeben. Die Frist ist gewahrt, wenn Sie die Waren vor
            Ablauf der Frist von vierzehn Tagen absenden.
          </p>
          <p className="mt-3">
            Sie tragen die unmittelbaren Kosten der Rücksendung der Waren.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">Ausschluss des Widerrufsrechts</h2>
          <p>
            Das Widerrufsrecht besteht nicht bei Verträgen zur Lieferung von Waren, die nicht
            vorgefertigt sind und für deren Herstellung eine individuelle Auswahl oder Bestimmung
            durch den Verbraucher maßgeblich ist oder die eindeutig auf die persönlichen
            Bedürfnisse des Verbrauchers zugeschnitten sind (Maßanfertigungen gemäß § 312g
            Abs. 2 Nr. 1 BGB).
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-brown text-lg mb-2">Muster-Widerrufsformular</h2>
          <div className="bg-cream rounded-lg p-4 mt-2">
            <p className="text-brown text-sm">
              An:<br />
              Oma's Strickwaren<br />
              Musterstraße 1<br />
              12345 Musterstadt<br />
              E-Mail: info@omas-strickwaren.de<br /><br />
              Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag
              über den Kauf der folgenden Waren (*):<br /><br />
              Bestellt am (*) / erhalten am (*):<br />
              Name des/der Verbraucher(s):<br />
              Anschrift des/der Verbraucher(s):<br />
              Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier):<br />
              Datum:<br /><br />
              <span className="text-xs">(*) Unzutreffendes streichen.</span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
