"use client";
import { SectionHeading } from "../ui/SectionHeading";
import { motion } from "framer-motion";

const skillsData = [
  { category: "Languages", items: ["Java", "Python", "C++", "C", "SQL"] },
  { category: "Tools/Platforms", items: ["VS Code", "Git & GitHub", "MS Excel", "Power BI"] },
  { category: "Databases", items: ["MySQL", "MongoDB"] },
  { category: "Soft Skills", items: ["Problem-Solving", "Strategic Thinking", "Adaptability", "Decision-Making"] },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-[#050505] relative overflow-hidden">
      {/* Background bats/particles can go here */}
      <div className="absolute top-20 right-10 opacity-5">
        <svg fill="#fff" viewBox="0 0 24 24" className="w-64 h-64 rotate-12"><path d="M22 6s-2 3-4 3c-1 0-2-1-3-1-2 0-3 3-3 3s-1-3-3-3c-1 0-2 1-3 1-2 0-4-3-4-3s1 5 4 6c2 1 3 4 3 4s1-3 3-4c1-1 2-1 3-1 1 0 2 0 3 1 2 1 3 4 3 4s1-3 3-4c3-1 4-6 4-6z"/></svg>
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <SectionHeading align="center">ARSENAL & ABILITIES</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
          {skillsData.map((skillGroup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-batman-black border-l-4 border-batman-yellow p-8 group hover:bg-[#0a0a0a] transition-colors"
            >
              <h3 className="text-xl font-bold tracking-widest text-white mb-6 uppercase flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-batman-yellow animate-pulse"></span>
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-4">
                {skillGroup.items.map((skill, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 bg-batman-gray/30 text-gray-300 font-semibold tracking-wider text-sm border border-batman-gray/50 hover:border-batman-yellow hover:text-white transition-all duration-300 shadow-[0_0_0_rgba(253,224,71,0)] hover:shadow-[0_0_10px_rgba(253,224,71,0.2)]"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
