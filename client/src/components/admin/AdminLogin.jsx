import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

export default function AdminLogin() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(username, password);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-brown mb-6 text-center">{t("admin.login")}</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-brown mb-1 font-sans">{t("admin.username")}</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
          </div>
          <div>
            <label className="block text-sm text-brown mb-1 font-sans">{t("admin.password")}</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" className="w-full bg-brown text-white py-2.5 rounded-lg hover:bg-brown-light transition-colors font-sans">
            {t("admin.loginButton")}
          </button>
        </form>
      </div>
    </div>
  );
}
