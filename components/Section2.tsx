"use client";

import { motion } from "framer-motion";
import LogoTEO from "./LogoTEO"; // Importamos el logo
import React, { useState } from "react";
import Image from "next/image";

// --- Iconos para Redes Sociales ---
import { FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";
import SiteFooterNav from "./SiteFooterNav";
import ModalAbout from "./ModalAbout";

// --- Componente Section2 ---
export default function Section2({ onSectionChange }: any) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  // --- CONTENIDO DE LA SECCIÓN ---
  const aboutMe = {
    name: "Mateo",
    title: "Web Developer, Medellín",
    profileImage: "/teinho.png",
    bio: "Soy un desarrollador apasionado con 2 años de experiencia. Me especializo en crear experiencias web sutiles y funcionales con Next.js, Tailwind CSS y TypeScript.",
    status: "Disponible",
  };

  // Links de redes
  const socialLinks = [
    {
      icon: <FiLinkedin />,
      href: "https://www.linkedin.com/in/mateorestrepodev/",
    },
    { icon: <FiGithub />, href: "https://github.com/mateorestrepodev" },
    { icon: <FiInstagram />, href: "https://www.instagram.com/rpo95?" },
  ];

  // --- Variantes de animación ---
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

  return (
    <main className="bg-transparent text-white h-screen flex flex-col relative overflow-hidden">
      {/* === 1. BARRA DE NAVEGACIÓN SUPERIOR (Intacta) === */}
      <motion.header
        className="w-full  flex justify-between items-center z-30 pr-8  "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.5 } }}
      >
        <motion.div
          layoutId="teo-logo-wrapper"
          className="relative w-16 h-16 lg:w-20 lg:h-20"
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <LogoTEO className="w-full h-full " />
        </motion.div>

        <button
          className="text-sm font-medium border border-gray-700 px-5 py-2 
                     hover:bg-white hover:text-black transition-colors rounded-md duration-300"
        >
          CONTACT
        </button>
      </motion.header>

      {/* === CONTENIDO 50/50 (Intacto) === */}
      <div className="flex-1 flex flex-col lg:flex-row w-full h-full ">
        {/* --- LADO IZQUIERDO: TEXTO (Intacto) --- */}
        {/* Sigue teniendo z-20, que es MÁS ALTO que el z-10 de la imagen nueva */}
        <div className="w-full  lg:w-1/2 flex flex-col space-y-4 justify-end p-8">
          <motion.div
            className="flex items-center gap-2"
            variants={contentVariants}
            custom={1}
            initial="hidden"
            animate="visible"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-md bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-md h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-sm text-green-400">{aboutMe.status}</span>
          </motion.div>

          <motion.h1
            className="text-6xl lg:text-8xl font-semibold uppercase"
            variants={contentVariants}
            custom={2}
            initial="hidden"
            animate="visible"
          >
            {aboutMe.name}
          </motion.h1>

          <motion.h2
            className="text-xl lg:text-2xl text-gray-400"
            variants={contentVariants}
            custom={3}
            initial="hidden"
            animate="visible"
          >
            {aboutMe.title}
          </motion.h2>

          <motion.p
            className="text-base text-gray-300 max-w-lg"
            variants={contentVariants}
            custom={4}
            initial="hidden"
            animate="visible"
          >
            {aboutMe.bio}
          </motion.p>
        </div>

        {/* --- LADO DERECHO: IMAGEN --- */}
        {/* ***** ESTOS SON LOS ÚNICOS CAMBIOS ***** */}
        <motion.div
          // 1. 'absolute' para sacarlo del flujo.
          // 2. 'top-0 right-0' para pegarlo a la esquina superior derecha.
          // 3. 'h-full' para que ocupe toda la altura (reemplaza h-80 lg:h-auto).
          // 4. 'z-10' para ponerlo DETRÁS del texto (z-20) y del header (z-30).
          className="w-full lg:w-1/2 h-full absolute top-0 right-0 z-10"
          initial={{ opacity: 0, x: 50 }} // Animación de entrada desde la derecha
          animate={{
            opacity: 1,
            x: 0,
            transition: { duration: 0.6, delay: 0.8, ease: "easeOut" },
          }}
        >
          <Image
            src={aboutMe.profileImage}
            alt="Foto de perfil de TEO"
            fill={true}
            // 5. 'object-center' para centrar la imagen (opcional pero recomendado)
            className="object-cover object-center filter grayscale opacity-80 pr-9"
            quality={100}
            priority // Es buena idea añadir priority a la imagen principal (LCP)
          />
        </motion.div>
        {/* ***** FIN DE LOS CAMBIOS ***** */}
      </div>

      {/* === 3. "RENDIJITA" DE REDES SOCIALES (Intacto) === */}
      <motion.div
        className="absolute top-[220px] right-4 lg:right-8 z-30 flex flex-col gap-5"
        initial={{ opacity: 0, x: 50 }}
        animate={{
          opacity: 1,
          x: 0,
          transition: { duration: 0.5, delay: 1.2 },
        }}
      >
        {socialLinks.map((link, index) => (
          <a
            key={index}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-white transition-colors"
          >
            {React.cloneElement(link.icon, { size: 20 })}
          </a>
        ))}
      </motion.div>

      {/* === 4. BARRA DE NAVEGACIÓN INFERIOR (Intacto) === */}

      <SiteFooterNav
        activeSection={2}
        onSectionChange={onSectionChange}
        onOpenModal={handleOpenModal}
      />
      {isModalOpen && (
        <ModalAbout isOpen={isModalOpen} onClose={handleCloseModal} />
      )}
    </main>
  );
}
