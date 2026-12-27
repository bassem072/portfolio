"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Download, Terminal } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Metrics } from "@/components/sections/Metrics";
import { SkillsBento } from "@/components/sections/SkillsBento";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Blog } from "@/components/sections/Blog";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="bg-[#050505] min-h-screen">
      <main id="home" className="relative min-h-[90svh] overflow-hidden flex items-center">
        {/* Subtle Grid Background */}
        <div
          className="absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)`,
            backgroundSize: '4rem 4rem',
            maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 70%, transparent 100%)'
          }}
        />

        {/* Background ambient light */}
        <div className="absolute top-0 left-1/4 w-3/4 h-3/4 bg-primary/10 blur-[150px] rounded-full pointer-events-none z-0" />

        <div className="container mx-auto px-6 lg:px-16 z-10 grid w-full grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center pt-28 pb-16 lg:pt-0 lg:pb-0">
          {/* Left Column: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="min-w-0 flex flex-col items-center text-center lg:items-start lg:text-left space-y-6 md:space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex flex-wrap justify-center items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-zinc-300 backdrop-blur-md"
            >
              <Terminal className="w-4 h-4 text-primary" />
              <span className="text-zinc-400">Based in Cairo</span>
              <span className="text-primary flex items-center">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse mr-1.5" />
                Open to opportunities
              </span>
            </motion.div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white font-[family-name:var(--font-space-grotesk)] leading-[1.1]">
                Bassem <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Elsayed
                </span>
              </h1>
              <p className="text-lg md:text-2xl font-medium text-zinc-400 max-w-lg">
                Technical Lead &amp; Senior Full-Stack Engineer
              </p>
            </div>

            <p className="text-base md:text-lg text-zinc-300 max-w-xl leading-relaxed">
              I lead hands-on software engineering teams and build scalable products with TypeScript, Node.js, NestJS, React and Next.js. My work spans platform architecture, applied AI and agentic development with rigorous human review.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-3 pt-4 w-full sm:w-auto"
            >
              <a href="#projects" className="inline-flex items-center justify-center w-full sm:w-auto bg-white text-black hover:bg-zinc-200 font-semibold h-12 px-8 rounded-full focus-visible:outline-2 focus-visible:outline-primary">
                Explore Work
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
              <a href="https://drive.google.com/file/d/1U1GR0N_iG6Uq7NaZH_DMHqj2kncLvU6D/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <span className="inline-flex items-center justify-center w-full sm:w-auto border border-white/10 text-white hover:bg-white/5 h-12 px-8 rounded-full bg-transparent backdrop-blur-sm">
                  <Download className="w-4 h-4 mr-2" />
                  View CV
                </span>
              </a>

              <div className="flex items-center justify-center lg:justify-start gap-4 mt-2 sm:mt-0 sm:ml-2">
                <a aria-label="GitHub profile" href="https://github.com/bassem072" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/10 hover:bg-white/5">
                  <span className="group">
                    <FaGithub className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
                  </span>
                </a>
                <a aria-label="LinkedIn profile" href="https://www.linkedin.com/in/bassem-elsayed-553599401/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/10 hover:bg-white/5">
                  <span className="group">
                    <FaLinkedin className="w-5 h-5 text-zinc-400 group-hover:text-[#0077b5] transition-colors" />
                  </span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: High-end Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative mx-auto w-full max-w-[280px] sm:max-w-[380px] lg:max-w-[420px] aspect-[4/5] perspective-1000"
          >
            {/* Glass Card Container */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-xl p-3 shadow-2xl overflow-hidden group hover:border-primary/50 transition-colors duration-500">
              {/* Inner image container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-black/50">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay z-10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                <Image
                  src="/potofolio-photo.png"
                  alt="Bassem Elsayed"
                  fill
                  className="object-cover object-top filter grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 380px, 420px"
                  preload
                />
              </div>
            </div>

            {/* Decorative elements behind card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-3xl blur-2xl opacity-20 -z-10 group-hover:opacity-40 transition-opacity duration-500" />
          </motion.div>
        </div>
      </main>
      <Metrics />
      <Experience />
      <Projects />
      <SkillsBento />
      <Education />
      <Blog />
      <Testimonials />
      <Contact />
    </div>
  );
}
