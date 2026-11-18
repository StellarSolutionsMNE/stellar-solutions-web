"use client"
import Link from "next/link"
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react"
import { useLanguage } from "../contexts/LanguageContext"

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SS</span>{" "}
              </div>{" "}
              <span className="ml-2 text-xl font-bold">Stellar Solutions</span>
            </div>{" "}
            <p className="text-gray-300 mb-4 max-w-md">{t("footer.description")}</p>{" "}
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                {" "}
                <Linkedin className="w-5 h-5" />{" "}
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                {" "}
                <Twitter className="w-5 h-5" />{" "}
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                {" "}
                <Facebook className="w-5 h-5" />{" "}
              </a>
            </div>{" "}
          </div>{" "}
          {/* Quick Links */}{" "}
          <div>
            {" "}
            <h3 className="text-lg font-semibold mb-4">{t("footer.links")}</h3>
            <ul className="space-y-2">
              {" "}
              <li>
                {" "}
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  {" "}
                  {t("nav.home")}{" "}
                </Link>{" "}
              </li>{" "}
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  {" "}
                  {t("nav.about")}{" "}
                </Link>
              </li>{" "}
              <li>
                {" "}
                <Link href="/services" className="text-gray-300 hover:text-white transition-colors">
                  {" "}
                  {t("nav.services")}{" "}
                </Link>{" "}
              </li>{" "}
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  {" "}
                  {t("nav.contact")}{" "}
                </Link>{" "}
              </li>{" "}
              <li className="hidden">
                <Link href="/careers" className="text-gray-300 hover:text-white transition-colors">
                  {" "}
                  {t("nav.careers")}{" "}
                </Link>{" "}
              </li>{" "}
            </ul>{" "}
          </div>{" "}
          {/* Contact Info */}
          <div>
            {" "}
            <h3 className="text-lg font-semibold mb-4">{t("footer.contact.info")}</h3>{" "}
            <div className="space-y-2">
              {" "}
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-gray-400" />{" "}
                <span className="text-gray-300 text-sm">Podgorica, Montenegro</span>{" "}
              </div>{" "}
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-gray-400" />{" "}
                <span className="text-gray-300 text-sm">+382 67 234 650</span>{" "}
              </div>{" "}
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-gray-400" />{" "}
                <span className="text-gray-300 text-sm">info@stellarsolutionsmne.me</span>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            {" "}
            © {new Date().getFullYear()} Stellar Solutions. {t("footer.rights")}
          </p>
        </div>{" "}
      </div>
    </footer>
  )
}
