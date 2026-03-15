import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import AdminLogin from "./AdminLogin";

export default function AdminLayout() {
  const { admin, loading, logout } = useAuth();
  const { t } = useLanguage();

  const adminLinks = [
    { to: "/admin/articles", label: t("admin.articles") },
    { to: "/admin/orders", label: t("admin.orders") },
    { to: "/admin/contacts", label: t("admin.contacts") },
    { to: "/admin/reviews", label: t("admin.reviews") },
    { to: "/admin/content", label: t("admin.content") },
  ];

  if (loading) return <div className="text-center py-24 text-warm-gray">{t("common.loading")}</div>;
  if (!admin) return <AdminLogin />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-brown">{t("admin.title")}</h1>
        <button onClick={logout} className="text-sm text-warm-gray hover:text-terracotta transition-colors font-sans">
          {t("admin.logout")}
        </button>
      </div>
      <nav className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {adminLinks.map((link) => (
          <NavLink key={link.to} to={link.to}
            className={({ isActive }) => `px-4 py-2 rounded-lg text-sm font-sans whitespace-nowrap no-underline transition-colors ${isActive ? "bg-brown text-white" : "bg-white text-brown hover:bg-cream-dark"}`}>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <Outlet />
    </div>
  );
}
