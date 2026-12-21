import { products } from "@/data/products";
import { siteConfig } from "@/data/site";

export default function sitemap() {
  const base = siteConfig.url;
  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/catalog",
    "/contact",
    "/terms",
    "/privacy",
  ].map(
    (path) => ({
      url: `${base}${path || "/"}`,
      lastModified: new Date(),
      changeFrequency: path === "/catalog" || path === "/products" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.8,
    })
  );

  const productRoutes = products.map((p) => ({
    url: `${base}/products/${p.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes];
}
