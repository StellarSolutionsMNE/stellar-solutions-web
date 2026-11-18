import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "./contexts/LanguageContext"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Stellar Solutions - Empowering Your Digital Future",
  description:
    "Leading IT company in Montenegro specializing in software development, IT consulting, and digital transformation services.",
  keywords: "IT consulting, software development, digital transformation, Montenegro, technology solutions",
  authors: [{ name: "Stellar Solutions" }],
  openGraph: {
    title: "Stellar Solutions - Empowering Your Digital Future",
    description:
      "Leading IT company in Montenegro specializing in software development, IT consulting, and digital transformation services.",
    type: "website",
    locale: "en_US",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
