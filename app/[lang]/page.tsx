"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, Code, Users, Shield, Cloud, Palette, ChevronLeft, ChevronRight, Star } from "lucide-react"
import Header from "@/app/components/Header"
import Footer from "@/app/components/Footer"
import { useLanguage } from "@/app/contexts/LanguageContext"
import Image from "next/image"
import ParticleBackground from "@/app/components/ParticleBackground"

export default function Home() {
  const { t, language } = useLanguage()
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const services = [
    {
      icon: Code,
      title: t("services.software.title"),
      description: t("services.software.desc"),
    },
    {
      icon: Users,
      title: t("services.consulting.title"),
      description: t("services.consulting.desc"),
    },
    {
      icon: Cloud,
      title: t("services.cloud.title"),
      description: t("services.cloud.desc"),
    },
    {
      icon: Shield,
      title: t("services.security.title"),
      description: t("services.security.desc"),
    },
    {
      icon: Palette,
      title: t("services.design.title"),
      description: t("services.design.desc"),
    },
  ]

  const testimonials = [
    {
      name: "Elmaz Feratović",
      company: "Lunar DOO",
      text: "Stellar Solutions je transformisao naše poslovanje svojim inovativnim softverskim rješenjima. Izuzetan kvalitet i podrška.",
      rating: 5,
    },
    {
      name: "Mirko Kalezić",
      company: "AI coding DOO",
      text: "Professional team with deep technical expertise. They delivered our project on time and exceeded expectations.",
      rating: 5,
    },
    {
      name: "Petar Raičević",
      company: "Crveni Krst Berane",
      text: "Great services. They helped us improve our visibility.",
      rating: 5,
    },
    {
      name: "Mitar Mijatović",
      company: "Mitrotech DOO",
      text: "Outstanding IT services. They helped us modernize our infrastructure and improve efficiency.",
      rating: 5,
    },
  ]

  const clients = [
    { name: "AI Coding", logo: "/logos/ai-coding.png", url: "https://www.companywall.me/firma/ai-coding-doo/MME6b6wR" },
    { name: "Lunar", logo: "/logos/lunar.png", url: "https://www.domapay.me/" },
    { name: "Ametras", logo: "/logos/ametras.png", url: "https://www.ametras.com/ametras-itec/startseite.html" },
    { name: "Mitrotech", logo: "/logos/mitro-tech.png", url: "https://mitrotech.me" },
    { name: "Crveni krst Crne Gore", logo: "/logos/Crveni-krst.png", url: "https://ckcg.me/" },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue-50 dark:from-slate-950 to-indigo-100 dark:to-indigo-950 py-20 lg:py-32">
          {/* Particles */}
          <ParticleBackground />

          {/* Glow */}
          <div className="absolute z-0 top-0 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />

          <div className="absolute z-0 bottom-0 right-1/4 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl" />

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-slate-100 mb-6 [&:lang(en)]:text-balance">
                {t("hero.tagline")}
              </h1>

              <p className="text-xl text-gray-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto [&:lang(en)]:text-balance">
                {t("hero.subtitle")}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={`/${language}/contact`}
                  className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
                >
                  {t("hero.cta.contact")}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>

                <Link
                  href={`/${language}/work`}
                  className="inline-flex items-center px-8 py-3 border border-gray-300 dark:border-slate-500 text-base font-medium rounded-lg text-gray-700 dark:text-slate-200 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors duration-200"
                >
                  {t("hero.cta.work")}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-[1px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
                {t("services.title")}
              </h2>
              <p className="text-xl text-gray-600 dark:text-slate-300 max-w-3xl mx-auto">{t("services.subtitle")}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-slate-700"
                >
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950 rounded-lg flex items-center justify-center mb-6">
                    <service.icon className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-4">{service.title}</h3>
                  <p className="text-gray-600 dark:text-slate-300 mb-6">{service.description}</p>
                  <Link
                    href={`/${language}/services`}
                    className="inline-flex items-center text-blue-600 dark:text-blue-300 hover:text-blue-700 dark:hover:text-blue-200 font-medium"
                  >
                    {t("services.learn.more")}
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials */}
        <section className="py-20 bg-gray-50 dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">
                {t("services.coments")}
              </h2>
            </div>
            <div className="relative max-w-4xl mx-auto">
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8 md:p-12">
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-xl text-gray-700 dark:text-slate-200 text-center mb-8">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>
                <div className="text-center">
                  <div className="font-semibold text-gray-900 dark:text-slate-100">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-gray-600 dark:text-slate-300">{testimonials[currentTestimonial].company}</div>
                </div>
              </div>
              <button
                aria-label={t("testimonials.previous")}
                onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white dark:bg-slate-900 rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
              >
                <ChevronLeft className="w-6 h-6 text-gray-600 dark:text-slate-300" />
              </button>
              <button
                aria-label={t("testimonials.next")}
                onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white dark:bg-slate-900 rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
              >
                <ChevronRight className="w-6 h-6 text-gray-600 dark:text-slate-300" />
              </button>
            </div>
          </div>
        </section>

        {/* Client Logos */}
        <section className="py-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur-[1px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">{t("services.companies")}</h2>
            </div>
            <div className="grid grid-cols-2 items-center gap-8 md:grid-cols-5">
              {clients.map((client) => {
                const cardClass =
                  "flex flex-col items-center justify-center gap-2 rounded-lg bg-gray-100 p-3 text-center"

                const content = (
                  <>
                    <Image
                      src={client.logo}
                      alt=""
                      width={120}
                      height={40}
                      className="max-h-10 w-auto object-contain opacity-60 dark:opacity-100"
                    />
                    <span className="font-semibold text-gray-600">{client.name}</span>
                  </>
                )

                return client.url ? (
                  <a
                    key={client.name}
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${cardClass} hover:underline focus-visible:ring-2 focus-visible:ring-blue-600`}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={client.name} className={cardClass}>
                    {content}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
