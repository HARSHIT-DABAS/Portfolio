"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export const VerticalClock = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  return (
    <div className="fixed top-[70%] left-4 md:left-8 -translate-y-1/2 z-50 pointer-events-none mix-blend-difference hidden md:block">
      <motion.div 
        className="text-batman-yellow font-black tracking-[0.5em] text-sm transform -rotate-90 origin-left whitespace-nowrap drop-shadow-[0_0_8px_rgba(253,224,71,0.5)] flex items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <span>SYS TIME</span> 
        <span className="w-8 h-[1px] bg-batman-yellow"></span>
        <span className="font-mono text-lg tracking-[0.3em] font-normal">{time}</span>
      </motion.div>
    </div>
  );
};
