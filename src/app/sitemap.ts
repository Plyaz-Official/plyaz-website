import type {MetadataRoute} from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/how-it-works", "/partners"].map(path => ({url: new URL(path, "https://plyaz.net").href}));
}
