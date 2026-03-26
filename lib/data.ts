// lib/data.ts

import { Project } from './types';

export const projectsData: Project[] = [
  
  {
    slug: 'numo-finanzas',
    title: 'Numo',
    description: 'Full-stack personal finance application for real-time tracking and analytics.',
    imageUrl: '/numo.jpg', 
    tags: ['Next.js', 'Supabase', 'TypeScript'],
    href: 'https://numocol.vercel.app/',
  },
  {
    slug: 'liensso-arquitectura',
    title: 'Liensso Architecture',
    description: 'High-performance digital portfolio for an architecture firm with advanced animations.',
    imageUrl: '/liensso.jpg',
    tags: ['React', 'Framer Motion', 'TypeScript'],
    href: 'https://www.liensso.co/',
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
    slug: 'aei-constructores',
    title: 'AEI Constructores',
    description: 'Corporate website optimized for SEO and lead generation in the engineering sector.',
    imageUrl: '/aei.jpg',
    tags: ['Next.js', 'Tailwind CSS'],
    href: 'https://www.aeiconstructores.com/',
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