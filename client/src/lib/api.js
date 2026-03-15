const BASE_URL = "/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    credentials: "include",
    headers: {
      ...(options.body && !(options.body instanceof FormData)
        ? { "Content-Type": "application/json" }
        : {}),
      ...options.headers,
    },
    ...options,
    body:
      options.body instanceof FormData
        ? options.body
        : options.body
          ? JSON.stringify(options.body)
          : undefined,
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const err = new Error(data.error || `HTTP ${res.status}`);
    err.errorCode = data.errorCode || null;
    err.errorCodes = data.errorCodes || null;
    err.title = data.title || null;
    throw err;
  }

  return res.json();
}

export const api = {
  // Public
  getArticles: (params) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/articles${qs ? `?${qs}` : ""}`);
  },
  getArticle: (id) => request(`/articles/${id}`),
  getAvailableSizes: (type) => {
    const qs = type ? `?type=${type}` : "";
    return request(`/articles/sizes${qs}`);
  },
  getCustomWoolOptions: () => request("/custom-wool-options"),
  getShippingRates: () => request("/shipping/rates"),
  calculateShipping: (country) => request(`/shipping/calculate?country=${country}`),
  getDeliverableCountries: () => request("/shipping/countries"),
  createOrder: (data) => request("/orders", { method: "POST", body: data }),
  confirmPayment: (orderNumber) =>
    request(`/orders/${orderNumber}/confirm-payment`, { method: "POST" }),
  getOrderStatus: (orderNumber) => request(`/orders/${orderNumber}/status`),
  createCheckoutSession: (orderNumber) =>
    request("/checkout/create-session", { method: "POST", body: { orderNumber } }),
  getCheckoutConfig: () => request("/checkout/config"),
  submitContact: (data) => request("/contact", { method: "POST", body: data }),
  getReviews: () => request("/reviews"),

  // Admin
  adminLogin: (data) => request("/admin/login", { method: "POST", body: data }),
  adminLogout: () => request("/admin/logout", { method: "POST" }),
  adminSession: () => request("/admin/session"),

  adminGetArticles: () => request("/admin/articles"),
  adminCreateArticle: (formData) =>
    request("/admin/articles", { method: "POST", body: formData }),
  adminUpdateArticle: (id, formData) =>
    request(`/admin/articles/${id}`, { method: "PUT", body: formData }),
  adminDeleteArticle: (id) =>
    request(`/admin/articles/${id}`, { method: "DELETE" }),

  adminGetOrders: (status) => {
    const qs = status ? `?status=${status}` : "";
    return request(`/admin/orders${qs}`);
  },
  adminGetOrder: (id) => request(`/admin/orders/${id}`),
  adminUpdateOrderStatus: (id, data) =>
    request(`/admin/orders/${id}/status`, { method: "PUT", body: data }),

  adminGetContacts: () => request("/admin/contacts"),
  adminMarkReplied: (id) =>
    request(`/admin/contacts/${id}/replied`, { method: "PUT" }),

  adminGetReviews: () => request("/admin/reviews"),
  adminAddReview: (formData) => request("/admin/reviews", { method: "POST", body: formData }),
  adminDeleteReview: (id) => request(`/admin/reviews/${id}`, { method: "DELETE" }),

  adminGetWoolOptions: () => request("/admin/wool-options"),
  adminAddWoolOption: (data) =>
    request("/admin/wool-options", { method: "POST", body: data }),
  adminDeleteWoolOption: (id) =>
    request(`/admin/wool-options/${id}`, { method: "DELETE" }),

  // CMS Content
  getContent: (page, locale) => {
    const params = new URLSearchParams();
    if (page) params.set("page", page);
    if (locale) params.set("locale", locale);
    return request(`/content?${params}`);
  },
  adminGetContent: (page) => {
    const qs = page ? `?page=${page}` : "";
    return request(`/admin/content${qs}`);
  },
  adminUpdateContent: (id, formData) =>
    request(`/admin/content/${id}`, { method: "PUT", body: formData }),
  adminCreateContent: (data) =>
    request("/admin/content", { method: "POST", body: data }),
  adminDeleteContent: (id) =>
    request(`/admin/content/${id}`, { method: "DELETE" }),
};
