"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function ResumePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#060A13] py-8 px-4 sm:px-6 lg:px-8 font-sans text-white print:bg-white print:text-black print:p-0">
      {/* Control bar */}
      <div className="max-w-[850px] mx-auto mb-6 flex items-center justify-between print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted hover:text-accent transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Portfolio
        </Link>
        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-bg font-mono text-xs font-bold uppercase tracking-wider hover:bg-accent/90 transition-all"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
          Print / Save PDF
        </button>
      </div>

      {/* A4 Page Container */}
      <div className="max-w-[850px] mx-auto bg-white text-[#1C2438] px-4 py-6 sm:p-12 shadow-2xl border border-[#1F2942] print:border-none print:shadow-none print:p-0 print:max-w-full font-serif leading-relaxed">
        {/* Name and Title */}
        <div className="text-center border-b-2 border-[#1C2438] pb-4 mb-6">
          <h1 className="font-sans font-extrabold text-3xl sm:text-4xl uppercase tracking-wider text-[#0B1220] mb-2">
            Fardeen Joad
          </h1>
          <p className="font-sans font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-[#0D1324] text-[#10B981] py-1 px-3 inline-block print:bg-transparent print:text-[#1C2438] print:border print:border-[#1C2438] print:px-2">
            Fintech Backend Systems Engineer • Secure APIs & Ledgers • Microservices
          </p>
          <div className="font-sans text-[11px] text-[#5A6E85] flex flex-wrap justify-center gap-x-4 gap-y-1 mt-3">
            <span>Rajasthan, India (Open to Relocation)</span>
            <span>•</span>
            <a href="mailto:fardeenjoad313@gmail.com" className="hover:underline text-[#10B981] font-semibold print:text-[#1C2438]">
              fardeenjoad313@gmail.com
            </a>
            <span>•</span>
            <span className="font-semibold">+91 8955692248</span>
          </div>
          <div className="font-sans text-[11px] text-[#5A6E85] flex flex-wrap justify-center gap-x-3 gap-y-1 mt-1">
            <a href="https://github.com/fardeenjoad" target="_blank" rel="noopener noreferrer" className="hover:underline text-[#10B981] print:text-[#1C2438]">
              GitHub
            </a>
            <span>|</span>
            <a href="https://linkedin.com/in/fardeen-joad-3708b3229" target="_blank" rel="noopener noreferrer" className="hover:underline text-[#10B981] print:text-[#1C2438]">
              LinkedIn
            </a>
            <span>|</span>
            <span>Fiverr 5-Star Rated ★</span>
          </div>
        </div>

        {/* Professional Summary */}
        <section className="mb-6">
          <h2 className="font-sans font-extrabold text-xs uppercase tracking-widest text-[#0B1220] border-b border-[#1C2438]/20 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-xs text-[#333] leading-relaxed text-justify">
            Backend systems engineer with 2+ years of production experience designing secure APIs, high-consistency payment integrations, and transactional double-entry ledger systems. Specialized in Node.js/TypeScript, AWS security (VPC, IAM), and PostgreSQL optimization. Designed and shipped 15+ backend systems across the US, UK, and Gulf, focusing on event-driven architectures (RabbitMQ), cache safety, and transaction isolation levels to eliminate race conditions under concurrent workloads.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mb-6">
          <h2 className="font-sans font-extrabold text-xs uppercase tracking-widest text-[#0B1220] border-b border-[#1C2438]/20 pb-1 mb-2">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-[#333]">
            <div>
              <span className="font-sans font-bold text-[11px] uppercase tracking-wide text-[#0B1220] block sm:inline">Runtime & APIs:</span>{" "}
              Node.js, Express.js, Fastify, TypeScript, REST, GraphQL
            </div>
            <div>
              <span className="font-sans font-bold text-[11px] uppercase tracking-wide text-[#0B1220] block sm:inline">Databases:</span>{" "}
              PostgreSQL, MongoDB, MySQL, Redis, Supabase, PostGIS
            </div>
            <div>
              <span className="font-sans font-bold text-[11px] uppercase tracking-wide text-[#0B1220] block sm:inline">Fintech:</span>{" "}
              Stripe checkout, Razorpay, Idempotence, Concurrency Locking (Redlock)
            </div>
            <div>
              <span className="font-sans font-bold text-[11px] uppercase tracking-wide text-[#0B1220] block sm:inline">Infra & DevOps:</span>{" "}
              Docker, Nginx, RabbitMQ, Linux, PM2, Git, Railway, Render
            </div>
            <div>
              <span className="font-sans font-bold text-[11px] uppercase tracking-wide text-[#0B1220] block sm:inline">AWS:</span>{" "}
              EC2, S3, RDS, Lambda, ECS, API Gateway, CloudWatch, IAM, VPC, SQS
            </div>
            <div>
              <span className="font-sans font-bold text-[11px] uppercase tracking-wide text-[#0B1220] block sm:inline">Auth & Security:</span>{" "}
              JWT, OAuth2, RBAC, OWASP, Row-Level Security (RLS)
            </div>
            <div className="sm:col-span-2">
              <span className="font-sans font-bold text-[11px] uppercase tracking-wide text-[#0B1220] block sm:inline">Testing & Tools:</span>{" "}
              Jest, Supertest, Postman, Git, CI/CD pipelines, Docker, Linux, PM2
            </div>
          </div>
        </section>

        {/* Employment */}
        <section className="mb-6">
          <h2 className="font-sans font-extrabold text-xs uppercase tracking-widest text-[#0B1220] border-b border-[#1C2438]/20 pb-1 mb-3">
            Employment
          </h2>

          <div className="mb-4">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="font-sans font-extrabold text-sm text-[#0B1220]">
                Backend Developer — Signovate Technologies
              </h3>
              <span className="font-sans text-xs text-[#5A6E85] font-semibold">
                Mar 2024 – Jun 2026
              </span>
            </div>
            <div className="font-sans text-[10px] text-[#5A6E85] uppercase tracking-wide mb-2">
              Bengaluru, India (Hybrid) • IT Services & Consulting
            </div>
            <ul className="list-disc pl-5 text-xs text-[#333] space-y-1">
              <li>Designed RESTful and GraphQL APIs in Node.js, with select services in FastAPI (Python), built on clean-architecture principles for long-term maintainability.</li>
              <li>Optimized PostgreSQL schema design and query performance, preserving data integrity under production load.</li>
              <li>Reduced latency on high-traffic endpoints by introducing Redis caching layers, cutting repeated database hits.</li>
              <li>Established CI/CD pipelines for automated testing and deployment across AWS environments.</li>
              <li>Shaped service architecture and scalability decisions; diagnosed and resolved production issues to safeguard uptime.</li>
            </ul>
          </div>
        </section>

        {/* Freelance Projects */}
        <section className="mb-6">
          <h2 className="font-sans font-extrabold text-xs uppercase tracking-widest text-[#0B1220] border-b border-[#1C2438]/20 pb-1 mb-3">
            Freelance Projects — Self-Employed (Nov 2023 – Present)
          </h2>
          <div className="font-sans text-[10px] text-[#5A6E85] uppercase tracking-wide mb-3">
            International clients (US, UK, Gulf) • Fiverr 5-Star Rated
          </div>

          <div className="space-y-4">
            {/* Project 1 */}
            <div>
              <div className="flex justify-between items-baseline mb-0.5">
                <h4 className="font-sans font-bold text-xs text-[#0B1220]">
                  ResolveIQ — AI Customer Support SaaS
                </h4>
                <a href="https://ai-customer-support-for-d2-c-brands.vercel.app/" target="_blank" rel="noopener noreferrer" className="font-sans text-[10px] text-accent-dim hover:underline print:text-[#1C2438]">
                  Live Demo ↗
                </a>
              </div>
              <div className="font-sans text-[9px] text-[#5A6E85] mb-1.5">
                <span className="font-bold text-[#0B1220]">Stack:</span> Next.js 14, TypeScript, FastAPI, Groq API (Llama 3), PostgreSQL, Supabase, AWS S3, Railway
              </div>
              <ul className="list-disc pl-5 text-[11px] text-[#333] space-y-0.5">
                <li>Built a production-ready multi-tenant SaaS agent dashboard (Next.js 14 + TypeScript + Tailwind) on an async FastAPI backend using the Repository Pattern with Supabase.</li>
                <li>Integrated Groq API (Llama 3) for context-aware, brand-specific support responses with configurable tone and pre-defined FAQs — eliminating generic AI replies.</li>
                <li>Designed a sentiment and intent analysis engine that auto-flags negative sentiment and escalates urgent tickets to human agent queues.</li>
                <li>Shipped a real-time CSAT/SLA dashboard (Zustand + React Query); secured the platform with JWT auth, SlowAPI rate limiting, and AWS S3 for attachments.</li>
              </ul>
            </div>

            {/* Project 2 */}
            <div>
              <div className="flex justify-between items-baseline mb-0.5">
                <h4 className="font-sans font-bold text-xs text-[#0B1220]">
                  EstateViz — 3D Real Estate SaaS Platform
                </h4>
                <a href="https://3d-real-estate-platform.vercel.app/" target="_blank" rel="noopener noreferrer" className="font-sans text-[10px] text-accent-dim hover:underline print:text-[#1C2438]">
                  Live Demo ↗
                </a>
              </div>
              <div className="font-sans text-[9px] text-[#5A6E85] mb-1.5">
                <span className="font-bold text-[#0B1220]">Stack:</span> Next.js, React Three Fiber, Three.js, Node.js, Express, Supabase, Redis, RabbitMQ, Docker, Nginx
              </div>
              <ul className="list-disc pl-5 text-[11px] text-[#333] space-y-0.5">
                <li>Architected a high-fidelity 3D WebGL building visualizer enabling buyers to rotate, zoom, and select color-coded units mapped to live availability across concurrent multi-user sessions.</li>
                <li>Built a custom 2D facade polygon editor (HTML5 Canvas) that translates click coordinates into percentage-based vectors for pixel-perfect overlays across screen sizes.</li>
                <li>Orchestrated 4 containerized microservices (Auth, Properties, Bookings, Search) via Docker Compose behind an Nginx API gateway.</li>
                <li>Cut repeated database overhead on catalog queries by ~40% by integrating RabbitMQ (AMQP) for async inter-service events and Redis caching.</li>
              </ul>
            </div>

            {/* Project 3 */}
            <div>
              <div className="flex justify-between items-baseline mb-0.5">
                <h4 className="font-sans font-bold text-xs text-[#0B1220]">
                  EHR Hospital Management System — Healthcare Backend (US Client)
                </h4>
                <a href="https://github.com/fardeenjoad/ehr-fastify-server" target="_blank" rel="noopener noreferrer" className="font-sans text-[10px] text-accent-dim hover:underline print:text-[#1C2438]">
                  Source ↗
                </a>
              </div>
              <div className="font-sans text-[9px] text-[#5A6E85] mb-1.5">
                <span className="font-bold text-[#0B1220]">Stack:</span> Node.js, Fastify, PostgreSQL, JWT, RBAC
              </div>
              <ul className="list-disc pl-5 text-[11px] text-[#333] space-y-0.5">
                <li>Delivered a production hospital backend managing patient-doctor-nurse workflows with role-specific dashboards across a 5-role system (Doctor, Nurse, Patient, Admin, Receptionist).</li>
                <li>Chose Fastify over Express for schema-based validation, reducing request overhead in a high-throughput EHR environment.</li>
                <li>Implemented disease tracking, staff scheduling, and audit-safe patient record management aligned to healthcare data sensitivity standards.</li>
              </ul>
            </div>

            {/* Project 4 */}
            <div>
              <div className="flex justify-between items-baseline mb-0.5">
                <h4 className="font-sans font-bold text-xs text-[#0B1220]">
                  Automated Dropshipping Platform
                </h4>
                <a href="https://dropshipping-storebeta.vercel.app" target="_blank" rel="noopener noreferrer" className="font-sans text-[10px] text-[#10B981] hover:underline print:text-[#1C2438]">
                  Live Demo ↗
                </a>
              </div>
              <div className="font-sans text-[9px] text-[#5A6E85] mb-1.5">
                <span className="font-bold text-[#0B1220]">Stack:</span> Next.js, React 19, Node.js, Express, MongoDB, Razorpay, Jest, Supertest
              </div>
              <ul className="list-disc pl-5 text-[11px] text-[#333] space-y-0.5">
                <li>Built a full-stack dropshipping e-commerce platform that automates product sourcing, order fulfillment, and payment processing.</li>
                <li>Integrated directly with supplier APIs (CJ Dropshipping) and Razorpay for end-to-end checkout and fulfillment automation.</li>
                <li>Wrote comprehensive test coverage using Jest and Supertest to ensure order creation and payment flow reliability with zero manual intervention.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Impact Across All Projects */}
        <section className="mb-6">
          <h2 className="font-sans font-extrabold text-xs uppercase tracking-widest text-[#0B1220] border-b border-[#1C2438]/20 pb-1 mb-2">
            Impact Across All Projects
          </h2>
          <ul className="list-disc pl-5 text-xs text-[#333] space-y-1">
            <li>Architected REST APIs and microservices designed for horizontal scaling and high-concurrency traffic from day one.</li>
            <li>Enforced multi-role RBAC and JWT/OAuth2 across systems with 5+ distinct permission tiers per project.</li>
            <li>Applied OWASP-aligned security on every delivery: AES encryption, parameterized queries, rate limiting, and injection-safe validation.</li>
            <li>Led the complete project lifecycle: requirement gathering → system design → containerization → CI/CD → cloud deployment.</li>
          </ul>
        </section>

        {/* Education */}
        <section>
          <h2 className="font-sans font-extrabold text-xs uppercase tracking-widest text-[#0B1220] border-b border-[#1C2438]/20 pb-1 mb-2">
            Education
          </h2>
          <div className="flex justify-between items-baseline text-xs text-[#333] mb-1">
            <div>
              <span className="font-bold text-[#0B1220]">Higher Secondary (CBSE)</span> — Rajasthan, India
            </div>
          </div>
          <p className="text-[11px] text-[#5A6E85] italic">
            Self-taught backend engineer — 2+ years of full-stack production delivery across four verticals (SaaS, real estate, healthcare, e-commerce)
          </p>
        </section>
      </div>
    </div>
  );
}
