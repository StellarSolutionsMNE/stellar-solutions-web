"use client"

import { Code, Users, Cloud, Shield, Palette, Database, ArrowRight } from "lucide-react"
import Header from "@/app/components/Header"
import Footer from "@/app/components/Footer"
import { useLanguage } from "@/app/contexts/LanguageContext"

export default function Services() {
  const { t } = useLanguage()

  const services = [
    {
      icon: Code,
      title: t("services.software.title"),
      description: t("services.software.desc"),
      features: [
        t("services.software.features.one"),
        t("services.software.features.two"),
        t("services.software.features.three"),
        t("services.software.features.four"),
        t("services.software.features.five")
      ]
    },
    {
      icon: Users,
      title: t("services.consulting.title"),
      description: t("services.consulting.desc"),
      features: [
        t("services.consulting.features.one"),
        t("services.consulting.features.two"),
        t("services.consulting.features.three"),
        t("services.consulting.features.four"),
        t("services.consulting.features.five")
      ],
    },
    {
      icon: Cloud,
      title: t("services.cloud.title"),
      description: t("services.cloud.desc"),
      features: [
        t("services.cloud.features.one"),
        t("services.cloud.features.two"),
        t("services.cloud.features.three"),
        t("services.cloud.features.four"),
        t("services.cloud.features.five")
      ],
    },
    {
      icon: Shield,
      title: t("services.security.title"),
      description: t("services.security.desc"),
      features: [
        t("services.security.features.one"),
        t("services.security.features.two"),
        t("services.security.features.three"),
        t("services.security.features.four"),
        t("services.security.features.five")
      ],
    },
    {
      icon: Palette,
      title: t("services.design.title"),
      description: t("services.design.desc"),
      features: [
        t("services.design.features.one"),
        t("services.design.features.two"),
        t("services.design.features.three"),
        t("services.design.features.four"),
        t("services.design.features.five")
      ],
    },
    {
      icon: Database,
      title: t("services.data.title"),
      description: t("services.data.desc"),
      features: [
        t("services.data.features.one"),
        t("services.data.features.two"),
        t("services.data.features.three"),
        t("services.data.features.four"),
        t("services.data.features.five")
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 dark:from-slate-950 to-indigo-100 dark:to-indigo-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-slate-100 mb-6">{t("services.title")}</h1>
            <p className="text-xl text-gray-600 dark:text-slate-300 max-w-3xl mx-auto">{t("services.subtitle")}</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950 rounded-lg flex items-center justify-center mr-4">
                      <service.icon className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 dark:text-slate-300 mb-6">{service.description}</p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        <span className="text-gray-700 dark:text-slate-200">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="inline-flex items-center text-blue-600 dark:text-blue-300 hover:text-blue-700 dark:hover:text-blue-200 font-medium">
                    {t("services.learn.more")}
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-4">{t("services.process")}</h2>
            <p className="text-xl text-gray-600 dark:text-slate-300">{t("services.process.desc")}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {step: "01", title: t("services.process.discovery"),   description: t("services.process.discovery.desc")},
              {step: "02", title: t("services.process.planning"),    description: t("services.process.planning.desc")},
              {step: "03", title: t("services.process.development"), description: t("services.process.development.desc")},
              {step: "04", title: t("services.process.delivery"),    description: t("services.process.delivery.desc")},
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {phase.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-4">{phase.title}</h3>
                <p className="text-gray-600 dark:text-slate-300">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
