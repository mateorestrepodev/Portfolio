"use client";

import React from "react";
import { Experience } from "../types"; // Asegúrate de que la ruta a 'types' sea correcta

// La interfaz sigue recibiendo una sola experiencia
interface VerticalSliderProps {
  experience: Experience;
}

export default function VerticalSlider({ experience }: VerticalSliderProps) {
  return (
    // --- ¡CAMBIOS CLAVE! ---
    // 1. Quitamos 'items-center' y 'text-center'
    // 2. Añadimos 'items-start' y 'text-left' para alinear todo
    <div
      className="absolute flex flex-col w-full md:w-10/12 
                 items-start text-left p-6"
      // La altura (h-48) es controlada por Section4, esto es perfecto
    >
      {/* Este es un layout mucho más profesional y limpio:
        1. Compañía (Grande y audaz)
        2. Título (Más sutil)
        3. Duración (Pequeña y gris)
        4. Descripción (Párrafo)
      */}

      {/* 1. Compañía */}
      <h2 className="text-2xl font-bold text-white">{experience.company}</h2>

      {/* 2. Título */}
      <h3 className="text-lg font-medium text-gray-300">{experience.title}</h3>

      {/* 3. Duración */}
      <p className="text-sm text-gray-500 mt-1">{experience.duration}</p>

      {/* 4. Descripción */}
      <p className="text-base text-gray-400 mt-3">{experience.description}</p>
    </div>
  );
}
