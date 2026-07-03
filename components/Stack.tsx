"use client";

import { motion } from "framer-motion";

const categories = [
  {
    title: "Languages & Runtime",
    items: ["Node.js", "TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    title: "Frameworks",
    items: ["Express.js", "NestJS", "Next.js", "FastAPI", "Socket.io"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis", "DynamoDB", "Prisma ORM"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS (EC2, S3, Lambda)", "Docker", "Nginx", "GitHub Actions", "Vercel"],
  },
  {
    title: "Fintech & Security",
    items: ["Stripe / Razorpay", "Idempotency Keys", "Double-Entry Ledger", "RBAC / JWT", "OWASP Security", "Rate Limiting"],
  },
  {
    title: "Tools & Testing",
    items: ["Git", "Postman", "Jest", "Linux", "VS Code"],
  },
];

export default function Stack() {
  return (
    <section
      id="stack"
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
          <span className="section-label">02 — Stack</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-extrabold text-4xl md:text-5xl text-text-primary mt-4 mb-12"
        >
          Technologies I <span className="text-text-primary">work with.</span>
        </motion.h2>

        {/* Stack grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              className="card p-6"
            >
              <h3 className="font-mono text-xs text-text-primary uppercase tracking-[0.15em] mb-5 pb-3 border-b-2 border-border-col">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span key={item} className="pill">
                    {item}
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
