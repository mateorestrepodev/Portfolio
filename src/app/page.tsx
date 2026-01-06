"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Componentes
import Preloader from "../../components/Preloader";
import { Section1, Section2, Section3 } from "../../components";
import Section4 from "../../components/Section4";

export default function Home() {
  const [isPreloading, setIsPreloading] = useState(true);
  const [activeSection, setActiveSection] = useState(1);

  const handleSectionChange = (section: number) => {
    setActiveSection(section);
  };

  const handlePreloaderComplete = () => {
    setIsPreloading(false);
  };

  // Scroll al top cada vez que cambia la sección (útil para mobile)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSection]);

  // Función auxiliar para renderizar la sección actual
  // Esto mantiene el return del JSX mucho más limpio
  const renderSection = () => {
    switch (activeSection) {
      case 1:
        return <Section1 onSectionChange={handleSectionChange} />;
      case 2:
        return <Section2 onSectionChange={handleSectionChange} />;
      case 3:
        return <Section3 onSectionChange={handleSectionChange} />;
      case 4:
        return <Section4 onSectionChange={handleSectionChange} />;
      default:
        return <Section1 onSectionChange={handleSectionChange} />;
    }
  };

  return (
    // min-h-screen asegura que ocupe toda la pantalla en mobile
    // overflow-hidden previene scrollbars indeseados durante las animaciones
    <main className="bg-black min-h-screen w-full overflow-hidden relative">
      <AnimatePresence mode="wait">
        {isPreloading ? (
          <motion.div
            key="preloader-screen"
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="absolute inset-0 z-50"
          >
            <Preloader onComplete={handlePreloaderComplete} />
          </motion.div>
        ) : (
          <motion.div
            key={`section-${activeSection}`} // Clave única basada en la sección activa
            initial={{ opacity: 0, y: 20 }} // Animación sutil de entrada (estilo arquitecto)
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} // Easing personalizado elegante
            className="w-full h-full"
          >
            {renderSection()}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
