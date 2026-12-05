import React from "react";
import { motion } from "motion/react";
import upliftImg from './assets/UpLift_Comp.png';
import permitPulseImg from './assets/permitPulse_Comp.png';
import hotSeatImg from './assets/hotseat_Comp.png';
// import your third image the same way


// ─── Content Data (Replaces Airo's virtual:content) ──────────────────────────

const home = {
  hero: {
    subtitle: "// Senior Software Engineer",
    name: "Drew Sutherland.",
    descriptor:
      "8+ years building distributed backend systems, financial infrastructure, and native iOS applications from zero to one.",
    ctaLabel: "View Projects",
  },
  skills: {
    heading: "Core Stack",
    tags: [
      "C#",
      ".NET",
      "Python",
      "SwiftUI",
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
        id: "permit-pulse",
        size: "standard",
        name: "Permit Pulse",
        description:
          "Automated building permit ingestion and LLM-powered unstructured description parsing for residential trade services.",
        heroImage: permitPulseImg,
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
    heading: "Let's build something together.",
    subtext:
      "Available for senior full-stack, backend, and mobile engineering roles or consulting.",
    buttonLabel: "Get in touch",
  },
};

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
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

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
      {/* ── Minimal Sticky Nav ────────────────────────────────────────────── */}
      {/* ── Apple-Style Sticky Header ─────────────────────────────────────── */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-[#d2d2d7]/60">
        <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between">
          <a
            href="#"
            className="text-sm font-semibold tracking-tight text-[#1d1d1f]"
          >
            Drew
          </a>
          <nav className="flex items-center gap-8 text-xs font-normal text-[#1d1d1f]/80">
            <a
              href="#projects"
              className="hover:text-[#1d1d1f] transition-colors"
            >
              Work
            </a>
            <a href="#about" className="hover:text-[#1d1d1f] transition-colors">
              About
            </a>
            <a
              href="#contact"
              className="hover:text-[#1d1d1f] transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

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
                href="#projects"
                className="px-5 py-2.5 rounded-full bg-[hsl(var(--primary))] text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                {home.hero.ctaLabel}
              </a>
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-full bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] text-sm font-medium hover:bg-[hsl(var(--border))] transition-colors"
              >
                About me
              </a>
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
              {/* Inside Skills Strip */}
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

        {/* ── Featured projects ─────────────────────────────────────────────── */}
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
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-2xl sm:text-3xl font-bold text-[hsl(var(--foreground))] mb-2.5 tracking-tight">
                      {item.name}
                    </h3>
                    <p className="text-sm sm:text-base text-[#86868b]/80 font-normal leading-relaxed mb-6 max-w-lg">
                      {item.description}
                    </p>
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
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
        {/* ── Divider ──────────────────────────────────────────────────────── */}
        <div className="h-px bg-[hsl(var(--border))] max-w-7xl mx-auto" />
        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <section id="contact" className="py-28 bg-white text-center px-6">
          <div className="max-w-3xl mx-auto">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-semibold text-[hsl(var(--foreground))] tracking-tight mb-4">
                {home.cta.heading}
              </h2>
              <p className="text-base text-[hsl(var(--muted-foreground))] mb-8 font-light">
                {home.cta.subtext}
              </p>
              <a
                href="mailto:drewe7192@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[hsl(var(--primary))] text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                {home.cta.buttonLabel}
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
      </main>
      {/* ── Minimal Airo Footer with Social Icons ─────────────────────────── */}
      <footer className="border-t border-[hsl(var(--border))] bg-white py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[hsl(var(--muted-foreground))]">
          {/* Left: Drew + GitHub & LinkedIn Icons */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="font-semibold text-sm text-[hsl(var(--foreground))] tracking-tight hover:opacity-80 transition-opacity"
            >
              Drew
            </a>
            <div className="flex items-center gap-3 text-[hsl(var(--muted-foreground))]">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-[hsl(var(--foreground))] transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-[hsl(var(--foreground))] transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Center: Navigation Links */}
          <nav className="flex items-center gap-8">
            <a
              href="#projects"
              className="hover:text-[hsl(var(--foreground))] transition-colors"
            >
              Work
            </a>
            <a
              href="#about"
              className="hover:text-[hsl(var(--foreground))] transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              className="hover:text-[hsl(var(--foreground))] transition-colors"
            >
              Contact
            </a>
          </nav>
          {/* Right: Copyright */}
          <p>© {new Date().getFullYear()} Drew</p>
        </div>
      </footer>
    </div>
  );
}
