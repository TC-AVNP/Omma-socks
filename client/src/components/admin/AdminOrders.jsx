import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { formatPrice, formatDate } from "../../lib/formatters";
import { useLanguage } from "../../context/LanguageContext";

export default function AdminOrders() {
  const { t } = useLanguage();
  const [orders, setOrders] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [filter, setFilter] = useState("");
  const [shipDate, setShipDate] = useState("");

  const STATUS_COLORS = {
    pending: "bg-yellow-100 text-yellow-800", paid: "bg-blue-100 text-blue-800",
    shipped: "bg-green-100 text-green-800", cancelled: "bg-red-100 text-red-800",
  };

  const statusLabel = (s) => {
    if (s === "paid") return t("admin.statusPaidShipping");
    return t(`admin.status${s.charAt(0).toUpperCase() + s.slice(1)}`);
  };

  const loadOrders = () => { api.adminGetOrders(filter || undefined).then(setOrders).catch(console.error); };
  useEffect(loadOrders, [filter]);

  const viewDetail = async (id) => {
    if (expandedId === id) { setExpandedId(null); setDetail(null); return; }
    const data = await api.adminGetOrder(id);
    setDetail(data);
    setExpandedId(id);
  };

  const updateStatus = async (id, status, shippedDate) => {
    await api.adminUpdateOrderStatus(id, { status, shippedDate });
    loadOrders();
    if (expandedId === id) { const data = await api.adminGetOrder(id); setDetail(data); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-brown">{t("admin.orders")}</h2>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}
          className="border border-cream-dark rounded-lg px-3 py-2 text-sm font-sans bg-white">
          <option value="">{t("admin.all")}</option>
          <option value="pending">{t("admin.statusPending")}</option>
          <option value="paid">{t("admin.statusPaid")}</option>
          <option value="shipped">{t("admin.statusShipped")}</option>
          <option value="cancelled">{t("admin.statusCancelled")}</option>
        </select>
      </div>

      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <button onClick={() => viewDetail(order.id)}
              className="w-full text-left p-4 flex items-center justify-between hover:bg-cream/30 transition-colors">
              <div className="flex items-center gap-4 flex-wrap">
                <span className="font-mono text-brown font-semibold text-sm">{order.order_number}</span>
                <span className="text-warm-gray text-sm">{order.customer_name}</span>
                <span className="text-brown font-medium text-sm font-sans">{formatPrice(order.total_cents)}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[order.status]}`}>{statusLabel(order.status)}</span>
              </div>
              <span className="text-warm-gray text-xs">{formatDate(order.created_at)}</span>
            </button>

            {expandedId === order.id && detail && (
              <div className="border-t border-cream-dark p-4 bg-cream/20 space-y-4">
                <div className="grid md:grid-cols-2 gap-4 text-sm font-sans">
                  <div>
                    <h4 className="font-semibold text-brown mb-2">{t("admin.customerData")}</h4>
                    <p className="text-warm-gray">{detail.customer_name}</p>
                    <p className="text-warm-gray">{detail.customer_email}</p>
                    {detail.customer_phone && <p className="text-warm-gray">{detail.customer_phone}</p>}
                  </div>
                  <div>
                    <h4 className="font-semibold text-brown mb-2">{t("admin.shippingAddress")}</h4>
                    <p className="text-warm-gray">{detail.shipping_street}</p>
                    <p className="text-warm-gray">{detail.shipping_postal_code} {detail.shipping_city}</p>
                    <p className="text-warm-gray">{detail.shipping_country}</p>
                  </div>
                </div>

                {detail.gift_for && (
                  <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg text-sm">
                    🎁 {t("admin.giftFor")}: <strong>{detail.gift_for}</strong>
                  </div>
                )}

                <div className="text-sm font-sans">
                  <h4 className="font-semibold text-brown mb-2">{t("admin.items")}</h4>
                  {detail.items?.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 py-2 text-warm-gray">
                      {item.photo_filename ? (
                        <img src={`/uploads/${item.photo_filename}`} alt={item.title} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-cream-dark flex items-center justify-center flex-shrink-0 text-xl">🧦</div>
                      )}
                      <div className="flex-1 min-w-0">
                        <span className="text-brown font-medium">{item.title}{item.is_custom ? ` (${t("admin.customMade")})` : ""}</span>
                        <div className="text-xs text-warm-gray mt-0.5">
                          {item.is_custom ? (
                            <>{item.custom_size && `${t("admin.size")}: ${item.custom_size}`}{item.custom_color && ` · ${t("admin.color")}: ${item.custom_color}`}{item.custom_wool_type && ` · ${t("admin.woolType")}: ${item.custom_wool_type}`}</>
                          ) : (
                            <>{item.size && `${t("admin.size")}: ${item.size}`}{item.color && ` · ${t("admin.color")}: ${item.color}`}{item.wool_type && ` · ${t("admin.woolType")}: ${item.wool_type}`}</>
                          )}
                        </div>
                      </div>
                      <span className="text-brown font-medium flex-shrink-0">{formatPrice(item.price_cents)}</span>
                    </div>
                  ))}
                  <div className="border-t border-cream-dark mt-2 pt-2 flex justify-between">
                    <span className="text-warm-gray">{t("admin.shipping")} ({detail.shipping_zone})</span>
                    <span className="text-brown">{formatPrice(detail.shipping_fee_cents)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-brown">
                    <span>{t("admin.total")}</span>
                    <span>{formatPrice(detail.total_cents)}</span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 text-sm font-sans">
                  <div>
                    <span className="text-warm-gray">{t("admin.paymentMethod")}: </span>
                    <span className="text-brown">{detail.payment_method === "bank_transfer" ? t("admin.bankTransfer") : t("admin.creditCard")}</span>
                  </div>
                  {detail.transaction_date && (
                    <div><span className="text-warm-gray">{t("admin.paidOn")}: </span><span className="text-brown">{formatDate(detail.transaction_date)}</span></div>
                  )}
                  {detail.shipping_due_by && (
                    <div>
                      <span className="text-warm-gray">{t("admin.shipBy")}: </span>
                      <span className="text-brown font-semibold">{formatDate(detail.shipping_due_by)}</span>
                      {detail.has_custom_items ? ` (${t("admin.customMade")})` : ""}
                    </div>
                  )}
                  {detail.shipped_date && (
                    <div><span className="text-warm-gray">{t("admin.shippedOn")}: </span><span className="text-brown">{formatDate(detail.shipped_date)}</span></div>
                  )}
                </div>

                <div className="flex gap-2 flex-wrap pt-2">
                  {detail.status === "pending" && (
                    <button onClick={() => updateStatus(detail.id, "paid")}
                      className="bg-blue-500 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-600 transition-colors">
                      {t("admin.confirmPayment")}
                    </button>
                  )}
                  {detail.status === "paid" && (
                    <div className="flex items-center gap-2">
                      <input type="date" value={shipDate} onChange={(e) => setShipDate(e.target.value)}
                        className="border border-cream-dark rounded-lg px-3 py-1.5 text-sm font-sans" />
                      <button onClick={() => updateStatus(detail.id, "shipped", shipDate || undefined)}
                        className="bg-green-500 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-green-600 transition-colors">
                        {t("admin.markShipped")}
                      </button>
                    </div>
                  )}
                  {(detail.status === "pending" || detail.status === "paid") && (
                    <button onClick={() => updateStatus(detail.id, "cancelled")}
                      className="bg-red-100 text-red-700 px-4 py-1.5 rounded-lg text-sm hover:bg-red-200 transition-colors">
                      {t("admin.cancelOrder")}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
        {orders.length === 0 && <p className="text-center py-8 text-warm-gray">{t("admin.noOrders")}</p>}
      </div>
    </div>
  );
}
