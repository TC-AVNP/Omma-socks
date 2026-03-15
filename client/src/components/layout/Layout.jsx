import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { useCart } from "../../context/CartContext";
import { useLanguage } from "../../context/LanguageContext";
import { formatPrice } from "../../lib/formatters";

function CartSidebar() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { items, total, removeItem } = useCart();

  return (
    <aside
      style={{
        position: "fixed",
        right: 0,
        top: 57,
        bottom: 0,
        width: 256,
        zIndex: 40,
        display: "flex",
        flexDirection: "column",
        backgroundColor: "white",
        borderLeft: "1px solid var(--color-cream-dark)",
      }}
    >
      <div className="px-3 py-2.5 border-b border-cream-dark" style={{ flexShrink: 0 }}>
        <h3 className="text-xs font-bold text-brown uppercase tracking-wider">{t("cart.title")} ({items.length})</h3>
      </div>
      <div style={{ flex: 1, overflowY: "auto", minHeight: 0 }}>
        {items.map((item, i) => (
          <div key={i} className="px-3 py-2 flex gap-2 border-b border-cream-dark/50">
            {item.photoFilename ? (
              <img src={`/uploads/${item.photoFilename}`} alt={item.title} className="w-9 h-9 rounded object-cover" style={{ flexShrink: 0 }} />
            ) : (
              <div className="w-9 h-9 rounded bg-cream-dark flex items-center justify-center text-sm" style={{ flexShrink: 0 }}>🧦</div>
            )}
            <div style={{ flex: 1, minWidth: 0 }}>
              <p className="text-brown text-xs font-medium leading-tight truncate">{item.title}</p>
              <p className="text-warm-gray mt-0.5" style={{ fontSize: 10 }}>{t("shop.size")} {item.size}{item.color ? ` · ${item.color}` : ""}</p>
            </div>
            <div className="flex flex-col items-end justify-between" style={{ flexShrink: 0 }}>
              <span className="text-terracotta font-semibold font-sans" style={{ fontSize: 11 }}>{formatPrice(item.priceCents)}</span>
              <button onClick={() => removeItem(i)} className="text-warm-gray hover:text-red-400 transition-colors" title={t("cart.remove")}>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="px-3 py-2.5 border-t border-cream-dark bg-cream/30" style={{ flexShrink: 0 }}>
        <div className="flex justify-between items-center mb-2 text-xs font-sans">
          <span className="text-brown font-medium">{t("cart.subtotal")}</span>
          <span className="text-terracotta font-bold text-sm">{formatPrice(total)}</span>
        </div>
        <button
          onClick={() => navigate("/cart")}
          className="w-full bg-terracotta text-white py-2 rounded-lg text-xs font-sans font-semibold hover:bg-terracotta-dark transition-colors"
        >
          {t("shop.goToCart")}
        </button>
      </div>
    </aside>
  );
}

export default function Layout() {
  const { items } = useCart();
  const location = useLocation();
  const isCartPage = location.pathname === "/cart" || location.pathname.startsWith("/checkout");
  const hasItems = items.length > 0 && !isCartPage;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1" style={hasItems ? { marginRight: 256 } : undefined}>
        <Outlet />
      </main>
      {hasItems && <CartSidebar />}
      <Footer style={hasItems ? { marginRight: 256 } : undefined} />
    </div>
  );
}
