"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Technical Lead",
    company: "Travolic",
    date: "Apr 2025 - Nov 2026",
    description: "Led and mentored 10+ engineers across NestJS microservices and Next.js. Standardized API contracts, reduced cross-service incidents by ~30%, and deployed Travolic AI workloads on Amazon EKS.",
    techs: ["NestJS", "Next.js", "RabbitMQ", "AWS EKS", "Applied AI"],
  },
  {
    role: "Technical Lead Engineer (Freelance)",
    company: "Epouro",
    date: "Nov 2025 - Jul 2026",
    description: "Led technical delivery of a multi-tenant B2B SaaS platform for Canada. Designed subscription workflows with Stripe and implemented secure full-stack features with OAuth2/JWT and RBAC.",
    techs: ["NestJS", "PostgreSQL", "Stripe", "React"],
  },
  {
    role: "Full Stack Engineer",
    company: "Travolic",
    date: "Jan 2024 - Mar 2025",
    description: "Led migration from a monolithic Express.js app to NestJS microservices. Designed event-driven architecture using RabbitMQ and optimized MongoDB search queries.",
    techs: ["Node.js", "MongoDB", "RabbitMQ", "Docker"],
  },
  {
    role: "Full-Stack Engineer",
    company: "SehaTech",
    date: "Jan 2025 - Aug 2025",
    description: "Delivered healthcare insurance workflows for claims, price lists, diagnosis and medication pools, and reports. Built integrations and administrative tools with React, Node.js, Sequelize and MySQL.",
    techs: ["React", "Node.js", "Sequelize", "MySQL"],
  },
  {
    role: "Full Stack Developer",
    company: "bund",
    date: "Nov 2020 - Oct 2021",
    description: "Built fintech dashboards and transactional systems. Automated CI/CD pipelines via GitHub Actions, reducing deployment cycle time by up to 60%.",
    techs: ["React", "PostgreSQL", "GitHub Actions"],
  },
  {
    role: "Freelance Full Stack Developer",
    company: "Upwork & Independent",
    date: "Aug 2020 - Oct 2023",
    description: "Delivered MERN stack web applications for international clients, covering architecture, development, AWS deployment, and production support. Applied Next.js SSR to improve SEO and page load performance on e-commerce and marketing products.",
    techs: ["React", "Next.js", "Node.js", "MongoDB", "AWS"],
  },
];

export function Experience() {
  return (
    <section className="py-24 bg-[#050505] relative z-10" id="experience">
      <div className="container mx-auto px-6 lg:px-16 max-w-5xl">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-space-grotesk)]"
          >
            Professional Journey
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-zinc-400 max-w-2xl text-lg"
          >
            A timeline of building robust systems, leading engineering teams, and delivering high-performance products.
          </motion.p>
        </div>

        <div className="relative">
          {/* Glowing Center Axis Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2">
            <div className="absolute top-0 bottom-0 left-0 right-0 bg-gradient-to-b from-primary via-accent to-transparent opacity-50 blur-[2px]" />
          </div>

          <div className="space-y-12 md:space-y-24">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Center Node */}
                  <div className="absolute left-4 md:left-1/2 top-0 md:top-8 w-4 h-4 rounded-full bg-[#050505] border-2 border-primary -translate-x-1/2 shadow-[0_0_15px_rgba(0,243,255,0.6)] z-10">
                    <div className="absolute inset-[-4px] rounded-full border border-primary/30 animate-ping" />
                  </div>

                  {/* Content Card */}
                  <div className={`ml-9 md:ml-0 w-[calc(100%-2.25rem)] md:w-[calc(50%-3rem)] ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                    <div className="group relative bg-white/[0.02] border border-white/10 rounded-2xl p-4 sm:p-6 md:p-8 hover:bg-white/[0.04] transition-colors overflow-hidden flex flex-col items-center text-center md:items-start md:text-left">
                      {/* Hover flare */}
                      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="flex flex-col items-start justify-between gap-3 mb-4 w-full">
                        <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-primary transition-colors">
                          {exp.role}
                        </h3>
                        <div className="inline-flex items-center text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full whitespace-nowrap">
                          <Calendar className="w-3 h-3 mr-1.5" />
                          {exp.date}
                        </div>
                      </div>

                      <div className="flex items-center justify-center md:justify-start text-zinc-300 font-medium mb-6">
                        <Briefcase className="w-4 h-4 mr-2 text-zinc-500" />
                        {exp.company}
                      </div>

                      <p className="text-zinc-400 leading-relaxed mb-8">
                        {exp.description}
                      </p>

                      <div className="flex flex-wrap justify-center md:justify-start gap-2">
                        {exp.techs.map((tech, i) => (
                          <span 
                            key={i} 
                            className="px-3 py-1 text-xs font-semibold rounded-full border border-white/10 text-zinc-300 bg-black/40"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
