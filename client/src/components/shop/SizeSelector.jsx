import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";
import { useLanguage } from "../../context/LanguageContext";
import ReviewsSlider from "./ReviewsSlider";

export default function SizeSelector() {
  const { t } = useLanguage();
  const [sizes, setSizes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getAvailableSizes()
      .then(setSizes)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const sockSizes = sizes.filter((s) => s.item_type === "socks");
  const babySizes = sizes.filter((s) => s.item_type === "baby_clothes");

  return (
    <div>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-brown mb-2 text-center">{t("shop.title")}</h1>
        <p className="text-warm-gray text-center mb-10">{t("shop.subtitle")}</p>

        {loading ? (
          <div className="text-center text-warm-gray py-12">{t("shop.loading")}</div>
        ) : (
          <>
            {sockSizes.length > 0 && (
              <div className="mb-12">
                <h2 className="text-xl font-semibold text-brown mb-6 flex items-center gap-2">
                  <span>🧦</span> {t("shop.socks")}
                </h2>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {sockSizes.map((s) => (
                    <Link
                      key={`socks-${s.size}`}
                      to={`/shop/${s.size}?type=socks`}
                      className="bg-white rounded-xl shadow-sm p-4 text-center no-underline hover:shadow-md hover:bg-terracotta hover:text-white transition-all group"
                    >
                      <span className="block text-2xl font-bold font-sans text-brown group-hover:text-white transition-colors">
                        {s.size}
                      </span>
                      <span className="block text-xs text-warm-gray group-hover:text-white/80 mt-1 font-sans transition-colors">
                        {s.count} {t("shop.available")}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {babySizes.length > 0 && (
              <div className="mb-12">
                <h2 className="text-xl font-semibold text-brown mb-6 flex items-center gap-2">
                  <span>👶</span> {t("shop.babyClothes")}
                </h2>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {babySizes.map((s) => (
                    <Link
                      key={`baby-${s.size}`}
                      to={`/shop/${s.size}?type=baby_clothes`}
                      className="bg-white rounded-xl shadow-sm p-4 text-center no-underline hover:shadow-md hover:bg-terracotta hover:text-white transition-all group"
                    >
                      <span className="block text-2xl font-bold font-sans text-brown group-hover:text-white transition-colors">
                        {s.size}
                      </span>
                      <span className="block text-xs text-warm-gray group-hover:text-white/80 mt-1 font-sans transition-colors">
                        {s.count} {t("shop.available")}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {sizes.length === 0 && (
              <div className="text-center py-12 text-warm-gray">
                <span className="text-4xl block mb-4">🧶</span>
                <p>{t("shop.empty")}</p>
              </div>
            )}
          </>
        )}
      </div>

      <ReviewsSlider />
    </div>
  );
}
