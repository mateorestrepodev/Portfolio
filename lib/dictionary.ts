// lib/dictionary.ts

export type Language = "en" | "es";

export const dictionary = {
  en: {
    // --- SEO Metadata ---
    meta: {
      title: "Mateo Restrepo | Full Stack & Mobile Developer",
      description: "Senior Developer crafting high-performance web and mobile applications using Next.js, React Native, and TypeScript. 5+ years of experience.",
    },
    
    // --- Header & Navigation ---
    nav: {
      contact: "CONTACT",
      about: "ABOUT ME",
      skills: "SKILLS",
      projects: "PROJECTS",
      close: "Close",
    },

    // --- Section 1 (Home/Bio) ---
    home: {
      status: "Available for new projects",
      role: "Full Stack & Mobile Developer",
      bio: "Senior Developer with 5+ years of experience. I craft subtle, high-performance web and mobile applications using Next.js, React Native, and TypeScript.",
    },

    // --- Section 3 (Projects) ---
    projects: {
      title: "Projects",
      visitSite: "Visit Live Site",
      tapToOpen: "Tap to open",
    },

    // --- Section 4 (Experience & Skills) ---
    experience: {
      title: "EXPERIENCE",
      skillsTitle: "MY SKILLS",
    },

    // --- Modal About (Contact) ---
    aboutModal: {
      greeting: "Hello, I'm Mateo.",
      subtitle: "Web Developer | Creative Problem Solver",
      bio1: "I am a seasoned developer specialized in crafting high-performance digital products. With over 5 years of experience, I bridge the gap between complex engineering and intuitive design.",
      webDevTitle: "Web Development",
      webDevDesc: "Scalable web apps using Next.js, TypeScript, and Tailwind CSS. Optimized for SEO and speed.",
      mobileDevTitle: "Mobile Apps",
      mobileDevDesc: "Native-feel cross-platform applications built with React Native for iOS and Android.",
      ctaTitle: "Ready to start?",
      ctaDesc: "Find my contact details on the main navigation.",
      backBtn: "Back to Portfolio",
    }
  },

  es: {
    // --- SEO Metadata ---
    meta: {
      title: "Mateo Restrepo | Desarrollador Full Stack y Móvil",
      description: "Desarrollador Senior creando aplicaciones web y móviles de alto rendimiento con Next.js, React Native y TypeScript. Más de 5 años de experiencia.",
    },
    
    // --- Header & Navigation ---
    nav: {
      contact: "CONTACTO",
      about: "SOBRE MÍ",
      skills: "HABILIDADES",
      projects: "PROYECTOS",
      close: "Cerrar",
    },

    // --- Section 1 (Home/Bio) ---
    home: {
      status: "Disponible para nuevos proyectos",
      role: "Desarrollador Full Stack y Móvil",
      bio: "Desarrollador Senior con más de 5 años de experiencia. Creo aplicaciones web y móviles sutiles y de alto rendimiento usando Next.js, React Native y TypeScript.",
    },

    // --- Section 3 (Projects) ---
    projects: {
      title: "Proyectos",
      visitSite: "Visitar Sitio",
      tapToOpen: "Toca para abrir",
    },

    // --- Section 4 (Experience & Skills) ---
    experience: {
      title: "EXPERIENCIA",
      skillsTitle: "MIS HABILIDADES",
    },

    // --- Modal About (Contact) ---
    aboutModal: {
      greeting: "Hola, soy Mateo.",
      subtitle: "Desarrollador Web | Solucionador Creativo",
      bio1: "Soy un desarrollador experimentado especializado en crear productos digitales de alto rendimiento. Con más de 5 años de experiencia, cierro la brecha entre la ingeniería compleja y el diseño intuitivo.",
      webDevTitle: "Desarrollo Web",
      webDevDesc: "Aplicaciones web escalables usando Next.js, TypeScript y Tailwind CSS. Optimizadas para SEO y velocidad.",
      mobileDevTitle: "Aplicaciones Móviles",
      mobileDevDesc: "Aplicaciones multiplataforma con sensación nativa construidas con React Native para iOS y Android.",
      ctaTitle: "¿Listo para empezar?",
      ctaDesc: "Encuentra mis datos de contacto en la navegación principal.",
      backBtn: "Volver al Portafolio",
    }
  }
};