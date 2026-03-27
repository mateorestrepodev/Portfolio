// components/Section1.tsx
"use client";

import { motion } from "framer-motion";
import LogoTEO from "./LogoTEO";
import React, { useState } from "react";
import Image from "next/image";
import { FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";
import SiteHeader from "./SiteHeader";
import SiteFooterNav from "./SiteFooterNav";
import { ModalAbout } from ".";

export default function Section1({ onSectionChange }: any) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const aboutMe = {
    name: "Mateo",
    title: "Full Stack & Mobile Developer",
    profileImage: "/teinho.png",
    // Cambio: "scalable" (escalable) o "intuitive" (intuitivas) en lugar de "subtle"
    bio: "Software Engineer with 5+ years of experience. I craft scalable, high-performance web and mobile applications using Next.js, React Native, and TypeScript, bridging complex engineering with intuitive design.",
    status: "Available to work", // "Available to work" es un poco más claro que solo "Available"
  };

  const socialLinks = [
    {
      icon: <FiLinkedin />,
      href: "https://www.linkedin.com/in/mateorestrepodev/",
    },
    { icon: <FiGithub />, href: "https://github.com/mateorestrepodev" },
    { icon: <FiInstagram />, href: "https://www.instagram.com/rpo95?" },
  ];

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2 + 0.5,
        type: "spring",
        stiffness: 100,
      },
    }),
  };

  return (
    <main className="bg-black text-white h-[100dvh] flex flex-col relative overflow-hidden">
      {/* 1. BARRA DE NAVEGACIÓN SUPERIOR */}
      <SiteHeader onSectionChange={onSectionChange} />

      {/* === CONTENIDO PRINCIPAL === */}
      <div className="flex-1 flex flex-col lg:flex-row w-full h-full relative">
        {/* --- LADO IZQUIERDO: TEXTO (ABAJO) --- */}
        {/* Mantenemos justify-end y pb-36 para que se quede abajo y libre del footer */}
        <div className="w-full h-full lg:w-1/2 flex flex-col space-y-2 lg:space-y-4 justify-end px-8 pt-8 pb-36 lg:p-16 z-20 relative pointer-events-none lg:pointer-events-auto">
          <motion.div
            className="flex items-center gap-2 pointer-events-auto"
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
            className="text-5xl sm:text-6xl lg:text-8xl font-semibold uppercase pointer-events-auto"
            variants={contentVariants}
            custom={2}
            initial="hidden"
            animate="visible"
          >
            {aboutMe.name}
          </motion.h1>

          <motion.h2
            className="text-lg sm:text-xl lg:text-2xl text-gray-400 pointer-events-auto"
            variants={contentVariants}
            custom={3}
            initial="hidden"
            animate="visible"
          >
            {aboutMe.title}
          </motion.h2>

          <motion.p
            className="text-sm sm:text-base text-gray-300 max-w-lg pointer-events-auto"
            variants={contentVariants}
            custom={4}
            initial="hidden"
            animate="visible"
          >
            {aboutMe.bio}
          </motion.p>
        </div>

        {/* --- LADO DERECHO: IMAGEN --- */}
        <motion.div
          className="w-full h-full absolute top-0 right-0 z-0 lg:w-1/2 lg:z-10"
          initial={{ opacity: 0, x: 50 }}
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
            className="object-cover object-center filter grayscale 
                       opacity-30 blur-sm 
                       lg:opacity-80 lg:blur-0 lg:pr-9"
            quality={100}
            priority
          />
        </motion.div>
      </div>

      {/* === REDES SOCIALES (CENTRADAS VERTICALMENTE) === */}
      <motion.div
        // CAMBIO CLAVE: 'top-1/2' y '-translate-y-1/2' las centra perfectamente en el eje Y.
        className="flex absolute top-1/2 -translate-y-1/2 right-4 lg:right-8 z-30 flex-col gap-5"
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
            className="text-white/80 hover:text-white transition-colors"
          >
            {React.cloneElement(link.icon, { size: 24 })}
            {/* Aumenté un poco el tamaño del icono a 24 para mejor toque en móvil */}
          </a>
        ))}
      </motion.div>

      {/* BARRA DE NAVEGACIÓN INFERIOR */}
      <SiteFooterNav
        activeSection={1}
        onSectionChange={onSectionChange}
        onOpenModal={handleOpenModal}
      />

      {/* ModalAbout */}
      {isModalOpen && (
        <ModalAbout isOpen={isModalOpen} onClose={handleCloseModal} />
      )}
    </main>
  );
}
