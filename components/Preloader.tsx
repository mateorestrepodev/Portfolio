// components/Preloader.tsx
"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import LogoTEO from "./LogoTEO";

// =======================================================
// --- 1. Hooks y Componentes Auxiliares (Integrados) ---
// =======================================================

const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const updateMousePosition = (ev: MouseEvent) => {
      setMousePosition({ x: ev.clientX, y: ev.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
    };
  }, []);
  return mousePosition;
};

interface ImageItem {
  id: number;
  src: string;
  x: number;
  y: number;
}

const FadingImage: React.FC<{
  image: ImageItem;
  onRemove: (id: number) => void;
}> = ({ image, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(image.id);
    }, 500);
    return () => clearTimeout(timer);
  }, [image.id, onRemove]);

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, filter: "brightness(1.0)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "brightness(1.0)",
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      filter: "brightness(1.5)",
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      className="w-96 h-64 fixed pointer-events-none z-10"
      style={{ top: image.y - 128, left: image.x - 192 }}
      variants={imageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <Image
        src={image.src}
        alt="Hover preview"
        quality={100}
        width={384}
        height={256}
        className="object-cover w-full h-full filter grayscale"
      />
    </motion.div>
  );
};

// =======================================================
// --- 2. Componente Principal Preloader ---
// =======================================================

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const { x, y } = useMousePosition();

  // Array de imágenes para el remolino (basado en tus proyectos)
  const projects = [
    { id: "p1", name: "AEI", img: "/images/aei.jpg" },
    { id: "p2", name: "Empacol", img: "/images/empacol.jpg" },
    { id: "p3", name: "Glamto", img: "/images/glamto.jpg" },
    { id: "p4", name: "Liensso", img: "/images/liensso.jpg" },
    { id: "p5", name: "Numo", img: "/images/numo.jpg" },
  ];

  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [isThrottled, setIsThrottled] = useState(false);
  const [images, setImages] = useState<ImageItem[]>([]);

  // --- LÓGICA DE PRELOADER: Temporizador de 5 segundos ---
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete(); // Llama a onComplete al finalizar el tiempo
    }, 5000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Función para borrar una imagen específica (estabilizada con useCallback)
  const handleRemoveImage = useCallback((id: number) => {
    setImages((prevImages) => prevImages.filter((img) => img.id !== id));
  }, []);

  // Lógica de Throttle y Secuencia (El Remolino)
  const handleMouseMove = () => {
    if (isThrottled) return;
    setIsThrottled(true);

    const newImage: ImageItem = {
      id: Date.now(),
      src: projects[currentProjectIndex].img,
      x: x,
      y: y,
    };

    setImages((prevImages) => [...prevImages, newImage]);
    setCurrentProjectIndex((prevIndex) => (prevIndex + 1) % projects.length);

    setTimeout(() => {
      setIsThrottled(false);
    }, 400);
  };

  // Función para saltar con un clic
  const handleSkip = () => {
    onComplete();
  };

  return (
    // 'cursor-pointer' en el main para permitir el salto con clic
    <main
      className="bg-black text-white h-screen flex justify-center items-center relative p-3 cursor-pointer"
      onMouseMove={handleMouseMove} // Dispara el remolino
      onClick={handleSkip} // Permite al usuario saltar el preloader
    >
      <AnimatePresence>
        {images.map((image) => (
          <FadingImage
            key={image.id}
            image={image}
            onRemove={handleRemoveImage}
          />
        ))}
      </AnimatePresence>

      {/* === LOGO (El Héroe) === */}
      <motion.div className="z-20 flex flex-col items-center justify-center space-y-4 text-center pointer-events-none">
        <motion.div
          layoutId="teo-logo-wrapper"
          className="relative w-[400px] h-[400px] z-30 drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
        >
          <LogoTEO className="w-full h-full" />
        </motion.div>
      </motion.div>

      {/* Indicador de salto */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-xs text-gray-600 animate-pulse pointer-events-none">
        Click anywhere to enter
      </div>
    </main>
  );
}
