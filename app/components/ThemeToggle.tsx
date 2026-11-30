"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useLanguage } from "../contexts/LanguageContext"

const labels = {
  me: { dark: "Uključi tamnu temu", light: "Uključi svijetlu temu" },
  en: { dark: "Switch to dark theme", light: "Switch to light theme" },
  de: { dark: "Dunkles Design aktivieren", light: "Helles Design aktivieren" },
  ru: { dark: "Включить тёмную тему", light: "Включить светлую тему" },
  tr: { dark: "Koyu temaya geç", light: "Açık temaya geç" },
}

export default function ThemeToggle() {
  const { language } = useLanguage()
  const { setTheme } = useTheme()
  const label = labels[language]

  return (
    <button
      type="button"
      onClick={() => setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-slate-200 dark:hover:bg-slate-700"
    >
      <Moon aria-hidden="true" className="h-5 w-5 dark:hidden" />
      <Sun aria-hidden="true" className="hidden h-5 w-5 dark:block" />
      <span className="sr-only"><span className="dark:hidden">{label.dark}</span><span className="hidden dark:inline">{label.light}</span></span>
    </button>
  )
}
