// lib/data.ts

// Importamos la "forma" del proyecto que acabamos de definir
import { Project } from './types';

// Esta es tu lista de proyectos.
// Llena esto con tus proyectos reales.
export const projectsData: Project[] = [
  {
    slug: 'web-odontologa',
    title: 'Landing Page Odontología',
    description: 'Sitio web para captación de pacientes.',
    imageUrl: '/public/glamto.webp',
    tags: ['Next.js', 'Tailwind'],
  },
  {
    slug: 'app-finanzas',
    title: 'App de Finanzas Personales',
    description: 'Aplicación para seguimiento de gastos.',
    imageUrl: '/public/empacol.svg',
    tags: ['Next.js', 'Supabase', 'TypeScript'],
  },
  {
    slug: 'otro-proyecto',
    title: 'Mi Portafolio',
    description: 'El portafolio que estás viendo ahora.',
    imageUrl: '/public/aei.webp',
    tags: ['React', 'Framer Motion'],
  },
  // ...agrega más proyectos aquí
];