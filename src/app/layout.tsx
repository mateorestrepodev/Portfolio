import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
// Si luego decides usar 'Manrope', solo cambias la importación aquí.
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// Configuración de Viewport para que la barra del navegador se vea negra en móviles
export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Evita zoom accidental en inputs en iOS
};

export const metadata: Metadata = {
  // Título optimizado para búsqueda
  title: {
    template: "%s | Mateo Restrepo",
    default: "Mateo Restrepo | Full Stack & Mobile Developer",
  },
  description:
    "Senior Developer with 5+ years of experience. Crafting high-performance web and mobile applications using Next.js, React Native, and TypeScript.",

  // Palabras clave para reclutadores
  keywords: [
    "Web Developer",
    "Mobile Developer",
    "Full Stack Developer",
    "React Native",
    "Next.js",
    "TypeScript",
    "Senior Developer",
    "Freelance",
    "Medellín",
  ],

  authors: [{ name: "Mateo Restrepo" }],
  creator: "Mateo Restrepo",

  icons: {
    icon: "/logoTeo.svg", // Asegúrate de que este archivo exista en /public
    apple: "/logoTeo.svg",
  },

  openGraph: {
    type: "website",
    locale: "en_US", // Importante para targeting en EE.UU.
    url: "https://teo9515.vercel.app/",
    title: "Mateo Restrepo | Full Stack & Mobile Developer",
    description: "Senior Developer crafting high-end digital experiences.",
    siteName: "Mateo Restrepo Portfolio",
    images: [
      {
        // Idealmente usa una captura de pantalla de tu web o una tarjeta de presentación
        url: "https://teo9515.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mateo Restrepo Portfolio",
      },
    ],
  },

  // Configuración para Twitter Cards (importante para compartir en redes)
  twitter: {
    card: "summary_large_image",
    title: "Mateo Restrepo | Full Stack & Mobile Developer",
    description: "High-performance web and mobile apps.",
    images: ["https://teo9515.vercel.app/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-black">
      {/* Agregamos 'bg-black text-white antialiased' para asegurar 
        el tema oscuro base y renderizado de fuente nítido 
      */}
      <body
        className={`${inter.className} bg-black text-white antialiased min-h-screen flex flex-col overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
