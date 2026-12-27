"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, ExternalLink, User } from "lucide-react";

export function Education() {
  return (
    <section className="py-24 bg-[#050505] relative z-10" id="education">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-zinc-300 mb-6"
          >
            <GraduationCap className="w-4 h-4 text-accent" />
            <span className="text-zinc-400">Academic Background</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-space-grotesk)]"
          >
            Education
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 hover:bg-white/[0.04] transition-colors w-full overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-accent/10 rounded-full blur-[60px] -z-10 group-hover:bg-accent/20 transition-colors duration-500" />
            
            <div className="flex flex-col h-full justify-between gap-6 items-center text-center md:items-start md:text-left">
              <div className="flex flex-col items-center md:items-start">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
                  BSc in Computer Science
                </h3>
                <p className="text-lg text-zinc-300 font-medium mb-6">
                  Faculty of Science, Cairo University
                </p>
                
                <div className="flex flex-col gap-4 text-zinc-400 items-center md:items-start">
                  <div className="flex items-center font-medium">
                    <MapPin className="w-5 h-5 mr-3 text-zinc-500" />
                    Cairo, Egypt
                  </div>
                  <div className="flex items-center font-medium">
                    <GraduationCap className="w-5 h-5 mr-3 text-zinc-500" />
                    Graduated 2021
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group relative bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 hover:bg-white/[0.04] transition-colors w-full overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-primary/10 rounded-full blur-[60px] -z-10 group-hover:bg-primary/20 transition-colors duration-500" />
            
            <div className="flex flex-col h-full justify-between gap-6 items-center text-center md:items-start md:text-left">
              <div className="flex flex-col items-center md:items-start">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  Microservices with Node JS and React
                </h3>
                <p className="text-lg text-zinc-300 font-medium mb-6">
                  Udemy Certification
                </p>
                
                <div className="flex flex-col gap-4 text-zinc-400 items-center md:items-start">
                  <div className="flex items-center font-medium">
                    <User className="w-5 h-5 mr-3 text-zinc-500" />
                    Instructor: Stephen Grider
                  </div>
                  <a href="https://www.udemy.com/certificate/UC-13d91a1e-58e8-45f9-a5f2-7776eb71ace8/" target="_blank" rel="noopener noreferrer" className="flex items-center font-medium hover:text-primary transition-colors w-fit group/link">
                    <ExternalLink className="w-5 h-5 mr-3 text-zinc-500 group-hover/link:text-primary transition-colors" />
                    View Certificate
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
