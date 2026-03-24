"use client";
import { SectionHeading } from "../ui/SectionHeading";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Link from "next/link";

const projectsData = [
  {
    title: "ReVibe - Sustainable Event Platform",
    date: "Nov' 25",
    description: [
      "Developed a sustainability-focused event management platform enabling users to create, discover, and participate in eco-friendly events with real-time carbon tracking.",
      "Offers dynamic data from MongoDB, responsive UI, carbon-footprint calculations, event creation & RSVPs, and secure user authentication with Clerk.",
      "Integrated AI sustainability assistant, email notifications, reward badges, and community eco-stories.",
    ],
    tech: ["MERN Stack", "Clerk Auth", "AI Integration"],
    github: "https://github.com/shivam6677ojh/Revibe"
  },
  {
    title: "Online Note Taking App",
    date: "Aug' 25",
    description: [
      "Developed a secure full-stack note-taking platform with CRUD operations, search, and filtering features.",
      "Implemented JWT authentication, protected routes, and middleware to ensure secure user access and data privacy.",
      "Built RESTful APIs using Node.js, Express, and integrated MongoDB for persistent storage.",
    ],
    tech: ["MERN Stack", "JWT Auth", "REST APIs"],
    github: "https://github.com/HARSHIT-DABAS/Online-Note-Taking"
  },
  {
    title: "SmartSales Dashboard",
    date: "Mar' 25",
    description: [
      "Developed an interactive Excel-based sales analytics dashboard to visualize real-world mobile sales data.",
      "Features dynamic charts, slicers, KPI indicators, pivot tables, and automated calculations.",
      "Performed end-to-end data cleaning, transformation, and modeling for actionable intelligence.",
    ],
    tech: ["MS Excel", "Data Analysis", "Interactive Visuals"],
    github: null
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-batman-black relative">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading>MISSIONS / PROJECTS</SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
          {projectsData.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      whileHover={{ y: -10 }}
      className="bg-[#0f0f0f] border border-batman-gray/40 p-8 flex flex-col h-full group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-batman-yellow/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"></div>

      {/* Content wrapper with z-index to ensure clickability */}
      <div className="relative z-10 flex flex-col flex-grow">

      {/* Date badge */}
      <div className="absolute top-0 right-0 bg-batman-yellow text-batman-black px-4 py-1 text-xs font-bold tracking-widest translate-x-full group-hover:translate-x-0 transition-transform duration-300">
        {project.date}
      </div>

      <div className="flex justify-between items-start mb-6">
        <h3 className="text-2xl font-black tracking-wide text-white group-hover:text-batman-yellow transition-colors duration-300">
          {project.title}
        </h3>
      </div>

      <div className="flex-grow space-y-4 text-gray-400 text-sm leading-relaxed mb-8">
        {project.description.map((desc: string, i: number) => (
          <p key={i} className="flex gap-2 items-start">
            <span className="text-batman-yellow mt-1">▹</span>
            {desc}
          </p>
        ))}
      </div>

      <div className="mt-auto">
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t: string, i: number) => (
            <span key={i} className="text-xs font-bold text-gray-500 uppercase tracking-widest bg-batman-gray/20 px-2 py-1">
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          {project.github && (
            <Link
              href={project.github}
              target="_blank"
              className="flex items-center gap-2 text-sm font-bold text-gray-300 hover:text-batman-yellow transition-colors"
            >
              <Github size={18} /> GITHUB
            </Link>
          )}
        </div>
      </div>
      
      {/* End content wrapper */}
      </div>
    </motion.div>
  );
};
