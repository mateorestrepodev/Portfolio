// components/Section4.tsx
"use client";

import { RiArrowUpLine, RiArrowDownLine } from "react-icons/ri";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import SkillCard from "./SkillCard";
import VerticalSlider from "./VerticalSlider";
import { experiences } from "../types";
import SiteHeader from "./SiteHeader";
import SiteFooterNav from "./SiteFooterNav";
import { ModalAbout } from ".";

interface Section4Props {
  onSectionChange: (section: number) => void;
}

const skills = [
  { h2: "JavaScript", src: "/js.webp" },
  { h2: "CSS", src: "/css.webp" },
  { h2: "Html", src: "/html.webp" },
  { h2: "NextJs", src: "/next.webp" },
  { h2: "TailwindCss", src: "/tailwind.webp" },
  { h2: "ReactJs", src: "/react.webp" },
  { h2: "Git", src: "/git.webp" },
  { h2: "Sketchup", src: "/sketchup.webp" },
];

export default function Section4({ onSectionChange }: Section4Props) {
  const [current, setCurrent] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const paginate = (direction: number) => {
    setCurrent((prev) => {
      let next = prev + direction;
      if (next < 0) {
        next = experiences.length - 1;
      } else if (next >= experiences.length) {
        next = 0;
      }
      return next;
    });
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2 + 0.8,
        type: "spring",
        stiffness: 100,
      },
    }),
  };

  const sliderTextVariants = {
    enter: { opacity: 0, y: 10 },
    center: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: "easeIn" } },
  };

  return (
    <main className="bg-black text-white h-[100dvh] flex flex-col relative overflow-hidden">
      {/* 1. HEADER */}
      <SiteHeader onSectionChange={onSectionChange} />

      {/* === CONTENIDO PRINCIPAL === */}
      {/* flex-1 y justify-center centran todo el bloque verticalmente en la pantalla */}
      <div className="flex-1 flex flex-col items-center justify-center w-full px-4 md:px-12 lg:px-16 pb-16 pt-20">
        {/* GRID DE CONTENIDO:
           - lg:flex-row: En desktop una al lado de la otra.
           - items-start: CLAVE para la alineación. Alinea ambas columnas al TOP.
           - gap-12 lg:gap-32: Separación generosa entre columnas.
        */}
        <div className="flex flex-col lg:flex-row items-start justify-center gap-12 lg:gap-24 w-full max-w-7xl pt-10">
          {/* --- LADO IZQUIERDO: EXPERIENCE --- */}
          {/* space-y-8 para separar Título del Contenido */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start space-y-8 z-20">
            <motion.h1
              className="text-4xl lg:text-5xl font-semibold text-center lg:text-left tracking-wide"
              variants={contentVariants}
              custom={1}
              initial="hidden"
              animate="visible"
            >
              EXPERIENCE
            </motion.h1>

            <motion.div
              className="relative w-full h-40 lg:h-48"
              variants={contentVariants}
              custom={2}
              initial="hidden"
              animate="visible"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={current}
                  variants={sliderTextVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute w-full"
                >
                  <VerticalSlider experience={experiences[current]} />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Botones de Paginación */}
            <motion.div
              className="flex gap-4 w-full justify-center items-center"
              variants={contentVariants}
              custom={3}
              initial="hidden"
              animate="visible"
            >
              <button
                onClick={() => paginate(-1)}
                className="text-white/50 hover:text-white transition-colors p-3 border border-white/30 rounded-full hover:border-white"
              >
                <RiArrowUpLine size={24} />
              </button>
              <button
                onClick={() => paginate(1)}
                className="text-white/50 hover:text-white transition-colors p-3 border border-white/30 rounded-full hover:border-white"
              >
                <RiArrowDownLine size={24} />
              </button>
            </motion.div>
          </div>

          {/* --- LADO DERECHO: MY SKILLS --- */}
          {/* space-y-8 asegura que el contenido empiece a la misma altura que Experience */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start space-y-3 md:space-y-8 z-20">
            <motion.h1
              className="text-4xl lg:text-5xl font-semibold text-center lg:text-left tracking-wide"
              variants={contentVariants}
              custom={1}
              initial="hidden"
              animate="visible"
            >
              MY SKILLS
            </motion.h1>

            <motion.div
              className="w-full overflow-hidden h-40 lg:h-48 flex items-center"
              variants={contentVariants}
              custom={2}
              initial="hidden"
              animate="visible"
            >
              <motion.div
                className="flex gap-8 lg:gap-12"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  ease: "linear",
                  duration: 25, // Un poco más lento para elegancia
                  repeat: Infinity,
                }}
              >
                {/* Loop infinito de skills */}
                {[...skills, ...skills].map((skill, i) => (
                  <div
                    key={`skill-${i}`}
                    className="flex-none transform scale-90 lg:scale-100 origin-left"
                  >
                    <SkillCard h2={skill.h2} src={skill.src} />
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 4. FOOTER NAV */}
      <SiteFooterNav
        activeSection={4}
        onSectionChange={onSectionChange}
        onOpenModal={handleOpenModal}
      />

      {/* Modal */}
      {isModalOpen && (
        <ModalAbout isOpen={isModalOpen} onClose={handleCloseModal} />
      )}
    </main>
  );
}
