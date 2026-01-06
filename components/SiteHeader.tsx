// components/SiteHeader.tsx
"use client";

import { motion } from "framer-motion";
import LogoTEO from "./LogoTEO";

interface SiteHeaderProps {
  onSectionChange: (section: number) => void;
}

export default function SiteHeader({ onSectionChange }: SiteHeaderProps) {
  return (
    <motion.header
      // absolute top-0: Para que flote sobre el fondo negro/imagen sin empujar contenido.
      // items-center: Alinea verticalmente el logo y el botón (centro con centro).
      // px-6 pt-6: Margen interno para que no quede pegado a los bordes.
      className="absolute top-0 left-0 w-full flex justify-between items-center z-40 px-6 pt-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.5 } }}
    >
      {/* --- Logo (Izquierda) --- */}
      <motion.div
        layoutId="teo-logo-wrapper"
        // AJUSTE DE TAMAÑO: w-20 (80px) móvil -> lg:w-28 (112px) desktop
        className="relative w-20 h-20 lg:w-28 lg:h-28 cursor-pointer"
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        onClick={() => onSectionChange(1)} // Al hacer click vuelve al inicio
      >
        <LogoTEO className="w-full h-full drop-shadow-lg" />
      </motion.div>

      {/* --- Botón de Contacto (Directo a WhatsApp) --- */}
      <a
        // REEMPLAZA EL NÚMERO CON EL TUYO (código país + número, sin espacios ni +)
        href="https://wa.me/573192391641?text=Hola%20Mateo,%20vi%20tu%20portafolio%20y%20quisiera%20hablar."
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium border border-gray-600 px-6 py-2 
                   bg-black/20 backdrop-blur-sm text-white rounded-md
                   hover:bg-white hover:text-black transition-colors duration-300"
      >
        CONTACT
      </a>
    </motion.header>
  );
}
