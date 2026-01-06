// components/SiteHeader.tsx
"use client";

import { motion } from "framer-motion";
import LogoTEO from "./LogoTEO";

// Definimos las props que recibe.
// 'onSectionChange' es por si quieres que el logo o 'CONTACT' hagan algo
interface SiteHeaderProps {
  onSectionChange: (section: number) => void;
}

export default function SiteHeader({ onSectionChange }: SiteHeaderProps) {
  return (
    <motion.header
      // Padding horizontal y superior para alinear al borde
      className="w-full flex justify-between items-center z-30 
                 pr-6 "
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.5 } }}
    >
      {/* --- Logo (Izquierda) --- */}
      <motion.div
        layoutId="teo-logo-wrapper" // El ID de animación
        className="relative w-16 h-16 lg:w-20 lg:h-20"
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <LogoTEO className="w-full h-full" />
      </motion.div>

      {/* --- Botón de Contacto (Derecha) --- */}
      <button
        className="text-sm font-medium border border-gray-700 px-5 py-2 
                   hover:bg-white hover:text-black transition-colors rounded-md duration-300"
        // onClick={() => ...} (Aquí puedes abrir tu ModalContact)
      >
        CONTACT
      </button>
    </motion.header>
  );
}
