"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    period: "2024 — Present",
    role: "Backend Developer",
    company: "Freelance / Contract",
    location: "Remote",
    description:
      "Building production APIs and microservices for international clients. Designing database schemas, implementing auth systems, and integrating LLM pipelines into SaaS products.",
    stack: ["Node.js", "TypeScript", "AWS", "PostgreSQL", "OpenAI"],
  },
  {
    period: "2023 — 2024",
    role: "Junior Backend Developer",
    company: "Startup (India)",
    location: "Remote",
    description:
      "Developed RESTful APIs serving 50K+ users. Implemented caching strategies that reduced response times by 40%. Set up CI/CD pipelines and monitoring dashboards.",
    stack: ["Express.js", "MongoDB", "Redis", "Docker", "GitHub Actions"],
  },
  {
    period: "2022 — 2023",
    role: "Self-Taught Developer",
    company: "Independent",
    location: "Rajasthan, India",
    description:
      "Intensive self-learning period. Completed 200+ hours of backend coursework, built 10+ full-stack projects, contributed to open-source, and earned certifications in AWS and Node.js.",
    stack: ["JavaScript", "Python", "Git", "Linux", "DSA"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative"
      style={{ padding: "100px 60px" }}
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
          Where I&apos;ve <span className="text-accent">been.</span>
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
                      <div className="font-mono text-sm text-accent mt-1">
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
