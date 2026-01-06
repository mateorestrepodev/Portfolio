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
// Importamos el ModalAbout
import { ModalAbout } from ".";

interface Section4Props {
  onSectionChange: (section: number) => void;
}

// (Tu array de skills se mantiene igual)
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

  // --- ¡NUEVO! Estado del Modal ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  // (Lógica de paginación y variantes se mantienen igual)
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
    enter: {
      opacity: 0,
      y: 10,
    },
    center: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: { duration: 0.2, ease: "easeIn" },
    },
  };

  return (
    <main className="bg-black text-white h-screen flex flex-col relative overflow-hidden">
      {/* === 1. BARRA DE NAVEGACIÓN SUPERIOR === */}
      <SiteHeader onSectionChange={onSectionChange} />

      {/* === CONTENIDO 50/50: SKILLS Y EXPERIENCE === */}
      <div
        className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-10
                   px-8 md:px-12 lg:px-16 py-8"
      >
        {/* --- LADO IZQUIERDO: EXPERIENCE --- */}
        <div className="w-full lg:w-1/2 font-semibold flex flex-col justify-start text-white space-y-6 z-20">
          <motion.h1
            className="text-5xl text-center"
            variants={contentVariants}
            custom={1}
            initial="hidden"
            animate="visible"
          >
            EXPERIENCE
          </motion.h1>

          <motion.div
            className="relative h-48"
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

          <motion.div
            className="w-full h-12 flex items-center justify-center gap-4"
            variants={contentVariants}
            custom={3}
            initial="hidden"
            animate="visible"
          >
            <button
              onClick={() => paginate(-1)}
              className="text-white/50 hover:text-white transition-colors p-2 
                         border border-white/50 rounded-full"
            >
              <RiArrowUpLine size={24} />
            </button>
            <button
              onClick={() => paginate(1)}
              className="text-white/50 hover:text-white transition-colors p-2 
                         border border-white/50 rounded-full"
            >
              <RiArrowDownLine size={24} />
            </button>
          </motion.div>
        </div>

        {/* --- LADO DERECHO: MY SKILLS --- */}
        <div className="w-full lg:w-1/2 flex flex-col justify-start space-y-6 z-20">
          <motion.h1
            className="text-5xl text-center font-semibold"
            variants={contentVariants}
            custom={1}
            initial="hidden"
            animate="visible"
          >
            MY SKILLS
          </motion.h1>

          <motion.div
            className="w-full overflow-hidden h-48 flex items-center"
            variants={contentVariants}
            custom={2}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className="flex gap-10"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                ease: "linear",
                duration: 20,
                repeat: Infinity,
              }}
            >
              {skills.map((skill, i) => (
                <div key={`s1-${i}`} className="flex-none">
                  <SkillCard h2={skill.h2} src={skill.src} />
                </div>
              ))}
              {skills.map((skill, i) => (
                <div key={`s2-${i}`} className="flex-none">
                  <SkillCard h2={skill.h2} src={skill.src} />
                </div>
              ))}
            </motion.div>
          </motion.div>

          <div className="w-full h-12" />
        </div>
      </div>

      {/* === 4. BARRA DE NAVEGACIÓN INFERIOR === */}
      {/* Pasamos el nuevo handler 'handleOpenModal' */}
      <SiteFooterNav
        activeSection={4}
        onSectionChange={onSectionChange}
        onOpenModal={handleOpenModal}
      />

      {/* Renderizamos el ModalAbout */}
      {isModalOpen && (
        <ModalAbout isOpen={isModalOpen} onClose={handleCloseModal} />
      )}
    </main>
  );
}
