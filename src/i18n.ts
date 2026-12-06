import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  de: {
    common: {
      skipToContent: "Zum Inhalt springen",
      nav: {
        home: "Startseite",
        about: "Über mich",
        projects: "Projekte",
        experience: "Erfahrung",
        skills: "Kompetenzen",
        contact: "Kontakt",
      },
      hero: {
        title: "Hallo, ich bin Renat.",
        subtitle:
          "Web- und Softwareentwickler mit Schwerpunkt auf dem MERN-Stack. Ich entwickle moderne, zugängliche Benutzeroberflächen und skalierbare Dienste.",
        ctaProjects: "Projekte ansehen",
        ctaContact: "Kontakt aufnehmen",
      },
      about: {
        intro:
          "Ich entwickle moderne, zugängliche Frontends mit React und TypeScript sowie zuverlässige Backends mit Node.js und Express. Dabei lege ich Wert auf eine klare Architektur, hohe Performance und effiziente Entwicklungsabläufe.",
        cta: "Ich bin offen für neue Projekte und berufliche Möglichkeiten.",
        languagesLine:
          "Ich spreche Englisch, Deutsch, Russisch und Tscherkessisch.",
      },
      experience: {
        showMore: "+{{count}} mehr",
        showLess: "Weniger anzeigen",
        openCompanySite: "Website von {{company}} in einem neuen Tab öffnen",
        items: [
          {
            role: "Tutor / Web- und Softwareentwickler",
            company: "DCI — Digital Career Institute",
            period: "2024 — heute",
            bullets: [
              "Begleitung von Teilnehmenden bei Projekten mit dem MERN-Stack (MongoDB, Express, React und Node.js).",
              "Durchführung von Code-Reviews und gemeinsamen Debugging-Sitzungen sowie Vermittlung bewährter Entwicklungsmethoden und Grundlagen der Barrierefreiheit.",
            ],
          },
          {
            role: "Freiberuflicher Full-Stack-Entwickler",
            company: "Selbstständig",
            period: "2022 — heute",
            bullets: [
              "Entwicklung und Bereitstellung kleiner Anwendungen und Websites mit React, TypeScript und Node.js.",
              "Einrichtung von CI/CD-Pipelines, Hosting, Domains und DNS für Kundenprojekte.",
            ],
          },
        ],
      },
      skills: {
        categories: [
          {
            name: "Frontend",
            items: [
              "React",
              "TypeScript",
              "JavaScript",
              "Tailwind CSS",
              "Vite",
            ],
          },
          {
            name: "Backend",
            items: ["Node.js", "Express", "REST-APIs", "Socket.IO"],
          },
          {
            name: "Daten und Infrastruktur",
            items: ["MongoDB", "Mongoose", "Linux", "Git/GitHub", "CI/CD"],
          },
          {
            name: "Serverless und Hosting",
            items: ["Netlify", "Vercel", "Heroku", "Render", "DigitalOcean"],
          },
          {
            name: "Methoden und Zusammenarbeit",
            items: ["Code-Reviews", "Mentoring", "Barrierefreiheit und UX", "Agile Arbeitsweisen"],
          },
          {
            name: "Sprachen",
            items: [
              "Englisch — C1 (DCI-Zertifikat)",
              "Deutsch — Muttersprachliches Niveau",
              "Russisch — Muttersprachliches Niveau",
              "Tscherkessisch — Muttersprache",
            ],
          },
        ],
      },
      contact: {
        labels: {
          company: "Unternehmen (optional)",
          name: "Name",
          email: "E-Mail",
          message: "Nachricht",
        },
        placeholders: {
          company: "Dein Unternehmen",
          name: "Dein Name",
          email: "Deine E-Mail-Adresse",
          message: "Deine Nachricht",
        },
        actions: {
          send: "Nachricht senden",
          sending: "Wird gesendet…",
          preferEmail: "Oder lieber direkt per E-Mail?",
        },
        status: {
          success: "Vielen Dank für deine Nachricht! Ich melde mich in Kürze bei dir.",
          error:
            "Deine Nachricht konnte nicht gesendet werden. Bitte versuche es erneut oder kontaktiere mich direkt per E-Mail.",
        },
        a11y: {
          formLabel: "Kontaktformular",
          turnstileNote:
            "Dieses Formular wird durch Cloudflare Turnstile vor Spam geschützt.",
        },
      },
      projectCard: {
        live: "Live",
        github: "GitHub",
        inProgress: "In Arbeit",
        notAvailable: "Nicht verfügbar",
        statusLive: "Status: Live",
        statusInProgress: "Status: In Arbeit",
        openLive: "Live-Demo in einem neuen Tab öffnen",
        openRepo: "GitHub-Repository in einem neuen Tab öffnen",
        opensInNewTab: "(öffnet in einem neuen Tab)",
        more: "+{{count}} mehr zeigen",
        showMore_one: "{{count}} weitere Technologie anzeigen",
        showMore_other: "{{count}} weitere Technologien anzeigen",
        less: "− weniger zeigen",
        showLess: "Weniger Technologien anzeigen",
      },
      projects: {
        portfolio: {
          title: "Mein Portfolio",
          description:
            "Mein persönliches Portfolio mit ausgewählten Projekten, Kompetenzen und Berufserfahrung – auf Deutsch und Englisch sowie mit hellem und dunklem Design.",
        },
        chat: {
          title: "Echtzeit-Chat",
          description:
            "Full-Stack-Chat-Anwendung mit Authentifizierung, Sitzungsverwaltung und Echtzeitkommunikation über WebSockets.",
        },
        windowCleaning: {
          title: "Fensterputzer A&G",
          description: "Website für ein lokales Fensterreinigungsunternehmen.",
        },
        robohash: {
          title: "Robohash-Generator",
          description: "Eine Anwendung zum Generieren zufälliger Roboter-Avatare mit Robohash.",
        },
        weather: {
          title: "Wetter-App",
          description: "Aktuelles Wetter und Wettervorhersagen in einer übersichtlichen Benutzeroberfläche.",
        },
        taskManager: {
          title: "Aufgabenplaner",
          description: "Eine einfache To-do-App zum Organisieren und Verwalten von Aufgaben.",
        },
      },
      site: {
        title: "Renat Khambazarov — Portfolio",
        sectionTitle: "{{section}} — {{siteTitle}}",
      },
      footer: {
        imprint: "Impressum",
        privacy: "Datenschutz",
        links: "Rechtliche Hinweise und Kontaktmöglichkeiten",
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "E-Mail",
        copyright: "© {{year}} Khambazarov",
      },
    },
  },
  en: {
    common: {
      skipToContent: "Skip to content",
      nav: {
        home: "Home",
        about: "About me",
        projects: "Projects",
        experience: "Experience",
        skills: "Skills",
        contact: "Contact",
      },
      hero: {
        title: "Hello, I’m Renat.",
        subtitle:
          "Web and software developer specializing in the MERN stack. I build modern, accessible interfaces and scalable services.",
        ctaProjects: "View projects",
        ctaContact: "Get in touch",
      },
      about: {
        intro:
          "I build modern, accessible frontends with React and TypeScript, backed by reliable services built with Node.js and Express. My focus is on clean architecture, performance, and efficient development workflows.",
        cta: "I’m open to new projects and career opportunities.",
        languagesLine:
          "I speak English, German, Russian, and Circassian.",
      },
      experience: {
        showMore: "+{{count}} more",
        showLess: "Show less",
        openCompanySite: "Open the {{company}} website in a new tab",
        items: [
          {
            role: "Tutor / Web and software developer",
            company: "DCI — Digital Career Institute",
            period: "2024 — present",
            bullets: [
              "Guide students through projects using the MERN stack (MongoDB, Express, React, and Node.js).",
              "Conduct code reviews and collaborative debugging sessions, and teach development best practices and accessibility fundamentals.",
            ],
          },
          {
            role: "Freelance full-stack developer",
            company: "Self-employed",
            period: "2022 — present",
            bullets: [
              "Build and deploy small applications and websites using React, TypeScript, and Node.js.",
              "Set up CI/CD pipelines, hosting, domains, and DNS for client projects.",
            ],
          },
        ],
      },
      skills: {
        categories: [
          {
            name: "Frontend",
            items: [
              "React",
              "TypeScript",
              "JavaScript",
              "Tailwind CSS",
              "Vite",
            ],
          },
          {
            name: "Backend",
            items: ["Node.js", "Express", "REST APIs", "Socket.IO"],
          },
          {
            name: "Data and infrastructure",
            items: ["MongoDB", "Mongoose", "Linux", "Git/GitHub", "CI/CD"],
          },
          {
            name: "Serverless and hosting",
            items: ["Netlify", "Vercel", "Heroku", "Render", "DigitalOcean"],
          },
          {
            name: "Practices and collaboration",
            items: ["Code reviews", "Mentoring", "Accessibility and UX", "Agile practices"],
          },
          {
            name: "Languages",
            items: [
              "English — C1 (DCI certificate)",
              "German — Native-level proficiency",
              "Russian — Native-level proficiency",
              "Circassian — Native language",
            ],
          },
        ],
      },
      contact: {
        labels: {
          company: "Company (optional)",
          name: "Name",
          email: "Email",
          message: "Message",
        },
        placeholders: {
          company: "Your company",
          name: "Your name",
          email: "Your email address",
          message: "Your message",
        },
        actions: {
          send: "Send message",
          sending: "Sending…",
          preferEmail: "Or prefer email?",
        },
        status: {
          success: "Thanks for your message! I’ll get back to you soon.",
          error:
            "Your message could not be sent. Please try again or email me directly.",
        },
        a11y: {
          formLabel: "Contact form",
          turnstileNote:
            "This form is protected by Cloudflare Turnstile to prevent spam.",
        },
      },
      projects: {
        portfolio: {
          title: "My portfolio",
          description:
            "My personal portfolio showcasing selected projects, skills, and experience, with content in English and German and a choice of light and dark themes.",
        },
        chat: {
          title: "Real-time chat app",
          description:
            "A full-stack chat application with authentication, session management, and real-time messaging over WebSockets.",
        },
        windowCleaning: {
          title: "Fensterputzer A&G",
          description: "A website for a local window cleaning business.",
        },
        robohash: {
          title: "Robohash generator",
          description: "An app for generating random robot avatars with Robohash.",
        },
        weather: {
          title: "Weather app",
          description: "Current weather and forecasts presented in a clear, easy-to-use interface.",
        },
        taskManager: {
          title: "Task manager",
          description: "A simple to-do app for organizing and managing tasks.",
        },
      },
      projectCard: {
        live: "Live",
        github: "GitHub",
        inProgress: "In progress",
        notAvailable: "Not available",
        statusLive: "Status: Live",
        statusInProgress: "Status: In progress",
        openLive: "Open live demo in a new tab",
        openRepo: "Open GitHub repository in a new tab",
        opensInNewTab: "(opens in a new tab)",
        more: "+{{count}} show more",
        showMore_one: "Show {{count}} more technology",
        showMore_other: "Show {{count}} more technologies",
        less: "− show less",
        showLess: "Show fewer technologies",
      },
      site: {
        title: "Renat Khambazarov — Portfolio",
        sectionTitle: "{{section}} — {{siteTitle}}",
      },
      footer: {
        imprint: "Legal notice",
        privacy: "Privacy policy",
        links: "Legal information and contact links",
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "Email",
        copyright: "© {{year}} Khambazarov",
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    defaultNS: "common",
    supportedLngs: ["de", "en"],
    nonExplicitSupportedLngs: true,
    detection: {
      // SEO/Share-freundlich: ?lng=de|en gewinnt, danach Persistenz/System
      order: ["querystring", "localStorage", "navigator", "htmlTag"],
      lookupQuerystring: "lng",
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
  });

// <html lang="..."> aktuell halten
document.documentElement.setAttribute("lang", i18n.resolvedLanguage || "en");
i18n.on("languageChanged", (lng) => {
  document.documentElement.setAttribute("lang", lng || "en");
});

export default i18n;
