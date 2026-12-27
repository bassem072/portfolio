"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const metrics = [
  { value: 90, suffix: "%+", label: "On-time sprint delivery at Travolic" },
  { value: 40, suffix: "%", label: "API response time improvement" },
  { value: 30, suffix: "%", label: "Fewer cross-service incidents" },
  { value: 5, suffix: "+", label: "Years of engineering experience" },
];

function Counter({ from = 0, to, suffix, duration = 2 }: { from?: number, to: number, suffix: string, duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(from);

  useEffect(() => {
    if (!inView) return;
    
    let startTime: number;
    let animationFrame: number;

    const updateCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Easing function: easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const nextValue = Math.floor(easeProgress * (to - from) + from);
      
      setCurrent(nextValue);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCounter);
      } else {
        setCurrent(to);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);

    return () => cancelAnimationFrame(animationFrame);
  }, [inView, from, to, duration]);

  return (
    <span ref={nodeRef} className="tabular-nums">
      {current}{suffix}
    </span>
  );
}

export function Metrics() {
  return (
    <section className="py-20 relative bg-[#050505]">
      {/* Divider line with glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent blur-[2px]" />

      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 sm:divide-x divide-white/5">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-2 md:mb-4 font-[family-name:var(--font-space-grotesk)] drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                <Counter to={metric.value} suffix={metric.suffix} />
              </div>
              <div className="text-sm md:text-base text-zinc-400 font-medium">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Bottom divider */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-20" />
    </section>
  );
}
