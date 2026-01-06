"use client";

import React from "react";
import { motion } from "framer-motion";
import { RiCloseLine, RiSmartphoneLine, RiGlobalLine } from "react-icons/ri";

interface ModalContactProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ModalContact({ isOpen, onClose }: ModalContactProps) {
  if (!isOpen) return null;

  return (
    // P-4 asegura que siempre haya margen contra el borde de la pantalla
    <div className="fixed w-full inset-0 flex items-center justify-center backdrop-blur-md bg-black/70 z-[99] p-4">
      <motion.div
        // --- AJUSTES DE TAMAÑO ---
        // max-w-lg: Un ancho máximo más contenido (menos ancho que antes).
        // max-h-[85vh]: Altura máxima del 85% de la pantalla para evitar desbordes verticales.
        // overflow-y-auto: Scroll interno si el contenido es muy largo en móviles pequeños.
        className="relative bg-[#0a0a0a] text-white border border-white/10 rounded-lg shadow-2xl 
                   w-full max-w-lg max-h-[85vh] overflow-y-auto flex flex-col"
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
      >
        {/* Header Decorativo (más pequeño) */}
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

        {/* --- Botón de Cierre --- */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors z-20"
        >
          <RiCloseLine size={24} />
        </button>

        {/* Padding reducido a p-6 para que sea más compacto */}
        <div className="p-6 relative z-10">
          {/* --- HEADER COMPACTO --- */}
          <div className="mb-6 border-b border-white/10 pb-4">
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Mateo Restrepo
            </h1>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="text-gray-400 text-sm">
                Full Stack Developer
              </span>
              <span className="w-1 h-1 bg-gray-600 rounded-full" />
              <span className="text-green-400 text-xs font-semibold bg-green-400/10 px-2 py-0.5 rounded border border-green-400/20">
                5+ Years Exp.
              </span>
            </div>
          </div>

          {/* --- BIO & SERVICIOS --- */}
          <div className="space-y-5 text-gray-300 text-sm md:text-base leading-relaxed">
            <p>
              Seasoned developer crafting high-performance digital products.
              Bridging the gap between complex engineering and intuitive design.
            </p>

            {/* Grid de Servicios (Más compacto) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Web */}
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <div className="flex items-center gap-2 mb-1 text-white font-medium text-sm">
                  <RiGlobalLine className="text-blue-400" size={16} />
                  <span>Web Dev</span>
                </div>
                <p className="text-xs text-gray-400">
                  Scalable apps with <strong>Next.js, TS & Tailwind</strong>.
                </p>
              </div>

              {/* Mobile */}
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <div className="flex items-center gap-2 mb-1 text-white font-medium text-sm">
                  <RiSmartphoneLine className="text-purple-400" size={16} />
                  <span>Mobile Apps</span>
                </div>
                <p className="text-xs text-gray-400">
                  Cross-platform solutions with <strong>React Native</strong>.
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-500 italic">
              Solving real-world problems through clean code.
            </p>
          </div>

          {/* --- FOOTER CTA --- */}
          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-gray-500">
              Contact details on main nav.
            </span>
            <button
              onClick={onClose}
              className="text-sm font-medium text-white hover:text-gray-300 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
