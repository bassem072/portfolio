"use client";

import { motion } from "framer-motion";
import { Server, LayoutTemplate, Cloud, Bot, Database, Lock, Monitor, FlaskConical, Wrench, Workflow } from "lucide-react";

const skills = [
  {
    title: "Applied AI & Agentic Engineering",
    icon: <Bot className="w-6 h-6 text-primary" />,
    description: "Using AI agents in structured development workflows: scope and acceptance criteria, implementation, code review, automated tests, and human approval. Experience deploying applied AI workloads with AWS EKS.",
    techs: ["LLMs", "AI Agents", "Model Context Protocol (MCP)", "Codex", "Claude Code", "Antigravity", "Cursor", "GitHub Copilot"],
    className: "lg:col-span-2",
  },
  {
    title: "Backend & APIs",
    icon: <Server className="w-6 h-6 text-accent" />,
    description: "Architecting scalable, fault-tolerant microservices and REST/GraphQL APIs.",
    techs: ["Node.js", "TypeScript", "NestJS", "Express.js", "RESTful APIs", "GraphQL", "API Gateway", "Microservices", "RabbitMQ", "NATS", "Redis", "WebSockets"],
    className: "lg:col-span-2 text-[13px]",
  },
  {
    title: "Databases & ORMs",
    icon: <Database className="w-6 h-6 text-chart-3" />,
    description: "Designing schemas, optimizing queries, and managing data persistence.",
    techs: ["PostgreSQL", "MongoDB", "MySQL", "MariaDB", "Prisma", "TypeORM", "Sequelize", "Mongoose"],
    className: "lg:col-span-1",
  },
  {
    title: "Frontend Engineering",
    icon: <LayoutTemplate className="w-6 h-6 text-primary" />,
    description: "Building highly interactive, accessible, and performant user interfaces.",
    techs: ["React.js", "Next.js", "Redux Toolkit", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "GraphQL", "Zustand", "shadcn/ui"],
    className: "lg:col-span-2",
  },
  {
    title: "Cloud & DevOps",
    icon: <Cloud className="w-6 h-6 text-chart-2" />,
    description: "Deploying and monitoring distributed systems with high availability.",
    techs: ["AWS (EC2, S3, ECS, EKS, CloudWatch)", "GCP", "Docker", "Kubernetes", "GitHub Actions", "Firebase", "Supabase"],
    className: "lg:col-span-1 text-[13px]",
  },
  {
    title: "System Design",
    icon: <Workflow className="w-6 h-6 text-chart-4" />,
    description: "Structuring complex applications for scale and maintainability.",
    techs: ["Microservices", "DDD", "Clean Architecture", "SOLID", "CQRS", "Event Sourcing", "Database-per-Service", "API Gateway"],
    className: "lg:col-span-2 text-[13px]",
  },
  {
    title: "Auth & Security",
    icon: <Lock className="w-6 h-6 text-chart-5" />,
    description: "Implementing secure authentication and safeguarding sensitive data.",
    techs: ["OAuth2", "JWT", "RBAC", "PostgreSQL RLS", "Session Management", "HTTPS/TLS", "Data Encryption", "Healthcare Data Privacy"],
    className: "lg:col-span-1",
  },
  {
    title: "Monitoring & Observability",
    icon: <Monitor className="w-6 h-6 text-primary" />,
    description: "Tracking system health, metrics, and error tracing in production.",
    techs: ["AWS CloudWatch", "Structured Logging", "Health Checks", "Metrics", "Distributed Tracing", "Error Tracking"],
    className: "lg:col-span-1",
  },
  {
    title: "Testing",
    icon: <FlaskConical className="w-6 h-6 text-accent" />,
    description: "Ensuring reliability through comprehensive automated testing.",
    techs: ["Jest", "Supertest", "Cypress", "TDD", "Unit Testing", "Integration Testing", "E2E Testing"],
    className: "lg:col-span-1",
  },
  {
    title: "Tooling & Methodologies",
    icon: <Wrench className="w-6 h-6 text-chart-2" />,
    description: "Utilizing modern tools and agile practices for efficient delivery.",
    techs: ["Cursor", "GitHub Copilot", "Swagger", "Postman", "Git", "Agile", "Scrum", "Code Review"],
    className: "lg:col-span-1",
  }
];

export function SkillsBento() {
  return (
    <section className="py-24 bg-[#050505] relative z-10" id="skills">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-space-grotesk)]"
          >
            Technical Expertise
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-zinc-400 max-w-2xl text-lg"
          >
            Five years of production engineering across scalable backend systems, user-facing applications, cloud infrastructure, and responsible AI-assisted delivery.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`group relative rounded-3xl bg-white/[0.02] border border-white/10 p-8 overflow-hidden hover:bg-white/[0.04] transition-colors flex flex-col items-center text-center md:items-start md:text-left ${skill.className}`}
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner mx-auto md:mx-0">
                  {skill.icon}
                </div>
                <h3 className="text-2xl font-semibold text-white mb-3">
                  {skill.title}
                </h3>
                <p className="text-zinc-400 mb-8 flex-grow">
                  {skill.description}
                </p>

                <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-auto">
                  {skill.techs.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-black/40 border border-white/5 text-sm text-zinc-300 backdrop-blur-sm group-hover:border-white/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
