import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'es' | 'en';

export const translations = {
  es: {
    nav: { proyectos: 'Proyectos', metodo: 'Cómo trabajo', notas: 'Notas', contacto: 'Contacto', cv: 'Descargar CV', language: 'IDIOMA' },
    hero: {
      eyebrow: 'AI Automation Engineer · Full Stack',
      place: 'Buenos Aires · remoto o híbrido · inglés C1',
      title: 'Construyo agentes y automatizaciones con IA que la gente usa en su trabajo.',
      p: 'Entiendo cómo trabaja quien lo va a usar, automatizo su proceso con LLM, agentes y n8n, y lo llevo a producción con TypeScript, React y Supabase. Mi producto principal, Plinth, ya lo usa un asesor inmobiliario.',
      proofValue: '6 propiedades en 40 min',
      proofLabel: 'captadas con Plinth el primer día de uso. Antes: unas 10 por mes.',
      ctaCase: 'Ver el caso de Plinth',
      ctaCv: 'Descargar CV',
      status: 'Disponible para trabajar',
      localTime: 'en Buenos Aires',
      copyEmail: 'Copiar mail',
    },
    projects: { title: 'Proyectos', role: 'Rol', readCase: 'Leer el caso de estudio', viewCode: 'Ver código', viewDemo: 'Probar la demo', enlarge: 'Ampliar captura', close: 'Cerrar' },
    notes: { title: 'Notas', intro: 'Cómo resolví problemas concretos en mis productos.', read: 'Leer nota', back: 'Volver al portfolio', next: 'Siguiente nota' },
    about: {
      title: 'Sobre mí',
      p1: 'Soy Ramiro Mauer, AI Automation Engineer en Buenos Aires. Me siento con quien tiene el problema, entiendo su proceso, lo automatizo con IA y lo pongo en producción, desde la interfaz hasta la base de datos.',
      p2: 'Programo desde fines de 2022 y aprendo just in time: cuando algo técnico me frena, lo resuelvo y queda sumado a lo que sé hacer. Busco un equipo donde llevar la IA a procesos reales que la gente use todos los días.',
    },
    contact: { title: 'Hablemos', subtitle: 'Estoy abierto a puestos de automatización con IA, AI engineering y desarrollo full stack, remotos o híbridos en Buenos Aires.', copy: 'Copiar mail', copied: 'Copiado' },
    toast: { emailCopied: 'Mail copiado' },
    skip: 'Saltar al contenido',
    menu: {
      open: 'Abrir el menú de comandos',
      placeholder: 'Buscar una sección o acción…',
      empty: 'Nada coincide con esa búsqueda.',
      hint: 'para moverte, Enter para abrir',
      groupGo: 'Ir a',
      groupDo: 'Acciones',
      case: 'Caso de estudio de Plinth',
      about: 'Sobre mí',
      toggleLang: 'Ver en inglés',
    },
    footer: { backToTop: 'Volver arriba', colophon: 'Diseñado y construido por Ramiro con Claude Code. Vite, React y Tailwind, publicado en Vercel.', source: 'Ver el código' },
  },
  en: {
    nav: { proyectos: 'Projects', metodo: 'How I work', notas: 'Notes', contacto: 'Contact', cv: 'Download CV', language: 'LANGUAGE' },
    hero: {
      eyebrow: 'AI Automation Engineer · Full Stack',
      place: 'Buenos Aires · remote or hybrid · English C1',
      title: 'I build AI agents and automations that people use in their work.',
      p: 'I learn how the people who will use it work, automate their process with LLMs, agents, and n8n, and ship it to production with TypeScript, React, and Supabase. My main product, Plinth, is already used by a real estate agent.',
      proofValue: '6 listings in 40 min',
      proofLabel: 'secured with Plinth on day one. Before: about 10 per month.',
      ctaCase: 'See the Plinth case study',
      ctaCv: 'Download CV',
      status: 'Available for work',
      localTime: 'in Buenos Aires',
      copyEmail: 'Copy email',
    },
    projects: { title: 'Projects', role: 'Role', readCase: 'Read the case study', viewCode: 'View code', viewDemo: 'Try the demo', enlarge: 'Enlarge screenshot', close: 'Close' },
    notes: { title: 'Notes', intro: 'How I solved concrete problems in my products.', read: 'Read note', back: 'Back to portfolio', next: 'Next note' },
    about: {
      title: 'About me',
      p1: "I'm Ramiro Mauer, an AI Automation Engineer in Buenos Aires. I sit down with the people who have the problem, learn their process, automate it with AI, and ship it to production, from the interface to the database.",
      p2: 'I have been programming since late 2022 and I learn just in time: when something technical blocks me, I solve it and it becomes part of what I can do. I am looking for a team where I can bring AI into real processes that people use every day.',
    },
    contact: { title: "Let's talk", subtitle: 'I am open to AI automation, AI engineering, and full-stack roles, remote or hybrid in Buenos Aires.', copy: 'Copy email', copied: 'Copied' },
    toast: { emailCopied: 'Email copied' },
    skip: 'Skip to content',
    menu: {
      open: 'Open the command menu',
      placeholder: 'Search a section or action…',
      empty: 'Nothing matches that search.',
      hint: 'to move, Enter to open',
      groupGo: 'Go to',
      groupDo: 'Actions',
      case: 'Plinth case study',
      about: 'About me',
      toggleLang: 'View in Spanish',
    },
    footer: { backToTop: 'Back to top', colophon: 'Designed and built by Ramiro with Claude Code. Vite, React and Tailwind, deployed on Vercel.', source: 'View the code' },
  },
};

interface LanguageContextType {
  lang: Language;
  toggleLanguage: () => void;
  t: typeof translations.es;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const readInitial = (): Language => {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'en' || q === 'es') return q;
    if (window.location.hash === '#en') return 'en';
    const saved = localStorage.getItem('lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    /* storage unavailable */
  }
  return 'es';
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(readInitial);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => {
    setLang(prev => {
      const next = prev === 'es' ? 'en' : 'es';
      try {
        localStorage.setItem('lang', next);
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
