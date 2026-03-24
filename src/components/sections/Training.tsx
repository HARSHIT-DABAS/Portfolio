"use client";
import { SectionHeading } from "../ui/SectionHeading";
import { motion } from "framer-motion";
import { Award, Code, Database, Network } from "lucide-react";
import Link from "next/link";

export const Training = () => {
  return (
    <section id="training" className="py-24 px-6 md:px-12 bg-[#080808] relative">
      <div className="container mx-auto max-w-5xl">
        <SectionHeading align="center">TRAINING & CLEARANCES</SectionHeading>

        {/* Summer Training Highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-batman-dark to-batman-black border-2 border-batman-gray/50 p-8 md:p-12 relative overflow-hidden group"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-batman-yellow rounded-full blur-3xl opacity-10 group-hover:opacity-30 transition-opacity duration-700"></div>
          
          <div className="flex flex-col md:flex-row justify-between md:items-center mb-6">
            <div>
              <h3 className="text-3xl font-black tracking-widest text-batman-yellow uppercase">
                Cipher Schools
              </h3>
              <p className="text-white text-lg tracking-wider mt-1">Full Stack Web Development</p>
            </div>
            <div className="mt-4 md:mt-0 px-4 py-2 border border-batman-yellow/30 text-batman-yellow font-bold tracking-widest text-sm self-start md:self-auto">
              Jun' 25 - Aug' 25
            </div>
          </div>
          
          <ul className="space-y-4 text-gray-400 mt-8 font-medium">
            <li className="flex items-start gap-3">
              <span className="text-batman-yellow mt-1">▹</span>
              Built responsive web applications using HTML, CSS, JavaScript, and React.js with reusable UI components.
            </li>
            <li className="flex items-start gap-3">
              <span className="text-batman-yellow mt-1">▹</span>
              Developed and consumed RESTful APIs using Node.js, Express.js, and MongoDB for backend data handling.
            </li>
            <li className="flex items-start gap-3">
              <span className="text-batman-yellow mt-1">▹</span>
              Implemented JWT authentication, middleware, and CRUD operations to enhance application security and functionality.
            </li>
          </ul>
        </motion.div>

        {/* Certifications List */}
        <h4 className="text-2xl font-bold tracking-widest text-white mt-20 mb-10 border-l-4 border-batman-yellow pl-4">CERTIFICATIONS</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CertCard title="Social Networks" issuer="NPTEL" date="Oct' 25" icon={<Network size={24} />} link="https://internalapp.nptel.ac.in/NOC/NOC25/SEM2/Ecertificates/106/noc25-cs102/Course/NPTEL25CS102S95870084510520231.pdf"/>
          <CertCard title="Java" issuer="HackerRank" date="Aug' 25" icon={<Code size={24} />} link="https://www.hackerrank.com/certificates/a4b9e7987ec1"/>
          <CertCard title="SQL" issuer="HackerRank" date="Jul' 25" icon={<Database size={24} />} link="https://www.hackerrank.com/certificates/089b7734557c"/>
          <CertCard title="Computer Networking" issuer="Coursera" date="Nov' 24" icon={<Award size={24} />} link="https://www.coursera.org/account/accomplishments/verify/3ES1W9A1202I?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course"/>
        </div>
      </div>
    </section>
  );
};

const CertCard = ({ title, issuer, date, icon, link }: any) => {
  const CardContent = (
    <motion.div
      whileHover={{ scale: 1.02, x: 5 }}
      className="flex items-center justify-between p-6 bg-batman-black border border-batman-gray/20 hover:border-batman-yellow/40 transition-all duration-300 h-full group"
    >
      <div className="flex items-center gap-4">
        <div className="p-3 bg-batman-gray/20 text-batman-yellow group-hover:bg-batman-yellow/20 transition-colors">
          {icon}
        </div>
        <div>
          <h5 className="text-white font-bold tracking-wider group-hover:text-batman-yellow transition-colors">{title}</h5>
          <p className="text-gray-500 text-sm tracking-widest uppercase">{issuer}</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <div className="text-gray-600 text-xs font-bold tracking-widest">
          {date}
        </div>
        {link && (
          <span className="text-batman-yellow text-xs opacity-0 group-hover:opacity-100 transition-opacity">View ↗</span>
        )}
      </div>
    </motion.div>
  );

  return link ? (
    <Link href={link} target="_blank" className="block h-full">
      {CardContent}
    </Link>
  ) : (
    <div className="block h-full">{CardContent}</div>
  );
};
