import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { api } from "../../lib/api";
import { formatPrice } from "../../lib/formatters";
import { useCart } from "../../context/CartContext";
import { useJourney } from "../../context/JourneyContext";
import { useLanguage } from "../../context/LanguageContext";

export default function ArticleDetail() {
  const { t } = useLanguage();
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const { trackArticleView } = useJourney();

  useEffect(() => {
    api.getArticle(id)
      .then((data) => { setArticle(data); trackArticleView(data.id, data.title); })
      .catch(() => navigate("/shop"))
      .finally(() => setLoading(false));
  }, [id, navigate, trackArticleView]);

  const handleAddToCart = () => {
    addItem({
      articleId: article.id, title: article.title, priceCents: article.price_cents,
      photoFilename: article.photo_filename, size: article.size, color: article.color,
      woolType: article.wool_type, isCustom: false,
    });
    setAdded(true);
  };

  if (loading) return <div className="text-center text-warm-gray py-24">{t("shop.loading")}</div>;
  if (!article) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <Link to="/shop" className="text-terracotta no-underline text-sm hover:underline">{t("shop.backToShop")}</Link>
      <div className="grid md:grid-cols-2 gap-10 mt-6">
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="aspect-square bg-cream-dark flex items-center justify-center">
            {article.photo_filename ? (
              <img src={`/uploads/${article.photo_filename}`} alt={article.title} className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
            ) : null}
            <div className="flex flex-col items-center justify-center text-warm-gray" style={article.photo_filename ? { display: "none" } : {}}>
              <span className="text-7xl mb-4">🧦</span><span className="text-lg">{article.color}</span>
            </div>
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-brown mb-3">{article.title}</h1>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-cream-dark text-warm-gray px-3 py-1 rounded-full text-sm font-sans">{article.wool_type}</span>
            <span className="bg-cream-dark text-warm-gray px-3 py-1 rounded-full text-sm font-sans">{article.color}</span>
            <span className="bg-cream-dark text-warm-gray px-3 py-1 rounded-full text-sm font-sans">{t("shop.size")} {article.size}</span>
          </div>
          <p className="text-warm-gray leading-relaxed mb-6">{article.description}</p>
          <p className="text-3xl text-terracotta font-bold font-sans mb-6">{formatPrice(article.price_cents)}</p>
          <p className="text-sm text-warm-gray mb-6">
            {t("shop.inclVat")}{" "}
            <Link to="/shipping-info" className="text-terracotta no-underline hover:underline">{t("shop.shippingCosts")}</Link>
          </p>

          {!added ? (
            <button onClick={handleAddToCart} className="w-full bg-terracotta text-white py-3 rounded-lg hover:bg-terracotta-dark transition-colors text-lg font-sans">
              {t("shop.addToCart")}
            </button>
          ) : (
            <div className="space-y-3">
              <div className="bg-sage/10 border border-sage text-sage rounded-lg py-3 text-center font-semibold font-sans">{t("shop.added")}</div>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/shop" className="bg-white border-2 border-terracotta text-terracotta py-3 rounded-lg text-center no-underline hover:bg-terracotta hover:text-white transition-colors font-sans text-sm">
                  {t("shop.continueShopping")}
                </Link>
                <Link to="/cart" className="bg-terracotta text-white py-3 rounded-lg text-center no-underline hover:bg-terracotta-dark transition-colors font-sans text-sm">
                  {t("shop.getYourSocks")}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
