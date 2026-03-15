import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { formatDate } from "../../lib/formatters";
import { useLanguage } from "../../context/LanguageContext";

export default function AdminContacts() {
  const { t } = useLanguage();
  const [contacts, setContacts] = useState([]);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => { api.adminGetContacts().then(setContacts).catch(console.error); }, []);

  const markReplied = async (id) => {
    await api.adminMarkReplied(id);
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, replied: 1 } : c)));
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-brown mb-6">{t("admin.contactRequests")}</h2>
      <div className="space-y-3">
        {contacts.map((c) => (
          <div key={c.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <button onClick={() => setExpandedId(expandedId === c.id ? null : c.id)}
              className="w-full text-left p-4 flex items-center justify-between hover:bg-cream/30 transition-colors">
              <div className="flex items-center gap-3">
                {!c.replied && <span className="w-2 h-2 rounded-full bg-terracotta flex-shrink-0" />}
                <span className="text-brown font-medium text-sm">{c.name}</span>
                <span className="text-warm-gray text-sm">{c.subject || t("admin.noSubject")}</span>
              </div>
              <span className="text-warm-gray text-xs">{formatDate(c.created_at)}</span>
            </button>
            {expandedId === c.id && (
              <div className="border-t border-cream-dark p-4 bg-cream/20 space-y-3 text-sm">
                <div className="font-sans">
                  <span className="text-warm-gray">{t("admin.from")}: </span>
                  <a href={`mailto:${c.email}`} className="text-terracotta no-underline hover:underline">{c.email}</a>
                </div>
                <p className="text-brown leading-relaxed whitespace-pre-wrap">{c.message}</p>
                {c.journey_data && (
                  <details className="text-xs text-warm-gray">
                    <summary className="cursor-pointer hover:text-brown">{t("admin.showJourney")}</summary>
                    <pre className="mt-2 bg-cream p-3 rounded-lg overflow-x-auto font-mono">
                      {JSON.stringify(JSON.parse(c.journey_data), null, 2)}
                    </pre>
                  </details>
                )}
                {!c.replied && (
                  <button onClick={() => markReplied(c.id)}
                    className="bg-sage text-white px-4 py-1.5 rounded-lg text-sm hover:bg-sage/80 transition-colors font-sans">
                    {t("admin.markReplied")}
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
        {contacts.length === 0 && <p className="text-center py-8 text-warm-gray">{t("admin.noContacts")}</p>}
      </div>
    </div>
  );
}
