/*
 * /sitemap.xml — every page search engines should know about. Legal pages are added from
 * src/sections/legal/pages/ automatically. The thanks page stays out (it is not for search results).
 * Adding a page? Add its address to `pages` below (the launch check reports pages that are missing).
 */
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { legalPages } from "@/sections/legal/pages";

const pages = ["/", "/waitlist"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...pages, ...legalPages.map((page) => `/legal/${page.slug}`)];
  return paths.map((p) => ({ url: p === "/" ? siteUrl : `${siteUrl}${p}` }));
}
