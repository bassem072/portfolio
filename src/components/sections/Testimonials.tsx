"use client";

import { motion } from "framer-motion";
import { Quote, ExternalLink, BadgeCheck, Loader2 } from "lucide-react";
import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";
import { useEffect, useState } from "react";

interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
  linkedIn: string;
}

const defaultTestimonials: Testimonial[] = [
  {
    name: "Ahmed Yassin",
    role: "Engineering Manager at Travolic",
    content: "Bassem's transition of our monolithic Express app to a NestJS microservices architecture was flawless. He fundamentally improved our system's scalability and reduced our API latency significantly. He is a phenomenal Technical Lead.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    linkedIn: "https://linkedin.com",
  },
  {
    name: "Sarah Chen",
    role: "Product Owner",
    content: "Working with Bassem on the Epouro SaaS platform was an incredible experience. His deep understanding of both high-level system design and frontend React performance is extremely rare. He delivers enterprise-grade products on time.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    linkedIn: "https://linkedin.com",
  },
  {
    name: "Omar Hassan",
    role: "Senior Backend Engineer",
    content: "As a mentor and team lead, Bassem is outstanding. His code reviews are always insightful, and the standardized API contracts he implemented completely transformed our workflow and cross-team communication.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    linkedIn: "https://linkedin.com",
  },
  {
    name: "Michael Roberts",
    role: "CTO at SehaTech",
    content: "Bassem built highly secure REST APIs for our healthcare platform under strict privacy requirements. His Redis caching implementation alone solved our biggest bottleneck. Highly recommend him for any complex backend challenges.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    linkedIn: "https://linkedin.com",
  },
];

export function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  // Now fetching from the local JSON file in your public folder!
  const JSON_URL = "/testimonials.json"; 

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const res = await fetch(`${JSON_URL}?t=${Date.now()}`); // Bypass cache for instant updates
        if (!res.ok) throw new Error("Failed to fetch JSON file");
        const data = await res.json();
        
        // Ensure data is an array
        if (Array.isArray(data)) {
          setTestimonials(data);
        } else {
          throw new Error("Gist data is not an array");
        }
      } catch (err) {
        console.error("Failed to load dynamic testimonials, falling back to defaults.", err);
        setTestimonials(defaultTestimonials);
      } finally {
        setLoading(false);
      }
    }

    fetchTestimonials();
  }, []);

  if (loading) {
    return (
      <section className="py-24 bg-[#050505] relative z-10 flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </section>
    );
  }

  return (
    <section className="py-24 bg-[#050505] relative z-10 overflow-hidden" id="testimonials">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-accent/5 rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-16 mb-16 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-zinc-300 mb-6 backdrop-blur-md"
          >
            <Quote className="w-4 h-4 text-accent" />
            <span className="text-zinc-400">Colleague Feedback</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-space-grotesk)]"
          >
            Endorsements
          </motion.h2>
        </div>
      </div>

      {/* Infinite Scrolling Marquee */}
      <div className="relative w-full flex overflow-x-hidden group">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          className="flex whitespace-nowrap gap-6 px-6 group-hover:[animation-play-state:paused]"
        >
          {/* Duplicate the array multiple times to create a seamless infinite loop even with few items */}
          {Array(10).fill(testimonials).flat().map((testimonial, index) => (
            <div 
              key={index} 
              className="w-[320px] md:w-[450px] flex-shrink-0 flex flex-col bg-white/[0.02] border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300 whitespace-normal group/card relative"
            >
              {/* LinkedIn Badge */}
              <a 
                href={testimonial.linkedIn} 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute top-8 right-8 text-[#0a66c2] opacity-50 hover:opacity-100 transition-opacity flex items-center gap-1.5"
                title="Verify on LinkedIn"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 hidden md:block">Verified</span>
                <FaLinkedin className="w-6 h-6" />
              </a>

              <div className="flex items-center gap-2 mb-6">
                <Quote className="w-8 h-8 text-primary/40" />
              </div>
              
              <p className="text-zinc-300 text-lg leading-relaxed mb-8 italic">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/10">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 group-hover/card:border-primary/50 transition-colors">
                  <Image 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <h4 className="text-white font-bold flex items-center gap-1.5">
                    {testimonial.name}
                    <BadgeCheck className="w-4 h-4 text-primary" />
                  </h4>
                  <p className="text-sm text-zinc-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Gradient fades on the edges */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
}
