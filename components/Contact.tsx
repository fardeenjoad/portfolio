"use client";

import { motion } from "framer-motion";
import { useState, FormEvent } from "react";

const socials = [
  {
    label: "Email",
    value: "fardeenjoad313@gmail.com",
    href: "mailto:fardeenjoad313@gmail.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <rect x="2" y="4" width="20" height="16" rx="0" />
        <path d="M22 4L12 13 2 4" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/fardeen-joad-3708b3229",
    href: "https://www.linkedin.com/in/fardeen-joad-3708b3229",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/fardeenjoad",
    href: "https://github.com/fardeenjoad",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [formState, setFormState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormState("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormState("sent");
        setFormData({ name: "", email: "", company: "", message: "" });
        setTimeout(() => setFormState("idle"), 4000);
      } else {
        setFormState("error");
        setTimeout(() => setFormState("idle"), 3000);
      }
    } catch {
      setFormState("error");
      setTimeout(() => setFormState("idle"), 3000);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16"
    >
      <div className="max-width-container">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">05 — Contact</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-extrabold text-4xl md:text-5xl text-text-primary mt-4 mb-4"
        >
          Let&apos;s <span className="text-text-primary">connect.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-mono text-sm text-text-muted mb-12 max-w-xl"
        >
          Open for full-time backend roles in the Gulf region (Qatar/Dubai) and
          international remote positions. Drop a message or connect through socials.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12">
          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card p-8"
          >
            <div className="space-y-6">
              {/* Name */}
              <div>
                <label className="block font-mono text-xs text-text-muted uppercase tracking-wider mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full bg-bg border-2 border-border-col px-4 py-3 font-mono text-sm text-text-primary focus:border-accent focus:outline-none transition-colors duration-150 placeholder:text-text-muted/40"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block font-mono text-xs text-text-muted uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full bg-bg border-2 border-border-col px-4 py-3 font-mono text-sm text-text-primary focus:border-accent focus:outline-none transition-colors duration-150 placeholder:text-text-muted/40"
                  placeholder="you@company.com"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block font-mono text-xs text-text-muted uppercase tracking-wider mb-2">
                  Company / Organization
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-bg border-2 border-border-col px-4 py-3 font-mono text-sm text-text-primary focus:border-accent focus:outline-none transition-colors duration-150 placeholder:text-text-muted/40"
                  placeholder="Your company name (optional)"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block font-mono text-xs text-text-muted uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full bg-bg border-2 border-border-col px-4 py-3 font-mono text-sm text-text-primary focus:border-accent focus:outline-none transition-colors duration-150 resize-none placeholder:text-text-muted/40"
                  placeholder="Tell me about the role..."
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={formState === "sending"}
                className="w-full py-4 bg-accent text-bg font-display font-extrabold text-sm uppercase tracking-widest hover:bg-accent/90 transition-all duration-150 disabled:opacity-50"
              >
                {formState === "idle" && "Send Message →"}
                {formState === "sending" && "Sending..."}
                {formState === "sent" && "✓ Message Sent!"}
                {formState === "error" && "✕ Failed — Try Again"}
              </button>
            </div>
          </motion.form>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card p-6 flex items-center gap-5 group cursor-pointer block"
              >
                <div className="text-text-muted group-hover:text-accent transition-colors duration-150">
                  {social.icon}
                </div>
                <div>
                  <div className="font-mono text-xs text-text-muted uppercase tracking-wider">
                    {social.label}
                  </div>
                  <div className="font-mono text-sm text-text-primary group-hover:text-accent transition-colors duration-150 mt-1">
                    {social.value}
                  </div>
                </div>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                  className="ml-auto text-text-muted group-hover:text-accent transition-all duration-150 group-hover:translate-x-1"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            ))}

            {/* Download resume card */}
            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="card p-6 flex items-center gap-5 group cursor-pointer block border-border-col hover:border-accent transition-colors duration-150"
            >
              <div className="text-text-muted group-hover:text-accent transition-colors duration-150">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              </div>
              <div>
                <div className="font-mono text-xs text-text-muted uppercase tracking-wider">
                  Resume
                </div>
                <div className="font-mono text-sm text-text-primary group-hover:text-accent transition-colors duration-150 mt-1">
                  Download PDF ↗
                </div>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
