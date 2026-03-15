import { useLanguage } from "../../context/LanguageContext";

export default function ShippingInfoPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brown mb-8">{t("shippingInfo.title")}</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <span className="text-3xl block mb-3">🇩🇪</span>
          <h2 className="font-bold text-brown text-lg mb-2">{t("shippingInfo.germany")}</h2>
          <p className="text-3xl font-bold text-terracotta font-sans mb-2">4,99 €</p>
          <p className="text-warm-gray text-sm">2–4 {t("shippingInfo.workdays")}</p>
          <p className="text-warm-gray text-xs mt-2">{t("shippingInfo.via")} Deutsche Post / DHL</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <span className="text-3xl block mb-3">🇪🇺</span>
          <h2 className="font-bold text-brown text-lg mb-2">{t("shippingInfo.eu")}</h2>
          <p className="text-3xl font-bold text-terracotta font-sans mb-2">9,99 €</p>
          <p className="text-warm-gray text-sm">5–10 {t("shippingInfo.workdays")}</p>
          <p className="text-warm-gray text-xs mt-2">{t("shippingInfo.via")} DHL International</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <span className="text-3xl block mb-3">🌍</span>
          <h2 className="font-bold text-brown text-lg mb-2">{t("shippingInfo.international")}</h2>
          <p className="text-3xl font-bold text-terracotta font-sans mb-2">14,99 €</p>
          <p className="text-warm-gray text-sm">10–21 {t("shippingInfo.workdays")}</p>
          <p className="text-warm-gray text-xs mt-2">{t("shippingInfo.via")} DHL International</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="font-semibold text-brown text-lg mb-3">{t("shippingInfo.customTitle")}</h2>
          <p className="text-warm-gray leading-relaxed">{t("shippingInfo.customText")}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="font-semibold text-brown text-lg mb-3">{t("shippingInfo.packagingTitle")}</h2>
          <p className="text-warm-gray leading-relaxed">{t("shippingInfo.packagingText")}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="font-semibold text-brown text-lg mb-3">{t("shippingInfo.trackingTitle")}</h2>
          <p className="text-warm-gray leading-relaxed">{t("shippingInfo.trackingText")}</p>
        </div>
      </div>
    </div>
  );
}
