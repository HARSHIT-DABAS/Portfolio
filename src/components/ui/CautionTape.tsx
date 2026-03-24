"use client";
import { motion } from "framer-motion";

export const CautionTape = () => (
  <div className="w-full h-16 relative overflow-hidden bg-batman-yellow border-y-[6px] border-black my-16 shadow-[0_10px_30px_rgba(253,224,71,0.1)] flex items-center -skew-y-2 z-20">
    <div 
      className="absolute inset-0 opacity-40 mix-blend-multiply" 
      style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 40px, #000 40px, #000 80px)' }}
    ></div>
    
    <motion.div 
      className="flex whitespace-nowrap z-10 font-black tracking-[0.4em] text-2xl text-black py-2 drop-shadow-sm"
      animate={{ x: [0, -1500] }}
      transition={{ ease: "linear", duration: 15, repeat: Infinity }}
    >
      {Array.from({length: 30}).map((_, i) => (
        <span key={i} className="mx-8 bg-batman-yellow px-1">
          CAUTION: GCPD ACTIVE INVESTIGATION // DO NOT CROSS //
        </span>
      ))}
    </motion.div>
  </div>
);
