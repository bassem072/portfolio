"use client";

import { motion } from "framer-motion";
import { Mail, Send, FileText, Loader2, CheckCircle2, ArrowUpRight, ArrowUp, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { useState, useRef, FormEvent } from "react";
import emailjs from "@emailjs/browser";

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasError, setHasError] = useState(false);

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    setHasError(false);
    setIsSuccess(false);

    const formData = new FormData(formRef.current);
    const userMessage = formData.get("message") as string;
    const userPhone = formData.get("user_phone") as string;

    // Append phone number to the top of the message so it passes through the standard template
    const finalMessage = userPhone
      ? `Phone: ${userPhone}\n\n${userMessage}`
      : userMessage;

    const templateParams = {
      name: formData.get("user_name"),
      email: formData.get("user_email"),
      title: formData.get("title"),
      message: finalMessage,
    };

    // Using environment variables from .env
    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
        templateParams,
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""
        }
      )
      .then(
        () => {
          setIsSubmitting(false);
          setIsSuccess(true);
          formRef.current?.reset();
          setTimeout(() => setIsSuccess(false), 5000);
        },
        (error) => {
          console.error("Contact submission failed", error);
          setIsSubmitting(false);
          setHasError(true);
        }
      );
  };

  return (
    <section className="pt-32 bg-[#050505] relative z-10 overflow-hidden flex flex-col" id="contact">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto bg-white/[0.02] border border-white/10 rounded-3xl p-4 sm:p-8 md:p-16 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center relative z-10">
            {/* Left Column: Text & Socials */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-8 backdrop-blur-md">
                <Mail className="w-4 h-4" />
                <span>Available for hire</span>
              </div>

              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-[family-name:var(--font-space-grotesk)] tracking-tight">
                Let&apos;s build the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  next big thing.
                </span>
              </h2>

              <p className="text-zinc-400 text-lg mb-8 max-w-md leading-relaxed">
                Whether you need a fault-tolerant microservice architecture or a high-performance React frontend, I&apos;m ready to bring my expertise to your engineering team.
              </p>

              <div className="flex flex-col items-center lg:items-start gap-6 mb-12">
                <a href="mailto:bassemelsayd072@gmail.com" className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors w-fit group/link">
                  <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover/link:border-primary/50 group-hover/link:bg-primary/10 transition-all">
                    <Mail className="w-5 h-5 text-zinc-300 group-hover/link:text-primary transition-colors" />
                  </div>
                  <span className="text-sm sm:text-lg font-medium break-all">bassemelsayd072@gmail.com</span>
                </a>
                <a href="tel:+201090355994" className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors w-fit group/link">
                  <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover/link:border-primary/50 group-hover/link:bg-primary/10 transition-all">
                    <Phone className="w-5 h-5 text-zinc-300 group-hover/link:text-primary transition-colors" />
                  </div>
                  <span className="text-lg font-medium tracking-wide">+20 109 035 5994</span>
                </a>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-4">
                <a aria-label="GitHub profile" href="https://github.com/bassem072" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all hover:scale-110">
                  <FaGithub className="w-6 h-6" />
                </a>
                <a aria-label="LinkedIn profile" href="https://www.linkedin.com/in/bassem-elsayed-553599401/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-primary hover:bg-primary/10 hover:border-primary/30 transition-all hover:scale-110">
                  <FaLinkedin className="w-6 h-6" />
                </a>
                <a href="https://drive.google.com/file/d/1U1GR0N_iG6Uq7NaZH_DMHqj2kncLvU6D/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-accent hover:bg-accent/10 hover:border-accent/30 transition-all hover:scale-110" title="View Resume">
                  <FileText className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="bg-black/40 border border-white/10 rounded-2xl p-4 sm:p-8 backdrop-blur-xl">
              <form ref={formRef} onSubmit={sendEmail} className="flex flex-col gap-6">
                <div>
                  <label htmlFor="user_name" className="block text-sm font-medium text-zinc-400 mb-2">Name</label>
                  <input
                    type="text"
                    name="user_name"
                    autoComplete="name"
                    id="user_name"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="user_email" className="block text-sm font-medium text-zinc-400 mb-2">Email</label>
                  <input
                    type="email"
                    name="user_email"
                    autoComplete="email"
                    id="user_email"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="user_phone" className="block text-sm font-medium text-zinc-400 mb-2">Phone Number (optional)</label>
                    <input
                      type="tel"
                      name="user_phone"
                      autoComplete="tel"
                      id="user_phone"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-zinc-400 mb-2">Subject</label>
                    <input
                      type="text"
                      name="title"
                      id="title"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                      placeholder="Project Inquiry"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">Message</label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-white text-black hover:bg-zinc-200 font-bold h-12 rounded-xl text-base mt-2"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : isSuccess ? (
                    <span className="flex items-center text-green-600">
                      <CheckCircle2 className="w-5 h-5 mr-2" /> Message Sent
                    </span>
                  ) : (
                    <span className="flex items-center">
                      Send Message <Send className="w-4 h-4 ml-2" />
                    </span>
                  )}
                </Button>
                {hasError && <p role="alert" className="text-sm text-red-300">Message could not be sent. Please try again or <a className="underline" href="mailto:bassemelsayd072@gmail.com">send me an email directly</a>.</p>}
                {isSuccess && <p role="status" className="text-sm text-green-300">Thanks for reaching out.</p>}
              </form>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-32 border-t border-white/5 relative z-10 bg-black overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        
        {/* Subtle Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-[1px]" />

        <div className="container mx-auto px-6 lg:px-16 py-20 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-16 mb-20">
            <div className="text-center md:text-left max-w-sm flex flex-col items-center md:items-start">
              <h3 className="text-3xl font-bold text-white mb-6 font-[family-name:var(--font-space-grotesk)] flex items-center justify-center md:justify-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-black text-lg font-black shadow-[0_0_30px_rgba(0,243,255,0.4)] transform rotate-3 hover:rotate-0 transition-transform">
                  BE
                </div>
                Bassem Elsayed
              </h3>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Architecting scalable microservices and crafting high-end, immersive web experiences.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-16 md:gap-24">
              <div className="flex flex-col gap-5 text-center md:text-left">
                <span className="text-white font-bold tracking-widest uppercase text-xs mb-2 opacity-50">Navigation</span>
                <a href="#home" className="text-zinc-400 hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group/link font-medium"><ArrowUpRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity text-primary -ml-5 group-hover/link:ml-0" /> Home</a>
                <a href="#skills" className="text-zinc-400 hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group/link font-medium"><ArrowUpRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity text-primary -ml-5 group-hover/link:ml-0" /> Skills</a>
                <a href="#experience" className="text-zinc-400 hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group/link font-medium"><ArrowUpRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity text-primary -ml-5 group-hover/link:ml-0" /> Experience</a>
                <a href="#projects" className="text-zinc-400 hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group/link font-medium"><ArrowUpRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity text-primary -ml-5 group-hover/link:ml-0" /> Projects</a>
              </div>
              <div className="flex flex-col gap-5 text-center md:text-left">
                <span className="text-white font-bold tracking-widest uppercase text-xs mb-2 opacity-50">Connect</span>
                <a href="https://github.com/bassem072" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors flex items-center justify-center md:justify-start gap-3 font-medium group/link"><FaGithub className="w-4 h-4 group-hover/link:text-white transition-colors" /> GitHub</a>
                <a href="https://www.linkedin.com/in/bassem-elsayed-553599401/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#00f3ff] transition-colors flex items-center justify-center md:justify-start gap-3 font-medium group/link"><FaLinkedin className="w-4 h-4 group-hover/link:text-[#00f3ff] transition-colors" /> LinkedIn</a>
                <a href="https://drive.google.com/file/d/1U1GR0N_iG6Uq7NaZH_DMHqj2kncLvU6D/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-accent transition-colors flex items-center justify-center md:justify-start gap-3 font-medium group/link"><FileText className="w-4 h-4 group-hover/link:text-accent transition-colors" /> Resume</a>
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 pt-8 border-t border-white/10 text-sm font-medium text-zinc-500">
            <p className="flex items-center gap-2">
              © {new Date().getFullYear()} Bassem Elsayed. 
              <span className="hidden md:inline">All rights reserved.</span>
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <span className="flex items-center gap-2.5 bg-green-500/10 text-green-400 px-4 py-2 rounded-full border border-green-500/20 backdrop-blur-md shadow-[0_0_20px_rgba(34,197,94,0.1)] font-mono text-xs tracking-wider uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Systems Operational
              </span>

              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-primary hover:bg-white/10 hover:border-primary/50 transition-all group" title="Back to top">
                <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
