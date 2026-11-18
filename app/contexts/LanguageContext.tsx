"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

type Language = "en" | "me" | "tr" | "ru" | "de"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.contact": "Contact",
    "nav.careers": "Careers",

    // Hero Section
    "hero.tagline": "Empowering Your Digital Future",
    "hero.subtitle":
      "Leading IT solutions company in Montenegro, specializing in software development, consulting, and digital transformation.",
    "hero.cta.contact": "Contact Us",
    "hero.cta.work": "See Our Work",

    // Services
    "services.title": "Our Services",
    "services.subtitle": "Comprehensive IT solutions tailored to your business needs",
    "services.software.title": "Software Development",
    "services.software.desc": "Custom software solutions built with cutting-edge technologies",
    "services.software.features.one": "Custom Web Applications",
    "services.software.features.two": "Mobile App Development",
    "services.software.features.three": "API Development & Integration",
    "services.software.features.four": "Legacy System Modernization",
    "services.software.features.five": "E-commerce Solutions",
    "services.consulting.title": "IT Consulting",
    "services.consulting.desc": "Strategic technology guidance to optimize your business processes",
    "services.consulting.features.one": "Technology Strategy",
    "services.consulting.features.two": "Digital Transformation",
    "services.consulting.features.three": "Process Optimization",
    "services.consulting.features.four": "Technology Assessment",
    "services.consulting.features.five": "Project Management",
    "services.cloud.title": "Cloud & Infrastructure",
    "services.cloud.desc": "Scalable cloud solutions and robust infrastructure management",
    "services.cloud.features.one": "Cloud Migration",
    "services.cloud.features.two": "Infrastructure as Code",
    "services.cloud.features.three": "DevOps Implementation",
    "services.cloud.features.four": "Scalability Solutions",
    "services.cloud.features.five": "Performance Optimization",
    "services.security.title": "Cybersecurity",
    "services.security.desc": "Comprehensive security solutions to protect your digital assets",
    "services.security.features.one": "Security Audits",
    "services.security.features.two": "Penetration Testing",
    "services.security.features.three": "Compliance Solutions",
    "services.security.features.four": "Data Protection",
    "services.security.features.five": "Security Training",
    "services.design.title": "UI/UX Design",
    "services.design.desc": "User-centered design that enhances digital experiences",
    "services.design.features.one": "User Experience Design",
    "services.design.features.two": "User Interface Design",
    "services.design.features.three": "Prototyping",
    "services.design.features.four": "Design Systems",
    "services.design.features.five": "Usability Testing",
    "services.data.title": "Database",
    "services.data.desc": "Transform your data into actionable insights for better decision making",
    "services.data.features.one": "Business Intelligence",
    "services.data.features.two": "Data Visualization",
    "services.data.features.three": "Predictive Analytics",
    "services.data.features.four": "Data Warehousing",
    "services.data.features.five": "Reporting Solutions",
    "services.learn.more": "Learn More",
    "services.coments": "What Our Clients Say",
    "services.companies": "Trusted by Leading Companies",
    "services.process": "Our Process",
    "services.process.desc": "A proven methodology that ensures successful project delivery",
    "services.process.discovery": "Discovery",
    "services.process.planning": "Planning",
    "services.process.development": "Development",
    "services.process.delivery": "Delivery",
    "services.process.discovery.desc": "Understanding your business needs and objectives",
    "services.process.planning.desc": "Creating detailed project roadmap and timeline",
    "services.process.development.desc": "Building solutions with agile methodology",
    "services.process.delivery.desc": "Testing, deployment, and ongoing support",

    // About
    "about.title": "About Stellar Solutions",
    "about.mission": "Our Mission",
    "about.mission.text":
      "To empower businesses through innovative technology solutions that drive growth and digital transformation.",
    "about.mission.text2":
      "Founded in Montenegro, we combine local expertise with global standards to deliver exceptional IT solutions that drive business growth and digital transformation.",
    "about.values": "Our Values",
    "about.values.innovation": "Innovation",
    "about.values.innovation.desc": "We embrace cutting-edge technologies to deliver forward-thinking solutions.",
    "about.values.quality": "Quality",
    "about.values.quality.desc": "We maintain the highest standards in every project we undertake.",
    "about.values.collaboration": "Collaboration",
    "about.values.collaboration.desc": "We work closely with our clients to understand and exceed their expectations.",
    "about.values.integrity": "Integrity",
    "about.values.integrity.desc": "We conduct business with transparency, honesty, and ethical practices.",
    "about.team": "Our Team",
    "about.team.meet": "Meet the talented individuals behind Stellar Solutions",
    "about.team.ceo": "Experienced technology leader with 5+ years in software development and business strategy.",
    "about.team.cto": "Technical visionary specializing in cloud architecture and digital transformation.",
    "about.why.title": "Why Choose Us",
    "about.why.experience": "Years of Experience",
    "about.why.projects": "Successful Projects",
    "about.why.clients": "Happy Clients",
    "about.description":
      "We are a team of passionate technologists dedicated to empowering businesses through innovative digitalsolutions.",
    "about.vision": "Our Vision",
    "about.vision.text":
      "To be the leading technology partner from the Balkans, recognized for innovation, quality, and transformative digital solutions.",

    // Contact
    "contact.title": "Get In Touch",
    "contact.subtitle": "Ready to transform your business? Let's discuss your project.",
    "contact.form.name": "Full Name",
    "contact.form.email": "Email Address",
    "contact.form.service": "Service Type",
    "contact.form.message": "Message",
    "contact.form.submit": "Send Message",
    "contact.info.address": "Address",
    "contact.info.phone": "Phone",
    "contact.info.email": "Email",

    // Footer
    "footer.description":
      "Leading IT solutions company in Montenegro, empowering businesses through innovative technology.",
    "footer.links": "Quick Links",
    "footer.services": "Services",
    "footer.contact.info": "Contact Info",
    "footer.rights": "All rights reserved.",

    // Other
    "other.other": "Other",
    "other.select": "Select a service",
    "other.send": "Send us a message",
  },
  me: {
    // Navigation
    "nav.home": "Početna",
    "nav.about": "O nama",
    "nav.services": "Usluge",
    "nav.contact": "Kontakt",
    "nav.careers": "Karijera",

    // Hero Section
    "hero.tagline": "Osnažujemo Vašu Digitalnu Budućnost",
    "hero.subtitle":
      "Vodeća IT kompanija u Crnoj Gori, specijalizovana za razvoj softvera, konsalting i digitalnu transformaciju.",
    "hero.cta.contact": "Kontaktirajte Nas",
    "hero.cta.work": "Pogledajte Naš Rad",

    // Services
    "services.title": "Naše Usluge",
    "services.subtitle": "Sveobuhvatna IT rješenja prilagođena potrebama vašeg poslovanja",
    "services.software.title": "Razvoj Softvera",
    "services.software.desc": "Prilagođena softverska rješenja izgrađena najnovijim tehnologijama",
    "services.software.features.one": "Prilagođene Web Aplikacije",
    "services.software.features.two": "Razvoj Mobilnih Aplikacija",
    "services.software.features.three": "Razvoj i Integracija API-ja",
    "services.software.features.four": "Modernizacija Zastarjelih Sistema",
    "services.software.features.five": "E-commerce Rješenja",
    "services.consulting.title": "IT Konsalting",
    "services.consulting.desc": "Strateško tehnološko usmjeravanje za optimizaciju poslovnih procesa",
    "services.consulting.features.one": "Tehnološka Strategija",
    "services.consulting.features.two": "Digitalna Transformacija",
    "services.consulting.features.three": "Optimizacija Procesa",
    "services.consulting.features.four": "Procjena Tehnologije",
    "services.consulting.features.five": "Upravljanje Projektima",
    "services.cloud.title": "Cloud i Infrastruktura",
    "services.cloud.desc": "Skalabilna cloud rješenja i robusno upravljanje infrastrukturom",
    "services.cloud.features.one": "Migracija na Cloud",
    "services.cloud.features.two": "Infrastruktura kao Kod",
    "services.cloud.features.three": "Implementacija DevOps-a",
    "services.cloud.features.four": "Rješenja za Skalabilnost",
    "services.cloud.features.five": "Optimizacija Performansi",
    "services.security.title": "Kiberbezbjednost",
    "services.security.desc": "Sveobuhvatna sigurnosna rješenja za zaštitu digitalnih resursa",
    "services.security.features.one": "Sigurnosne Revizije",
    "services.security.features.two": "Penetraciono Testiranje",
    "services.security.features.three": "Rješenja za Usklađenost",
    "services.security.features.four": "Zaštita Podataka",
    "services.security.features.five": "Obuka o Sigurnosti",
    "services.design.title": "UI/UX Dizajn",
    "services.design.desc": "Dizajn usmjeren na korisnika koji poboljšava digitalna iskustva",
    "services.design.features.one": "Dizajn Korisničkog Iskustva",
    "services.design.features.two": "Dizajn Korisničkog Interfejsa",
    "services.design.features.three": "Izrada Prototipa",
    "services.design.features.four": "Dizajn Sistemi",
    "services.design.features.five": "Testiranje Upotrebljivosti",
    "services.data.title": "Baza Podataka",
    "services.data.desc": "Pretvorite svoje podatke u primenljive uvide za bolje donošenje odluka",
    "services.data.features.one": "Poslovna Inteligencija",
    "services.data.features.two": "Vizualizacija Podataka",
    "services.data.features.three": "Prediktivna Analitika",
    "services.data.features.four": "Skladištenje Podataka",
    "services.data.features.five": "Rješenja za Izvještavanje",
    "services.learn.more": "Saznajte Više",
    "services.coments": "Šta kažu naši klijenti",
    "services.companies": "Povjerenje vodećih kompanija",
    "services.process": "Naš proces",
    "services.process.desc": "Dokazana metodologija koja osigurava uspješnu realizaciju projekta",
    "services.process.discovery": "Otkrivanje",
    "services.process.planning": "Planiranje",
    "services.process.development": "Razvoj",
    "services.process.delivery": "Isporuka",
    "services.process.discovery.desc": "Razumijevanje vaših poslovnih potreba i ciljeva",
    "services.process.planning.desc": "Kreiranje detaljnog plana projekta i vremenskog okvira",
    "services.process.development.desc": "Razvoj rješenja primjenom agilne metodologije",
    "services.process.delivery.desc": "Testiranje, implementacija i kontinuirana podrška",

    // About
    "about.title": "O Stellar Solutions",
    "about.mission": "Naša Misija",
    "about.mission.text":
      "Osnažiti preduzeća kroz inovativna tehnološka rješenja koja podstiču rast i digitalnu transformaciju.",
    "about.mission.text2":
      "Osnovani u Crnoj Gori, kombinujemo lokalno znanje sa globalnim standardima kako bismo pružili izuzetna IT rješenja koja podstiču rast poslovanja i digitalnu transformaciju.",
    "about.values": "Naše Vrijednosti",
    "about.values.innovation": "Inovacija",
    "about.values.innovation.desc": "Prihvatamo najsavremenije tehnologije kako bismo pružili napredna rješenja.",
    "about.values.quality": "Kvalitet",
    "about.values.quality.desc": "Održavamo najviše standarde u svakom projektu koji realizujemo.",
    "about.values.collaboration": "Saradnja",
    "about.values.collaboration.desc":
      "Blisko sarađujemo sa klijentima kako bismo razumjeli i nadmašili njihova očekivanja.",
    "about.values.integrity": "Integritet",
    "about.values.integrity.desc": "Poslujemo transparentno, pošteno i u skladu sa etičkim principima.",
    "about.team": "Naš Tim",
    "about.team.meet": "Upoznajte talentovane pojedince koji stoje iza Stellar Solutions",
    "about.team.ceo":
      "Iskusni tehnološki lider sa više od 5 godina iskustva u razvoju softvera i poslovnoj strategiji.",
    "about.team.cto": "Tehnološki vizionar specijalizovan za cloud arhitekturu i digitalnu transformaciju.",
    "about.why.title": "Zašto Izabrati Nas",
    "about.why.experience": "Godine Iskustva",
    "about.why.projects": "Uspješni Projekti",
    "about.why.clients": "Zadovoljni Klijenti",
    "about.description":
      "Mi smo tim strastvenih tehnologa posvećenih osnaživanju preduzeća kroz inovativna digitalna rešenja.",
    "about.vision": "Naša vizija",
    "about.vision.text":
      "Biti vodeći tehnološki partner sa Balkana, prepoznat po inovacijama, kvalitetu i transformativnim digitalnim rešenjima.",

    // Contact
    "contact.title": "Stupite u Kontakt",
    "contact.subtitle": "Spremni da transformišete svoje poslovanje? Razgovarajmo o vašem projektu.",
    "contact.form.name": "Ime i Prezime",
    "contact.form.email": "Email Adresa",
    "contact.form.service": "Tip Usluge",
    "contact.form.message": "Poruka",
    "contact.form.submit": "Pošaljite Poruku",
    "contact.info.address": "Adresa",
    "contact.info.phone": "Telefon",
    "contact.info.email": "Email",

    // Footer
    "footer.description": "Vodeća IT kompanija u Crnoj Gori, osnažuje preduzeća kroz inovativne tehnologije.",
    "footer.links": "Brzi Linkovi",
    "footer.services": "Usluge",
    "footer.contact.info": "Kontakt Informacije",
    "footer.rights": "Sva prava zadržana.",

    // Other
    "other.other": "Ostalo",
    "other.select": "Izaberi servis",
    "other.send": "Pošalji te nam e-mail",
  },
  tr: {
    // Navigation
    "nav.home": "Ana Sayfa",
    "nav.about": "Hakkımızda",
    "nav.services": "Hizmetler",
    "nav.contact": "İletişim",
    "nav.careers": "Kariyer",

    // Hero Section
    "hero.tagline": "Dijital Geleceğinizi Güçlendiriyoruz",
    "hero.subtitle":
      "Karadağ'ın önde gelen BT çözümleri şirketi, yazılım geliştirme, danışmanlık ve dijital dönüşüm konularında uzmanlaşmıştır.",
    "hero.cta.contact": "Bize Ulaşın",
    "hero.cta.work": "Çalışmalarımızı Görün",

    // Services
    "services.title": "Hizmetlerimiz",
    "services.subtitle": "İş ihtiyaçlarınıza özel kapsamlı BT çözümleri",
    "services.software.title": "Yazılım Geliştirme",
    "services.software.desc": "En son teknolojilerle oluşturulmuş özel yazılım çözümleri",
    "services.software.features.one": "Özel Web Uygulamaları",
    "services.software.features.two": "Mobil Uygulama Geliştirme",
    "services.software.features.three": "API Geliştirme ve Entegrasyonu",
    "services.software.features.four": "Eski Sistemlerin Modernizasyonu",
    "services.software.features.five": "E-ticaret Çözümleri",
    "services.consulting.title": "BT Danışmanlığı",
    "services.consulting.desc": "İş süreçlerinizi optimize etmek için stratejik teknoloji rehberliği",
    "services.consulting.features.one": "Teknoloji Stratejisi",
    "services.consulting.features.two": "Dijital Dönüşüm",
    "services.consulting.features.three": "Süreç Optimizasyonu",
    "services.consulting.features.four": "Teknoloji Değerlendirmesi",
    "services.consulting.features.five": "Proje Yönetimi",
    "services.cloud.title": "Bulut ve Altyapı",
    "services.cloud.desc": "Ölçeklenebilir bulut çözümleri ve güçlü altyapı yönetimi",
    "services.cloud.features.one": "Buluta Geçiş",
    "services.cloud.features.two": "Kod Olarak Altyapı",
    "services.cloud.features.three": "DevOps Uygulaması",
    "services.cloud.features.four": "Ölçeklenebilirlik Çözümleri",
    "services.cloud.features.five": "Performans Optimizasyonu",
    "services.security.title": "Siber Güvenlik",
    "services.security.desc": "Dijital varlıklarınızı korumak için kapsamlı güvenlik çözümleri",
    "services.security.features.one": "Güvenlik Denetimleri",
    "services.security.features.two": "Sızma Testleri",
    "services.security.features.three": "Uyumluluk Çözümleri",
    "services.security.features.four": "Veri Koruma",
    "services.security.features.five": "Güvenlik Eğitimi",
    "services.design.title": "UI/UX Tasarım",
    "services.design.desc": "Dijital deneyimleri geliştiren kullanıcı odaklı tasarım",
    "services.design.features.one": "Kullanıcı Deneyimi Tasarımı",
    "services.design.features.two": "Kullanıcı Arayüzü Tasarımı",
    "services.design.features.three": "Prototipleme",
    "services.design.features.four": "Tasarım Sistemleri",
    "services.design.features.five": "Kullanılabilirlik Testleri",
    "services.data.title": "Veritabanı",
    "services.data.desc": "Verilerinizi daha iyi kararlar almak için eyleme dönüştürülebilir içgörülere dönüştürün",
    "services.data.features.one": "İş Zekası",
    "services.data.features.two": "Veri Görselleştirme",
    "services.data.features.three": "Tahmine Dayalı Analitik",
    "services.data.features.four": "Veri Ambarı",
    "services.data.features.five": "Raporlama Çözümleri",
    "services.learn.more": "Daha Fazla Bilgi",
    "services.coments": "Müşterilerimiz Ne Diyor",
    "services.companies": "Önde gelen şirketlerin güveniyle",
    "services.process": "Sürecimiz",
    "services.process.desc": "Başarılı proje teslimatını sağlayan kanıtlanmış bir metodoloji",
    "services.process.discovery": "Keşif",
    "services.process.planning": "Planlama",
    "services.process.development": "Geliştirme",
    "services.process.delivery": "Teslimat",
    "services.process.discovery.desc": "İş ihtiyaçlarınızı ve hedeflerinizi anlama",
    "services.process.planning.desc": "Detaylı proje yol haritası ve zaman çizelgesi oluşturma",
    "services.process.development.desc": "Çevik metodoloji ile çözümler geliştirme",
    "services.process.delivery.desc": "Test, devreye alma ve sürekli destek",

    // About
    "about.title": "Stellar Solutions Hakkında",
    "about.mission": "Misyonumuz",
    "about.mission.text":
      "Büyüme ve dijital dönüşümü destekleyen yenilikçi teknoloji çözümleri aracılığıyla işletmeleri güçlendirmek.",
    "about.mission.text2":
      "Karadağ’da kurulan şirketimiz, yerel uzmanlığı küresel standartlarla birleştirerek iş büyümesini ve dijital dönüşümü destekleyen üstün BT çözümleri sunar.",
    "about.values": "Değerlerimiz",
    "about.values.innovation": "Yenilik",
    "about.values.innovation.desc": "İleriye dönük çözümler sunmak için en son teknolojileri benimsiyoruz.",
    "about.values.quality": "Kalite",
    "about.values.quality.desc": "Üstlendiğimiz her projede en yüksek standartları koruyoruz.",
    "about.values.collaboration": "İş Birliği",
    "about.values.collaboration.desc":
      "Müşterilerimizle yakın çalışarak beklentilerini anlamayı ve aşmayı hedefliyoruz.",
    "about.values.integrity": "Dürüstlük",
    "about.values.integrity.desc": "İşimizi şeffaflık, dürüstlük ve etik ilkeler doğrultusunda yürütüyoruz.",
    "about.team": "Ekibimiz",
    "about.team.meet": "Stellar Solutions’ın arkasındaki yetenekli kişileri tanıyın",
    "about.team.ceo": "Yazılım geliştirme ve iş stratejisi alanlarında 5 yılı aşkın deneyime sahip teknoloji lideri.",
    "about.team.cto": "Bulut mimarisi ve dijital dönüşüm konusunda uzmanlaşmış teknoloji vizyoneri.",
    "about.why.title": "Neden Bizi Seçmelisiniz",
    "about.why.experience": "Yıllık Deneyim",
    "about.why.projects": "Başarılı Projeler",
    "about.why.clients": "Mutlu Müşteriler",
    "about.description":
      "Yenilikçi dijital çözümler aracılığıyla işletmeleri güçlendirmeye adanmış tutkulu teknoloji uzmanlarından oluşan bir ekibiz.",
    "about.vision": "Vizyonumuz",
    "about.vision.text":
      "Balkanlar’da inovasyon, kalite ve dönüştürücü dijital çözümlerle tanınan lider teknoloji ortağı olmak.",

    // Contact
    "contact.title": "İletişime Geçin",
    "contact.subtitle": "İşinizi dönüştürmeye hazır mısınız? Projenizi konuşalım.",
    "contact.form.name": "Ad Soyad",
    "contact.form.email": "E-posta Adresi",
    "contact.form.service": "Hizmet Türü",
    "contact.form.message": "Mesaj",
    "contact.form.submit": "Mesaj Gönder",
    "contact.info.address": "Adres",
    "contact.info.phone": "Telefon",
    "contact.info.email": "E-posta",

    // Footer
    "footer.description": "Karadağ'ın önde gelen BT şirketi, yenilikçi teknoloji ile işletmeleri güçlendiriyor.",
    "footer.links": "Hızlı Bağlantılar",
    "footer.services": "Hizmetler",
    "footer.contact.info": "İletişim Bilgileri",
    "footer.rights": "Tüm hakları saklıdır.",

    // Other
    "other.other": "Diğer",
    "other.select": "Bir hizmet seçin",
    "other.send": "Bize bir mesaj gönderin",
  },
  ru: {
    // Navigation
    "nav.home": "Главная",
    "nav.about": "О нас",
    "nav.services": "Услуги",
    "nav.contact": "Контакты",
    "nav.careers": "Карьера",

    // Hero Section
    "hero.tagline": "Расширяем Ваше Цифровое Будущее",
    "hero.subtitle":
      "Ведущая IT-компания в Черногории, специализирующаяся на разработке программного обеспечения, консалтинге и цифровой трансформации.",
    "hero.cta.contact": "Связаться с нами",
    "hero.cta.work": "Посмотреть наши работы",

    // Services
    "services.title": "Наши Услуги",
    "services.subtitle": "Комплексные IT-решения, адаптированные под потребности вашего бизнеса",
    "services.software.title": "Разработка ПО",
    "services.software.desc": "Индивидуальные программные решения на основе передовых технологий",
    "services.software.features.one": "Индивидуальные Веб-приложения",
    "services.software.features.two": "Разработка Мобильных Приложений",
    "services.software.features.three": "Разработка и Интеграция API",
    "services.software.features.four": "Модернизация Устаревших Систем",
    "services.software.features.five": "Решения для Электронной Коммерции",
    "services.consulting.title": "IT Консалтинг",
    "services.consulting.desc": "Стратегическое технологическое руководство для оптимизации бизнес-процессов",
    "services.consulting.features.one": "Технологическая Стратегия",
    "services.consulting.features.two": "Цифровая Трансформация",
    "services.consulting.features.three": "Оптимизация Процессов",
    "services.consulting.features.four": "Оценка Технологий",
    "services.consulting.features.five": "Управление Проектами",
    "services.cloud.title": "Облако и Инфраструктура",
    "services.cloud.desc": "Масштабируемые облачные решения и надежное управление инфраструктурой",
    "services.cloud.features.one": "Миграция в Облако",
    "services.cloud.features.two": "Инфраструктура как Код",
    "services.cloud.features.three": "Внедрение DevOps",
    "services.cloud.features.four": "Решения для Масштабируемости",
    "services.cloud.features.five": "Оптимизация Производительности",
    "services.security.title": "Кибербезопасность",
    "services.security.desc": "Комплексные решения безопасности для защиты ваших цифровых активов",
    "services.security.features.one": "Аудит Безопасности",
    "services.security.features.two": "Тестирование на Проникновение",
    "services.security.features.three": "Решения для Соответствия Требованиям",
    "services.security.features.four": "Защита Данных",
    "services.security.features.five": "Обучение Безопасности",
    "services.design.title": "UI/UX Дизайн",
    "services.design.desc": "Пользовательский дизайн, улучшающий цифровой опыт",
    "services.design.features.one": "Дизайн Пользовательского Опыта",
    "services.design.features.two": "Дизайн Пользовательского Интерфейса",
    "services.design.features.three": "Прототипирование",
    "services.design.features.four": "Дизайн-системы",
    "services.design.features.five": "Тестирование Удобства Использования",
    "services.data.title": "База Данных",
    "services.data.desc": "Преобразуйте свои данные в практические инсайты для принятия более эффективных решений",
    "services.data.features.one": "Бизнес-аналитика",
    "services.data.features.two": "Визуализация Данных",
    "services.data.features.three": "Предиктивная Аналитика",
    "services.data.features.four": "Хранилища Данных",
    "services.data.features.five": "Решения для Отчетности",
    "services.learn.more": "Узнать больше",
    "services.coments": "Что говорят наши клиенты",
    "services.companies": "Нам доверяют ведущие компании",
    "services.process": "Наш процесс",
    "services.process.desc": "Проверенная методология, обеспечивающая успешную реализацию проекта",
    "services.process.discovery": "Исследование",
    "services.process.planning": "Планирование",
    "services.process.development": "Разработка",
    "services.process.delivery": "Внедрение",
    "services.process.discovery.desc": "Понимание потребностей и целей вашего бизнеса",
    "services.process.planning.desc": "Создание подробного плана проекта и сроков реализации",
    "services.process.development.desc": "Разработка решений с использованием гибкой методологии",
    "services.process.delivery.desc": "Тестирование, развертывание и постоянная поддержка",

    // About
    "about.title": "О Stellar Solutions",
    "about.mission": "Наша Миссия",
    "about.mission.text":
      "Расширить возможности бизнеса через инновационные технологические решения, которые способствуют росту и цифровой трансформации.",
    "about.mission.text2":
      "Основанные в Черногории, мы сочетаем местный опыт с глобальными стандартами, чтобы предоставлять выдающиеся IT-решения, способствующие росту бизнеса и цифровой трансформации.",
    "about.values": "Наши Ценности",
    "about.values.innovation": "Инновации",
    "about.values.innovation.desc": "Мы внедряем передовые технологии для создания перспективных решений.",
    "about.values.quality": "Качество",
    "about.values.quality.desc": "Мы поддерживаем высочайшие стандарты в каждом проекте, который реализуем.",
    "about.values.collaboration": "Сотрудничество",
    "about.values.collaboration.desc": "Мы тесно работаем с клиентами, чтобы понимать и превосходить их ожидания.",
    "about.values.integrity": "Честность",
    "about.values.integrity.desc": "Мы ведём бизнес прозрачно, честно и в соответствии с этическими нормами.",
    "about.team": "Наша Команда",
    "about.team.meet": "Познакомьтесь с талантливыми людьми, стоящими за Stellar Solutions",
    "about.team.ceo":
      "Опытный технологический лидер с более чем 5-летним опытом в разработке программного обеспечения и бизнес-стратегии.",
    "about.team.cto": "Технологический визионер, специализирующийся на облачной архитектуре и цифровой трансформации.",
    "about.why.title": "Почему выбирают нас",
    "about.why.experience": "Лет опыта",
    "about.why.projects": "Успешных проектов",
    "about.why.clients": "Довольных клиентов",
    "about.description":
      "Мы — команда увлечённых технологов, нацеленная на развитие бизнеса с помощью инновационных цифровых решений.",
    "about.vision": "Наше видение",
    "about.vision.text":
      "Стать ведущим технологическим партнёром на Балканах, признанным за инновации, качество и трансформирующие цифровые решения.",

    // Contact
    "contact.title": "Свяжитесь с нами",
    "contact.subtitle": "Готовы трансформировать свой бизнес? Давайте обсудим ваш проект.",
    "contact.form.name": "Полное имя",
    "contact.form.email": "Адрес электронной почты",
    "contact.form.service": "Тип услуги",
    "contact.form.message": "Сообщение",
    "contact.form.submit": "Отправить сообщение",
    "contact.info.address": "Адрес",
    "contact.info.phone": "Телефон",
    "contact.info.email": "Электронная почта",

    // Footer
    "footer.description":
      "Ведущая IT-компания в Черногории, расширяющая возможности бизнеса через инновационные технологии.",
    "footer.links": "Быстрые ссылки",
    "footer.services": "Услуги",
    "footer.contact.info": "Контактная информация",
    "footer.rights": "Все права защищены.",

    // Other
    "other.other": "Другое",
    "other.select": "Выберите услугу",
    "other.send": "Отправьте нам сообщение",
  },
  de: {
    // Navigation
    "nav.home": "Startseite",
    "nav.about": "Über uns",
    "nav.services": "Dienstleistungen",
    "nav.contact": "Kontakt",
    "nav.careers": "Karriere",

    // Hero Section
    "hero.tagline": "Stärken Sie Ihre Digitale Zukunft",
    "hero.subtitle":
      "Führendes IT-Lösungsunternehmen in Montenegro, spezialisiert auf Softwareentwicklung, Beratung und digitale Transformation.",
    "hero.cta.contact": "Kontaktieren Sie uns",
    "hero.cta.work": "Unsere Arbeit ansehen",

    // Services
    "services.title": "Unsere Dienstleistungen",
    "services.subtitle": "Umfassende IT-Lösungen, maßgeschneidert für Ihre Geschäftsanforderungen",
    "services.software.title": "Softwareentwicklung",
    "services.software.desc": "Maßgeschneiderte Softwarelösungen mit modernsten Technologien",
    "services.software.features.one": "Individuelle Webanwendungen",
    "services.software.features.two": "Entwicklung Mobiler Apps",
    "services.software.features.three": "API-Entwicklung und -Integration",
    "services.software.features.four": "Modernisierung von Altsystemen",
    "services.software.features.five": "E-Commerce-Lösungen",
    "services.consulting.title": "IT-Beratung",
    "services.consulting.desc": "Strategische Technologieberatung zur Optimierung Ihrer Geschäftsprozesse",
    "services.consulting.features.one": "Technologiestrategie",
    "services.consulting.features.two": "Digitale Transformation",
    "services.consulting.features.three": "Prozessoptimierung",
    "services.consulting.features.four": "Technologiebewertung",
    "services.consulting.features.five": "Projektmanagement",
    "services.cloud.title": "Cloud & Infrastruktur",
    "services.cloud.desc": "Skalierbare Cloud-Lösungen und robustes Infrastrukturmanagement",
    "services.cloud.features.one": "Cloud-Migration",
    "services.cloud.features.two": "Infrastructure as Code",
    "services.cloud.features.three": "DevOps-Implementierung",
    "services.cloud.features.four": "Skalierbarkeitslösungen",
    "services.cloud.features.five": "Performance-Optimierung",
    "services.security.title": "Cybersicherheit",
    "services.security.desc": "Umfassende Sicherheitslösungen zum Schutz Ihrer digitalen Assets",
    "services.security.features.one": "Sicherheitsaudits",
    "services.security.features.two": "Penetrationstests",
    "services.security.features.three": "Compliance-Lösungen",
    "services.security.features.four": "Datenschutz",
    "services.security.features.five": "Sicherheitsschulungen",
    "services.design.title": "UI/UX Design",
    "services.design.desc": "Benutzerzentriertes Design, das digitale Erfahrungen verbessert",
    "services.design.features.one": "User-Experience-Design",
    "services.design.features.two": "User-Interface-Design",
    "services.design.features.three": "Prototyping",
    "services.design.features.four": "Designsysteme",
    "services.design.features.five": "Usability-Tests",
    "services.data.title": "Datenbank",
    "services.data.desc": "Verwandeln Sie Ihre Daten in umsetzbare Erkenntnisse für bessere Entscheidungsfindung",
    "services.data.features.one": "Business Intelligence",
    "services.data.features.two": "Datenvisualisierung",
    "services.data.features.three": "Prädiktive Analytik",
    "services.data.features.four": "Data Warehousing",
    "services.data.features.five": "Reporting-Lösungen",
    "services.learn.more": "Mehr erfahren",
    "services.coments": "Was unsere Kunden sagen",
    "services.companies": "Vertrauen führender Unternehmen",
    "services.process": "Unser Prozess",
    "services.process.desc": "Eine bewährte Methodik, die eine erfolgreiche Projektumsetzung sicherstellt",
    "services.process.discovery": "Analyse",
    "services.process.planning": "Planung",
    "services.process.development": "Entwicklung",
    "services.process.delivery": "Bereitstellung",
    "services.process.discovery.desc": "Analyse Ihrer geschäftlichen Anforderungen und Ziele",
    "services.process.planning.desc": "Erstellung eines detaillierten Projektplans und Zeitplans",
    "services.process.development.desc": "Entwicklung von Lösungen mit agilen Methoden",
    "services.process.delivery.desc": "Tests, Bereitstellung und kontinuierlicher Support",

    // About
    "about.title": "Über Stellar Solutions",
    "about.mission": "Unsere Mission",
    "about.mission.text":
      "Unternehmen durch innovative Technologielösungen zu stärken, die Wachstum und digitale Transformation vorantreiben.",
    "about.mission.text2":
      "Gegründet in Montenegro, wir kombinieren lokale Expertise mit globalen Standards, um außergewöhnliche IT-Lösungen zu liefern, die das Unternehmenswachstum und die digitale Transformation vorantreiben.",
    "about.values": "Unsere Werte",
    "about.values.innovation": "Innovation",
    "about.values.innovation.desc": "Wir nutzen modernste Technologien, um zukunftsorientierte Lösungen zu liefern.",
    "about.values.quality": "Qualität",
    "about.values.quality.desc": "Wir halten in jedem Projekt, das wir durchführen, die höchsten Standards ein.",
    "about.values.collaboration": "Zusammenarbeit",
    "about.values.collaboration.desc":
      "Wir arbeiten eng mit unseren Kunden zusammen, um ihre Erwartungen zu verstehen und zu übertreffen.",
    "about.values.integrity": "Integrität",
    "about.values.integrity.desc": "Wir handeln transparent, ehrlich und nach ethischen Grundsätzen.",
    "about.team": "Unser Team",
    "about.team.meet": "Lernen Sie die talentierten Menschen hinter Stellar Solutions kennen",
    "about.team.ceo":
      "Erfahrener Technologieexperte mit über 5 Jahren Erfahrung in Softwareentwicklung und Geschäftsstrategie.",
    "about.team.cto": "Technologievisionär mit Spezialisierung auf Cloud-Architektur und digitale Transformation.",
    "about.why.title": "Warum uns wählen",
    "about.why.experience": "Jahre Erfahrung",
    "about.why.projects": "Erfolgreiche Projekte",
    "about.why.clients": "Zufriedene Kunden",
    "about.description":
      "Wir sind ein Team leidenschaftlicher Technologen, das sich der Stärkung von Unternehmen durch innovative digitale Lösungen verschrieben hat.",
    "about.vision": "Unsere Vision",
    "about.vision.text":
      "Der führende Technologiepartner aus dem Balkan zu werden, anerkannt für Innovation, Qualität und transformative digitale Lösungen.",

    // Contact
    "contact.title": "Kontakt aufnehmen",
    "contact.subtitle": "Bereit, Ihr Unternehmen zu transformieren? Lassen Sie uns über Ihr Projekt sprechen.",
    "contact.form.name": "Vollständiger Name",
    "contact.form.email": "E-Mail-Adresse",
    "contact.form.service": "Service-Typ",
    "contact.form.message": "Nachricht",
    "contact.form.submit": "Nachricht senden",
    "contact.info.address": "Adresse",
    "contact.info.phone": "Telefon",
    "contact.info.email": "E-Mail",

    // Footer
    "footer.description":
      "Führendes IT-Unternehmen in Montenegro, das Unternehmen durch innovative Technologie stärkt.",
    "footer.links": "Schnelle Links",
    "footer.services": "Dienstleistungen",
    "footer.contact.info": "Kontaktinformationen",
    "footer.rights": "Alle Rechte vorbehalten.",

    // Other
    "other.other": "Anderes",
    "other.select": "Service auswählen",
    "other.send": "Senden Sie uns eine Nachricht",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("me")

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["en"]] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
