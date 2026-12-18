import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/services/", "/gallery/", "/about/", "/contact/", ...services.map((s) => `/services/${s.slug}/`)].map((p) => ({ url: site.url + p }));
}
