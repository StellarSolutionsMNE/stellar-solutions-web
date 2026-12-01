"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useLanguage } from "../contexts/LanguageContext"
import { workTitles } from "../[lang]/work/content"
import ThemeToggle from "./ThemeToggle"
import LanguageDropdown from "./LanguageDropdown"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t, language } = useLanguage()

  const navigation = [
    { name: t("nav.home"), href: "/" },
    { name: t("nav.about"), href: "/about" },
    { name: t("nav.services"), href: "/services" },
    { name: workTitles[language], href: "/work" },
    { name: t("nav.contact"), href: "/contact" },
    // { name: t("nav.careers"), href: "/careers" },
  ]

  return (
    <header className="bg-white dark:bg-slate-900 shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href={`/${language}`} className="flex items-center">
              <img src="/logos/blue-purple-PNG.png" alt="Stellar Solutions Logo" className="w-12 h-8 rounded-lg" />
              <span className="ml-2 text-xl font-bold text-gray-900 dark:text-slate-100">Stellar Solutions</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href === "/" ? `/${language}` : `/${language}${item.href}`}
                  className="text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Language Dropdown */}
          <div className="hidden lg:flex items-center gap-1">
            <ThemeToggle />
            <LanguageDropdown />
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              aria-label={t(isMenuOpen ? "nav.closeMenu" : "nav.openMenu")}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-200 hover:bg-gray-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white dark:bg-slate-900 border-t dark:border-slate-700">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href === "/" ? `/${language}` : `/${language}${item.href}`}
                  className="text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-200 block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex items-center justify-end gap-1 px-3 py-2">
                <ThemeToggle />
                <LanguageDropdown />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
