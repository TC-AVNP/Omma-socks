import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useLanguage } from "../../context/LanguageContext";
import { api } from "../../lib/api";
import { formatPrice, COUNTRIES } from "../../lib/formatters";

export default function CheckoutForm() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const [form, setForm] = useState({
    customerName: "", customerEmail: "", customerPhone: "",
    shippingStreet: "", shippingCity: "", shippingPostalCode: "",
    shippingCountry: "DE", giftFor: "", isGift: false, paymentMethod: "bank_transfer",
  });
  const [shippingFee, setShippingFee] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => { if (items.length === 0 && !redirecting) navigate("/cart"); }, [items.length, navigate, redirecting]);

  useEffect(() => {
    if (form.shippingCountry) {
      api.calculateShipping(form.shippingCountry).then((data) => setShippingFee(data.fee_cents)).catch(() => setShippingFee(null));
    }
  }, [form.shippingCountry]);

  const updateField = (field, value) => { setForm((prev) => ({ ...prev, [field]: value })); setError(""); };
  const grandTotal = total + (shippingFee || 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const orderData = {
        items: items.map((item) =>
          item.isCustom
            ? { isCustom: true, title: item.title, priceCents: item.priceCents, customWoolType: item.customWoolType, customSize: item.customSize, customColor: item.customColor, photoFilename: item.photoFilename }
            : { articleId: item.articleId, title: item.title }
        ),
        customerName: form.customerName, customerEmail: form.customerEmail,
        customerPhone: form.customerPhone || undefined,
        shippingStreet: form.shippingStreet, shippingCity: form.shippingCity,
        shippingPostalCode: form.shippingPostalCode, shippingCountry: form.shippingCountry,
        giftFor: form.isGift ? form.giftFor : undefined, paymentMethod: form.paymentMethod,
      };
      const result = await api.createOrder(orderData);

      if (form.paymentMethod === "credit_card") {
        // Create Stripe Checkout Session and redirect
        const session = await api.createCheckoutSession(result.orderNumber);
        setRedirecting(true);
        clearCart();
        window.location.href = session.url;
        return;
      }

      clearCart();
      navigate(`/checkout/success?order=${result.orderNumber}&method=${form.paymentMethod}&total=${result.total}`);
    } catch (err) {
      if (err.errorCodes) {
        setError(err.errorCodes.map((code) => t(code)).join(" "));
      } else if (err.errorCode) {
        const msg = t(err.errorCode);
        setError(err.title ? msg.replace("{title}", err.title) : msg);
      } else {
        setError(err.message);
      }
    } finally { setSubmitting(false); }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link to="/cart" className="text-terracotta no-underline text-sm hover:underline">{t("checkout.backToCart")}</Link>
      <h1 className="text-3xl font-bold text-brown mt-4 mb-8">{t("checkout.title")}</h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Personal info */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-brown mb-4">{t("checkout.personalInfo")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm text-brown mb-1 font-sans">{t("checkout.name")} <span className="text-terracotta">*</span></label>
              <input type="text" required value={form.customerName} onChange={(e) => updateField("customerName", e.target.value)}
                className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
            </div>
            <div>
              <label className="block text-sm text-brown mb-1 font-sans">{t("checkout.email")} <span className="text-terracotta">*</span></label>
              <input type="email" required value={form.customerEmail} onChange={(e) => updateField("customerEmail", e.target.value)}
                className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
            </div>
            <div>
              <label className="block text-sm text-brown mb-1 font-sans">{t("checkout.phone")} <span className="text-warm-gray text-xs">{t("checkout.optional")}</span></label>
              <input type="tel" value={form.customerPhone} onChange={(e) => updateField("customerPhone", e.target.value)}
                className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
            </div>
          </div>
        </section>

        {/* Shipping address */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-brown mb-4">{t("checkout.shippingAddress")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm text-brown mb-1 font-sans">{t("checkout.street")} <span className="text-terracotta">*</span></label>
              <input type="text" required value={form.shippingStreet} onChange={(e) => updateField("shippingStreet", e.target.value)}
                placeholder={t("checkout.streetPlaceholder")}
                className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
            </div>
            <div>
              <label className="block text-sm text-brown mb-1 font-sans">{t("checkout.postalCode")} <span className="text-terracotta">*</span></label>
              <input type="text" required value={form.shippingPostalCode} onChange={(e) => updateField("shippingPostalCode", e.target.value)}
                className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
            </div>
            <div>
              <label className="block text-sm text-brown mb-1 font-sans">{t("checkout.city")} <span className="text-terracotta">*</span></label>
              <input type="text" required value={form.shippingCity} onChange={(e) => updateField("shippingCity", e.target.value)}
                className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-brown mb-1 font-sans">{t("checkout.country")} <span className="text-terracotta">*</span></label>
              <select required value={form.shippingCountry} onChange={(e) => updateField("shippingCountry", e.target.value)}
                className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans bg-white">
                {COUNTRIES.map((c) => (<option key={c.code} value={c.code}>{c.name}</option>))}
              </select>
            </div>
          </div>
          <p className="text-xs text-warm-gray mt-3">{t("checkout.addressNote")}</p>
        </section>

        {/* Gift */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.isGift} onChange={(e) => updateField("isGift", e.target.checked)} className="w-5 h-5 accent-terracotta" />
            <span className="text-brown font-semibold">🎁 {t("checkout.giftOption")}</span>
          </label>
          {form.isGift && (
            <div className="mt-4">
              <label className="block text-sm text-brown mb-1 font-sans">{t("checkout.giftFor")}</label>
              <input type="text" value={form.giftFor} onChange={(e) => updateField("giftFor", e.target.value)}
                placeholder={t("checkout.giftPlaceholder")}
                className="w-full border border-cream-dark rounded-lg px-4 py-2.5 focus:outline-none focus:border-terracotta font-sans" />
            </div>
          )}
        </section>

        {/* Payment */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-brown mb-4">{t("checkout.paymentMethod")}</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-3 rounded-lg border border-cream-dark cursor-pointer hover:border-terracotta transition-colors">
              <input type="radio" name="payment" value="bank_transfer" checked={form.paymentMethod === "bank_transfer"} onChange={(e) => updateField("paymentMethod", e.target.value)} className="accent-terracotta" />
              <div><span className="font-semibold text-brown text-sm">{t("checkout.bankTransfer")}</span><span className="block text-xs text-warm-gray">{t("checkout.bankTransferDesc")}</span></div>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-lg border border-cream-dark cursor-pointer hover:border-terracotta transition-colors">
              <input type="radio" name="payment" value="credit_card" checked={form.paymentMethod === "credit_card"} onChange={(e) => updateField("paymentMethod", e.target.value)} className="accent-terracotta" />
              <div><span className="font-semibold text-brown text-sm">{t("checkout.creditCard")}</span><span className="block text-xs text-warm-gray">{t("checkout.creditCardDesc")}</span></div>
            </label>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-brown mb-4">{t("checkout.summary")}</h2>
          <div className="space-y-2 text-sm font-sans">
            {items.map((item, i) => (
              <div key={i} className="flex justify-between"><span className="text-warm-gray truncate mr-4">{item.title}</span><span className="text-brown font-medium whitespace-nowrap">{formatPrice(item.priceCents)}</span></div>
            ))}
            <div className="border-t border-cream-dark pt-2 flex justify-between">
              <span className="text-warm-gray">{t("checkout.shipping")} ({COUNTRIES.find(c => c.code === form.shippingCountry)?.name})</span>
              <span className="text-brown font-medium">{shippingFee !== null ? formatPrice(shippingFee) : "..."}</span>
            </div>
            <div className="border-t border-cream-dark pt-2 flex justify-between text-lg">
              <span className="font-semibold text-brown">{t("checkout.total")}</span>
              <span className="font-bold text-terracotta">{shippingFee !== null ? formatPrice(grandTotal) : "..."}</span>
            </div>
          </div>
        </section>

        {error && <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">{error}</div>}

        <button type="submit" disabled={submitting}
          className="w-full bg-terracotta text-white py-4 rounded-xl hover:bg-terracotta-dark transition-colors text-lg font-semibold font-sans disabled:opacity-50">
          {submitting ? t("checkout.ordering") : t("checkout.orderNow")}
        </button>

        <p className="text-xs text-warm-gray text-center">
          {t("checkout.agbNote")}{" "}
          <Link to="/agb" className="text-terracotta no-underline hover:underline">{t("checkout.agb")}</Link> {t("checkout.and")}{" "}
          <Link to="/widerruf" className="text-terracotta no-underline hover:underline">{t("checkout.widerruf")}</Link>.
        </p>
      </form>
    </div>
  );
}
