import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

export default function Footer({ className = "", style }) {
  const { t } = useLanguage();

  return (
    <footer className={`bg-brown text-cream mt-auto ${className}`} style={style}>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-3">Oma's Strickwaren</h3>
            <p className="text-cream-dark text-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">{t("footer.links")}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop" className="text-cream-dark hover:text-white no-underline transition-colors">{t("nav.shop")}</Link></li>
              <li><Link to="/shipping-info" className="text-cream-dark hover:text-white no-underline transition-colors">{t("nav.shipping")}</Link></li>
              <li><Link to="/qa" className="text-cream-dark hover:text-white no-underline transition-colors">{t("nav.qa")}</Link></li>
              <li><Link to="/contact" className="text-cream-dark hover:text-white no-underline transition-colors">{t("nav.contact")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">{t("footer.legal")}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/imprint" className="text-cream-dark hover:text-white no-underline transition-colors">{t("nav.imprint")}</Link></li>
              <li><Link to="/datenschutz" className="text-cream-dark hover:text-white no-underline transition-colors">{t("footer.privacy")}</Link></li>
              <li><Link to="/agb" className="text-cream-dark hover:text-white no-underline transition-colors">{t("footer.terms")}</Link></li>
              <li><Link to="/widerruf" className="text-cream-dark hover:text-white no-underline transition-colors">{t("footer.withdrawal")}</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-brown-light mt-8 pt-6 text-center text-cream-dark text-xs">
          © {new Date().getFullYear()} Oma's Strickwaren. {t("footer.copyright")}
        </div>
      </div>
    </footer>
  );
}
