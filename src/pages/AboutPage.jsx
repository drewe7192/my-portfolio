import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router";

// ─── Exact Content from Airo ─────────────────────────────────────────────────

const about = {
  hero: {
    eyebrow: "About",
    heading: "Drew Sutherland",
    role: "Senior Software Engineer",
    bio: "I'm a full-stack .NET engineer with 8+ years building products that scale, from revenue-critical pricing platforms to the cloud infrastructure that keeps them running. I've led the architecture of distributed systems on Azure and built tools used by pricing analysts and auditors, including a workflow visualization module in PwC's global ERP, built to serve 100,000+ auditors.\n\nI care deeply about code quality, developer experience, and shipping things that actually work. From enterprise platforms to open-source contributions across MudBlazor, GitHub CLI, and Py-Shiny, I like solving hard problems and leaving codebases better than I found them.",
  },
  experience: {
    heading: "Experience",
    items: [
      {
        id: "exp-1",
        role: "Senior Software Engineer",
        company: "Freelance",
        period: "May 2026 — Present",
        description:
          "Architected an asynchronous, multi-agent Python and FastAPI platform for automated codebase migrations and production error mitigation while contributing open-source features, bug fixes, and test suites to MudBlazor, GitHub CLI, Azure SDK for .NET, and Py-Shiny.",
      },
      {
        id: "exp-2",
        role: "Senior Software Engineer",
        company: "Global Payments",
        period: "2020 — June 2026",
        description:
          "Led cloud-native platform modernization and distributed architecture across Azure—building an AI PII detection pipeline, high-throughput FastAPI microservices, RabbitMQ messaging, and enterprise SSO—while serving as Technical Lead for revenue-critical merchant repricing and dynamic client retention platforms backed by Snowflake and Salesforce.",
      },
      {
        id: "exp-3",
        role: "Software Engineer",
        company: "Checkers & Rallys",
        period: "2020",
        description:
          "Led a five-database SQL schema redesign for a distributed web architecture while building an automated internal license-management platform for ~100 licenses and a centralized FastAPI logging service.",
      },
      {
        id: "exp-4",
        role: "Software Engineer",
        company: "PWC",
        period: "2018 — 2020",
        description:
          "Designed and built both a global audit workflow visualization module for 100,000+ PwC auditors and a web-based release approval platform that automated manual code sign-offs and reduced turnaround time for engineering managers.",
      },
    ],
  },
  GithubOpenSourceProject: {
    heading: "Github Open Source Contributions",
    items: [
      {
        id: "contibution-1",
        role: "Swashbuckle.AspNetCore",
        company: ".Net OpenAPI Library",
        period: "Dec 2026",
        description:
          "Implemented configurable dictionary schema generation for enum and [Flags] keys across both System.Text.Json and Newtonsoft.Json data contract resolvers; updated SchemaGeneratorOptions deep-copy and public API surface contracts to emit standard additionalProperties maps for downstream API client generation, validated with xUnit test suites.",
      },
      {
        id: "contibution-2",
        role: "NSwag",
        company: ".NET OpenAPI/Swagger toolchain",
        period: "Dec 2026",
        description:
          "Resolved an out-of-the-box ReDoc UI crash (import.meta module syntax error) across ASP.NET Core and OWIN middleware by pinning embedded CDN script templates to ReDoc v2; added TestServer/xUnit middleware integration tests validating rendered HTML output.",
      },
      {
        id: "contibution-3",
        role: "MudBlazor",
        company: ".NET UI library",
        period: "Nov 2026",
        description:
          "Designed and implemented native folder upload (webkitdirectory) with relative path tracking for MudFileUpload; built an async JS-interop data pipeline to work around ASP.NET Core IBrowserFile constraints; wrote bUnit/NSubstitute integration test suites",
      },
      {
        id: "contibution-4",
        role: "GitHub CLI",
        company: "cli/cli",
        period: "Oct 2026",
        description:
          "Designed and built both a global audit workflow visualization module for 100,000+ PwC auditors and a web-based release approval platform that automated manual code sign-offs and reduced turnaround time for engineering managers.",
      },
    ],
  },
  stack: {
    heading: "Stack",
    categories: [
      {
        id: "cat-1",
        label: "Languages",
        tags: ["C#", "Python", "SQL", "TypeScript", "Swift", "Go"],
      },
      {
        id: "cat-2",
        label: "Frontend & Mobile",
        tags: ["React", "Vue", "Angular", "Tailwind CSS", "Storybook"],
      },
      {
        id: "cat-3",
        label: "Backend & Data",
        tags: ["RabbitMQ", "PostgreSQL", "Redis", "Kafka", "GraphQL", "gRPC"],
      },
      {
        id: "cat-4",
        label: "Infrastructure",
        tags: ["Kubernetes", "Terraform", "Docker", "AWS", "GCP", "CI/CD"],
      },
    ],
  },
  cta: {
    heading: "Want to work together?",
    subtext:
      "I'm available for select freelance engagements starting early 2027.",
    buttonLabel: "Get in touch",
  },
};

// ─── Animation Variants ───────────────────────────────────────────────────────

const popUp = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <main className="bg-white text-[hsl(var(--foreground))]">
      {/* ── Two-Column Hero (Exact Airo Layout) ──────────────────────────── */}
      <section className="pt-32 pb-20 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            {/* Left — identity & stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <p className="text-xs font-medium text-[hsl(var(--primary))] tracking-widest uppercase mb-4">
                {about.hero.eyebrow}
              </p>
              <h1 className="text-5xl md:text-6xl font-semibold text-[hsl(var(--foreground))] tracking-tight mb-3">
                {about.hero.heading}
              </h1>
              <p className="text-base text-[hsl(var(--muted-foreground))] mb-10">
                {about.hero.role}
              </p>

              {/* Stat row */}
              <div className="flex gap-10 mb-10">
                <div>
                  <p className="text-3xl font-semibold text-[hsl(var(--foreground))] tracking-tight">
                    9+
                  </p>
                  <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">
                    Years experience
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-[hsl(var(--foreground))] tracking-tight">
                    10+
                  </p>
                  <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">
                    Shipped Apps
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-[hsl(var(--foreground))] tracking-tight">
                    1Mil+
                  </p>
                  <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">
                    Impacted Users
                  </p>
                </div>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[hsl(var(--primary))] text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Work with me
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>

            {/* Right — bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
              className="flex flex-col gap-5 pt-2 md:pt-14"
            >
              {about.hero.bio.split("\n\n").map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base text-[hsl(var(--foreground))] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <div className="h-px bg-[hsl(var(--border))] max-w-7xl mx-auto" />

      {/* ── Experience ───────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.p
            variants={popUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-xs font-medium text-[hsl(var(--muted-foreground))] tracking-widest uppercase mb-12"
          >
            {about.experience.heading}
          </motion.p>

          <div className="space-y-10">
            {about.experience.items.map((item) => (
              <motion.div
                key={item.id}
                variants={popUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="border-t border-[hsl(var(--border))] pt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="text-xs font-medium text-[#86868b] uppercase tracking-wider pt-1">
                  {item.period}
                </div>
                <div className="md:col-span-2">
                  <h2 className="text-lg font-semibold tracking-tight text-[hsl(var(--foreground))]">
                    {item.role}
                  </h2>
                  <p className="text-sm font-medium text-[hsl(var(--primary))] mb-3">
                    {item.company}
                  </p>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-px bg-[hsl(var(--border))] max-w-7xl mx-auto" />

      {/* ── Github Open Source Contributions ───────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.p
            variants={popUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-xs font-medium text-[hsl(var(--muted-foreground))] tracking-widest uppercase mb-12"
          >
            {about.GithubOpenSourceProject.heading}
          </motion.p>

          <div className="space-y-10">
            {about.GithubOpenSourceProject.items.map((item) => (
              <motion.div
                key={item.id}
                variants={popUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="border-t border-[hsl(var(--border))] pt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="text-xs font-medium text-[#86868b] uppercase tracking-wider pt-1">
                  {item.period}
                </div>
                <div className="md:col-span-2">
                  <h2 className="text-lg font-semibold tracking-tight text-[hsl(var(--foreground))]">
                    {item.role}
                  </h2>
                  <p className="text-sm font-medium text-[hsl(var(--primary))] mb-3">
                    {item.company}
                  </p>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-px bg-[hsl(var(--border))] max-w-7xl mx-auto" />


      {/* ── Categorized Stack Grid ───────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.p
            variants={popUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-xs font-medium text-[hsl(var(--muted-foreground))] tracking-widest uppercase mb-12"
          >
            {about.stack.heading}
          </motion.p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {about.stack.categories.map((category) => (
              <motion.div
                key={category.id}
                variants={popUp}
                className="rounded-2xl bg-[hsl(var(--secondary))] p-7"
              >
                {category.label}

                <div className="flex flex-wrap gap-2">
                  {category.tags.map((item, idx) => {
                    const label = typeof item === "string" ? item : item.tag;
                    return (
                      <span
                        key={label || idx}
                        className="px-3 py-1 rounded-full bg-white text-[hsl(var(--foreground))] text-xs font-medium"
                      >
                        {label}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </motion.div>
          {/* ── Divider ──────────────────────────────────────────────────────── */}
          <div className="h-px bg-[hsl(var(--border))] max-w-7xl mx-auto" />

          {/* ── CTA ──────────────────────────────────────────────────────────── */}
          <section className="py-28 bg-white text-center px-6">
            <div className="max-w-3xl mx-auto">
              <motion.div
                variants={popUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <h2 className="text-4xl font-semibold text-[hsl(var(--foreground))] tracking-tight mb-4">
                  {about.cta.heading}
                </h2>
                <p className="text-base text-[hsl(var(--muted-foreground))] mb-8 font-light">
                  {about.cta.subtext}
                </p>
                <a
                  href="mailto:drewe7192@gmail.com"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0071e3] text-white text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <span>{about.cta.buttonLabel}</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </motion.div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
