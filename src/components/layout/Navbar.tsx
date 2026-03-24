"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-batman-black/80 backdrop-blur-md py-4 shadow-lg shadow-batman-yellow/10" : "bg-transparent py-6"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="text-2xl font-black tracking-widest text-white hover:text-batman-yellow transition-colors duration-300">
          HARSHIT<span className="text-batman-yellow">.</span>
        </Link>
        <nav className="hidden md:flex gap-8 items-center text-sm font-semibold tracking-wider">
          {["ABOUT", "SKILLS", "PROJECTS", "TRAINING"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-300 hover:text-batman-yellow transition-colors group relative"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-batman-yellow transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
          <Link
            href="#contact"
            className="px-5 py-2 border-2 border-batman-yellow text-batman-yellow hover:bg-batman-yellow hover:text-batman-black transition-colors rounded-sm"
          >
            CONTACT
          </Link>
        </nav>
      </div>
    </motion.header>
  );
};
