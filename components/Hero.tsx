"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Terminal from "./Terminal";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Typewriter for subtitle
  const subtitle = "Backend Engineer — APIs, Microservices & LLM Systems";
  const [typed, setTyped] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (!mounted) return;
    let i = 0;
    const interval = setInterval(() => {
      setTyped(subtitle.slice(0, i + 1));
      i++;
      if (i >= subtitle.length) {
        clearInterval(interval);
      }
    }, 35);
    return () => clearInterval(interval);
  }, [mounted]);

  // Blink cursor
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((v) => !v), 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden"
      style={{ padding: "100px 60px" }}
    >
      {/* Background glow */}
      <div className="hero-glow" />

      {/* Content — 2 column: left text + right terminal */}
      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
        {/* LEFT — Heading & CTA */}
        <div>
          {/* Status line */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="neon-dot" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-neon">
              Available for hire
            </span>
            <span className="w-12 h-[2px] bg-border-col hidden sm:block" />
            <span className="font-mono text-xs text-text-muted hidden sm:block">
              Rajasthan → Gulf / Remote
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="font-display font-extrabold leading-[0.95] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)" }}
          >
            <span className="text-text-primary">I BUILD</span>
            <br />
            <span className="text-accent">BACKEND</span>
            <br />
            <span className="text-text-primary">SYSTEMS</span>
          </motion.h1>

          {/* Typed subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="font-mono text-sm text-text-muted mb-8 h-6"
          >
            <span className="text-accent/70">$</span>{" "}
            <span>{typed}</span>
            <span
              className={`inline-block w-2 h-4 bg-accent ml-0.5 align-middle ${
                showCursor ? "opacity-100" : "opacity-0"
              }`}
            />
          </motion.div>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="flex flex-wrap gap-4 mb-12 lg:mb-0"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-bg font-display font-extrabold text-sm uppercase tracking-widest hover:bg-accent/90 transition-all duration-150"
            >
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-border-col text-text-muted font-display font-bold text-sm uppercase tracking-widest hover:border-accent hover:text-accent transition-all duration-150"
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* RIGHT — Interactive Terminal */}
        <div className="hidden lg:block">
          <Terminal />
        </div>
      </div>

      {/* Bottom stats row — full width */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.3 }}
        className="absolute bottom-0 left-0 right-0 border-t-2 border-border-col"
        style={{ padding: "24px 60px" }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap gap-12">
          {[
            { value: "2+", label: "Years Exp." },
            { value: "15+", label: "Projects" },
            { value: "6+", label: "Tech Stack" },
            { value: "99.9%", label: "API Uptime" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display font-extrabold text-2xl text-accent">
                {stat.value}
              </div>
              <div className="font-mono text-xs text-text-muted uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
