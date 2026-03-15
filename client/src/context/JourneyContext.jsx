import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";

const JourneyContext = createContext();

export function JourneyProvider({ children }) {
  const location = useLocation();
  const [journey, setJourney] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      source: params.get("utm_source") || document.referrer || "direct",
      pages: [],
      viewedArticles: [],
    };
  });

  useEffect(() => {
    setJourney((prev) => ({
      ...prev,
      pages: [...prev.pages, { path: location.pathname, time: new Date().toISOString() }],
    }));
  }, [location.pathname]);

  const trackArticleView = useCallback((articleId, title) => {
    setJourney((prev) => ({
      ...prev,
      viewedArticles: [
        ...prev.viewedArticles.filter((a) => a.id !== articleId),
        { id: articleId, title, time: new Date().toISOString() },
      ],
    }));
  }, []);

  return (
    <JourneyContext.Provider value={{ journey, trackArticleView }}>
      {children}
    </JourneyContext.Provider>
  );
}

export function useJourney() {
  return useContext(JourneyContext);
}
