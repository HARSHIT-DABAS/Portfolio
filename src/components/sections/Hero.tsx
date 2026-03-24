"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Scale the batmobile up and move it slightly down to simulate it moving forward
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-batman-black flex items-center justify-center">
      {/* Background Image Container */}
      <motion.div
        style={{ scale, y, opacity }}
        className="absolute inset-0 z-0 origin-bottom"
      >
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/Batmobile.png')" }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-batman-black/40 via-batman-black/60 to-batman-black" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.h1 
          className="text-5xl md:text-8xl font-black text-white tracking-widest drop-shadow-[0_0_15px_rgba(253,224,71,0.5)]"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          HARSHIT <span className="text-batman-yellow">DABAS</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-6 inline-block relative group"
        >
          <div className="absolute inset-0 bg-batman-yellow blur-xl opacity-20 group-hover:opacity-50 transition-opacity duration-500 rounded-full"></div>
          <p className="text-lg md:text-2xl font-bold tracking-[0.2em] text-gray-300 relative uppercase">
            Java Backend Developer
          </p>
        </motion.div>

        <motion.p
          className="max-w-xl mx-auto mt-8 text-gray-400 text-sm md:text-base tracking-wider leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Building secure, scalable backend architectures and APIs for the digital frontier.
        </motion.p>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-xs tracking-widest text-batman-yellow uppercase">Scroll</span>
        <motion.div 
          className="w-[2px] h-12 bg-batman-yellow/30 relative overflow-hidden"
        >
          <motion.div 
            className="w-full h-1/2 bg-batman-yellow absolute top-0"
            animate={{ top: ["-50%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};
