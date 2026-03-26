// lib/types.ts

export interface Project {
  slug: string;
  title: string;
  description: string;
  imageUrl: string; 
  tags: string[];
  href: string; // Añadido para que el botón de tu slider pueda redirigir al sitio en vivo
}