"use client";

import { motion } from "framer-motion";
import LogoTEO from "./LogoTEO";
import {
  RiUser3Line,
  RiCodeSSlashLine,
  RiLayoutMasonryLine,
  RiFileDownloadLine, // <-- Nuevo icono para el CV
} from "react-icons/ri";

interface SiteFooterNavProps {
  activeSection: number;
  onSectionChange: (section: number) => void;
  onOpenModal: () => void;
}

export default function SiteFooterNav({
  activeSection,
  onSectionChange,
  onOpenModal,
}: SiteFooterNavProps) {
  // Clases base para desktop y móvil
  const desktopBtnClasses =
    "hidden md:flex items-center justify-center gap-2 text-sm font-semibold px-3 py-2 rounded-md transition-all uppercase tracking-wide";
  const mobileBtnClasses =
    "md:hidden p-3 rounded-full transition-all flex items-center justify-center";

  return (
    <motion.div
      // Aumenté el max-w en móvil a 380px para que los 5 botones quepan perfectamente sin apretarse.
      className="fixed bottom-6 left-0 right-0 mx-auto w-[90%] z-50 max-w-[380px]
                 md:absolute md:bottom-10 md:right-9 md:left-auto md:mx-0 md:w-auto md:max-w-none"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 1 } }}
    >
      <div
        className="flex items-center justify-between md:justify-center gap-2 md:gap-4 px-5 py-3 md:px-4 md:py-2
                   bg-black/60 backdrop-blur-xl md:bg-white/0 md:backdrop-blur-lg 
                   rounded-2xl md:rounded-md border border-white/10 shadow-2xl md:shadow-lg"
      >
        {/* === 1. LOGO HOME (Sección 1) === */}
        <button
          className={`w-11 h-11 hover:scale-105 rounded-md transition-colors ${
            activeSection === 1
              ? "bg-white text-black"
              : "bg-transparent text-white"
          }`}
          onClick={() => onSectionChange(1)}
        >
          <LogoTEO className="w-full h-full" />
        </button>

        {/* Separador Visual Móvil */}
        <div className="w-px h-8 bg-white/20 md:hidden"></div>

        {/* === 2. BOTÓN ABOUT ME === */}
        <button
          className={`${desktopBtnClasses} text-gray-400 hover:text-white`}
          onClick={onOpenModal}
        >
          About Me
        </button>
        <button
          className={`${mobileBtnClasses} text-white/70 hover:text-white hover:bg-white/10`}
          onClick={onOpenModal}
        >
          <RiUser3Line size={24} />
        </button>

        {/* === 3. BOTÓN HABILIDADES === */}
        <button
          className={`${desktopBtnClasses} ${
            activeSection === 4
              ? "bg-white text-black"
              : "bg-transparent text-gray-400 hover:text-white"
          }`}
          onClick={() => onSectionChange(4)}
        >
          Skills
        </button>
        <button
          className={`${mobileBtnClasses} ${
            activeSection === 4
              ? "bg-white text-black shadow-lg shadow-white/20"
              : "text-white/70 hover:text-white hover:bg-white/10"
          }`}
          onClick={() => onSectionChange(4)}
        >
          <RiCodeSSlashLine size={24} />
        </button>

        {/* === 4. BOTÓN PROYECTOS === */}
        <button
          className={`${desktopBtnClasses} ${
            activeSection === 3
              ? "bg-white text-black"
              : "bg-transparent text-gray-400 hover:text-white"
          }`}
          onClick={() => onSectionChange(3)}
        >
          Projects
        </button>
        <button
          className={`${mobileBtnClasses} ${
            activeSection === 3
              ? "bg-white text-black shadow-lg shadow-white/20"
              : "text-white/70 hover:text-white hover:bg-white/10"
          }`}
          onClick={() => onSectionChange(3)}
        >
          <RiLayoutMasonryLine size={24} />
        </button>

        {/* Separador Visual Desktop */}
        <div className="hidden md:block w-px h-6 bg-white/20 mx-2"></div>

        {/* === 5. BOTÓN DOWNLOAD CV (NUEVO CTA PRINCIPAL) === */}
        {/* Desktop: Destaca al ser de texto blanco sólido y tener un pequeño icono */}
        <a
          href="/cv.pdf"
          download="Mateo_Restrepo_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={`${desktopBtnClasses} text-white hover:text-green-400 border border-white/20 hover:border-green-400/50 hover:bg-green-400/10`}
        >
          CV <RiFileDownloadLine size={16} />
        </a>

        {/* Mobile: Destaca visualmente sobre los demás iconos grises */}
        <a
          href="/cv.pdf"
          download="Mateo_Restrepo_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={`${mobileBtnClasses} text-white bg-white/10 border border-white/20 hover:bg-green-400/20 hover:text-green-400 hover:border-green-400/50`}
        >
          <RiFileDownloadLine size={24} />
        </a>
      </div>
    </motion.div>
  );
}
