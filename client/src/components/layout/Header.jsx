import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useLanguage } from "../../context/LanguageContext";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { items } = useCart();
  const { t, lang, switchLanguage } = useLanguage();

  const navLinks = [
    { to: "/shop", label: t("nav.shop") },
    { to: "/shipping-info", label: t("nav.shipping") },
    { to: "/qa", label: t("nav.qa") },
    { to: "/contact", label: t("nav.contact") },
    { to: "/imprint", label: t("nav.imprint") },
  ];

  return (
    <header className="bg-white/90 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <span className="text-2xl">🧶</span>
          <span className="text-xl font-bold text-brown tracking-tight font-serif">
            Oma's Strickwaren
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm no-underline transition-colors ${
                  isActive
                    ? "text-terracotta font-semibold"
                    : "text-brown-light hover:text-terracotta"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* Language switcher */}
          <button
            onClick={() => switchLanguage(lang === "de" ? "en" : "de")}
            className="text-sm text-warm-gray hover:text-terracotta transition-colors font-sans px-2 py-1 rounded border border-cream-dark"
            title={lang === "de" ? "Switch to English" : "Auf Deutsch wechseln"}
          >
            {lang === "de" ? "EN" : "DE"}
          </button>

          <Link
            to="/cart"
            className="relative text-brown-light hover:text-terracotta no-underline transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-terracotta text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-sans">
                {items.length}
              </span>
            )}
          </Link>
        </nav>

        {/* Mobile: lang + cart + menu */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => switchLanguage(lang === "de" ? "en" : "de")}
            className="text-xs text-warm-gray font-sans px-1.5 py-0.5 rounded border border-cream-dark"
          >
            {lang === "de" ? "EN" : "DE"}
          </button>
          <Link
            to="/cart"
            className="relative text-brown-light hover:text-terracotta no-underline"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-terracotta text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-sans">
                {items.length}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-brown p-1"
            aria-label={t("nav.menu")}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden border-t border-cream-dark bg-white px-4 py-3 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block py-2 text-sm no-underline ${
                  isActive ? "text-terracotta font-semibold" : "text-brown-light"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
