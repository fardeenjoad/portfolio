"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    period: "March 2024 — June 2026",
    role: "Backend Developer",
    company: "Signovate Technologies",
    location: "Hybrid",
    description:
      "Built scalable backend systems for Signovate's client projects across web and enterprise applications. Designed and developed RESTful and GraphQL APIs primarily in Node.js, with select services in FastAPI (Python), following clean architecture principles for long-term maintainability. Owned database design and query optimization in PostgreSQL, ensuring data integrity and performance under production load. Implemented Redis-based caching layers to reduce latency on high-traffic endpoints. Contributed to system design decisions — service architecture, scalability planning, and load handling. Set up and maintained CI/CD pipelines for automated testing and deployment on AWS. Worked cross-functionally with frontend and DevOps teams to ship end-to-end features.",
    stack: ["Node.js", "FastAPI", "GraphQL", "PostgreSQL", "Redis", "AWS", "CI/CD"],
  },
  {
    period: "2024 — Present",
    role: "Freelance Backend Developer",
    company: "Freelance / Contract",
    location: "Remote",
    description:
      "Building secure APIs, event-driven ledger databases, and high-concurrency payment integrations for international fintech and SaaS platforms. Architecting transaction pipelines with optimistic locking, distributed locking (Redlock), and auditing layers to ensure absolute transaction safety.",
    stack: ["Node.js", "TypeScript", "AWS", "PostgreSQL", "Redis (Redlock)", "Stripe / Razorpay"],
  },
];


export default function Experience() {
  return (
    <section
      id="experience"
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
          <span className="section-label">04 — Experience</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-extrabold text-4xl md:text-5xl text-text-primary mt-4 mb-12"
        >
          Where I&apos;ve <span className="text-text-primary">been.</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-border-col hidden md:block" />

          <div className="space-y-0">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.period}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative md:pl-12 pb-12 last:pb-0"
              >
                {/* Timeline dot */}
                <div className="absolute left-[-4px] top-2 hidden md:block">
                  <div className="w-[10px] h-[10px] bg-accent border-2 border-accent" />
                </div>

                {/* Content card */}
                <div className="card p-8">
                  {/* Header row */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-display font-extrabold text-xl text-text-primary">
                        {exp.role}
                      </h3>
                      <div className="font-mono text-sm text-text-primary mt-1">
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 font-mono text-xs text-text-muted">
                      <span>{exp.location}</span>
                      <span className="px-3 py-1 border-2 border-border-col">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-mono text-sm text-text-muted leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="pill text-[0.7rem]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
