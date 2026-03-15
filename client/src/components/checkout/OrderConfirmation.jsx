import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { api } from "../../lib/api";
import { formatPrice } from "../../lib/formatters";
import { useLanguage } from "../../context/LanguageContext";

export default function OrderConfirmation() {
  const { t, lang } = useLanguage();
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get("order");
  const method = searchParams.get("method");
  const total = parseInt(searchParams.get("total") || "0", 10);
  const [items, setItems] = useState([]);
  const [heroImage, setHeroImage] = useState(null);
  const [cmsTitle, setCmsTitle] = useState(null);
  const [cmsBody, setCmsBody] = useState(null);

  useEffect(() => {
    if (orderNumber) {
      api.getOrderStatus(orderNumber).then((data) => {
        setItems(data.items || []);
      }).catch(() => {});
    }
  }, [orderNumber]);

  useEffect(() => {
    api.getContent("checkout", lang).then((blocks) => {
      const block = blocks.find((b) => b.block_key === "checkout_success");
      if (block?.image_filename) setHeroImage(block.image_filename);
      if (block?.title) setCmsTitle(block.title);
      if (block?.body) setCmsBody(block.body);
    }).catch(() => {});
  }, [lang]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
        {heroImage ? (
          <img src={`/uploads/${heroImage}`} alt="" className="w-32 h-32 mx-auto mb-6 rounded-full object-cover shadow-md" />
        ) : (
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-sage-light to-sage rounded-full flex items-center justify-center">
            <span className="text-5xl">🧦</span>
          </div>
        )}
        <h1 className="text-3xl font-bold text-brown mb-3">{cmsTitle || t("confirmation.title")}</h1>
        {(cmsBody || t("confirmation.subtitle")) && <p className="text-warm-gray text-lg mb-6">{cmsBody || t("confirmation.subtitle")}</p>}

        <div className="bg-cream rounded-xl p-6 mb-6">
          <p className="text-sm text-warm-gray mb-1">{t("confirmation.orderNumber")}</p>
          <p className="text-2xl font-bold text-brown font-sans">{orderNumber}</p>
          {total > 0 && <p className="text-terracotta font-bold font-sans mt-2">{t("confirmation.totalAmount")}: {formatPrice(total)}</p>}
        </div>

        {items.length > 0 && (
          <div className="bg-cream rounded-xl p-6 mb-6">
            <h2 className="font-semibold text-brown mb-4 text-sm">{t("confirmation.yourItems")}</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {items.map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-2 w-28">
                  {item.photo_filename ? (
                    <img src={`/uploads/${item.photo_filename}`} alt={item.title} className="w-20 h-20 rounded-xl object-cover shadow-sm" />
                  ) : (
                    <div className="w-20 h-20 rounded-xl bg-cream-dark flex items-center justify-center text-3xl">🧦</div>
                  )}
                  <span className="text-xs text-brown font-medium leading-tight">{item.title}</span>
                  <span className="text-xs text-terracotta font-sans font-semibold">{formatPrice(item.price_cents)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {method === "bank_transfer" && (
          <div className="bg-cream rounded-xl p-6 mb-6 text-left">
            <h2 className="font-semibold text-brown mb-3">{t("confirmation.bankTitle")}</h2>
            <div className="space-y-2 text-sm font-sans">
              <div className="flex justify-between"><span className="text-warm-gray">{t("confirmation.recipient")}:</span><span className="text-brown font-medium">Oma's Strickwaren</span></div>
              <div className="flex justify-between"><span className="text-warm-gray">{t("confirmation.iban")}:</span><span className="text-brown font-medium font-mono">DE89 3704 0044 0532 0130 00</span></div>
              <div className="flex justify-between"><span className="text-warm-gray">{t("confirmation.bic")}:</span><span className="text-brown font-medium font-mono">COBADEFFXXX</span></div>
              <div className="flex justify-between"><span className="text-warm-gray">{t("confirmation.reference")}:</span><span className="text-brown font-medium">{orderNumber}</span></div>
            </div>
            <p className="text-xs text-warm-gray mt-4">{t("confirmation.bankNote")}</p>
          </div>
        )}

        {method === "credit_card" && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
            <p className="text-sm text-green-800 font-medium">{t("confirmation.creditCardPaid")}</p>
          </div>
        )}

        <div className="bg-gradient-to-br from-cream to-cream-dark rounded-xl p-6 mb-8">
          <p className="text-warm-gray text-sm italic leading-relaxed">{t("confirmation.omaQuote")}</p>
          <p className="text-brown font-semibold mt-3">{t("confirmation.omaName")}</p>
        </div>

        <Link to="/shop" className="inline-block bg-terracotta text-white px-8 py-3 rounded-lg no-underline hover:bg-terracotta-dark transition-colors font-sans">
          {t("confirmation.continueBrowsing")}
        </Link>
      </div>
    </div>
  );
}
