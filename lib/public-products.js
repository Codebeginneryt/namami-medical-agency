/**
 * Public catalogue helpers — prefer backend API, fall back to static `data/products.js`.
 */
import {
  products as staticProducts,
  getProductById as getStaticProductById,
  getFeaturedProducts as getStaticFeatured,
  getCategories as getStaticCategories,
  galleryGroups as staticGalleryGroups,
} from "@/data/products";
import { backendFetchHeaders, getBackendOrigin } from "@/lib/api-base";

const API_URL = getBackendOrigin();

const FETCH_TIMEOUT_MS = 8000;
const BUILD_FETCH_TIMEOUT_MS = 2000;
const GALLERY_ID_RE = /^(products-|new-products-|details-)/;

function apiUrl(path) {
  return `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function isProductionBuild() {
  return (
    process.env.NEXT_PHASE === "phase-production-build" ||
    process.env.npm_lifecycle_event === "build"
  );
}

function isLocalApiHost(baseUrl) {
  try {
    const { hostname } = new URL(baseUrl);
    return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
  } catch {
    return true;
  }
}

/** During `next build`, never block on a local backend that isn't running. */
function shouldSkipRemoteApi() {
  return isProductionBuild() && isLocalApiHost(API_URL);
}

function deriveBadge(id) {
  if (typeof id === "string" && id.startsWith("new-products")) return "New";
  return undefined;
}

/** Normalize backend public product → frontend ProductCard shape. */
export function normalizeApiProduct(p) {
  if (!p) return null;
  const id = p.sku && GALLERY_ID_RE.test(p.sku) ? p.sku : p.id;
  const image = p.image || p.imageUrl || "";
  const composition = p.composition || "";
  return {
    id,
    dbId: p.id,
    sku: p.sku || id,
    name: p.name,
    category: typeof p.category === "string" ? p.category : p.category?.name || "",
    composition,
    type: p.type || p.productType || "other",
    featured: Boolean(p.featured ?? p.isFeatured),
    badge: deriveBadge(id) || p.badge,
    slug: id,
    image,
    thumb: p.thumb || image,
    description:
      p.description ||
      `${p.name} — ${composition}. Available at Namami Medical Agency, Palwal.`,
    source: "api",
  };
}

function isPublicCatalogProduct(p) {
  const sku = String(p.sku || "");
  if (sku.startsWith("SAMPLE-")) return false;
  return true;
}

async function fetchJson(path, { timeout } = {}) {
  const waitMs =
    timeout ?? (isProductionBuild() ? BUILD_FETCH_TIMEOUT_MS : FETCH_TIMEOUT_MS);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), waitMs);

  try {
    const res = await fetch(apiUrl(path), {
      signal: controller.signal,
      headers: backendFetchHeaders(),
      // One caching mode only (do not mix with cache: "no-store")
      next: { revalidate: 30 },
    });
    if (!res.ok) {
      throw new Error(`API ${res.status} for ${path}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function buildGalleryGroups(list) {
  return [
    {
      key: "stock",
      title: "Stocked Medicines",
      blurb: "Tablets, syrups, injections and topical medicines from leading brands.",
      products: list.filter((p) => String(p.id).startsWith("products-")),
    },
    {
      key: "new",
      title: "New Arrivals",
      blurb: "Fresh launches — devices, supplements and wellness essentials.",
      products: list.filter((p) => String(p.id).startsWith("new-products-")),
    },
    {
      key: "schemes",
      title: "Schemes & Offers",
      blurb: "Current trade schemes and promotional offers for retailers.",
      products: list.filter((p) => String(p.id).startsWith("details-")),
    },
  ];
}

function staticCatalog() {
  return {
    products: staticProducts,
    categories: getStaticCategories(),
    galleryGroups: staticGalleryGroups,
    source: "static",
  };
}

let catalogPromise = null;

/**
 * Full gallery list for landing + /products.
 * Falls back to static data if API is down, slow, skipped in build, or empty.
 */
export async function getProductCatalog() {
  if (shouldSkipRemoteApi()) {
    return staticCatalog();
  }

  if (!catalogPromise) {
    catalogPromise = (async () => {
      try {
        const data = await fetchJson("/api/products?limit=100&sort=name_asc");
        const items = (data.items || [])
          .map(normalizeApiProduct)
          .filter(Boolean)
          .filter(isPublicCatalogProduct);

        if (!items.length) {
          throw new Error("API returned no products");
        }

        return {
          products: items,
          categories: [...new Set(items.map((p) => p.category).filter(Boolean))].sort(),
          galleryGroups: buildGalleryGroups(items),
          source: "api",
        };
      } catch (err) {
        if (process.env.NODE_ENV === "development") {
          console.warn("[public-products] API fallback → static:", err?.message || err);
        }
        return staticCatalog();
      }
    })();
  }

  return catalogPromise;
}

export async function getFeaturedCatalog(limit = 12) {
  if (shouldSkipRemoteApi()) {
    return { products: getStaticFeatured(limit), source: "static" };
  }

  try {
    const data = await fetchJson(`/api/products/featured?limit=${limit}`);
    const items = (data.items || [])
      .map(normalizeApiProduct)
      .filter(Boolean)
      .filter(isPublicCatalogProduct);
    if (!items.length) throw new Error("empty featured");
    return { products: items.slice(0, limit), source: "api" };
  } catch {
    return { products: getStaticFeatured(limit), source: "static" };
  }
}

function pickProductPayload(data) {
  if (!data || typeof data !== "object") return null;
  if (data.product) return data.product;
  if (data.data?.product) return data.data.product;
  if (data.data && (data.data.name || data.data.sku)) return data.data;
  if (data.name || data.sku || data.image || data.imageUrl) return data;
  return null;
}

function matchProductId(product, id) {
  if (!product || !id) return false;
  const key = String(id);
  return (
    String(product.id) === key ||
    String(product.slug || "") === key ||
    String(product.sku || "") === key ||
    String(product.dbId || "") === key
  );
}

/**
 * Single product by frontend id / sku / db id.
 * Tries API detail → catalog list → static gallery.
 */
export async function getProductByIdWithFallback(id) {
  if (!id) return null;
  const key = decodeURIComponent(String(id)).trim();

  if (!shouldSkipRemoteApi()) {
    try {
      const data = await fetchJson(`/api/products/${encodeURIComponent(key)}`);
      const product = normalizeApiProduct(pickProductPayload(data));
      if (product) return { product, source: "api" };
    } catch (err) {
      if (process.env.NODE_ENV === "development") {
        console.warn("[public-products] detail API fallback:", err?.message || err);
      }
    }

    try {
      const { products, source } = await getProductCatalog();
      const found = products.find((p) => matchProductId(p, key));
      if (found) return { product: found, source };
    } catch {
      // continue to static
    }
  }

  const product = getStaticProductById(key);
  if (!product) return null;
  return { product, source: "static" };
}

/** Related products in the same category (API catalog with static fallback). */
export async function getRelatedProducts(product, limit = 4) {
  if (!product) return [];
  const { products } = await getProductCatalog();
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}

export function absoluteProductImage(product, siteUrl) {
  if (!product?.image) return null;
  if (product.image.startsWith("http://") || product.image.startsWith("https://")) {
    return product.image;
  }
  const base = (siteUrl || "").replace(/\/$/, "");
  return `${base}${product.image.startsWith("/") ? "" : "/"}${product.image}`;
}
