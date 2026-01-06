"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import LogoTEO from "./LogoTEO";
import { RiArrowRightLine, RiArrowLeftLine } from "react-icons/ri";
import { ModalAbout } from ".";
// --- Importamos los componentes de navegación ---
import SiteHeader from "./SiteHeader";
import SiteFooterNav from "./SiteFooterNav";

// --- Tus Proyectos ---
const projects = [
  {
    id: "p4",
    name: "AEI",
    img: "/images/aei.jpg",
    href: "https://aei-constructores.vercel.app/",
  },
  {
    id: "p2",
    name: "Empacol",
    img: "/images/empacol.jpg",
    href: "https://www.empacol.com/",
  },
  {
    id: "p3",
    name: "Glamto",
    img: "/images/glamto.jpg",
    href: "https://glamto.vercel.app/",
  },
  {
    id: "p1",
    name: "Liensso",
    img: "/images/liensso.jpg",
    href: "#",
  },
  {
    id: "p5",
    name: "Numo",
    img: "/images/numo.jpg",
    href: "#",
  },
];

// --- Componente Section3 ---
export default function Section3({ onSectionChange }: any) {
  const [page, setPage] = useState(0);
  // --- ¡NUEVO! Estado del Modal ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const paginate = (newDirection: number) => {
    let newPage = page + newDirection;
    if (newPage < 0) {
      newPage = projects.length - 1;
    } else if (newPage >= projects.length) {
      newPage = 0;
    }
    setPage(newPage);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        paginate(1);
      } else if (e.key === "ArrowLeft") {
        paginate(-1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [page]);

  return (
    <main
      className="bg-black text-white h-screen flex flex-col
                 relative overflow-hidden"
    >
      {/* === 1. BARRA DE NAVEGACIÓN SUPERIOR === */}
      <SiteHeader onSectionChange={onSectionChange} />

      <motion.div
        className="w-full h-[68%] flex items-center justify-center relative"
        initial={{ opacity: 0 }} // Inicia invisible
        animate={{ opacity: 1, transition: { duration: 0.5, delay: 0.7 } }} // Aparece suavemente
      >
        {/* Contenedor de las Cards */}
        <AnimatePresence initial={false}>
          <div className="relative w-full h-full flex items-center justify-center">
            {projects.map((project, index) => {
              const isActive = index === page;
              const numProjects = projects.length;
              let distance = index - page;

              // Lógica de "wrap-around"
              if (distance > numProjects / 2) {
                distance = distance - numProjects;
              } else if (distance < -numProjects / 2) {
                distance = distance + numProjects;
              }

              const zIndex = projects.length - Math.abs(distance);

              return (
                <motion.div
                  key={project.id}
                  className="w-[60%] lg:w-[40%] aspect-video absolute"
                  animate={{
                    x: `${distance * 20}%`,
                    scale: distance === 0 ? 1 : 0.7,
                    opacity: distance === 0 ? 1 : 0.4,
                    zIndex: zIndex,
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 30 }}
                  onClick={() => {
                    if (isActive) {
                      window.open(project.href, "_blank");
                    } else {
                      setPage(index);
                    }
                  }}
                >
                  <div
                    className={`relative w-full h-full rounded-lg overflow-hidden
                                shadow-2xl shadow-black/50 cursor-pointer group`}
                  >
                    <Image
                      src={project.img}
                      alt={project.name}
                      layout="fill"
                      objectFit="cover"
                      quality={100}
                    />

                    {/* Overlay sutil para las tarjetas NO activas */}
                    {!isActive && (
                      <div className="absolute inset-0 bg-black/50 z-10" />
                    )}

                    {/* Efecto de Hover (Corregido) */}
                    {isActive && (
                      <div
                        className="absolute inset-0 z-20 flex flex-col items-center 
                                   justify-center bg-black/70 
                                   opacity-0 group-hover:opacity-100 
                                   transition-opacity duration-300 ease-out"
                      >
                        <div
                          className="text-sm font-semibold bg-white text-black 
                                     px-5 py-2 rounded-md"
                        >
                          Ir al Sitio
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>

        {/* --- Controles del Slider (Botones) --- */}
        {/* --- ¡CAMBIO! De 'button' a 'motion.button' y añadida animación de entrada --- */}
        <motion.button
          onClick={() => paginate(-1)}
          className="absolute left-4 lg:left-16 top-1/2 -translate-y-1/2 z-30
                     text-white/50 hover:text-white transition-colors p-4"
          initial={{ opacity: 0, x: -20 }} // Inicia invisible y a la izquierda
          animate={{
            opacity: 1,
            x: 0,
            transition: { duration: 0.5, delay: 0.9 },
          }}
        >
          <RiArrowLeftLine size={30} />
        </motion.button>
        {/* --- ¡CAMBIO! De 'button' a 'motion.button' y añadida animación de entrada --- */}
        <motion.button
          onClick={() => paginate(1)}
          className="absolute right-4 lg:right-16 top-1/2 -translate-y-1/2 z-30
                     text-white/50 hover:text-white transition-colors p-4"
          initial={{ opacity: 0, x: 20 }} // Inicia invisible y a la derecha
          animate={{
            opacity: 1,
            x: 0,
            transition: { duration: 0.5, delay: 0.9 },
          }}
        >
          <RiArrowRightLine size={30} />
        </motion.button>
      </motion.div>

      {/* === 4. BARRA DE NAVEGACIÓN INFERIOR === */}
      <SiteFooterNav
        activeSection={3}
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
