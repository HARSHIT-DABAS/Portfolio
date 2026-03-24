"use client";
import { motion } from "framer-motion";

export const SectionHeading = ({ children, align = "left" }: { children: React.ReactNode, align?: "left" | "center" | "right" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left"}`}
    >
      <h2 className="text-4xl md:text-5xl font-black tracking-widest text-white uppercase relative inline-block">
        {children}
        <span className="absolute -bottom-3 left-0 w-1/2 h-[4px] bg-batman-yellow"></span>
      </h2>
    </motion.div>
  );
};
