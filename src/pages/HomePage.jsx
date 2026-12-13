import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import upliftImg from "../assets/UpLift_Comp.png";
import permitPlusImg from "../assets/permitPulse_Comp.png";
import hotSeatImg from "../assets/hotseat_Comp.png";

// ─── Content Data ────────────────────────────────────────────────────────────

const home = {
  hero: {
    subtitle: "// Senior Software Engineer",
    name: "Drew Sutherland.",
    descriptor:
      "8+ years building distributed backend systems, financial infrastructure, and native iOS applications from idea to App Store.",
    ctaLabel: "View My Work",
  },
  skills: {
    heading: "Core Stack",
    tags: [
      "C#",
      ".NET",
      "Python",
      "Swift",
      "React",
      "Vue.js",
      "TypeScript",
      "SQL",
      "Azure",
      "AWS",
      "Firebase",
      "Docker",
      "Kubernetes",
    ],
  },
  projects: {
    heading: "Selected Work",
    items: [
      {
        id: "dotnet-migration",
        size: "large",
        name: "UpLift",
        description:
          "Deterministic-first code migration engine combining Roslyn syntax analysis with LLMs to modernize legacy repositories.",
        heroImage: upliftImg,
        stack: ["C#", ".NET", "Roslyn", "Python"],
      },
      {
        id: "permit-plus",
        size: "standard",
        name: "Permit Plus",
        description:
          "Automated building permit ingestion and LLM-powered unstructured description parsing for residential trade services.",
        heroImage: permitPlusImg,
        stack: ["Python", "SQL", "Cloud Functions"],
      },
      {
        id: "hotseat-live",
        size: "standard",
        name: "HotSeat Live",
        description:
          "Real-time 1v1 video speed dating built natively for iOS with synchronized countdown timers and zero swiping.",
        heroImage: hotSeatImg,
        stack: ["Swift", "SwiftUI", "Firebase", "100ms SDK"],
      },
    ],
  },
  cta: {
    heading: "Let's build something precise.",
    subtext: "Open to Full-Time Roles & Select Consulting.",
    buttonLabel: "Get in touch",
  },
};

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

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

const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-24 bg-white text-center px-6">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-xs font-medium text-[hsl(var(--primary))] tracking-widest uppercase mb-4"
          >
            {home.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
          >
            <h1 className="block text-[clamp(3.5rem,9vw,6.5rem)] font-semibold leading-[1.05] tracking-tight text-[hsl(var(--foreground))]">
              {home.hero.name}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.25 }}
            className="mt-6 text-lg text-[hsl(var(--muted-foreground))] leading-relaxed max-w-xl mx-auto font-light"
          >
            {home.hero.descriptor}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.4 }}
            className="mt-8 flex items-center justify-center gap-3 flex-wrap"
          >
            <a
              href="/projects"
              className="px-5 py-2.5 rounded-full bg-[hsl(var(--primary))] text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              {home.hero.ctaLabel}
            </a>
            <Link
              to="/about"
              className="px-5 py-2.5 rounded-full bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] text-sm font-medium hover:bg-[hsl(var(--border))] transition-colors"
            >
              About me
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────────────────── */}
      <div className="h-px bg-[hsl(var(--border))] max-w-7xl mx-auto" />

      {/* ── Skills strip ─────────────────────────────────────────────────── */}
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-xs font-medium text-[hsl(var(--muted-foreground))] tracking-widest uppercase text-center mb-10"
          >
            {home.skills.heading}
          </motion.p>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-2"
          >
            {home.skills.tags.map((item, idx) => {
              const label = typeof item === "string" ? item : item.tag;
              return (
                <motion.span
                  key={label || idx}
                  variants={staggerItem}
                  className="px-3.5 py-1.5 rounded-full bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] text-xs font-medium hover:bg-[hsl(var(--border))] transition-colors cursor-default"
                >
                  {label}
                </motion.span>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────────────────── */}
      <div className="h-px bg-[hsl(var(--border))] max-w-7xl mx-auto" />

      {/* ── Featured projects ────────────────────────────────────────────── */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <p className="text-xs font-medium text-[hsl(var(--muted-foreground))] tracking-widest uppercase mb-3">
              {home.projects.heading}
            </p>
            <h2 className="text-3xl font-semibold text-[hsl(var(--foreground))] tracking-tight">
              Things I've shipped
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {home.projects.items.map((item) => (
              <motion.div
                key={item.id}
                variants={staggerItem}
                whileHover={{
                  scale: 1.01,
                  transition: { duration: 0.2, ease: "easeOut" },
                }}
                className={[
                  "group rounded-2xl bg-[hsl(var(--secondary))] p-8 overflow-hidden relative cursor-default",
                  item.size === "large" ? "md:col-span-2" : "",
                ].join(" ")}
              >
                {/* Hero image */}
                <div
                  className="relative w-full overflow-hidden rounded-xl mb-5 -mx-8 -mt-8"
                  style={{ width: "calc(100% + 4rem)", aspectRatio: "16/7" }}
                >
                  <img
                    src={item.heroImage}
                    alt={`${item.name} preview`}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                    width={800}
                    height={350}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </div>

                {/* Title, description & stack */}
                <div className="relative z-10">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[hsl(var(--foreground))] mb-2.5 tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-sm sm:text-base text-[#86868b]/80 font-normal leading-relaxed mb-6 max-w-lg">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.stack.map((tech, idx) => {
                      const label = typeof tech === "string" ? tech : tech.tag;
                      return (
                        <span
                          key={label || idx}
                          className="text-[11px] px-2.5 py-1 rounded-full bg-white text-[hsl(var(--muted-foreground))] font-medium"
                        >
                          {label}
                        </span>
                      );
                    })}
                  </div>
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
                  {home.cta.heading}
                </h2>
                <p className="text-base text-[hsl(var(--muted-foreground))] mb-8 font-light">
                  {home.cta.subtext}
                </p>
                <a
                  href="mailto:drewe7192@gmail.com"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0071e3] text-white text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <span>{home.cta.buttonLabel}</span>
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
