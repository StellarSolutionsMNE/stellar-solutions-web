"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import type { Language } from "../languages"
import { ChevronDown } from "lucide-react"
import { useLanguage } from "../contexts/LanguageContext"

const languages = [
  { code: "me", name: "Crnogorski", flag: "https://flagcdn.com/me.svg" },
  { code: "en", name: "English", flag: "https://flagcdn.com/gb.svg" },
  { code: "tr", name: "Türkçe", flag: "https://flagcdn.com/tr.svg" },
  { code: "ru", name: "Русский", flag: "https://flagcdn.com/ru.svg" },
  { code: "de", name: "Deutsch", flag: "https://flagcdn.com/de.svg" },
] as const

export default function LanguageDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const { language } = useLanguage()
  const router = useRouter()
  const dropdownRef = useRef<HTMLDivElement>(null)

  const currentLanguage = languages.find((lang) => lang.code === language) || languages[0]

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleLanguageSelect = (langCode: Language) => {
    const url = new URL(window.location.href)
    const segments = url.pathname.split("/")
    segments[1] = langCode
    router.push(segments.join("/") + url.search + url.hash, { scroll: false })
    setIsOpen(false)
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-500 bg-white dark:bg-slate-900 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors duration-200"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <img src={currentLanguage.flag} alt={currentLanguage.name} width={20} height={14} className="rounded-sm" />
        <span className="text-sm font-medium text-gray-700 dark:text-slate-200">
          {currentLanguage.code.toUpperCase()}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-gray-500 dark:text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 py-1 z-50">
          {languages
            .filter((lang) => lang.code !== "ru" && lang.code !== "tr")
            .map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageSelect(lang.code)}
                className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors duration-200 ${
                  language === lang.code
                    ? "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300"
                    : "text-gray-700 dark:text-slate-200"
                }`}
              >
                <img src={lang.flag} alt={lang.name} width={20} height={14} className="rounded-sm" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{lang.name}</span>
                  <span className="text-xs text-gray-500 dark:text-slate-400 uppercase">{lang.code}</span>
                </div>
                {language === lang.code && <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full" />}
              </button>
            ))}
        </div>
      )}
    </div>
  )
}
