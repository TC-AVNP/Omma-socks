import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { formatPrice, formatDate } from "../../lib/formatters";
import { useLanguage } from "../../context/LanguageContext";

export default function AdminArticles() {
  const { t } = useLanguage();
  const [articles, setArticles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ itemType: "socks", title: "", description: "", size: "", color: "", woolType: "", priceCents: "" });
  const [photo, setPhoto] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const STATUS_COLORS = {
    available: "bg-green-100 text-green-800", reserved: "bg-yellow-100 text-yellow-800",
    paid: "bg-blue-100 text-blue-800", shipped: "bg-purple-100 text-purple-800", cancelled: "bg-red-100 text-red-800",
  };

  const statusLabel = (s) => t(`admin.status${s.charAt(0).toUpperCase() + s.slice(1)}`);

  const loadArticles = () => { api.adminGetArticles().then(setArticles).catch(console.error); };
  useEffect(loadArticles, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("itemType", form.itemType);
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("size", form.size);
      formData.append("color", form.color);
      formData.append("woolType", form.woolType);
      formData.append("priceCents", Math.round(parseFloat(form.priceCents) * 100));
      if (photo) formData.append("photo", photo);
      await api.adminCreateArticle(formData);
      setForm({ itemType: "socks", title: "", description: "", size: "", color: "", woolType: "", priceCents: "" });
      setPhoto(null);
      setShowForm(false);
      loadArticles();
    } catch (err) { setError(err.message); } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm(t("admin.removeConfirm"))) return;
    await api.adminDeleteArticle(id);
    loadArticles();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-brown">{t("admin.articles")} ({articles.length})</h2>
        <div className="flex gap-2">
          <a href="/api/feed/google-merchant.xml" download
            className="bg-white text-brown border border-cream-dark px-4 py-2 rounded-lg text-sm font-sans hover:bg-cream transition-colors no-underline">
            {t("admin.downloadFeed")}
          </a>
          <button onClick={() => setShowForm(!showForm)}
            className="bg-terracotta text-white px-4 py-2 rounded-lg text-sm font-sans hover:bg-terracotta-dark transition-colors">
            {showForm ? t("admin.cancel") : t("admin.newArticle")}
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 mb-6 space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-brown mb-1 font-sans">{t("admin.type")}</label>
              <select value={form.itemType} onChange={(e) => setForm({ ...form, itemType: e.target.value })}
                className="w-full border border-cream-dark rounded-lg px-3 py-2 font-sans bg-white text-sm">
                <option value="socks">{t("admin.socks")}</option>
                <option value="baby_clothes">{t("admin.babyClothes")}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-brown mb-1 font-sans">{t("admin.size")}</label>
              <input type="text" required value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })}
                className="w-full border border-cream-dark rounded-lg px-3 py-2 font-sans text-sm" placeholder="z.B. 40" />
            </div>
            <div>
              <label className="block text-sm text-brown mb-1 font-sans">{t("admin.priceEur")}</label>
              <input type="number" step="0.01" required value={form.priceCents} onChange={(e) => setForm({ ...form, priceCents: e.target.value })}
                className="w-full border border-cream-dark rounded-lg px-3 py-2 font-sans text-sm" placeholder="24.90" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-brown mb-1 font-sans">{t("admin.title_field")}</label>
            <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full border border-cream-dark rounded-lg px-3 py-2 font-sans text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-brown mb-1 font-sans">{t("admin.color")}</label>
              <input type="text" required value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })}
                className="w-full border border-cream-dark rounded-lg px-3 py-2 font-sans text-sm" />
            </div>
            <div>
              <label className="block text-sm text-brown mb-1 font-sans">{t("admin.woolType")}</label>
              <input type="text" required value={form.woolType} onChange={(e) => setForm({ ...form, woolType: e.target.value })}
                className="w-full border border-cream-dark rounded-lg px-3 py-2 font-sans text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-brown mb-1 font-sans">{t("admin.descriptionSeo")}</label>
            <textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border border-cream-dark rounded-lg px-3 py-2 font-sans text-sm resize-none" />
          </div>
          <div>
            <label className="block text-sm text-brown mb-1 font-sans">{t("admin.photo")}</label>
            <input type="file" accept="image/jpeg,image/png,image/webp" required onChange={(e) => setPhoto(e.target.files[0])} className="w-full text-sm font-sans" />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" disabled={saving}
            className="bg-brown text-white px-6 py-2 rounded-lg text-sm font-sans hover:bg-brown-light transition-colors disabled:opacity-50">
            {saving ? t("admin.saving") : t("admin.createArticle")}
          </button>
        </form>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-sans">
            <thead>
              <tr className="border-b border-cream-dark bg-cream/50">
                <th className="text-left p-3 text-brown font-semibold">{t("admin.type")}</th>
                <th className="text-left p-3 text-brown font-semibold">{t("admin.title_field")}</th>
                <th className="text-left p-3 text-brown font-semibold">{t("admin.size")}</th>
                <th className="text-left p-3 text-brown font-semibold">{t("admin.color")}</th>
                <th className="text-left p-3 text-brown font-semibold">{t("admin.woolType")}</th>
                <th className="text-left p-3 text-brown font-semibold">{t("admin.price")}</th>
                <th className="text-left p-3 text-brown font-semibold">{t("admin.status")}</th>
                <th className="text-left p-3 text-brown font-semibold">{t("admin.created")}</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {articles.map((a) => (
                <tr key={a.id} className="border-b border-cream-dark last:border-0 hover:bg-cream/30">
                  <td className="p-3 text-warm-gray">{a.item_type === "socks" ? t("admin.socks") : t("admin.baby")}</td>
                  <td className="p-3 text-brown font-medium">{a.title}</td>
                  <td className="p-3 text-warm-gray">{a.size}</td>
                  <td className="p-3 text-warm-gray">{a.color}</td>
                  <td className="p-3 text-warm-gray">{a.wool_type}</td>
                  <td className="p-3 text-brown">{formatPrice(a.price_cents)}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[a.status]}`}>{statusLabel(a.status)}</span>
                  </td>
                  <td className="p-3 text-warm-gray text-xs">{formatDate(a.created_at)}</td>
                  <td className="p-3">
                    {a.status === "available" && (
                      <button onClick={() => handleDelete(a.id)} className="text-red-500 hover:text-red-700 text-xs">{t("admin.remove")}</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {articles.length === 0 && <p className="text-center py-8 text-warm-gray">{t("admin.noArticles")}</p>}
      </div>
    </div>
  );
}
