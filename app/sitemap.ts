import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://stellarsolutionsmne.me"

  const pages = [
    "",
    "/contact",
    // Dodaj ostale postojeće javne stranice
  ]

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.7,
  }))
}
