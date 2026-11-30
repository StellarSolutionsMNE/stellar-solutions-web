"use client"

import { MapPin, Clock, Users, Heart, Trophy, Coffee } from "lucide-react"
import Header from "@/app/components/Header"
import Footer from "@/app/components/Footer"
import { useLanguage } from "@/app/contexts/LanguageContext"

export default function Careers() {
  const { t } = useLanguage()

  const openPositions = [
    {
      title: "Senior Full Stack Developer",
      location: "Podgorica, Montenegro",
      type: "Full-time",
      description: "We are looking for an experienced full stack developer to join our growing team.",
      requirements: [
        "5+ years of experience in web development",
        "Proficiency in React, Node.js, and TypeScript",
        "Experience with cloud platforms (AWS, Azure)",
        "Strong problem-solving skills",
      ],
    },
    {
      title: "UI/UX Designer",
      location: "Podgorica, Montenegro",
      type: "Full-time",
      description: "Join our design team to create beautiful and intuitive user experiences.",
      requirements: [
        "3+ years of UI/UX design experience",
        "Proficiency in Figma, Adobe Creative Suite",
        "Understanding of user-centered design principles",
        "Portfolio demonstrating design skills",
      ],
    },
    {
      title: "DevOps Engineer",
      location: "Podgorica, Montenegro",
      type: "Full-time",
      description: "Help us build and maintain scalable infrastructure and deployment pipelines.",
      requirements: [
        "4+ years of DevOps experience",
        "Experience with Docker, Kubernetes",
        "Knowledge of CI/CD pipelines",
        "Cloud platform expertise",
      ],
    },
    {
      title: "Junior Software Developer",
      location: "Podgorica, Montenegro",
      type: "Full-time",
      description: "Perfect opportunity for a recent graduate to start their career in software development.",
      requirements: [
        "Computer Science degree or equivalent",
        "Basic knowledge of programming languages",
        "Eagerness to learn and grow",
        "Good communication skills",
      ],
    },
  ]

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance and wellness programs",
    },
    {
      icon: Trophy,
      title: "Professional Growth",
      description: "Continuous learning opportunities and career development",
    },
    {
      icon: Coffee,
      title: "Work-Life Balance",
      description: "Flexible working hours and remote work options",
    },
    {
      icon: Users,
      title: "Great Team",
      description: "Collaborative environment with talented professionals",
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 dark:from-slate-950 to-indigo-100 dark:to-indigo-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-slate-100 mb-6">Join Our Team</h1>
            <p className="text-xl text-gray-600 dark:text-slate-300 max-w-3xl mx-auto">
              Be part of a dynamic team that's shaping the future of technology in Montenegro. We're always looking for
              talented individuals who share our passion for innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-4">Why Work With Us</h2>
            <p className="text-xl text-gray-600 dark:text-slate-300">We believe in creating an environment where our team can thrive</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-950 rounded-full flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-blue-600 dark:text-blue-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-4">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-slate-300">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-gray-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-4">Open Positions</h2>
            <p className="text-xl text-gray-600 dark:text-slate-300">Explore our current job opportunities</p>
          </div>
          <div className="space-y-8">
            {openPositions.map((position, index) => (
              <div key={index} className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-2">{position.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-slate-300">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {position.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {position.type}
                      </div>
                    </div>
                  </div>
                  <button className="mt-4 lg:mt-0 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                    Apply Now
                  </button>
                </div>
                <p className="text-gray-600 dark:text-slate-300 mb-6">{position.description}</p>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-slate-100 mb-3">Requirements:</h4>
                  <ul className="space-y-2">
                    {position.requirements.map((requirement, reqIndex) => (
                      <li key={reqIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-600 dark:text-slate-300">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-4">Application Process</h2>
            <p className="text-xl text-gray-600 dark:text-slate-300">Our simple and transparent hiring process</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Apply", description: "Submit your application and resume" },
              { step: "02", title: "Review", description: "We review your application and experience" },
              { step: "03", title: "Interview", description: "Technical and cultural fit interviews" },
              { step: "04", title: "Welcome", description: "Join our team and start your journey" },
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
