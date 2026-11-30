import { Download } from "lucide-react"
import { notFound } from "next/navigation"
import Header from "@/app/components/Header"
import Footer from "@/app/components/Footer"
import { isLanguage } from "@/app/languages"
import { workContent, workTitles } from "./content"

type WorkPageProps = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: WorkPageProps) {
  const { lang } = await params
  if (!isLanguage(lang)) notFound()
  return {
    title: workTitles[lang],
    description: workContent[lang].intro,
    alternates: { canonical: `/${lang}/work` },
  }
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { lang } = await params
  if (!isLanguage(lang)) notFound()
  const copy = workContent[lang]

  return (
    <>
      <Header />
      <main className="bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100">
        <header className="bg-gradient-to-br from-blue-50 dark:from-slate-950 to-indigo-100 dark:to-indigo-950">
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{workTitles[lang]}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-700 dark:text-slate-200">{copy.intro}</p>
          </div>
        </header>
        <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
          <div className="divide-y divide-gray-200 dark:divide-slate-700">
            {copy.projects.map((project) => (
              <article key={project.title} className="grid gap-3 py-7 md:grid-cols-5 md:gap-8">
                <div className="md:col-span-2">
                  <h2 className="text-2xl font-bold">{project.title}</h2>
                  <p className="mt-2 font-medium text-blue-800 dark:text-blue-300">{project.role}</p>
                </div>
                <p className="leading-relaxed text-gray-700 dark:text-slate-200 md:col-span-3">{project.body}</p>
              </article>
            ))}
          </div>
          <section
            id="cv"
            aria-labelledby="cv-heading"
            className="mt-8 scroll-mt-20 rounded-xl bg-blue-50 dark:bg-blue-950 p-6 sm:p-8"
          >
            <h2 id="cv-heading" className="text-2xl font-bold">
              Vladan Babić · CV
            </h2>
            <div className="w-full mt-5 grid grid-cols-1 auto-rows-fr gap-3 md:grid-cols-3">
              {(["en", "de", "sr"] as const).map((locale) => (
                <a
                  key={locale}
                  href={`/cv/vladan-babic-${locale}.pdf`}
                  download
                  hrefLang={locale}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-3 text-center font-medium text-white hover:bg-blue-800"
                >
                  <Download aria-hidden="true" size={18} />
                  {copy.download[locale]}
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
