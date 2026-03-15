import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { useLanguage } from "../../context/LanguageContext";

export default function AdminReviews() {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ authorName: "", rating: 5, text: "" });
  const [photo, setPhoto] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => { api.adminGetReviews().then(setReviews).catch(console.error); };
  useEffect(load, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("authorName", form.authorName);
    formData.append("rating", form.rating);
    formData.append("text", form.text);
    if (photo) formData.append("photo", photo);
    await api.adminAddReview(formData);
    setForm({ authorName: "", rating: 5, text: "" });
    setPhoto(null);
    setShowForm(false);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm(t("admin.removeReviewConfirm"))) return;
    await api.adminDeleteReview(id);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-brown">{t("admin.googleReviews")}</h2>
        <button onClick={() => setShowForm(!showForm)}
          className="bg-terracotta text-white px-4 py-2 rounded-lg text-sm font-sans hover:bg-terracotta-dark transition-colors">
          {showForm ? t("admin.cancel") : t("admin.addReview")}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="bg-white rounded-xl shadow-sm p-6 mb-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-brown mb-1 font-sans">{t("admin.name")}</label>
              <input type="text" required value={form.authorName} onChange={(e) => setForm({ ...form, authorName: e.target.value })}
                className="w-full border border-cream-dark rounded-lg px-3 py-2 font-sans text-sm" />
            </div>
            <div>
              <label className="block text-sm text-brown mb-1 font-sans">{t("admin.rating")}</label>
              <select value={form.rating} onChange={(e) => setForm({ ...form, rating: parseInt(e.target.value) })}
                className="w-full border border-cream-dark rounded-lg px-3 py-2 font-sans text-sm bg-white">
                {[5, 4, 3, 2, 1].map((r) => (<option key={r} value={r}>{"★".repeat(r)}{"☆".repeat(5 - r)} ({r})</option>))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-brown mb-1 font-sans">{t("admin.text")}</label>
            <textarea required rows={3} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })}
              className="w-full border border-cream-dark rounded-lg px-3 py-2 font-sans text-sm resize-none" />
          </div>
          <div>
            <label className="block text-sm text-brown mb-1 font-sans">{t("admin.photo")}</label>
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setPhoto(e.target.files[0])} className="text-sm font-sans" />
          </div>
          <button type="submit" className="bg-brown text-white px-6 py-2 rounded-lg text-sm font-sans hover:bg-brown-light transition-colors">
            {t("admin.add")}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {reviews.map((r) => (
          <div key={r.id} className="bg-white rounded-xl shadow-sm p-4 flex justify-between items-start">
            <div className="flex gap-3">
              {r.photo_filename ? (
                <img src={`/uploads/${r.photo_filename}`} alt={r.author_name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-sage-light flex items-center justify-center text-white font-bold font-sans text-sm flex-shrink-0">
                  {r.author_name.charAt(0)}
                </div>
              )}
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-brown text-sm">{r.author_name}</span>
                  <span className="text-gold text-sm">{"★".repeat(r.rating)}</span>
                </div>
                <p className="text-warm-gray text-sm mt-1">{r.text}</p>
              </div>
            </div>
            <button onClick={() => handleDelete(r.id)} className="text-red-400 hover:text-red-600 text-xs flex-shrink-0 ml-4 font-sans">
              {t("admin.removeReview")}
            </button>
          </div>
        ))}
        {reviews.length === 0 && <p className="text-center py-8 text-warm-gray">{t("admin.noReviews")}</p>}
      </div>
    </div>
  );
}
