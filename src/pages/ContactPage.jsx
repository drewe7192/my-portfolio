import React, { useState } from "react";
import { motion } from "motion/react";

// ─── Content Data (Replaces Airo's virtual:content) ──────────────────────────

const contact = {
  hero: {
    eyebrow: "Contact",
    heading: "Let's work together.",
    subtext:
      "Have a project in mind, an engineering role to discuss, or need help scaling a distributed system? Send over the details and I will follow up within 24 hours.",
  },
  projectTypes: [
    "Full-Stack / .NET Architecture",
    "iOS / Mobile App Development",
    "AI & Code Migration Tooling",
    "Full-Time Engineering Role",
    "Advisory / Consulting",
  ],
  budgets: ["Full-Time Role", "< $5k", "$5k – $15k", "$15k – $30k", "$30k+"],
  details: {
    email: "drewe7192@gmail.com",
    location: "Tampa Bay, FL (Remote / Hybrid)",
    availability: "Open to Full-Time Roles & Select Consulting",
  },
};

// ─── Animation Variants ───────────────────────────────────────────────────────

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
  visible: { transition: { staggerChildren: 0.08 } },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot check
    if (formData.get("bot-field")) return;

    setStatus("sending");
    setErrorMsg("");

    try {
      const encoded = new URLSearchParams();
      encoded.append("form-name", "contact");
      for (const [key, value] of formData.entries()) {
        encoded.append(key, String(value));
      }

      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded.toString(),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        throw new Error(
          "Submission failed. Please try again or email directly.",
        );
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <main className="bg-white text-[hsl(var(--foreground))]">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <p className="text-xs font-medium text-[hsl(var(--primary))] tracking-widest uppercase mb-4">
              {contact.hero.eyebrow}
            </p>
            <h1 className="text-5xl md:text-6xl font-semibold text-[hsl(var(--foreground))] tracking-tight mb-5">
              {contact.hero.heading}
            </h1>
            <p className="text-lg text-[hsl(var(--muted-foreground))] font-light leading-relaxed max-w-2xl">
              {contact.hero.subtext}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="h-px bg-[hsl(var(--border))] max-w-7xl mx-auto" />

      {/* ── Form + Sidebar Details ───────────────────────────────────────── */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-16 items-start">
            {/* Left — Form */}
            <motion.div variants={stagger} initial="hidden" animate="visible">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  role="status"
                  className="rounded-2xl bg-[hsl(var(--secondary))] p-12 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[#0071e3] flex items-center justify-center mx-auto mb-5">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2.5"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-2 tracking-tight">
                    Message sent
                  </h2>
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">
                    Thanks for reaching out. I'll get back to you within 24
                    hours.
                  </p>
                </motion.div>
              ) : (
                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  <input type="hidden" name="form-name" value="contact" />

                  {/* Honeypot */}
                  <input
                    type="text"
                    name="bot-field"
                    tabIndex={-1}
                    autoComplete="off"
                    style={{ position: "absolute", left: "-9999px" }}
                    aria-hidden="true"
                  />

                  {/* Name + Email row */}
                  <motion.div
                    variants={fadeUp}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="name"
                        className="text-xs font-medium text-[hsl(var(--foreground))] tracking-wide"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--secondary))] border border-transparent focus:border-[#0071e3] focus:outline-none text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="email"
                        className="text-xs font-medium text-[hsl(var(--foreground))] tracking-wide"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--secondary))] border border-transparent focus:border-[#0071e3] focus:outline-none text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] transition-colors"
                      />
                    </div>
                  </motion.div>

                  {/* Project type + Budget row */}
                  <motion.div
                    variants={fadeUp}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="projectType"
                        className="text-xs font-medium text-[hsl(var(--foreground))] tracking-wide"
                      >
                        Project type
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--secondary))] border border-transparent focus:border-[#0071e3] focus:outline-none text-sm text-[hsl(var(--foreground))] transition-colors"
                      >
                        {contact.projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="budget"
                        className="text-xs font-medium text-[hsl(var(--foreground))] tracking-wide"
                      >
                        Engagement / Budget
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--secondary))] border border-transparent focus:border-[#0071e3] focus:outline-none text-sm text-[hsl(var(--foreground))] transition-colors"
                      >
                        {contact.budgets.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </motion.div>

                  {/* Message */}
                  <motion.div
                    variants={fadeUp}
                    className="flex flex-col gap-1.5"
                  >
                    <label
                      htmlFor="message"
                      className="text-xs font-medium text-[hsl(var(--foreground))] tracking-wide"
                    >
                      Project details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell me about what you're building, timeline, and goals..."
                      className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--secondary))] border border-transparent focus:border-[#0071e3] focus:outline-none text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] transition-colors resize-none"
                    />
                  </motion.div>

                  {status === "error" && (
                    <p className="text-xs text-red-600 font-medium">
                      {errorMsg}
                    </p>
                  )}

                  {/* Submit Button */}
                  <motion.div variants={fadeUp}>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0071e3] text-white text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
                    >
                      {status === "sending" ? "Sending..." : "Send message"}
                    </button>
                  </motion.div>
                </form>
              )}
            </motion.div>
            {/* Right — Direct Contact Info Card */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
              className="rounded-2xl bg-[hsl(var(--secondary))] p-8 space-y-6"
            >
              <div>
                <p className="text-xs font-medium text-[#86868b] uppercase tracking-wider mb-1">
                  Direct Email
                </p>
                <a
                  href={`mailto:${contact.details.email}`}
                  className="text-sm font-medium text-[hsl(var(--foreground))] hover:text-[#0071e3] transition-colors"
                >
                  {contact.details.email}
                </a>
              </div>

              <div>
                <p className="text-xs font-medium text-[#86868b] uppercase tracking-wider mb-1">
                  Location
                </p>
                <p className="text-sm text-[hsl(var(--foreground))]">
                  {contact.details.location}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#86868b] uppercase tracking-wider mb-1">
                  Status
                </p>
                <p className="text-sm text-[hsl(var(--foreground))]">
                  {contact.details.availability}
                </p>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </main>
  );
}
