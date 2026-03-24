"use client";
import { motion, useScroll, useTransform } from "framer-motion";

export const ScrollTimelineBatman = () => {
  const { scrollYProgress } = useScroll();
  
  // Transform scroll progress from 0 to 1 into vertical movement
  // e.g., move the Batman icon down the screen as user scrolls down
  const y = useTransform(scrollYProgress, [0, 1], ["-100%", "900%"]);

  return (
    <div className="fixed top-0 right-4 md:right-12 h-screen z-50 pointer-events-none w-10 flex flex-col items-center overflow-hidden">
      {/* Thread line */}
      <motion.div 
        className="w-[1px] bg-batman-yellow/40 origin-top"
        style={{ scaleY: scrollYProgress, height: "100%" }}
      />
      
      {/* Hanging Batman Icon */}
      <motion.div
        className="absolute top-0 w-10 h-10 bg-contain bg-center bg-no-repeat drop-shadow-[0_0_8px_rgba(253,224,71,0.6)]"
        style={{ y, backgroundImage: "url('/BatmanHanging.png')" }}
      />
    </div>
  );
};
