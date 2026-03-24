"use client";
import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";

export const Resume = () => {
  return (
    <section className="py-20 px-6 bg-batman-black border-y border-batman-gray/30 relative overflow-hidden">
      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black tracking-widest text-white uppercase mb-8"
        >
          ACCESS FULL DOSSIER
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-10"
        >
          <a 
            href="/cv.pdf" 
            download 
            className="flex items-center gap-3 px-8 py-4 bg-batman-yellow text-batman-black font-black tracking-widest hover:bg-white transition-colors duration-300 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(253,224,71,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]"
          >
            <Download size={20} /> DOWNLOAD CV
          </a>
          
          <a 
            href="/cv.pdf" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-3 px-8 py-4 border-2 border-batman-gray text-gray-300 font-bold tracking-widest hover:border-batman-yellow hover:text-batman-yellow transition-colors duration-300"
          >
            <FileText size={20} /> VIEW CV
          </a>
        </motion.div>
      </div>
    </section>
  );
};
