"use client"

import { Users, Target, Award, TrendingUp } from "lucide-react"
import Header from "@/app/components/Header"
import Footer from "@/app/components/Footer"
import { useLanguage } from "@/app/contexts/LanguageContext"
import GalaxyBackground from "@/app/components/GalaxyBackground"

export default function About() {
  const { t } = useLanguage()

  const stats = [
    { icon: Award, label: t("about.why.experience"), value: "5+" },
    { icon: TrendingUp, label: t("about.why.projects"), value: "20+" },
    { icon: Users, label: t("about.why.clients"), value: "500+" },
  ]

  const team = [
    {
      name: "Vladan Babić",
      role: "CEO",
      image: "/me.png",
      bio: t("about.team.ceo"),
    },
    {
      name: "Luka Bulatović",
      role: "BDM",
      image: "/BDM.png",
      bio: t("about.team.cto"),
    },
  ]

  const values = [
    {
      title: t("about.values.innovation"),
      description: t("about.values.innovation.desc"),
    },
    {
      title: t("about.values.quality"),
      description: t("about.values.quality.desc"),
    },
    {
      title: t("about.values.collaboration"),
      description: t("about.values.collaboration.desc"),
    },
    {
      title: t("about.values.integrity"),
      description: t("about.values.integrity.desc"),
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <GalaxyBackground />
        <div className="absolute inset-0 bg-black/20 z-[1]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{t("about.title")}</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">{t("about.description")}</p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-6">{t("about.mission")}</h2>
              <p className="text-lg text-gray-600 dark:text-slate-300 mb-6">{t("about.mission.text")}</p>
              <p className="text-lg text-gray-600 dark:text-slate-300">{t("about.mission.text2")}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 dark:from-slate-950 to-indigo-100 dark:to-indigo-950 rounded-xl p-8">
              <Target className="w-16 h-16 text-blue-600 dark:text-blue-300 mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-4">{t("about.vision")}</h3>
              <p className="text-gray-600 dark:text-slate-300">{t("about.vision.text")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-4">{t("about.why.title")}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-lg">
                  <stat.icon className="w-12 h-12 text-blue-600 dark:text-blue-300 mx-auto mb-4" />
                  <div className="text-4xl font-bold text-gray-900 dark:text-slate-100 mb-2">{stat.value}</div>
                  <div className="text-gray-600 dark:text-slate-300">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-4">{t("about.values")}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 dark:bg-blue-950 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 dark:text-blue-300 font-bold text-xl">{value.title[0]}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-4">{value.title}</h3>
                <p className="text-gray-600 dark:text-slate-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-4">{t("about.team")}</h2>

            <p className="text-xl text-gray-600 dark:text-slate-300">{t("about.team.meet")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-slate-900 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-72 bg-white dark:bg-slate-900 overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Bio on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/95 via-gray-900/75 to-gray-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6">
                      <p className="text-white text-sm leading-relaxed">{member.bio}</p>
                    </div>
                  </div>
                </div>

                {/* Name + Role always visible */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-2">{member.name}</h3>

                  <p className="text-blue-600 dark:text-blue-300 font-medium">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
