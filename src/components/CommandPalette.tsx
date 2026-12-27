"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { Search, Folder, Code, User, FileText, X, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function CommandPalette() {
  const [open, setOpen] = useState(false);

  // Toggle the menu when ⌘K is pressed
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  // Lock body scroll when palette is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <>
      {/* Floating trigger button for mobile/discoverability */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 border border-white/20 shadow-2xl backdrop-blur-md text-white hover:bg-white/20 transition-all hover:scale-105"
        title="Open Command Palette (Ctrl/Cmd+K)"
        aria-label="Open command palette"
      >
        <Search className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-xl mx-4 overflow-hidden rounded-2xl bg-[#0a0a0a] border border-white/10 shadow-2xl"
            >
              <Command className="flex flex-col h-full w-full bg-transparent text-white" label="Command Menu">
                <div className="flex items-center border-b border-white/10 px-4">
                  <Search className="w-5 h-5 text-zinc-500 mr-3 shrink-0" />
                  <Command.Input 
                    placeholder="Type a command or search..." 
                    className="flex-1 h-14 bg-transparent outline-none border-none placeholder:text-zinc-500 text-lg"
                    autoFocus
                  />
                  <button aria-label="Close command palette" onClick={() => setOpen(false)} className="p-2 rounded-md hover:bg-white/10 text-zinc-500 hover:text-white transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <Command.List data-lenis-prevent className="max-h-[300px] overflow-y-auto overflow-x-hidden p-2 overscroll-contain">
                  <Command.Empty className="py-6 text-center text-sm text-zinc-500">
                    No results found.
                  </Command.Empty>

                  <Command.Group heading="Navigation" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-zinc-500">
                    <Command.Item 
                      onSelect={() => runCommand(() => window.scrollTo({ top: 0, behavior: 'smooth' }))}
                      className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 transition-colors aria-selected:bg-white/10"
                    >
                      <User className="w-4 h-4 mr-3 text-primary" />
                      Home / Hero
                    </Command.Item>
                    <Command.Item 
                      onSelect={() => runCommand(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }))}
                      className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 transition-colors aria-selected:bg-white/10"
                    >
                      <Folder className="w-4 h-4 mr-3 text-accent" />
                      Featured Projects
                    </Command.Item>
                    <Command.Item 
                      onSelect={() => runCommand(() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }))}
                      className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 transition-colors aria-selected:bg-white/10"
                    >
                      <Code className="w-4 h-4 mr-3 text-green-400" />
                      Experience
                    </Command.Item>
                    <Command.Item 
                      onSelect={() => runCommand(() => document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' }))}
                      className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 transition-colors aria-selected:bg-white/10"
                    >
                      <BookOpen className="w-4 h-4 mr-3 text-orange-400" />
                      Blog & Articles
                    </Command.Item>
                  </Command.Group>

                  <Command.Group heading="Actions" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-zinc-500 mt-4">
                    <Command.Item 
                      onSelect={() => runCommand(() => window.open('https://drive.google.com/file/d/1U1GR0N_iG6Uq7NaZH_DMHqj2kncLvU6D/view?usp=sharing', '_blank'))}
                      className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 transition-colors aria-selected:bg-white/10"
                    >
                      <FileText className="w-4 h-4 mr-3 text-purple-400" />
                      Download Resume / CV
                    </Command.Item>
                    <Command.Item 
                      onSelect={() => runCommand(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }))}
                      className="flex items-center px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10 transition-colors aria-selected:bg-white/10"
                    >
                      <Search className="w-4 h-4 mr-3 text-blue-400" />
                      Contact Me
                    </Command.Item>
                  </Command.Group>
                </Command.List>
              </Command>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
