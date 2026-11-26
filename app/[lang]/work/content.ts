import type { Language } from "@/app/languages"

export const workTitles = {
  me: "Naš rad",
  en: "Our work",
  de: "Unsere Arbeit",
  tr: "Çalışmalarımız",
  ru: "Наши работы",
} satisfies Record<Language, string>

export const workContent = {
  en: {
    intro:
      "Three examples from Vladan Babić’s work. The first was delivered through Stellar Solutions. The other two come from earlier developer roles.",
    projects: [
      {
        title: "Enterprise application development",
        role: "Java developer · Stellar Solutions engagement",
        body: "Vladan extended an existing enterprise application across its desktop and service layers. He implemented features in Eclipse RCP/SWT and Spring, integrated REST and SOAP services and wrote JUnit regression tests. The team used Maven and Jenkins for builds.",
      },
      {
        title: "Core banking and messaging",
        role: "Core banking developer · Previous employment",
        body: "Retail and business banking workflows depended on Oracle procedures and asynchronous messages. Vladan maintained Oracle Forms, tuned PL/SQL queries and tested RabbitMQ payloads and workflow behaviour under load.",
      },
      {
        title: "Mobile API integration",
        role: "Junior mobile developer · Previous employment",
        body: "A mobile client needed business data from backend services. Vladan implemented REST endpoints in Node.js and Express, connected MongoDB and checked requests in Postman during React Native integration.",
      },
    ],
    download: {
      en: "Download CV · English (PDF)",
      de: "Download CV · German (PDF)",
      sr: "Download CV · Serbian (PDF)",
    },
  },
  me: {
    intro:
      "Tri primjera iz rada Vladana Babića. Prvi je realizovan kroz Stellar Solutions, a druga dva potiču iz prethodnih zaposlenja.",
    projects: [
      {
        title: "Razvoj poslovne aplikacije",
        role: "Java developer · Angažman preko Stellar Solutions",
        body: "Vladan je razvijao nove funkcionalnosti u desktop i servisnom sloju postojeće poslovne aplikacije. Radio je u Eclipse RCP/SWT i Springu, integrisao REST i SOAP servise i pisao JUnit regresione testove. Za izgradnju aplikacije tim je koristio Maven i Jenkins.",
      },
      {
        title: "Bankarski sistem i razmjena poruka",
        role: "Developer bankarskih sistema · Prethodno zaposlenje",
        body: "Procesi za stanovništvo i privredu zavisili su od Oracle procedura i asinhronih poruka. Vladan je održavao Oracle Forms, optimizovao PL/SQL upite i testirao RabbitMQ poruke i ponašanje procesa pod opterećenjem.",
      },
      {
        title: "API za mobilnu aplikaciju",
        role: "Junior mobilni developer · Prethodno zaposlenje",
        body: "Mobilnoj aplikaciji bili su potrebni poslovni podaci sa servera. Vladan je implementirao REST rute u Node.js i Expressu, povezao MongoDB i provjeravao zahtjeve u Postmanu tokom integracije sa React Native aplikacijom.",
      },
    ],
    download: {
      en: "Preuzmi CV · engleski (PDF)",
      de: "Preuzmi CV · njemački (PDF)",
      sr: "Preuzmi CV · srpski (PDF)",
    },
  },
  de: {
    intro:
      "Drei Beispiele aus der Arbeit von Vladan Babić. Das erste Projekt lief über Stellar Solutions, die beiden weiteren stammen aus früheren Anstellungen.",
    projects: [
      {
        title: "Entwicklung einer Unternehmensanwendung",
        role: "Java-Entwickler · Einsatz über Stellar Solutions",
        body: "Vladan erweiterte eine bestehende Unternehmensanwendung in der Desktop- und Serviceschicht. Er entwickelte Funktionen mit Eclipse RCP/SWT und Spring, integrierte REST- und SOAP-Dienste und schrieb Regressionstests mit JUnit. Für die Builds nutzte das Team Maven und Jenkins.",
      },
      {
        title: "Kernbankensystem und Messaging",
        role: "Kernbankenentwickler · Frühere Anstellung",
        body: "Abläufe für Privat- und Firmenkunden nutzten Oracle-Prozeduren und asynchrone Nachrichten. Vladan wartete Oracle-Forms-Anwendungen, optimierte PL/SQL-Abfragen und testete RabbitMQ-Nachrichten und Abläufe unter Last.",
      },
      {
        title: "API-Integration für eine mobile Anwendung",
        role: "Junior Mobile Developer · Frühere Anstellung",
        body: "Eine mobile Anwendung benötigte Geschäftsdaten aus dem Backend. Vladan implementierte REST-Endpunkte mit Node.js und Express, band MongoDB an und prüfte die Aufrufe bei der React-Native-Integration mit Postman.",
      },
    ],
    download: {
      en: "Lebenslauf herunterladen · Englisch (PDF)",
      de: "Lebenslauf herunterladen · Deutsch (PDF)",
      sr: "Lebenslauf herunterladen · Serbisch (PDF)",
    },
  },
  tr: {
    intro:
      "Vladan Babić’in çalışmalarından üç örnek. İlki Stellar Solutions üzerinden yürütüldü. Diğer ikisi önceki iş deneyimlerinden geliyor.",
    projects: [
      {
        title: "Kurumsal uygulama geliştirme",
        role: "Java geliştiricisi · Stellar Solutions üzerinden",
        body: "Vladan, mevcut bir kurumsal uygulamanın masaüstü ve servis katmanlarını geliştirdi. Eclipse RCP/SWT ve Spring ile özellikler ekledi, REST ve SOAP servislerini entegre etti ve JUnit regresyon testleri yazdı. Ekip derleme için Maven ve Jenkins kullandı.",
      },
      {
        title: "Temel bankacılık ve mesajlaşma",
        role: "Temel bankacılık geliştiricisi · Önceki iş deneyimi",
        body: "Bireysel ve kurumsal bankacılık süreçleri Oracle prosedürleri ve asenkron mesajlarla çalışıyordu. Vladan, Oracle Forms uygulamalarını sürdürdü, PL/SQL sorgularını iyileştirdi, RabbitMQ mesajlarını ve süreçlerin yük altındaki davranışını test etti.",
      },
      {
        title: "Mobil API entegrasyonu",
        role: "Junior mobil geliştirici · Önceki iş deneyimi",
        body: "Mobil istemcinin arka uçtaki iş verilerine erişmesi gerekiyordu. Vladan, Node.js ve Express ile REST uçları geliştirdi, MongoDB bağlantısını kurdu ve React Native entegrasyonunda istekleri Postman ile kontrol etti.",
      },
    ],
    download: {
      en: "Özgeçmişi indir · İngilizce (PDF)",
      de: "Özgeçmişi indir · Almanca (PDF)",
      sr: "Özgeçmişi indir · Sırpça (PDF)",
    },
  },
  ru: {
    intro:
      "Три примера из практики Владана Бабича. Первый проект выполнен через Stellar Solutions, два других относятся к предыдущим местам работы.",
    projects: [
      {
        title: "Разработка корпоративного приложения",
        role: "Java-разработчик · Проект через Stellar Solutions",
        body: "Владан расширял настольную и сервисную части корпоративного приложения. Он разрабатывал функции на Eclipse RCP/SWT и Spring, интегрировал REST- и SOAP-сервисы и писал регрессионные тесты JUnit. Для сборки команда использовала Maven и Jenkins.",
      },
      {
        title: "Банковская система и обмен сообщениями",
        role: "Разработчик банковских систем · Предыдущее место работы",
        body: "Процессы для частных и корпоративных клиентов опирались на процедуры Oracle и асинхронные сообщения. Владан сопровождал Oracle Forms, оптимизировал запросы PL/SQL, проверял сообщения RabbitMQ и поведение системы под нагрузкой.",
      },
      {
        title: "Интеграция API мобильного приложения",
        role: "Младший мобильный разработчик · Предыдущее место работы",
        body: "Мобильному приложению требовались данные серверных систем. Владан реализовал REST-интерфейсы на Node.js и Express, подключил MongoDB и проверял запросы в Postman при интеграции с React Native.",
      },
    ],
    download: {
      en: "Скачать резюме · английский (PDF)",
      de: "Скачать резюме · немецкий (PDF)",
      sr: "Скачать резюме · сербский (PDF)",
    },
  },
} satisfies Record<
  Language,
  {
    intro: string
    projects: Array<{ title: string; role: string; body: string }>
    download: Record<"en" | "de" | "sr", string>
  }
>
