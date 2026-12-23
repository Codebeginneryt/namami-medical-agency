import { apiPath, backendFetchHeaders, getApiBaseUrl } from "@/lib/api-base";

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message || "Request failed");
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

async function parseBody(res) {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return { error: text };
  }
}

export async function apiFetch(path, options = {}) {
  const { method = "GET", body, headers = {}, formData } = options;
  const url = path.startsWith("http") ? path : apiPath(path);

  const init = {
    method,
    credentials: "include",
    headers: {
      ...backendFetchHeaders(),
      ...headers,
    },
  };

  if (formData) {
    init.body = formData;
    // Let the browser set multipart boundary — do not force Content-Type
    delete init.headers["Content-Type"];
  } else if (body !== undefined) {
    init.headers["Content-Type"] = "application/json";
    init.body = typeof body === "string" ? body : JSON.stringify(body);
  }

  const res = await fetch(url, init);
  const data = await parseBody(res);

  if (!res.ok) {
    const message =
      (data && (data.error || data.message)) ||
      res.statusText ||
      "Request failed";
    throw new ApiError(res.status, message, data?.details);
  }

  return data;
}

export const authApi = {
  login: (email, password) =>
    apiFetch("/api/auth/login", { method: "POST", body: { email, password } }),
  logout: () => apiFetch("/api/auth/logout", { method: "POST", body: {} }),
  me: () => apiFetch("/api/auth/me"),
  forgotPassword: (email) =>
    apiFetch("/api/auth/forgot-password", { method: "POST", body: { email } }),
  resetPassword: (token, password) =>
    apiFetch("/api/auth/reset-password", {
      method: "POST",
      body: { token, password },
    }),
  changePassword: (currentPassword, newPassword) =>
    apiFetch("/api/auth/change-password", {
      method: "POST",
      body: { currentPassword, newPassword },
    }),
};

export const adminApi = {
  dashboard: () => apiFetch("/api/admin/dashboard"),
  products: (query = {}) => {
    const qs = new URLSearchParams();
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
    });
    const s = qs.toString();
    return apiFetch(`/api/admin/products${s ? `?${s}` : ""}`);
  },
  product: (id) => apiFetch(`/api/admin/products/${id}`),
  createProduct: (body) =>
    apiFetch("/api/admin/products", { method: "POST", body }),
  updateProduct: (id, body) =>
    apiFetch(`/api/admin/products/${id}`, { method: "PUT", body }),
  deleteProduct: (id) =>
    apiFetch(`/api/admin/products/${id}`, { method: "DELETE" }),
  patchStock: (id, body) =>
    apiFetch(`/api/admin/products/${id}/stock`, { method: "PATCH", body }),
  patchPrice: (id, body) =>
    apiFetch(`/api/admin/products/${id}/price`, { method: "PATCH", body }),
  patchStatus: (id, body) =>
    apiFetch(`/api/admin/products/${id}/status`, { method: "PATCH", body }),
  upload: (file) => {
    const fd = new FormData();
    fd.append("image", file);
    return apiFetch("/api/admin/upload", { method: "POST", formData: fd });
  },
  categories: () => apiFetch("/api/admin/categories"),
  createCategory: (body) =>
    apiFetch("/api/admin/categories", { method: "POST", body }),
  updateCategory: (id, body) =>
    apiFetch(`/api/admin/categories/${id}`, { method: "PUT", body }),
  deleteCategory: (id) =>
    apiFetch(`/api/admin/categories/${id}`, { method: "DELETE" }),
  stockHistory: (query = {}) => {
    const qs = new URLSearchParams();
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
    });
    const s = qs.toString();
    return apiFetch(`/api/admin/stock-history${s ? `?${s}` : ""}`);
  },
  activityLogs: (query = {}) => {
    const qs = new URLSearchParams();
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
    });
    const s = qs.toString();
    return apiFetch(`/api/admin/activity-logs${s ? `?${s}` : ""}`);
  },
  itemList: (query = {}) => {
    const qs = new URLSearchParams();
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
    });
    const s = qs.toString();
    return apiFetch(`/api/admin/item-list${s ? `?${s}` : ""}`);
  },
  itemListItem: (id) => apiFetch(`/api/admin/item-list/${id}`),
  createItemListItem: (body) =>
    apiFetch("/api/admin/item-list", { method: "POST", body }),
  updateItemListItem: (id, body) =>
    apiFetch(`/api/admin/item-list/${id}`, { method: "PUT", body }),
  deleteItemListItem: (id) =>
    apiFetch(`/api/admin/item-list/${id}`, { method: "DELETE" }),
  bulkUpsertItemList: (items) =>
    apiFetch("/api/admin/item-list/bulk", { method: "POST", body: { items } }),
};

export const publicApi = {
  products: (query = {}) => {
    const qs = new URLSearchParams();
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
    });
    const s = qs.toString();
    return apiFetch(`/api/products${s ? `?${s}` : ""}`);
  },
  featured: (limit = 12) => apiFetch(`/api/products/featured?limit=${limit}`),
  product: (id) => apiFetch(`/api/products/${encodeURIComponent(id)}`),
  categories: () => apiFetch("/api/categories"),
  catalog: () => apiFetch("/api/remote-catalog"),
};

export { getApiBaseUrl };
