import { Link } from "react-router";
import { motion } from "motion/react";
import upliftImg from "../assets/UpLift_Comp.png";
import permitPulseImg from "../assets/permitPulse_Comp.png";
import hotSeatImg from "../assets/hotseat_Comp.png";

// ─── Project Data (Replaces Airo's virtual:content) ────────────────────────

const projects = [
  {
    id: "dotnet-migration",
    slug: "uplift-migration",
    category: "Developer Tooling & AI",
    year: "2026",
    name: "UpLift — AI .NET Migration Agent",
    tagline:
      "Deterministic-first code migration engine combining Roslyn syntax analysis with LLMs to modernize legacy repositories.",
    heroImage: upliftImg,
    stack: ["C#", ".NET", "Roslyn", "Python"],
  },
  {
    id: "permit-pulse",
    slug: "permit-pulse",
    category: "Data Pipeline",
    year: "2026",
    name: "Permit Pulse",
    tagline:
      "Automated county building permit ingestion and LLM-powered description parsing for residential HVAC lead intent.",
    heroImage: permitPulseImg,
    stack: ["Python", "SQL", "Cloud Functions"],
  },
  {
    id: "hotseat-live",
    slug: "hotseat-live",
    category: "iOS & Real-Time Video",
    year: "2026",
    name: "HotSeat Live",
    tagline:
      "Live 1v1 video speed dating built natively in SwiftUI with synchronized countdown timers and zero swiping.",
    heroImage: hotSeatImg,
    stack: ["Swift", "SwiftUI", "Firebase", "100ms SDK"],
  },
];

// ─── Animation Variants ─────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// ─── Component ──────────────────────────────────────────────────────────────

export default function ProjectsPage() {
  return (
    <main>
      {/* Page header */}
      <section className="pt-32 pb-16 bg-white text-center px-6">
        <div className="max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-xs font-medium text-[hsl(var(--primary))] tracking-widest uppercase mb-4"
          >
            Selected work
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="text-4xl md:text-5xl font-semibold text-[hsl(var(--foreground))] tracking-tight mb-4"
          >
            Things I've built
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.2 }}
            className="text-base text-[hsl(var(--muted-foreground))] font-light leading-relaxed"
          >
            A selection of projects across mobile, backend, open source, and
            infrastructure.
          </motion.p>
        </div>
      </section>

      <div className="h-px bg-[hsl(var(--border))]" />

      {/* Project grid — Apple-style big image tiles */}
      <section className="py-12 bg-[hsl(var(--secondary))]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-6"
          >
            {projects.map((project, index) => (
              <motion.div key={project.id} variants={fadeUp}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="group block rounded-3xl overflow-hidden bg-white hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Hero image */}
                  <div
                    className="relative w-full overflow-hidden"
                    style={{ aspectRatio: index === 0 ? "21/9" : "16/7" }}
                  >
                    <img
                      src={project.heroImage}
                      alt={`${project.name} project preview`}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      loading={index === 0 ? "eager" : "lazy"}
                      width={1400}
                      height={index === 0 ? 600 : 525}
                    />
                    {/* Subtle bottom gradient for text legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                    {/* Category pill overlaid on image */}
                    <div className="absolute top-5 left-5">
                      <span className="text-[11px] font-medium text-white bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Card footer */}
                  <div className="px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-xl font-semibold text-[hsl(var(--foreground))] tracking-tight group-hover:text-[hsl(var(--primary))] transition-colors">
                          {project.name}
                        </h2>
                        <span className="text-xs text-[hsl(var(--muted-foreground))]">
                          · {project.year}
                        </span>
                      </div>
                      <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed max-w-xl">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] px-2.5 py-1 rounded-full bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))] font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))] group-hover:translate-x-1 transition-all duration-200 shrink-0"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <div className="h-px bg-[hsl(var(--border))]" />
      <section className="py-20 bg-white text-center px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-semibold text-[hsl(var(--foreground))] tracking-tight mb-4">
            Have a project in mind?
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[hsl(var(--primary))] text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Let's talk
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
      </section>
    </main>
  );
}
