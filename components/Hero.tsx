"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Terminal from "./Terminal";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Typewriter for subtitle
  const subtitle = "Fintech Backend Engineer — Secure APIs, Event-Driven Ledgers & Microservices";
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
      className="relative min-h-[100vh] flex flex-col justify-between overflow-hidden py-16 md:py-24 px-6 md:px-12 lg:px-16"
    >
      {/* Background glow */}
      <div className="hero-glow" />

      {/* Spacer to align content */}
      <div className="hidden lg:block h-6" />

      {/* Content — 2 column: left text + right terminal */}
      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center my-auto">
        {/* LEFT — Heading & CTA */}
        <div>
          {/* Status line */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-12"
          >
            <span className="neon-dot" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-neon">
              Available for hire
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="font-display font-extrabold leading-[1.05] tracking-tight mb-8"
            style={{ fontSize: "clamp(2.2rem, 5.2vw, 4.5rem)" }}
          >
            <span className="text-text-primary">I BUILD</span>
            <br />
            <span className="text-text-primary">SECURE</span>
            <br />
            <span className="text-text-primary">BACKEND</span>
            <br />
            <span className="text-text-primary">SYSTEMS</span>
          </motion.h1>

          {/* Typed subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="font-mono text-sm text-text-muted mb-12 h-12 md:h-6"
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
            className="flex flex-wrap gap-4"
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
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-bg border-2 border-white font-display font-extrabold text-sm uppercase tracking-widest hover:bg-white/90 transition-all duration-150"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Proof Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="font-mono text-[10px] md:text-xs text-text-muted uppercase tracking-[0.15em] mt-12 text-left max-w-xl leading-relaxed"
          >
            2+ YEARS PRODUCTION EXPERIENCE · SIGNOVATE TECHNOLOGIES · SECURE LEDGERS, APIs & TRANSACTION PIPELINES FOR FINTECH & SAAS
          </motion.div>
        </div>

        {/* RIGHT — Interactive Terminal */}
        <div className="hidden lg:block">
          <Terminal />
        </div>
      </div>

      {/* Bottom stats row — flows naturally */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.3 }}
        className="w-full max-w-6xl mx-auto border-t-2 border-border-col py-8 mt-16 shrink-0"
      >
        <div className="flex flex-wrap gap-12 justify-start">
          {[
            { value: "2+", label: "Years Production Experience" },
            { value: "15+", label: "Systems Shipped" },
            { value: "40%", label: "Latency Reduction (Redis Caching)" },
            { value: "5+", label: "RBAC Permission Tiers" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display font-extrabold text-2xl text-text-primary">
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
