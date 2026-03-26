import { MouseEventHandler } from "react";
export interface ButtonCustomProps {
    title: string;
    containerStyles?: string;
    handleClick?: MouseEventHandler<HTMLButtonElement>
    disabled?: boolean;
}

export interface Experience {
    title: string;
    company: string;
    duration: string;
    description: string;
  }
  
  export const experiences: Experience[] = [
    {
      title: "Freelance Full Stack Developer",
      company: "Independent",
      duration: "Jan 2024 - Present",
      description: "Designing and developing custom web applications, landing pages, and digital solutions for international clients using Next.js, React, TypeScript, and Tailwind CSS. Focused on performance, scalability, and delivering high-converting user interfaces."
    },
    {
      title: "Technical Founder & Lead Developer", // En lugar de solo "CEO", esto grita "Yo lo programé"
      company: "Glamto",
      duration: "Apr 2023 - Jan 2024",
      description: "Architected and built the complete digital infrastructure for a pet care business. Developed the web platform from scratch to manage bookings, user accounts, and services, driving the business's online presence."
    },
    {
      title: "Frontend Developer",
      company: "PrevalentWare",
      // Ajusté las fechas para que no se solapen y mantengan los 5 años aprox.
      duration: "Jan 2021 - Apr 2023", 
      description: "Collaborated in an agile environment to create beautiful, responsive, and high-performance web applications. Leveraged Next.js, React, and Tailwind CSS to translate UI/UX designs into functional, accessible code."
    },
    {
      title: "Digital Operations Lead", // En lugar de "Wooden Boss" y "billing"
      company: "Empacol",
      duration: "Jun 2020 - Dec 2020",
      description: "Managed department operations and implemented digital workflows to streamline billing and inventory processes, bridging the gap between physical operations and digital management."
    }
  ];
    
 