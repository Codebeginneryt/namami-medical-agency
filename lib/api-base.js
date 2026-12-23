/**
 * Browser → same-origin "" (Next.js rewrites proxy to backend → no CORS)
 * Server  → BACKEND_URL / NEXT_PUBLIC_API_URL (direct)
 */
export function getBackendOrigin() {
  return (
    process.env.BACKEND_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:4000"
  ).replace(/\/$/, "");
}

export function getApiBaseUrl() {
  if (typeof window !== "undefined") {
    // Always same-origin in the browser
    return "";
  }
  return getBackendOrigin();
}

export function apiPath(path) {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${getApiBaseUrl()}${p}`;
}

export function backendFetchHeaders(extra = {}) {
  const origin = getBackendOrigin();
  const headers = { Accept: "application/json", ...extra };
  if (origin.includes("ngrok")) {
    headers["ngrok-skip-browser-warning"] = "true";
  }
  return headers;
}
