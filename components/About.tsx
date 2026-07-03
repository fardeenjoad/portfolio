"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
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
          <span className="section-label">01 — About</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12 mt-8">
          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="font-display font-extrabold text-4xl md:text-5xl text-text-primary mb-6 leading-tight">
              Self-taught engineer
              <br />
              <span className="text-text-primary">focused on high-integrity systems.</span>
            </h2>
            <div className="space-y-4 font-mono text-sm text-text-muted leading-relaxed">
              <p>
                I&apos;m Fardeen — a backend engineer specializing in secure API design, transactional ledger systems, and event-driven microservices. With 2+ years of production experience shipping for clients in the US, UK, and Gulf, I build code that treats data consistency and security as first-class citizens.
              </p>
              <p>
                I specialize in <span className="text-text-primary">Node.js/TypeScript</span>,{" "}
                <span className="text-text-primary">PostgreSQL/Redis optimization</span>,{" "}
                <span className="text-text-primary">payment gateways (Stripe, Razorpay)</span>, and{" "}
                <span className="text-text-primary">AWS infrastructure</span>. I architect systems utilizing optimistic locking, distributed locking (Redlock), and idempotent operations to prevent race conditions during high-volume concurrent transactions.
              </p>
              <p>
                Currently targeting fintech and high-integrity backend roles in the{" "}
                <span className="text-text-primary">Gulf region (Qatar/Dubai)</span> and{" "}
                <span className="text-text-primary">international remote</span> opportunities.
              </p>
            </div>
          </motion.div>

          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card p-6"
          >
            <div className="space-y-6">
              {[
                { label: "Location", value: "Rajasthan, India" },
                { label: "Focus", value: "Backend / API / Systems" },
                { label: "Experience", value: "2+ Years" },
                { label: "Education", value: "Self-Taught" },
                { label: "Languages", value: "English, Hindi" },
                { label: "Target", value: "Gulf / Remote" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between items-baseline border-b border-border-col pb-3 last:border-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="font-mono text-sm text-text-primary">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
