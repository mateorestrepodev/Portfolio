"use client";

import React, { useState, useEffect } from "react";
import { motion, PanInfo } from "framer-motion";
import Image from "next/image";
import { RiArrowRightLine, RiArrowLeftLine } from "react-icons/ri";
import { ModalAbout } from ".";
import SiteHeader from "./SiteHeader";
import SiteFooterNav from "./SiteFooterNav";

// IMPORTANTE: Importamos la data estructurada desde lib/data
import { projectsData } from "../lib/data";

export default function Section3({ onSectionChange }: any) {
  const [page, setPage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  // --- LÓGICA DE PAGINACIÓN ---
  const paginate = (newDirection: number) => {
    let newPage = page + newDirection;
    if (newPage < 0) {
      newPage = projectsData.length - 1;
    } else if (newPage >= projectsData.length) {
      newPage = 0;
    }
    setPage(newPage);
  };

  // --- LÓGICA DE SWIPE (Arrastrar) ---
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const handleDragEnd = (e: any, { offset, velocity }: PanInfo) => {
    const swipe = swipePower(offset.x, velocity.x);

    if (swipe < -swipeConfidenceThreshold) {
      paginate(1);
    } else if (swipe > swipeConfidenceThreshold) {
      paginate(-1);
    }
  };

  // --- ATAJOS DE TECLADO ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") paginate(1);
      else if (e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [page]);

  return (
    <main className="bg-black text-white h-[100dvh] flex flex-col relative overflow-hidden">
      {/* 1. HEADER */}
      <SiteHeader onSectionChange={onSectionChange} />

      {/* === TÍTULO "PROJECTS" === */}
      <motion.h1
        className="absolute top-40 lg:top-48 w-full text-center text-4xl lg:text-5xl font-semibold text-white uppercase tracking-widest z-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.5 } }}
      >
        Projects
      </motion.h1>

      {/* === ÁREA DEL SLIDER === */}
      <div className="flex-1 flex items-center justify-center relative w-full perspective-1000">
        <div className="relative w-full h-[60vh] flex items-center justify-center">
          {projectsData.map((project, index) => {
            const isActive = index === page;
            const numProjects = projectsData.length;
            let distance = index - page;

            if (distance > numProjects / 2) distance -= numProjects;
            else if (distance < -numProjects / 2) distance += numProjects;

            const zIndex = projectsData.length - Math.abs(distance);

            return (
              <motion.div
                key={project.slug} // Usamos slug como key
                className="absolute w-[80%] md:w-[60%] lg:w-[45%] aspect-[20.9/9]  rounded-lg shadow-2xl"
                style={{ zIndex }}
                animate={{
                  x: `${distance * 15}%`,
                  scale: isActive ? 1 : 0.85,
                  opacity: isActive ? 1 : 0.3,
                  rotateY: distance * -5,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                drag={isActive ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                onClick={() => {
                  if (isActive && project.href)
                    window.open(project.href, "_blank");
                  else setPage(index);
                }}
              >
                <div
                  className={`relative w-full h-full rounded-lg overflow-hidden cursor-pointer group border border-white/10 bg-gray-900`}
                >
                  <Image
                    src={project.imageUrl} // Usamos imageUrl
                    alt={project.title} // Usamos title
                    fill
                    className={`object-cover transition-all duration-500
                      ${isActive ? "grayscale-0" : "grayscale filter"}`}
                    sizes="(max-width: 768px) 80vw, 50vw"
                    priority={isActive}
                  />

                  {!isActive && (
                    <div className="absolute inset-0 bg-black/60 z-10" />
                  )}

                  {/* HOVER CON INFORMACIÓN TÉCNICA */}
                  {isActive && (
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-6 text-center
                                    bg-black/80 opacity-0 group-hover:opacity-100 
                                    transition-opacity duration-300 backdrop-blur-sm z-20"
                    >
                      <h3 className="text-2xl md:text-3xl font-bold mb-2 text-white">
                        {project.title}
                      </h3>

                      <p className="text-xs md:text-sm text-gray-300 mb-4 max-w-sm hidden sm:block">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap justify-center gap-2 mb-4 md:mb-6">
                        {/* Usamos tags en lugar de stack */}
                        {project.tags.map((tech, i) => (
                          <span
                            key={i}
                            className="text-[10px] md:text-xs font-medium bg-white/10 border border-white/20 text-green-400 px-2 py-1 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <span className="text-xs md:text-sm font-semibold bg-white text-black px-4 md:px-6 py-2 rounded-lg transform scale-95 hover:scale-105 transition-transform pointer-events-none">
                        Visit Live Site
                      </span>
                    </div>
                  )}

                  {isActive && (
                    <div className="lg:hidden absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white/80 border border-white/20 z-30">
                      Tap to open
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* --- CONTROLES --- */}
        <div className="absolute w-full flex justify-between px-4 md:px-12 pointer-events-none z-50">
          <button
            onClick={() => paginate(-1)}
            className="pointer-events-auto p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/10 
                        text-white/70 hover:text-white hover:bg-white/10 transition-all"
          >
            <RiArrowLeftLine size={28} />
          </button>
          <button
            onClick={() => paginate(1)}
            className="pointer-events-auto p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/10 
                        text-white/70 hover:text-white hover:bg-white/10 transition-all"
          >
            <RiArrowRightLine size={28} />
          </button>
        </div>
      </div>

      {/* 4. FOOTER NAV */}
      <SiteFooterNav
        activeSection={3}
        onSectionChange={onSectionChange}
        onOpenModal={handleOpenModal}
      />
      {isModalOpen && (
        <ModalAbout isOpen={isModalOpen} onClose={handleCloseModal} />
      )}
    </main>
  );
}
