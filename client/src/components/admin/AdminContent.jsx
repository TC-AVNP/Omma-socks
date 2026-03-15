import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { useLanguage } from "../../context/LanguageContext";

export default function AdminContent() {
  const { t } = useLanguage();
  const [blocks, setBlocks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", body: "" });
  const [image, setImage] = useState(null);
  const [filterPage, setFilterPage] = useState("");
  const [filterLang, setFilterLang] = useState("");
  const [saving, setSaving] = useState(false);

  const PAGE_LABELS = { home: t("admin.homepage"), qa: t("admin.qaPage"), checkout: t("admin.checkoutPage") };

  const load = () => { api.adminGetContent(filterPage || undefined).then(setBlocks).catch(console.error); };
  useEffect(load, [filterPage]);

  const filtered = filterLang ? blocks.filter((b) => b.locale === filterLang) : blocks;

  const startEdit = (block) => {
    setEditingId(block.id);
    setEditForm({ title: block.title || "", body: block.body || "" });
    setImage(null);
  };

  const saveEdit = async (id) => {
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("title", editForm.title);
      formData.append("body", editForm.body);
      if (image) formData.append("image", image);
      await api.adminUpdateContent(id, formData);
      setEditingId(null);
      load();
    } catch (err) { alert(err.message); } finally { setSaving(false); }
  };

  const grouped = {};
  for (const block of filtered) {
    const key = block.block_key;
    if (!grouped[key]) grouped[key] = {};
    grouped[key][block.locale] = block;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-brown">{t("admin.cmsTitle")}</h2>
        <div className="flex gap-2">
          <select value={filterPage} onChange={(e) => setFilterPage(e.target.value)}
            className="border border-cream-dark rounded-lg px-3 py-2 text-sm font-sans bg-white">
            <option value="">{t("admin.allPages")}</option>
            <option value="home">{t("admin.homepage")}</option>
            <option value="qa">{t("admin.qaPage")}</option>
            <option value="checkout">{t("admin.checkoutPage")}</option>
          </select>
          <select value={filterLang} onChange={(e) => setFilterLang(e.target.value)}
            className="border border-cream-dark rounded-lg px-3 py-2 text-sm font-sans bg-white">
            <option value="">{t("admin.allLanguages")}</option>
            <option value="de">{t("admin.german")}</option>
            <option value="en">{t("admin.english")}</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {Object.entries(grouped).map(([key, locales]) => (
          <div key={key} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="bg-cream/50 px-4 py-2 border-b border-cream-dark flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-warm-gray">{key}</span>
                <span className="text-xs bg-cream-dark text-warm-gray px-2 py-0.5 rounded">
                  {PAGE_LABELS[Object.values(locales)[0]?.page] || Object.values(locales)[0]?.page}
                </span>
              </div>
            </div>
            {Object.entries(locales).map(([locale, block]) => (
              <div key={block.id} className="p-4 border-b border-cream-dark last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold font-sans uppercase tracking-wider text-warm-gray">
                    {locale === "de" ? `🇩🇪 ${t("admin.german")}` : `🇬🇧 ${t("admin.english")}`}
                  </span>
                  {editingId !== block.id && (
                    <button onClick={() => startEdit(block)} className="text-terracotta text-xs hover:underline font-sans">
                      {t("admin.edit")}
                    </button>
                  )}
                </div>
                {editingId === block.id ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-brown mb-1 font-sans">{t("admin.titleField")}</label>
                      <input type="text" value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                        className="w-full border border-cream-dark rounded-lg px-3 py-2 text-sm font-sans" />
                    </div>
                    <div>
                      <label className="block text-xs text-brown mb-1 font-sans">{t("admin.bodyField")}</label>
                      <textarea rows={5} value={editForm.body} onChange={(e) => setEditForm({ ...editForm, body: e.target.value })}
                        className="w-full border border-cream-dark rounded-lg px-3 py-2 text-sm font-sans resize-none" />
                    </div>
                    <div>
                      <label className="block text-xs text-brown mb-1 font-sans">
                        {t("admin.imageField")} {block.image_filename && `(${t("admin.imageCurrent")}: ${block.image_filename})`}
                      </label>
                      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setImage(e.target.files[0])} className="text-sm font-sans" />
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => saveEdit(block.id)} disabled={saving}
                        className="bg-brown text-white px-4 py-1.5 rounded-lg text-sm font-sans hover:bg-brown-light transition-colors disabled:opacity-50">
                        {saving ? t("admin.saving") : t("admin.save")}
                      </button>
                      <button onClick={() => setEditingId(null)} className="text-warm-gray text-sm hover:text-brown font-sans">
                        {t("admin.cancel")}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    {block.title && <h3 className="font-semibold text-brown text-sm mb-1">{block.title}</h3>}
                    {block.body && <p className="text-warm-gray text-sm whitespace-pre-wrap line-clamp-3">{block.body}</p>}
                    {block.image_filename && (
                      <div className="mt-2"><img src={`/uploads/${block.image_filename}`} alt="" className="h-16 rounded" /></div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
        {filtered.length === 0 && <p className="text-center py-8 text-warm-gray">{t("admin.noContent")}</p>}
      </div>
    </div>
  );
}
