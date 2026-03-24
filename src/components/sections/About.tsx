"use client";
import { SectionHeading } from "../ui/SectionHeading";
import { motion } from "framer-motion";

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-batman-black relative">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading>IDENTITY</SectionHeading>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 relative group"
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden border-2 border-batman-gray/30 group-hover:border-batman-yellow/50 transition-colors duration-500 rounded-xl">
              <div className="absolute inset-0 bg-gradient-to-t from-batman-black to-transparent z-10 opacity-60"></div>
              {/* Note: Update the src below once the picture is added to the public folder */}
              <img 
                src="/profile.jpg" 
                alt="Harshit Dabas" 
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-batman-yellow/10 blur-2xl rounded-full z-0"></div>
            <div className="absolute top-4 -left-4 w-16 h-16 bg-batman-gray/20 blur-xl rounded-full z-0"></div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 space-y-6 text-gray-400 leading-relaxed text-lg"
          >
            <p>
              I am <span className="text-white font-bold">Harshit Dabas</span>, a passionate technologist and software engineer. Currently pursuing my Bachelor of Technology in Computer Science and Engineering at <span className="text-batman-yellow">Lovely Professional University</span>.
            </p>
            <p>
              My expertise lies in engineering robust backend architectures and scalable APIs, with a strong focus on Java-based server-side development. Like the Caped Crusader preparing his arsenal, I focus on problem-solving, strategic thinking, and deploying high-performance server logic that stands resilient against modern challenges.
            </p>
            <p>
              From sustainable event ecosystems to real-world sales analytics, I build tools that empower users and shine light on actionable intelligence.
            </p>
          </motion.div>

          {/* Education Highlights / Stats */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-4 grid grid-cols-1 gap-6 text-left"
          >
            <EducationCard 
              degree="B.Tech Computer Science"
              institution="Lovely Professional University"
              grade="CGPA: 8.40"
              date="Aug' 23 - Present"
            />
            <EducationCard 
              degree="Intermediate (PCM)"
              institution="Kendriya Vidyalaya"
              grade="83.40%"
              date="Mar' 21 - May' 22"
            />
            <EducationCard 
              degree="Matriculation"
              institution="Kendriya Vidyalaya"
              grade="88.80%"
              date="Mar' 19 - May' 20"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const EducationCard = ({ degree, institution, grade, date }: any) => (
  <div className="p-6 border border-batman-gray/30 bg-gradient-to-r from-batman-dark to-batman-black hover:border-batman-yellow/50 transition-colors duration-300 relative group overflow-hidden">
    <div className="absolute top-0 left-0 w-1 h-full bg-batman-gray/50 group-hover:bg-batman-yellow transition-colors duration-300"></div>
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-white font-bold text-xl tracking-wide">{degree}</h3>
      <span className="text-batman-yellow text-sm font-semibold whitespace-nowrap ml-4">{date}</span>
    </div>
    <h4 className="text-gray-400 text-md tracking-wider mb-3">{institution}</h4>
    <p className="inline-block px-3 py-1 bg-batman-gray/40 text-gray-200 text-sm font-bold tracking-widest mt-1">
      {grade}
    </p>
  </div>
);
