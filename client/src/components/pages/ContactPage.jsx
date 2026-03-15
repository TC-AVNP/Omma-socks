import { useState } from "react";
import { api } from "../../lib/api";
import { useJourney } from "../../context/JourneyContext";
import { useLanguage } from "../../context/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();
  const { journey } = useJourney();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      await api.submitContact({
        ...form,
        journeyData: {
          source: journey.source,
          pages: journey.pages.map((p) => p.path),
          viewedArticles: journey.viewedArticles.map((a) => a.title),
        },
      });
      setSent(true);
    } catch (err) { setError(err.message); } finally { setSending(false); }
  };

  if (sent) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 mx-auto mb-6 bg-sage/10 rounded-full flex items-center justify-center"><span className="text-4xl">✉️</span></div>
        <h1 className="text-2xl font-bold text-brown mb-3">{t("contact.sentTitle")}</h1>
        <p className="text-warm-gray">{t("contact.sentText")}</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brown mb-2">{t("contact.title")}</h1>
      <p className="text-warm-gray mb-8">{t("contact.subtitle")}</p>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-brown mb-1 font-sans">{t("contact.name")} <span className="text-terracotta">*</span></label>
            <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
          </div>
          <div>
            <label className="block text-sm text-brown mb-1 font-sans">{t("contact.email")} <span className="text-terracotta">*</span></label>
            <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
          </div>
        </div>
        <div>
          <label className="block text-sm text-brown mb-1 font-sans">{t("contact.subject")}</label>
          <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
        </div>
        <div>
          <label className="block text-sm text-brown mb-1 font-sans">{t("contact.message")} <span className="text-terracotta">*</span></label>
          <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans resize-none" />
        </div>
        {error && <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-sm">{error}</div>}
        <button type="submit" disabled={sending}
          className="w-full bg-terracotta text-white py-3 rounded-lg hover:bg-terracotta-dark transition-colors font-sans disabled:opacity-50">
          {sending ? t("contact.sending") : t("contact.send")}
        </button>
      </form>

      <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
        <h2 className="font-semibold text-brown mb-3">{t("contact.directTitle")}</h2>
        <p className="text-warm-gray text-sm">
          {t("contact.email")}: <a href="mailto:info@omas-strickwaren.de" className="text-terracotta no-underline hover:underline">info@omas-strickwaren.de</a>
        </p>
      </div>
    </div>
  );
}
