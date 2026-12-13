import React, { useRef } from "react";
import { useParams, Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { projects } from "../data/projects";

// ─── Shared animation variants ──────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

// ─── Parallax hero wrapper ───────────────────────────────────────────────────

function ParallaxHero({ src, alt }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <div ref={ref} className="relative h-[92vh] overflow-hidden bg-black">
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className="absolute inset-0 w-full h-full object-cover scale-110"
        loading="eager"
        fetchPriority="high"
        width={1800}
        height={1000}
      />

      {/* Dark gradient at bottom for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80 pointer-events-none" />
      <motion.div
        style={{ opacity }}
        className="absolute bottom-16 left-0 right-0 text-center pointer-events-none"
      >
        <p className="text-white/50 text-xs tracking-widest uppercase">
          Scroll to explore
        </p>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="mt-3 flex justify-center"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            opacity="0.4"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

// ─── Stat card ──────────────────────────────────────────────────────────────

function StatCard({ value, label }) {
  return (
    <motion.div variants={fadeUp} className="flex flex-col gap-1 text-center">
      <span className="text-4xl md:text-5xl font-semibold text-[hsl(var(--foreground))] tracking-tight">
        {value}
      </span>
      <span className="text-sm text-[hsl(var(--muted-foreground))] font-light">
        {label}
      </span>
    </motion.div>
  );
}

// ─── Feature row ────────────────────────────────────────────────────────────

function FeatureRow({ eyebrow, heading, body, reverse = false, dark = false }) {
  const codeLines = [
    "// initializing pipeline",
    "const node = await cluster.spawn({",
    '  region: "us-east-1",',
    "  replicas: 3,",
    "  autoscale: true,",
    "});",
    "",
    'node.on("event", async (e) => {',
    "  await router.dispatch(e);",
    "  metrics.record(e.latency);",
    "});",
  ];

  return (
    <section
      className={`py-28 px-6 ${dark ? "bg-[hsl(var(--foreground))]" : "bg-white"}`}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-16 items-center ${
            reverse ? "md:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* Text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-medium tracking-widest uppercase mb-4 text-[hsl(var(--primary))]"
            >
              {eyebrow}
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className={`text-3xl md:text-4xl font-semibold tracking-tight mb-5 leading-tight ${
                dark ? "text-white" : "text-[hsl(var(--foreground))]"
              }`}
            >
              {heading}
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className={`text-base leading-relaxed font-light ${
                dark ? "text-white/60" : "text-[hsl(var(--muted-foreground))]"
              }`}
            >
              {body}
            </motion.p>
          </motion.div>

          {/* Visual diagram block */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className={`rounded-3xl overflow-hidden aspect-[4/3] flex items-center justify-center ${
              dark
                ? "bg-white/5 border border-white/10"
                : "bg-[hsl(var(--secondary))]"
            }`}
          >
            <div className="w-full h-full p-8 flex flex-col justify-between font-mono text-[11px] leading-relaxed select-none">
              <div
                className={`flex flex-col gap-1.5 ${
                  dark
                    ? "text-white/25"
                    : "text-[hsl(var(--muted-foreground))]/50"
                }`}
              >
                {codeLines.map((line, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                  >
                    {line || <>&nbsp;</>}
                  </motion.span>
                ))}
              </div>
              <div
                className={`flex gap-1.5 ${dark ? "opacity-25" : "opacity-40"}`}
              >
                <span className="w-2 h-2 rounded-full bg-[hsl(var(--primary))]" />
                <span className="w-2 h-2 rounded-full bg-[hsl(var(--primary))]/60" />
                <span className="w-2 h-2 rounded-full bg-[hsl(var(--primary))]/30" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="pt-32 pb-24 text-center px-6">
        <h1 className="text-2xl font-semibold text-[hsl(var(--foreground))] mb-4">
          Project not found
        </h1>
        <Link
          to="/projects"
          className="text-sm text-[hsl(var(--primary))] hover:underline"
        >
          ← Back to work
        </Link>
      </main>
    );
  }

  return (
    <main>
      {/* ── Cinematic hero ─────────────────────────────────────────────── */}
      <ParallaxHero src={project.heroImage} alt={`${project.name} hero`} />

      {/* ── Title drop ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-xs text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              All work
            </Link>
            <span className="text-[hsl(var(--border))]">·</span>
            <span className="text-[11px] font-medium text-[hsl(var(--primary))] uppercase tracking-widest">
              {project.category} · {project.year}
            </span>
          </div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-4xl md:text-6xl font-semibold text-[hsl(var(--foreground))] tracking-tight mb-6 max-w-4xl"
          >
            {project.name}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-lg md:text-xl text-[hsl(var(--muted-foreground))] font-light leading-relaxed max-w-2xl mb-8"
          >
            {project.tagline}
          </motion.p>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Key Metrics Strip ──────────────────────────────────────────── */}
      {project.stats && (
        <>
          <div className="h-px bg-[hsl(var(--border))]" />
          <section className="py-16 bg-[hsl(var(--secondary))] px-6">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10"
            >
              {project.stats.map((stat) => (
                <StatCard
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                />
              ))}
            </motion.div>
          </section>
          <div className="h-px bg-[hsl(var(--border))]" />
        </>
      )}

            {/* ── Overview Section (Description, Role & Year) ────────────────── */}
      <div className="h-px bg-[hsl(var(--border))]" />
      <section className="py-20 bg-white px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start"
        >
          {/* Left Metadata Column (Role, Year, Stack) */}
          <motion.div variants={fadeUp} className="md:col-span-4 space-y-6">
            <div>
              <p className="text-[11px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-widest mb-1">
                Role
              </p>
              <p className="text-sm font-medium text-[hsl(var(--foreground))]">
                {project.role}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-widest mb-1">
                Timeline
              </p>
              <p className="text-sm font-medium text-[hsl(var(--foreground))]">
                {project.year}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-widest mb-1">
                Deliverables
              </p>
              <p className="text-sm font-medium text-[hsl(var(--foreground))]">
                {project.category}
              </p>
            </div>
          </motion.div>

          {/* Right Narrative Column (Full Description) */}
          <motion.div variants={fadeUp} className="md:col-span-8">
            <p className="text-xs font-medium text-[hsl(var(--primary))] uppercase tracking-widest mb-3">
              Overview
            </p>
            <p className="text-xl md:text-2xl font-normal text-[hsl(var(--foreground))] leading-relaxed tracking-tight">
              {project.description}
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Alternating Feature Rows ───────────────────────────────────── */}
      {project.features?.map((feat, idx) => (
        <FeatureRow
          key={feat.heading}
          eyebrow={feat.eyebrow}
          heading={feat.heading}
          body={feat.body}
          reverse={idx % 2 === 1}
          dark={idx % 2 === 1}
        />
      ))}
      {/* ── Bottom Back CTA ────────────────────────────────────────────── */}
    </main>
  );
}
