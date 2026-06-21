"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Terminal, Home, AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#020202] flex items-center justify-center relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-24 h-24 rounded-full border border-red-500/20 bg-red-500/10 flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(239,68,68,0.2)]"
        >
          <AlertCircle className="w-12 h-12 text-red-500" />
        </motion.div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-7xl md:text-9xl font-bold text-white tracking-tighter mb-4 font-[family-name:var(--font-space-grotesk)]"
        >
          404
        </motion.h1>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-zinc-400 font-mono text-sm mb-8"
        >
          <Terminal className="w-4 h-4 text-primary" />
          <span>ERR_CONNECTION_REFUSED: Sector not found</span>
        </motion.div>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-zinc-500 max-w-md mb-12 text-lg"
        >
          The coordinate you are looking for has been moved, deleted, or never existed in this matrix.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Link 
            href="/"
            className="group relative inline-flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300"
          >
            <Home className="w-5 h-5" />
            Return to Base
            <div className="absolute inset-0 rounded-full ring-2 ring-white/20 scale-110 opacity-0 group-hover:scale-150 group-hover:opacity-0 transition-all duration-700 ease-out" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
