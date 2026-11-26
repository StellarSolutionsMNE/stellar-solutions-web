import type { MetadataRoute } from "next"
import { languages } from "./languages"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://stellarsolutionsmne.me"
  const pages = ["", "/about", "/services", "/contact", "/work"]

  return languages.flatMap((lang) =>
    pages.map((page) => ({
      url: `${baseUrl}/${lang}${page}`,
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : 0.7,
    })),
  )
}
