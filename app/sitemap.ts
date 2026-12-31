import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";

// Required by `output: "export"`: build this file once, at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }];
}
