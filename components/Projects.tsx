"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "EHR Hospital Management System",
    subtitle: "Healthcare Backend — US Client",
    description:
      "Production healthcare backend for a US-based client managing patient-doctor-nurse assignment workflows across a multi-role hospital system. Architected RBAC with 5+ distinct roles (Doctor, Nurse, Patient, Admin, Receptionist) — each with isolated data access and permission-scoped API routes.",
    stack: ["Node.js", "Fastify", "PostgreSQL", "JWT", "RBAC"],
    highlights: [
      "RBAC with 5+ distinct roles & isolated data access",
      "Selected Fastify over Express for schema-based validation & lower overhead",
      "Disease tracking, staff scheduling & patient record management",
      "Audit-safe data handling aligned with healthcare data sensitivity",
    ],
    github: "https://github.com/fardeenjoad/ehr-fastify-server",
    live: null,
  },
  {
    title: "3D Real Estate Platform",
    subtitle: "Microservices Property Discovery with Immersive Viewer • In Development (Q3 2025)",
    description:
      "Architected event-driven microservices system with RabbitMQ message brokering, Redis caching, and Docker Compose across 5+ independent services.",
    stack: ["Node.js", "Microservices", "React Three Fiber", "Supabase", "RabbitMQ", "Redis", "Docker", "Cloudinary"],
    highlights: [
      "Built a color-coded 3D building viewer using React Three Fiber enabling interactive floor-by-floor property exploration — differentiating UX absent in competing platforms",
      "Developed a polygon editor for building facade annotation, enabling precise property boundary definition on 3D model",
    ],
    github: null,
    live: "https://3d-real-estate-platform.vercel.app/",
  },
  {
    title: "ResolveIQ — AI Customer Support",
    subtitle: "AI Customer Support Platform for D2C Brands • In Development (Q3 2025)",
    description:
      "Designed multi-tenant SaaS architecture with AI-driven ticket routing, auto-reply generation, and sentiment based escalation for D2C brands.",
    stack: ["FastAPI", "Python", "Groq API", "LangChain", "Supabase", "Next.js 14", "Resend"],
    highlights: [
      "Integrated Groq API with LangChain RAG pipeline to generate context-aware support responses from brand specific knowledge bases",
      "Built granular RBAC with separate dashboards for Admins, Support Agents, and Managers with real-time ticket state management",
      "Implemented transactional email workflows via Resend with audit logging — designed for AWS ECS deployment",
    ],
    github: null,
    live: "https://ai-customer-support-for-d2-c-brands.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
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
          <span className="section-label">03 — Projects</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-extrabold text-4xl md:text-5xl text-text-primary mt-4 mb-4"
        >
          Selected <span className="text-accent">works.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-mono text-sm text-text-muted mb-12 max-w-xl"
        >
          Real projects — shipped, deployed, and serving users. Each link below is live.
        </motion.p>

        {/* Project cards */}
        <div className="space-y-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="card p-8"
            >
              {/* Header row */}
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-5">
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-text-primary leading-tight">
                    {project.title}
                  </h3>
                  <div className="font-mono text-xs text-accent mt-1 uppercase tracking-wider">
                    {project.subtitle}
                  </div>
                </div>
                <div className="flex gap-3 shrink-0">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border-2 border-border-col text-text-muted font-mono text-xs uppercase tracking-wider hover:border-accent hover:text-accent transition-all duration-150"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      Source
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-bg font-mono text-xs font-bold uppercase tracking-wider hover:bg-accent/90 transition-all duration-150"
                    >
                      <span className="neon-dot" style={{ width: 6, height: 6 }} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="font-mono text-sm text-text-muted leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Two-column: highlights + stack */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 border-t-2 border-border-col pt-6">
                {/* Highlights */}
                <div className="space-y-2">
                  {project.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-2">
                      <span className="text-accent mt-0.5 text-xs">▸</span>
                      <span className="font-mono text-xs text-text-muted">{h}</span>
                    </div>
                  ))}
                </div>

                {/* Stack pills */}
                <div className="flex flex-wrap gap-2 lg:max-w-[260px] content-start">
                  {project.stack.map((tech) => (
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
    </section>
  );
}
