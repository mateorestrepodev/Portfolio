// components/ProjectCard.tsx

import Link from "next/link";
import Image from "next/image";
import { Project } from "../lib/types"; // Ajusta la ruta

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/proyectos/${project.slug}`} className="block group">
      <div
        className="
          overflow-hidden 
          rounded-lg 
          bg-gray-800 
          shadow-lg
          shadow-white
          transition-all 
          duration-300 
          ease-in-out
          {/* --- CAMBIO: Quitamos 'transform -rotate-3 hover:rotate-0' --- */}
          hover:scale-105 {/* Esto se verá genial en el plano 3D */}
          hover:shadow-2xl
          hover:shadow-blue-500/30
        "
      >
        {/* Usamos las clases compactas de la última vez */}
        <Image
          src={project.imageUrl}
          alt={project.title}
          width={400}
          height={300}
          className="w-full h-32 object-cover"
        />
        <div className="p-3">
          <h3 className="text-lg font-bold text-white">{project.title}</h3>
          <p className="mt-1 text-gray-300 text-xs">{project.description}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs font-semibold text-blue-300 bg-blue-900/50 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
