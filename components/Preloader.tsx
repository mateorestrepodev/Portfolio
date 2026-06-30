"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import LogoTEO from "./LogoTEO";

// =======================================================
// --- 1. Constantes y Hooks (Optimización) ---
// =======================================================

// MOVIDO FUERA DEL COMPONENTE:
// Al definirlo aquí, la referencia nunca cambia y solucionamos el error de ESLint
// sin necesidad de usar useMemo.
const PROJECTS = [
  { id: "p1", name: "Liensso", img: "/liensso.webp" },
  { id: "p2", name: "Epico", img: "/epico.webp" },
  { id: "p3", name: "Ebc", img: "/ebc.webp" },
  { id: "p4", name: "AEI", img: "/aei.webp" },
  { id: "p5", name: "Empacol", img: "/empacol.jpg" },
  { id: "p6", name: "Glamto", img: "/glamto.jpg" },
  { id: "p7", name: "Numo", img: "/numo.jpg" },
];

const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const updateMousePosition = (ev: MouseEvent) => {
      setMousePosition({ x: ev.clientX, y: ev.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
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
    const timer = setTimeout(() => onRemove(image.id), 500);
    return () => clearTimeout(timer);
  }, [image.id, onRemove]);

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, x: "-50%", y: "-50%" },
    visible: {
      opacity: 1,
      scale: 1,
      x: "-50%",
      y: "-50%",
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      x: "-50%",
      y: "-50%",
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      // Clases responsivas: w-48 en móvil, w-96 en desktop
      className="absolute w-[80%] md:w-[60%] lg:w-[45%] aspect-[20.9/9]  "
      style={{ top: image.y, left: image.x }}
      variants={imageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <Image
        src={image.src}
        alt="Project Preview"
        fill
        className="object-cover filter grayscale"
        sizes="(max-width: 768px) 192px, 384px"
      />
    </motion.div>
  );
};

// =======================================================
// --- 2. Componente Principal Preloader ---
// =======================================================

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const { x, y } = useMousePosition();
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [isThrottled, setIsThrottled] = useState(false);
  const [images, setImages] = useState<ImageItem[]>([]);

  // Timer para finalizar el preloader (5 segundos)
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Handler para remover imágenes
  const handleRemoveImage = useCallback((id: number) => {
    setImages((prevImages) => prevImages.filter((img) => img.id !== id));
  }, []);

  // Función auxiliar para añadir imagen (memorizada)
  const addImage = useCallback((posX: number, posY: number) => {
    // Usamos functional state update para obtener el índice correcto sin añadir dependencias cíclicas
    setCurrentProjectIndex((prevIndex) => {
      const imgSource = PROJECTS[prevIndex].img; // Usamos la constante externa

      setImages((prevImages) => [
        ...prevImages,
        {
          id: Date.now() + Math.random(),
          src: imgSource,
          x: posX,
          y: posY,
        },
      ]);

      return (prevIndex + 1) % PROJECTS.length;
    });
  }, []);

  // Manejo del Mouse (Desktop)
  const handleMouseMove = () => {
    if (isThrottled) return;
    setIsThrottled(true);
    addImage(x, y);
    setTimeout(() => setIsThrottled(false), 400);
  };

  // --- AUTO-PLAY PARA MÓVIL (Responsive) ---
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    if (isMobile) {
      const interval = setInterval(() => {
        const randomX = Math.random() * window.innerWidth;
        const randomY = Math.random() * window.innerHeight;
        addImage(randomX, randomY);
      }, 600); // Velocidad del autoplay

      return () => clearInterval(interval);
    }
  }, [addImage]);

  return (
    <main
      // h-[100dvh] asegura que ocupe todo el alto en navegadores móviles (sin barra de URL)
      className="bg-black text-white h-[100dvh] w-screen flex justify-center items-center relative overflow-hidden touch-none overscroll-none cursor-pointer"
      onMouseMove={handleMouseMove}
      onClick={onComplete}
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

      <motion.div className="z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          layoutId="teo-logo-wrapper"
          // Logo responsivo
          className="relative w-[250px] h-[250px] md:w-[400px] md:h-[400px] z-30 drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
        >
          <LogoTEO className="w-full h-full" />
        </motion.div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-xs text-gray-600 animate-pulse pointer-events-none whitespace-nowrap">
        Tap or move to interact
      </div>
    </main>
  );
}
