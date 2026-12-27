"use client";

import { motion } from "framer-motion";
import { ExternalLink, Folders } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Travolic AI",
    subtitle: "Applied AI & Travel Technology",
    description: "Delivered and deployed AI workloads on AWS EKS within a travel technology platform, alongside hands-on technical leadership and distributed systems engineering.",
    techs: ["Applied AI", "AWS EKS", "Node.js", "TypeScript"],
    link: null,
    github: null,
    gradient: "from-primary/20 to-transparent",
  },
  {
    title: "Epouro",
    subtitle: "B2B SaaS Platform",
    description: "Multi-tenant SaaS featuring a Stripe subscription lifecycle, referral engine, geographic zoning, and IBC classification. Technical delivery across core platform workflows.",
    techs: ["NestJS", "PostgreSQL", "Redis", "React", "Next.js"],
    link: null,
    github: null,
    gradient: "from-[#00f3ff]/20 to-transparent",
  },
  {
    title: "Ticketing App",
    subtitle: "Distributed Microservices",
    description: "Event-driven ticketing platform with independent auth, orders, and payments microservices designed for horizontal scalability and fault isolation.",
    techs: ["Node.js", "NATS", "Docker", "Event-Driven"],
    link: null,
    github: "https://github.com/bassem072/ticketing",
    gradient: "from-[#b026ff]/20 to-transparent",
  },
  {
    title: "E-Commerce Backend",
    subtitle: "Clean Architecture",
    description: "E-commerce backend built with SOLID principles. Features OAuth2/JWT RBAC, Swagger documentation, and 90%+ test coverage.",
    techs: ["NestJS", "OAuth2/JWT", "Jest", "Swagger"],
    link: null,
    github: "https://github.com/bassem072/nestjs-app",
    gradient: "from-chart-3/20 to-transparent",
  },
  {
    title: "Chaty",
    subtitle: "Real-Time Messaging",
    description: "Real-time messaging system supporting live chat, push notifications, and concurrent multi-user WebSocket sessions.",
    techs: ["Socket.IO", "MongoDB", "Node.js", "WebSockets"],
    link: null,
    github: "https://github.com/bassem072/chaty",
    gradient: "from-chart-5/20 to-transparent",
  },
];

export function Projects() {
  return (
    <section className="py-24 bg-[#050505] relative z-10" id="projects">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-zinc-300 mb-6"
          >
            <Folders className="w-4 h-4 text-primary" />
            <span className="text-zinc-400">Featured Work</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-space-grotesk)]"
          >
            Technical Showcase
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-zinc-400 max-w-2xl text-lg"
          >
            Selected professional work and engineering projects, from applied AI to distributed systems and real-time messaging.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-3xl bg-white/[0.02] border border-white/10 p-8 md:p-10 overflow-hidden hover:border-primary/30 transition-colors duration-500 flex flex-col h-full"
            >
              {/* Background gradient flare */}
              <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-bl ${project.gradient} rounded-full blur-[80px] -z-10 group-hover:opacity-100 opacity-50 transition-opacity duration-700`} />
              
              <div className="flex flex-col items-center text-center md:items-start md:text-left justify-between mb-8 z-10 gap-4 md:flex-row">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2 font-[family-name:var(--font-space-grotesk)] group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="text-sm font-medium text-accent">
                    {project.subtitle}
                  </div>
                </div>
                
                <div className="flex items-center justify-center md:justify-start gap-3">
                  {project.github && (
                    <a 
                      href={project.github}
                      aria-label={`View ${project.title} on GitHub`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <FaGithub className="w-5 h-5" />
                    </a>
                  )}
                  {project.link && (
                    <a 
                      href={project.link}
                      aria-label={`Visit ${project.title}`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-zinc-400 text-lg leading-relaxed mb-10 flex-grow z-10">
                {project.description}
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-auto z-10">
                {project.techs.map((tech, i) => (
                  <span 
                    key={i} 
                    className="px-4 py-1.5 rounded-full bg-black/60 border border-white/10 text-sm font-medium text-zinc-300 backdrop-blur-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
