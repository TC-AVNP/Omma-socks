import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { useLanguage } from "../../context/LanguageContext";

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full text-left p-6 flex items-center justify-between gap-4">
        <h3 className="font-semibold text-brown">{question}</h3>
        <svg className={`w-5 h-5 text-terracotta flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && <div className="px-6 pb-6 -mt-2"><p className="text-warm-gray leading-relaxed whitespace-pre-wrap">{answer}</p></div>}
    </div>
  );
}

export default function QAPage() {
  const { t, lang } = useLanguage();
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    api.getContent("qa", lang).then((blocks) => {
      setFaqs(blocks.sort((a, b) => a.sort_order - b.sort_order));
    }).catch(() => {});
  }, [lang]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brown mb-2">{t("qa.title")}</h1>
      <p className="text-warm-gray mb-8">{t("qa.subtitle")}</p>
      <div className="space-y-3">
        {faqs.map((faq) => (
          <FAQItem key={faq.id} question={faq.title} answer={faq.body} />
        ))}
        {faqs.length === 0 && <p className="text-center py-8 text-warm-gray">{t("common.loading")}</p>}
      </div>
    </div>
  );
}
