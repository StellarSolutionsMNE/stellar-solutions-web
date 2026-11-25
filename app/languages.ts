export const languages = ["me", "en", "de", "tr", "ru"] as const
export type Language = (typeof languages)[number]

export function isLanguage(value: string): value is Language {
  return languages.some((lang) => lang === value)
}
