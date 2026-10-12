// lib/data.ts

import { Project } from './types';

export const projectsData: Project[] = [
    {
      slug: 'liensso-arquitectura',
      title: 'Liensso Architecture',
      description: 'High-performance digital portfolio for an architecture firm with advanced animations.',
      imageUrl: '/liensso.webp',
      tags: ['React', 'Framer Motion', 'TypeScript'],
      href: 'https://www.liensso.co/',
    },
    {
      slug: 'estudio-epico',
      title: 'Estudio ēpico',
      description: 'Full-stack bespoke e-commerce and catalog management system for an interior design firm. Engineered with a custom Supabase database, 3D model visualization, and dynamic variant pricing.',
      imageUrl: '/epico.webp', 
      tags: ['Next.js', 'Supabase', 'TypeScript', 'Tailwind CSS', 'Zustand'],
      href: 'https://www.estudioepico.com/',
    },
    {
      slug: 'mr-medellin-private-tours',
      title: 'MR Medellin Private Tours',
      description: 'Digital platform for a luxury private transportation and tour brand in Medellín and Guatapé. Engineered with a custom quote system, Next.js frontend, and a robust Supabase database architecture.',
      imageUrl: '/mr.webp', 
      tags: ['Next.js', 'Supabase', 'TypeScript', 'Tailwind CSS'],
      href: 'https://mrtours.co/', // Añade aquí el dominio de MR cuando esté en producción
    },
    {
      slug: 'ebc',
      title: 'Etiquette Build Corp',
      description: 'Full-stack bespoke e-commerce and catalog management system for an interior design firm. Engineered with a custom Supabase database, 3D model visualization, and dynamic variant pricing.',
      imageUrl: '/ebc.webp', 
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand'],
      href: 'https://ebc-canada.vercel.app/',
    },
    {
      slug: 'aei-constructores',
      title: 'AEI Constructores',
      description: 'Corporate website optimized for SEO and lead generation in the engineering sector.',
      imageUrl: '/aei.webp',
      tags: ['Next.js', 'Tailwind CSS'],
      href: 'https://www.aeiconstructores.com/',
    },
    {
      slug: 'aei-actas-app',
      title: 'AEI Internal Dashboard',
      description: 'Secure enterprise application for project document management, featuring drag-and-drop uploads and automated PDF reporting.',
      imageUrl: '/aeiapp.png', 
      tags: ['Next.js', 'React', 'PDF Generation', 'Supabase'],
      href: '', 
    },
    {
      slug: 'numo-finanzas',
      title: 'Numo',
      description: 'Full-stack personal finance application for real-time tracking and analytics.',
      imageUrl: '/numo.jpg', 
      tags: ['Next.js', 'Supabase', 'TypeScript'],
      href: 'https://numocol.vercel.app/',
    },
    {
      slug: 'glamto-petcare',
      title: 'Glamto',
      description: 'Comprehensive booking and management platform for a specialized pet care facility.',
      imageUrl: '/glamto.jpg',
      tags: ['Next.js', 'React', 'Node.js'],
      href: 'https://webglamto.vercel.app/',
    },
    {
      slug: 'empacol-b2b',
      title: 'Empacol',
      description: 'Digital catalog and B2B interface streamlining the packaging supply chain.',
      imageUrl: '/empacol.jpg',
      tags: ['React', 'CSS Modules'],
      href: 'https://empacol.vercel.app/',
    }
];