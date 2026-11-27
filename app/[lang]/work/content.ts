import type { Language } from "@/app/languages"

export type CvLocale = "en" | "de" | "sr"

type Project = {
  title: string
  role: string
  body: string
}

type WorkContent = {
  intro: string
  projects: Project[]
  download: Record<CvLocale, string>
}

export const workTitles: Record<Language, string> = {
  me: "Projekti",
  en: "Work",
  de: "Projekte",
  tr: "Projeler",
  ru: "Проекты",
}

export const workContent: Record<Language, WorkContent> = {
  en: {
    intro:
      "Selected Java backend work: enterprise platforms, microservices, integrations and banking systems built with Java, Spring Boot, REST/SOAP and SQL.",
    projects: [
      {
        title: "Enterprise Platform & Microservices",
        role: "Java Software Developer · AMETRAS GmbH",
        body: "Java/Spring Boot backend development on a large enterprise platform combining a monolith with Spring-based services. Contributed to the migration towards microservices, built REST/SOAP integrations, traced defects across service boundaries and implemented features for logistics, warehouse management and point-of-sale workflows, backed by JUnit tests, Maven and Jenkins.",
      },
      {
        title: "Messaging & Data Processing",
        role: "Core Banking Developer · CKB / OTP Group",
        body: "Integrated and tested asynchronous, message-based communication with RabbitMQ, developed and optimized Oracle SQL and PL/SQL for business-critical banking applications, and ran performance and load tests on application and messaging workflows.",
      },
      {
        title: "Backend APIs & Data Handling",
        role: "Junior Mobile Developer · Datalab",
        body: "Built backend functionality with Node.js and Express, designed and tested REST APIs, worked with MongoDB and integrated React Native mobile applications with backend services.",
      },
    ],
    download: {
      en: "Download CV (English)",
      de: "Download CV (German)",
      sr: "Download CV (Serbian)",
    },
  },
  me: {
    intro:
      "Izdvojeni Java backend projekti: enterprise platforme, mikroservisi, integracije i bankarski sistemi razvijeni uz Java, Spring Boot, REST/SOAP i SQL.",
    projects: [
      {
        title: "Enterprise platforma i mikroservisi",
        role: "Java Software Developer · AMETRAS GmbH",
        body: "Razvoj Java/Spring Boot backend funkcionalnosti na velikoj enterprise platformi koja kombinuje monolitnu aplikaciju i Spring servise. Učešće u migraciji ka mikroservisima, REST/SOAP integracije, analiza grešaka kroz granice servisa i implementacija funkcionalnosti za logistiku, upravljanje skladištem i point-of-sale procese, uz JUnit testove, Maven i Jenkins.",
      },
      {
        title: "Messaging i obrada podataka",
        role: "Core Banking Developer · CKB / OTP Group",
        body: "Integracija i testiranje asinhrone komunikacije putem RabbitMQ-a, razvoj i optimizacija Oracle SQL i PL/SQL procedura za poslovno kritične bankarske aplikacije, kao i testiranje performansi i opterećenja aplikacionih i messaging tokova.",
      },
      {
        title: "Backend API-ji i obrada podataka",
        role: "Junior Mobile Developer · Datalab",
        body: "Razvoj backend funkcionalnosti uz Node.js i Express, dizajn i testiranje REST API-ja, rad sa MongoDB bazom i integracija React Native mobilnih aplikacija sa backend servisima.",
      },
    ],
    download: {
      en: "Preuzmi CV (engleski)",
      de: "Preuzmi CV (njemački)",
      sr: "Preuzmi CV (srpski)",
    },
  },
  de: {
    intro:
      "Ausgewählte Java-Backend-Projekte: Enterprise-Plattformen, Microservices, Integrationen und Bankensysteme mit Java, Spring Boot, REST/SOAP und SQL.",
    projects: [
      {
        title: "Enterprise-Plattform & Microservices",
        role: "Java Software Developer · AMETRAS GmbH",
        body: "Java/Spring-Boot-Backend-Entwicklung auf einer großen Enterprise-Plattform aus Monolith und Spring-basierten Services. Mitarbeit an der Migration zu Microservices, REST/SOAP-Integrationen, Fehleranalyse über Servicegrenzen hinweg sowie Umsetzung von Funktionen für Logistik, Lagerverwaltung und Point-of-Sale, abgesichert mit JUnit, Maven und Jenkins.",
      },
      {
        title: "Messaging & Datenverarbeitung",
        role: "Core Banking Developer · CKB / OTP Group",
        body: "Integration und Test asynchroner, nachrichtenbasierter Kommunikation mit RabbitMQ, Entwicklung und Optimierung von Oracle SQL und PL/SQL für geschäftskritische Bankanwendungen sowie Performance- und Lasttests von Anwendungs- und Messaging-Workflows.",
      },
      {
        title: "Backend-APIs & Datenverarbeitung",
        role: "Junior Mobile Developer · Datalab",
        body: "Entwicklung von Backend-Funktionen mit Node.js und Express, Design und Test von REST-APIs, Arbeit mit MongoDB und Anbindung von React-Native-Apps an Backend-Services.",
      },
    ],
    download: {
      en: "Lebenslauf herunterladen (Englisch)",
      de: "Lebenslauf herunterladen (Deutsch)",
      sr: "Lebenslauf herunterladen (Serbisch)",
    },
  },
  tr: {
    intro:
      "Seçilmiş Java backend çalışmaları: Java, Spring Boot, REST/SOAP ve SQL ile geliştirilen kurumsal platformlar, mikroservisler, entegrasyonlar ve bankacılık sistemleri.",
    projects: [
      {
        title: "Kurumsal Platform ve Mikroservisler",
        role: "Java Software Developer · AMETRAS GmbH",
        body: "Monolitik uygulama ile Spring tabanlı servisleri birleştiren büyük bir kurumsal platformda Java/Spring Boot backend geliştirme. Mikroservislere geçişe katkı, REST/SOAP entegrasyonları, servisler arası hata analizi ve lojistik, depo yönetimi ve satış noktası süreçleri için özellik geliştirme; JUnit, Maven ve Jenkins ile.",
      },
      {
        title: "Mesajlaşma ve Veri İşleme",
        role: "Core Banking Developer · CKB / OTP Group",
        body: "RabbitMQ ile asenkron, mesaj tabanlı iletişimin entegrasyonu ve testi, kritik bankacılık uygulamaları için Oracle SQL ve PL/SQL geliştirme ve optimizasyonu, uygulama ve mesajlaşma akışlarında performans ve yük testleri.",
      },
      {
        title: "Backend API'leri ve Veri Yönetimi",
        role: "Junior Mobile Developer · Datalab",
        body: "Node.js ve Express ile backend geliştirme, REST API tasarımı ve testi, MongoDB ile çalışma ve React Native mobil uygulamalarının backend servislerine entegrasyonu.",
      },
    ],
    download: {
      en: "CV'yi indir (İngilizce)",
      de: "CV'yi indir (Almanca)",
      sr: "CV'yi indir (Sırpça)",
    },
  },
  ru: {
    intro:
      "Избранные проекты Java-бэкенда: корпоративные платформы, микросервисы, интеграции и банковские системы на Java, Spring Boot, REST/SOAP и SQL.",
    projects: [
      {
        title: "Корпоративная платформа и микросервисы",
        role: "Java Software Developer · AMETRAS GmbH",
        body: "Разработка бэкенда на Java/Spring Boot для крупной корпоративной платформы, объединяющей монолит и сервисы на Spring. Участие в миграции на микросервисы, REST/SOAP-интеграции, анализ дефектов на границах сервисов и реализация функций для логистики, управления складом и точек продаж с использованием JUnit, Maven и Jenkins.",
      },
      {
        title: "Обмен сообщениями и обработка данных",
        role: "Core Banking Developer · CKB / OTP Group",
        body: "Интеграция и тестирование асинхронного обмена сообщениями через RabbitMQ, разработка и оптимизация Oracle SQL и PL/SQL для критически важных банковских приложений, нагрузочное тестирование приложений и потоков сообщений.",
      },
      {
        title: "Backend API и работа с данными",
        role: "Junior Mobile Developer · Datalab",
        body: "Разработка бэкенда на Node.js и Express, проектирование и тестирование REST API, работа с MongoDB и интеграция мобильных приложений React Native с бэкенд-сервисами.",
      },
    ],
    download: {
      en: "Скачать CV (английский)",
      de: "Скачать CV (немецкий)",
      sr: "Скачать CV (сербский)",
    },
  },
}
