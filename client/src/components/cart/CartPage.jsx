import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../lib/formatters";
import { useLanguage } from "../../context/LanguageContext";

export default function CartPage() {
  const { t } = useLanguage();
  const { items, removeItem, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <span className="text-6xl block mb-4">🧺</span>
        <h1 className="text-2xl font-bold text-brown mb-3">{t("cart.empty")}</h1>
        <p className="text-warm-gray mb-6">{t("cart.emptyText")}</p>
        <Link to="/shop" className="inline-block bg-terracotta text-white px-8 py-3 rounded-lg no-underline hover:bg-terracotta-dark transition-colors font-sans">
          {t("cart.toShop")}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brown mb-8">{t("cart.title")}</h1>
      <div className="space-y-4 mb-8">
        {items.map((item, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-4 flex gap-4 items-center">
            <div className="w-20 h-20 rounded-lg bg-cream-dark flex items-center justify-center overflow-hidden flex-shrink-0">
              {item.photoFilename ? (
                <img src={`/uploads/${item.photoFilename}`} alt={item.title} className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
              ) : null}
              <div className="flex items-center justify-center" style={item.photoFilename ? { display: "none" } : {}}>
                <span className="text-3xl">🧦</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-brown text-sm truncate">{item.title}</h3>
              <p className="text-warm-gray text-xs mt-0.5">
                {item.isCustom ? `${t("custom.customOrder")} · ${t("shop.size")} ${item.customSize}` : `${t("shop.size")} ${item.size} · ${item.color}`}
              </p>
              {item.isCustom && <span className="inline-block bg-sage/10 text-sage text-xs px-2 py-0.5 rounded mt-1 font-sans">{t("custom.twoWeeks")}</span>}
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-bold text-terracotta font-sans">{formatPrice(item.priceCents)}</p>
              <button onClick={() => removeItem(index)} className="text-warm-gray hover:text-red-500 text-xs mt-1 transition-colors font-sans">{t("cart.remove")}</button>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <span className="text-brown font-semibold">{t("cart.subtotal")}</span>
          <span className="text-2xl font-bold text-terracotta font-sans">{formatPrice(total)}</span>
        </div>
        <p className="text-warm-gray text-xs mb-6">{t("cart.shippingNote")}</p>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/shop" className="border-2 border-terracotta text-terracotta py-3 rounded-lg text-center no-underline hover:bg-terracotta hover:text-white transition-colors font-sans">
            {t("cart.continueShopping")}
          </Link>
          <Link to="/checkout" className="bg-terracotta text-white py-3 rounded-lg text-center no-underline hover:bg-terracotta-dark transition-colors font-sans font-semibold">
            {t("cart.getYourSocks")}
          </Link>
        </div>
      </div>
    </div>
  );
}
