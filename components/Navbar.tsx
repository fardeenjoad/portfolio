"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-spy logic to detect active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      // Trigger line is 30% of viewport height from the top
      const scrollPosition = window.scrollY + window.innerHeight * 0.3;
      
      let currentActive = "";
      
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i] as HTMLElement;
        const rect = section.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const height = rect.height;
        
        if (scrollPosition >= top && scrollPosition < top + height) {
          currentActive = section.id;
          break;
        }
      }
      
      // Always highlight contact if scrolled to the very bottom
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
        currentActive = "contact";
      }

      if (currentActive) {
        setActiveSection(currentActive);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run once initially
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-150 ${
          scrolled
            ? "bg-bg/90 backdrop-blur-sm border-b-2 border-border-col"
            : "bg-transparent border-b-2 border-transparent"
        }`}
      >
        <div className="max-width-container flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="neon-dot" />
            <span className="font-display font-extrabold text-lg text-text-primary tracking-tight group-hover:text-accent transition-colors duration-150">
              FARDEEN
            </span>
            <span className="text-text-muted text-xs font-mono">
              .dev
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-widest transition-all duration-150 border-b-2 ${
                  activeSection === link.href.slice(1)
                    ? "text-accent border-accent"
                    : "text-text-muted border-transparent hover:text-text-primary hover:border-accent/40"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-4 py-2 text-xs font-mono uppercase tracking-widest border-2 border-border-col text-text-primary hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-150 font-bold"
            >
              Resume ↗
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-0.5 bg-accent"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-0.5 bg-accent"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-0.5 bg-accent"
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg/98 backdrop-blur-md pt-20 flex flex-col items-center gap-6 md:hidden overflow-y-auto max-h-screen pb-8"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="text-2xl font-display font-extrabold uppercase tracking-wider text-text-muted hover:text-accent transition-colors duration-150"
              >
                {link.label}
              </motion.a>
            ))}
            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-4 px-8 py-3 border-2 border-border-col text-text-primary hover:border-accent hover:text-accent hover:bg-accent/5 font-mono font-bold text-sm uppercase tracking-widest transition-all duration-150"
            >
              Resume ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
