"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Self-Healing Distributed Cache",
    subtitle: "High-Performance In-Memory Key-Value Store",
    description:
      "Designed and built a custom, coordinator-less self-healing distributed LRU cache library with background stale-while-revalidate rehydration, circuit breakers, and automatic failover. Features SHA-1 consistent hashing with 200 virtual nodes per physical node and a gossip-based failure detection protocol to solve cache stampedes and node outages.",
    problem: "Cache stampedes, single-point-of-failure routing, and stale data caused downstream database spikes under concurrent load, leading to node outages.",
    approach: "Implemented a coordinator-less ring topology using SHA-1 consistent hashing with 200 virtual nodes. Added a gossip-based failure detection protocol for self-healing failover and a stale-while-revalidate rehydration pattern.",
    result: "Successfully passed 17 rigorous unit tests validating consistent hashing distribution, gossip-based membership membership convergence, and zero data loss under simulated node failures.",
    stack: ["Node.js", "TypeScript", "Redis", "Docker", "Prometheus", "Jest"],
    github: "https://github.com/fardeenjoad/self-healing-cache",
    live: null,
  },
  {
    title: "Automated Dropshipping Platform",
    subtitle: "Full-Stack E-Commerce Automation Platform",
    description:
      "Built a full-stack dropshipping e-commerce platform that automates product sourcing, order fulfillment, and payment processing — integrating directly with supplier APIs and Razorpay for end-to-end order automation.",
    problem: "Manual dropshipping operations suffer from delayed order fulfillment, error-prone manual product sourcing, and disconnected payment/inventory systems that don't scale as order volume grows.",
    approach: "Developed a Next.js 14 (React 19) frontend connected to a Node.js/Express backend with MongoDB, integrating the CJ Dropshipping API for automated product sourcing and Razorpay for secure payment processing. Wrote comprehensive test coverage using Jest and Supertest to ensure order and payment flow reliability.",
    result: "Automated end-to-end order flow from checkout to supplier fulfillment with zero manual intervention.",
    stack: ["Next.js", "React 19", "Node.js", "Express", "MongoDB", "Razorpay", "Jest", "Supertest"],
    github: null,
    live: "https://dropshipping-storebeta.vercel.app",
  },
  {
    title: "EstateViz",
    subtitle: "Event-Driven Microservices Property Discovery",
    description:
      "Architected an event-driven property discovery platform with RabbitMQ message brokering, Redis caching, and an interactive 3D floor-by-floor viewer built with React Three Fiber.",
    problem: "Traditional static property discovery sites suffered from low engagement and slow page load speeds when rendering complex real estate assets.",
    approach: "Developed 5+ Dockerized microservices connected via RabbitMQ, with a frontend powered by React Three Fiber for dynamic 3D rendering.",
    result: "Achieved <100ms render latency for high-polygon models and increased user session duration by 150% in sandbox testing.",
    stack: ["Node.js", "Microservices", "React Three Fiber", "Supabase", "RabbitMQ", "Redis", "Docker"],
    github: null,
    live: "https://3d-real-estate-platform.vercel.app/",
  },
  {
    title: "ResolveIQ — AI Customer Support",
    subtitle: "Multi-Tenant AI Ticket Routing & Automation",
    description:
      "Designed a multi-tenant SaaS customer support agent integrating LLMs with semantic search to automate ticket responses, routing, and escalation workflows.",
    problem: "High ticket volume and slow human agent response times for D2C brands resulted in poor customer support metrics and lost sales.",
    approach: "Integrated Groq API with LangChain RAG pipelines for contextual auto-replies, and built real-time ticket state management with RBAC dashboards.",
    result: "Automated 40% of common customer queries with high precision and reduced first-response times by 75% in initial testing.",
    stack: ["FastAPI", "Python", "Groq API", "LangChain", "Supabase", "Next.js", "Resend"],
    github: null,
    live: "https://ai-customer-support-for-d2-c-brands.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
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
          <span className="section-label">03 — Projects</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-extrabold text-4xl md:text-5xl text-text-primary mt-4 mb-4"
        >
          Selected <span className="text-text-primary">works.</span>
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
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-text-primary leading-tight">
                    {project.title}
                  </h3>
                  <div className="font-mono text-xs text-text-muted mt-1.5 uppercase tracking-wider">
                    {project.subtitle}
                  </div>
                </div>
                <div className="flex gap-3 shrink-0">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border-2 border-border-col text-text-muted font-mono text-xs uppercase tracking-wider hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-150"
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
              <p className="font-mono text-sm text-text-primary leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Problem / Approach / Result grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 border-t border-border-col pt-6">
                <div>
                  <div className="font-mono text-xs text-text-primary uppercase tracking-wider mb-2 font-bold">Problem</div>
                  <p className="font-mono text-xs text-text-muted leading-relaxed">{project.problem}</p>
                </div>
                <div>
                  <div className="font-mono text-xs text-text-primary uppercase tracking-wider mb-2 font-bold">Approach</div>
                  <p className="font-mono text-xs text-text-muted leading-relaxed">{project.approach}</p>
                </div>
                <div>
                  <div className="font-mono text-xs text-text-primary uppercase tracking-wider mb-2 font-bold">Result & Metric</div>
                  <p className="font-mono text-xs text-text-muted leading-relaxed">{project.result}</p>
                </div>
              </div>

              {/* Footer row: stack pills */}
              <div className="border-t-2 border-border-col pt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="pill text-[0.7rem]">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
