import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";
import { formatPrice } from "../../lib/formatters";
import { useLanguage } from "../../context/LanguageContext";
import ReviewsSlider from "../shop/ReviewsSlider";

export default function HomePage() {
  const { t, lang } = useLanguage();
  const [featured, setFeatured] = useState([]);
  const [content, setContent] = useState({});

  useEffect(() => {
    api.getArticles({}).then((data) => setFeatured(data.slice(0, 4))).catch(() => {});
  }, []);

  useEffect(() => {
    api.getContent("home", lang).then((blocks) => {
      const map = {};
      for (const b of blocks) map[b.block_key] = b;
      setContent(map);
    }).catch(() => {});
  }, [lang]);

  const hero = content.home_hero;
  const story = content.home_story;
  const cta = content.home_cta;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cream to-cream-dark overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-brown leading-tight mb-6">
              {hero?.title?.split("\n").map((line, i) => (
                <span key={i} className={i > 0 ? "block text-terracotta" : ""}>
                  {line}
                </span>
              )) || (
                <>
                  {t("home.heroTitle")}
                  <span className="block text-terracotta">{t("home.heroHighlight")}</span>
                </>
              )}
            </h1>
            <p className="text-warm-gray text-lg mb-8 leading-relaxed">
              {hero?.body || t("home.heroText")}
            </p>
            <Link
              to="/shop"
              className="inline-block bg-terracotta text-white px-8 py-3 rounded-lg no-underline hover:bg-terracotta-dark transition-colors text-lg font-sans"
            >
              {t("home.heroCta")}
            </Link>
          </div>
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl p-4 rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="aspect-[4/3] bg-gradient-to-br from-cream-dark to-sage-light rounded-xl flex items-center justify-center overflow-hidden">
                {hero?.image_filename ? (
                  <img
                    src={`/uploads/${hero.image_filename}`}
                    alt={t("home.heroPhotoAlt")}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-8">
                    <span className="text-6xl block mb-4">🧶</span>
                    <p className="text-warm-gray text-sm italic">
                      {t("home.heroPhotoAlt")}
                    </p>
                    <p className="text-xs text-warm-gray mt-2">
                      {t("home.heroPhotoHint")}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-brown mb-6">
          {story?.title || t("home.storyTitle")}
        </h2>
        {(story?.body || `${t("home.storyP1")}\n\n${t("home.storyP2")}`)
          .split("\n\n")
          .map((p, i) => (
            <p key={i} className="text-warm-gray text-lg leading-relaxed mb-4">
              {p}
            </p>
          ))}
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold text-brown mb-8 text-center">
            {t("home.featuredTitle")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((article) => (
              <Link
                key={article.id}
                to={`/shop/article/${article.id}`}
                className="bg-white rounded-xl shadow-md overflow-hidden no-underline group hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square bg-cream-dark flex items-center justify-center">
                  {article.photo_filename ? (
                    <img
                      src={`/uploads/${article.photo_filename}`}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                  ) : null}
                  <div className="flex flex-col items-center justify-center text-warm-gray" style={article.photo_filename ? { display: "none" } : {}}>
                    <span className="text-4xl mb-2">🧦</span>
                    <span className="text-sm">{article.color}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-brown text-sm mb-1">{article.title}</h3>
                  <p className="text-warm-gray text-xs mb-2">
                    {article.wool_type} · {t("shop.size")} {article.size}
                  </p>
                  <p className="text-terracotta font-bold font-sans">
                    {formatPrice(article.price_cents)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/shop"
              className="inline-block border-2 border-terracotta text-terracotta px-8 py-3 rounded-lg no-underline hover:bg-terracotta hover:text-white transition-colors font-sans"
            >
              {t("home.featuredCta")}
            </Link>
          </div>
        </section>
      )}

      {/* Reviews */}
      <ReviewsSlider />

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-terracotta to-terracotta-dark text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            {cta?.title || t("home.customTitle")}
          </h2>
          <p className="text-lg opacity-90 mb-8">
            {cta?.body || t("home.customText")}
          </p>
          <Link
            to="/shop"
            className="inline-block bg-white text-terracotta px-8 py-3 rounded-lg no-underline hover:bg-cream transition-colors font-semibold font-sans"
          >
            {t("home.customCta")}
          </Link>
        </div>
      </section>
    </div>
  );
}
