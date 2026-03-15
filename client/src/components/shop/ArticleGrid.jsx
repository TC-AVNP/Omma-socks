import { useState, useEffect } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { api } from "../../lib/api";
import { formatPrice } from "../../lib/formatters";
import { useCart } from "../../context/CartContext";
import { useLanguage } from "../../context/LanguageContext";
import CustomOrderCard from "./CustomOrderCard";
import ReviewsSlider from "./ReviewsSlider";

export default function ArticleGrid() {
  const { t } = useLanguage();
  const { size } = useParams();
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type") || "socks";
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedId, setAddedId] = useState(null);
  const { addItem } = useCart();

  useEffect(() => {
    setLoading(true);
    api
      .getArticles({ size, type })
      .then(setArticles)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [size, type]);

  const handleAddToCart = (article) => {
    addItem({
      articleId: article.id,
      title: article.title,
      priceCents: article.price_cents,
      photoFilename: article.photo_filename,
      size: article.size,
      color: article.color,
      woolType: article.wool_type,
      isCustom: false,
    });
    setAddedId(article.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link to="/shop" className="text-terracotta no-underline text-sm hover:underline">
              {t("shop.backToSizes")}
            </Link>
            <h1 className="text-3xl font-bold text-brown mt-2">
              {t("shop.size")} {size}
            </h1>
            <p className="text-warm-gray">
              {articles.length} {articles.length === 1 ? t("shop.model") : t("shop.models")} {t("shop.available")}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="text-center text-warm-gray py-12">{t("shop.loading")}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <div key={article.id} className="bg-white rounded-xl shadow-md overflow-hidden group">
                <Link to={`/shop/article/${article.id}`} className="no-underline">
                  <div className="aspect-square bg-cream-dark flex items-center justify-center overflow-hidden">
                    {article.photo_filename ? (
                      <img
                        src={`/uploads/${article.photo_filename}`}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                      />
                    ) : null}
                    <div className="flex flex-col items-center justify-center text-warm-gray" style={article.photo_filename ? { display: "none" } : {}}>
                      <span className="text-5xl mb-2">🧦</span>
                      <span>{article.color}</span>
                    </div>
                  </div>
                </Link>
                <div className="p-4">
                  <h3 className="font-semibold text-brown mb-1">{article.title}</h3>
                  <p className="text-warm-gray text-sm mb-3 line-clamp-2">
                    {article.wool_type} · {article.color} · {t("shop.size")} {article.size}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-terracotta font-bold text-lg font-sans">
                      {formatPrice(article.price_cents)}
                    </span>
                    <button
                      onClick={() => handleAddToCart(article)}
                      className={`px-4 py-2 rounded-lg text-sm font-sans transition-colors ${
                        addedId === article.id
                          ? "bg-sage text-white"
                          : "bg-terracotta text-white hover:bg-terracotta-dark"
                      }`}
                    >
                      {addedId === article.id ? t("shop.added") : t("shop.addToCart")}
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <CustomOrderCard size={size} type={type} />
          </div>
        )}
      </div>

      <ReviewsSlider />
    </div>
  );
}
