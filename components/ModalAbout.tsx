// components/ModalContact.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { RiCloseLine } from "react-icons/ri";
// Eliminamos las importaciones de FiMail, FiLinkedin, FiGithub ya que no se usan en este archivo

interface ModalContactProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ModalContact({ isOpen, onClose }: ModalContactProps) {
  if (!isOpen) return null;

  return (
    // Overlay principal con desenfoque
    <div className="fixed w-full inset-0 flex items-start justify-end backdrop-blur-lg bg-black/60 z-[99]">
      <motion.div
        // --- ESTILO DE LA TARJETA: Glassmorphism Oscuro y Borde Sutil ---
        className="relative bg-black/80 text-white border-l border-white/10 rounded-bl-xl shadow-2xl 
                   w-11/12 md:w-2/5 lg:w-1/4 h-full p-8 text-left max-h-screen overflow-y-auto"
        initial={{ opacity: 0, x: 100 }} // Entrada
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100 }} // Salida (mismo vector que la entrada)
        transition={{ duration: 0.4 }}
      >
        {/* --- Botón de Cierre Integrado --- */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors z-10"
          aria-label="Cerrar modal"
        >
          <RiCloseLine size={28} />
        </button>

        {/* --- TÍTULO --- */}
        <h1 className="text-4xl font-bold text-white mb-2 border-b border-gray-700 pb-2">
          Hola, soy Mateo Restrepo
        </h1>

        {/* --- SUBTÍTULO Y ROL --- */}
        <h2 className="text-lg font-medium text-gray-400 mb-8">
          Web Developer | Solucionador de Problemas
        </h2>

        {/* --- CONTENIDO ESTRUCTURADO --- */}
        <div className="flex flex-col space-y-6">
          <p className="text-white text-base">
            Soy un individuo tranquilo, apasionado por la creatividad, el
            aprendizaje y la solución de problemas. Disfruto de viajar y del
            diseño limpio.
          </p>

          <p className="text-white text-base border-t border-gray-700 pt-5">
            Mi enfoque está en el desarrollo web de alta calidad con **Next.js,
            TailwindCSS, y TypeScript**.
          </p>

          {/* --- LLAMADA A LA ACCIÓN (SIN ENLACES DIRECTOS AQUÍ) --- */}
          <div className="mt-4 pt-4 border-t border-gray-700">
            <h3 className="text-lg font-semibold text-gray-300">
              ¡Hablemos de tu proyecto!
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Encuentra todos mis enlaces y métodos de contacto directo en la
              barra lateral de la sección **SOBRE MÍ**.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
