import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { formatPrice } from "../../lib/formatters";
import { useCart } from "../../context/CartContext";
import { useLanguage } from "../../context/LanguageContext";

const BASE_PRICES = { socks: 2490, baby_clothes: 1490 };

export default function CustomOrderCard({ size, type }) {
  const { t } = useLanguage();
  const [woolOptions, setWoolOptions] = useState([]);
  const [selectedWool, setSelectedWool] = useState(null);
  const [selectedColor, setSelectedColor] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => { api.getCustomWoolOptions().then(setWoolOptions).catch(() => {}); }, []);

  const basePrice = BASE_PRICES[type] || 2490;
  const customPrice = Math.round(basePrice * 1.2);

  const handleAdd = () => {
    if (!selectedWool || !selectedColor) return;
    addItem({
      isCustom: true,
      title: t("custom.orderTitle", { wool: selectedWool.name, color: selectedColor }),
      priceCents: customPrice,
      customWoolType: selectedWool.wool_type,
      customSize: size,
      customColor: selectedColor,
      photoFilename: selectedWool.photo_filename,
    });
    setAdded(true);
    setTimeout(() => { setAdded(false); setExpanded(false); setSelectedWool(null); setSelectedColor(""); }, 2000);
  };

  return (
    <div className="bg-gradient-to-br from-sage-light/30 to-cream rounded-xl shadow-md overflow-hidden border-2 border-dashed border-sage">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">✨</span>
          <h3 className="font-semibold text-brown">{t("custom.title")}</h3>
        </div>
        <p className="text-warm-gray text-sm mb-4">
          {t("custom.description", { size })}
        </p>
        <p className="text-terracotta font-bold text-lg font-sans mb-4">
          {t("custom.from")} {formatPrice(customPrice)}
        </p>

        {!expanded ? (
          <button onClick={() => setExpanded(true)} className="w-full bg-sage text-white py-2 rounded-lg hover:bg-sage/80 transition-colors text-sm font-sans">
            {t("custom.selectWool")}
          </button>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-brown mb-2">{t("custom.woolLabel")}</label>
              <div className="space-y-2">
                {woolOptions.map((wool) => (
                  <button key={wool.id} onClick={() => setSelectedWool(wool)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${selectedWool?.id === wool.id ? "border-terracotta bg-terracotta/5" : "border-cream-dark bg-white hover:border-sage"}`}>
                    <span className="font-semibold text-sm text-brown">{wool.name}</span>
                    <span className="block text-xs text-warm-gray mt-0.5">{wool.description}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-brown mb-2">{t("custom.colorLabel")}</label>
              <input type="text" value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)}
                placeholder={t("custom.colorPlaceholder")}
                className="w-full border border-cream-dark rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-terracotta bg-white font-sans" />
            </div>
            <button onClick={handleAdd} disabled={!selectedWool || !selectedColor}
              className={`w-full py-2 rounded-lg text-sm font-sans transition-colors ${added ? "bg-sage text-white" : !selectedWool || !selectedColor ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-terracotta text-white hover:bg-terracotta-dark"}`}>
              {added ? t("shop.added") : t("shop.addToCart")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
