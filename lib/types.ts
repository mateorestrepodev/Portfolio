// lib/types.ts

// ... (Aquí pueden estar otras 'types' o 'interfaces' que ya tengas)

// Agrega esta nueva interfaz:
export interface Project {
  slug: string;
  title: string;
  description: string;
  imageUrl: string; // Ruta a tu imagen (ej: /images/proyecto-1.jpg)
  tags: string[];
}