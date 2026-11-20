import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us",

  description:
    "Contact Stellar Solutions in Podgorica, Montenegro for software development, Java, Spring Boot, ERP systems and IT consulting.",

  alternates: {
    canonical: "/contact",
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
