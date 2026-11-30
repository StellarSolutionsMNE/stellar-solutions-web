import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "../globals.css"
import { notFound } from "next/navigation"
import { isLanguage, languages } from "../languages"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/app/contexts/LanguageContext"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://stellarsolutionsmne.me"),
  icons: {
    icon: "/favicon.png",
  },

  title: {
    default: "Stellar Solutions | Software Development & IT Consulting",
    template: "%s | Stellar Solutions",
  },

  description:
    "Stellar Solutions is a software development company based in Montenegro, specializing in Java, Spring Boot, custom ERP solutions, web applications and IT consulting.",

  applicationName: "Stellar Solutions",

  keywords: [
    "Stellar Solutions",
    "Stellar Solutions Montenegro",
    "Software Development Montenegro",
    "Java Development",
    "Spring Boot Development",
    "ERP Software Development",
    "Custom Software Solutions",
    "IT Consulting Montenegro",
    "Web Development",
  ],

  authors: [{ name: "Stellar Solutions" }],

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Stellar Solutions",
    title: "Stellar Solutions | Software Development",
    description:
      "Professional software development, Java, Spring Boot, ERP solutions and IT consulting from Montenegro.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Stellar Solutions | Software Development",
    description: "Custom software, ERP solutions and IT consulting.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export const dynamicParams = false

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }))
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isLanguage(lang)) notFound()

  return (
    <html suppressHydrationWarning lang={lang === "me" ? "cnr" : lang}>
      <body className={`${inter.className} dark:bg-slate-950 dark:text-slate-100`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="stellar-theme"
          disableTransitionOnChange
        >
          <LanguageProvider language={lang}>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
