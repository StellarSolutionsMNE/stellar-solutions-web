import type { Metadata } from "next"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return {
    title: "Contact Us",

    description:
      "Contact Stellar Solutions in Podgorica, Montenegro for software development, Java, Spring Boot, ERP systems and IT consulting.",

    alternates: {
      canonical: `/${lang}/contact`,
    },
  }
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
