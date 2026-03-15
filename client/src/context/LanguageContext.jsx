import { createContext, useContext, useState, useCallback } from "react";
import { de } from "../i18n/de";
import { en } from "../i18n/en";

const translations = { de, en };
const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("oma-lang") || "de";
    } catch {
      return "de";
    }
  });

  const switchLanguage = useCallback((newLang) => {
    setLang(newLang);
    try {
      localStorage.setItem("oma-lang", newLang);
    } catch {}
  }, []);

  const t = useCallback(
    (key, replacements) => {
      const keys = key.split(".");
      let value = translations[lang];
      for (const k of keys) {
        value = value?.[k];
      }
      if (value === undefined) {
        // Fallback to German
        value = translations.de;
        for (const k of keys) {
          value = value?.[k];
        }
      }
      if (typeof value !== "string") return key;
      if (replacements) {
        return Object.entries(replacements).reduce(
          (str, [k, v]) => str.replace(new RegExp(`\\{${k}\\}`, "g"), v),
          value
        );
      }
      return value;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, switchLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
