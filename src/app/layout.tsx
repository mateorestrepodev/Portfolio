import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Podríamos cambiar a una fuente más "arquitectónica" como 'Manrope' o 'Space Grotesk' luego.
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// Configuración SEO y Social completa para atraer clientes
export const metadata: Metadata = {
  title: "Mateo Restrepo | Creative Developer",
  description:
    "Web Developer specialized in Next.js, Tailwind CSS & TypeScript. Creating high-end digital experiences.",
  icons: {
    icon: "/logoTeo.svg",
  },
  openGraph: {
    title: "Portfolio Mateo Restrepo",
    description: "Web Developer focused on high-end digital experiences.",
    url: "https://rpo95.vercel.app/",
    siteName: "Mateo Restrepo Portfolio",
    images: [
      {
        url: "https://rpo95.vercel.app/path/to/logoTeo.svg", // Asegúrate de tener una imagen OG real (1200x630px) para compartir
        width: 800,
        height: 800,
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
