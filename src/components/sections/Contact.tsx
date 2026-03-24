"use client";
import { SectionHeading } from "../ui/SectionHeading";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Phone } from "lucide-react";
import Link from "next/link";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-[#050505] relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed opacity-40 mix-blend-lighten" 
        style={{ backgroundImage: "url('/ContactBg.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]"></div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <SectionHeading align="center">ESTABLISH COMMLINK</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16">
          {/* Contact Info */}
          <div className="space-y-10 bg-[#0a0a0a]/60 p-8 border border-batman-gray/30 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-gray-400 text-lg leading-relaxed"
            >
              Ready to collaborate on the next big mission? Reach out through secure channels below. Whether it's a project inquiry or a technical discussion, the signal is always active.
            </motion.div>

            <div className="space-y-6">
              <ContactLink icon={<Mail />} label="Email" value="harshitdabas009@gmail.com" href="mailto:harshitdabas009@gmail.com" />
              <ContactLink icon={<Phone />} label="Mobile" value="+91 7906249740" href="tel:+917906249740" />
              <ContactLink icon={<Linkedin />} label="LinkedIn" value="harshitdabas10" href="https://www.linkedin.com/in/harshitdabas10/" />
              <ContactLink icon={<Github />} label="GitHub" value="HARSHIT-DABAS" href="https://github.com/HARSHIT-DABAS" />
            </div>
          </div>

          {/* Contact Form */}
          <motion.form 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 bg-[#0a0a0a]/60 p-8 border border-batman-gray/30 backdrop-blur-md"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label className="block text-gray-400 text-sm tracking-widest uppercase mb-2">Subject Name</label>
              <input type="text" className="w-full bg-[#0a0a0a] border border-batman-gray focus:border-batman-yellow text-white px-4 py-3 outline-none transition-colors" placeholder="Enter your name" />
            </div>
            <div>
              <label className="block text-gray-400 text-sm tracking-widest uppercase mb-2">Comm Channel (Email)</label>
              <input type="email" className="w-full bg-[#0a0a0a] border border-batman-gray focus:border-batman-yellow text-white px-4 py-3 outline-none transition-colors" placeholder="Enter your email" />
            </div>
            <div>
              <label className="block text-gray-400 text-sm tracking-widest uppercase mb-2">Message Payload</label>
              <textarea rows={4} className="w-full bg-[#0a0a0a] border border-batman-gray focus:border-batman-yellow text-white px-4 py-3 outline-none transition-colors resize-none" placeholder="Enter your message"></textarea>
            </div>
            <button className="w-full py-4 bg-transparent border-2 border-batman-yellow text-batman-yellow tracking-widest font-black uppercase hover:bg-batman-yellow hover:text-batman-black transition-colors duration-300">
              TRANSMIT SECURELY
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

const ContactLink = ({ icon, label, value, href }: any) => (
  <Link href={href} target="_blank" className="flex items-center gap-6 group">
    <div className="p-4 bg-batman-gray/20 text-gray-400 group-hover:text-batman-yellow group-hover:bg-batman-yellow/10 transition-colors duration-300">
      {icon}
    </div>
    <div>
      <p className="text-gray-500 text-xs tracking-widest uppercase mb-1">{label}</p>
      <p className="text-white font-bold tracking-wider group-hover:text-batman-yellow transition-colors duration-300">{value}</p>
    </div>
  </Link>
);
