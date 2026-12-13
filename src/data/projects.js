import upliftImg from "../assets/UpLift_Comp.png";
import permitPulseImg from "../assets/permitPulse_Comp.png";
import hotSeatImg from "../assets/hotseat_Comp.png";

export const projects = [
  {
    id: "hotseat-live",
    slug: "hotseat-live",
    category: "iOS & Real-Time Video",
    year: "2026",
    name: "HotSeat Live",
    role: "Founder & Lear ios Engineer",
    tagline:
      "Live 1v1 video speed dating built natively in SwiftUI with synchronized countdown timers and zero swiping.",
    description:
      "HotSeat Live is a native iOS real-time video dating platform engineered around synchronized 1v1 sessions. Built with SwiftUI, Firebase, and WebRTC rooms to eliminate endless swiping and match active users directly into timed face-to-face conversations.",
    heroImage: hotSeatImg,
    stack: ["Swift", "SwiftUI", "Firebase", "100ms SDK"],
    stats: [
      { value: "<120ms", label: "Real-time video latency" },
      { value: "100%", label: "Native SwiftUI architecture" },
      { value: "1v1", label: "Synchronized live sessions" },
    ],
    features: [
      {
        eyebrow: "Real-Time Sync",
        heading: "Zero-latency video rooms with state-driven timers.",
        body: "Built on 100ms WebRTC rooms and Firestore listeners to synchronize countdowns, participant queues, and instant transitions between live dates.",
      },
      {
        eyebrow: "Anti-Swipe Design",
        heading: "Face-to-face first, engineered for instant connection.",
        body: "Eliminates endless profile queues by matching active participants directly into timed video sessions with automatic host progression.",
      },
    ],
  },
  {
    id: "dotnet-migration",
    slug: "uplift-migration",
    category: "Developer Tooling & AI",
    year: "2026",
    name: "UpLift — AI .NET Migration Agent",
    role: "Creator & Lead Engineer",
    tagline:
      "Deterministic-first, AI-assisted .NET migration tool powered by Roslyn and DeepSeek.",
    description:
      "UpLift automates upgrading legacy .NET solutions to modern target frameworks (like net10.0) using a deterministic-first, self-verifying pipeline. By handling 80–90% of package updates, Startup.cs consolidation, and AST syntax rewrites locally in Python and C# before invoking a 7-tool DeepSeek agent for edge cases, it cuts migration costs to near zero while committing verified progress after every phase.",
    heroImage: upliftImg,
    stack: ["C#", ".NET", "Roslyn", "Python", "DeepSeek"],
    stats: [
      { value: "80–90%", label: "Deterministic $0 AST & NuGet transforms" },
      { value: "<$0.03", label: "Typical full-solution LLM fallback cost" },
      { value: "98%", label: "DeepSeek prompt cache hit rate" },
    ],
    features: [
      {
        eyebrow: "Deterministic Pre-Pass",
        heading:
          "Python and Roslyn handle structure before AI touches a token.",
        body: "Scans .csproj files, resolves TFM-compatible NuGet packages, swaps obsolete dependencies, and executes CSharpSyntaxRewriter passes to consolidate Startup.cs and upgrade MediatR, FluentAssertions, and EF Core APIs at zero token cost.",
      },
      {
        eyebrow: "Compiler-Driven Context",
        heading: "7-tool DeepSeek fallback fed strictly deduplicated errors.",
        body: "When unmapped edge cases remain after Phase 1, the fallback agent uses surgical file-editing and shell tools—receiving stripped, deduplicated error CSxxxx diagnostics rather than noisy build logs to keep the context window lean.",
      },
      {
        eyebrow: "Platform-Safe Guardrails",
        heading: "Environment-aware test handling without mutating providers.",
        body: "Detects host OS limitations like Windows-only SQL Server LocalDB on macOS or Linux and skips those integration tests cleanly instead of rewriting production database configurations.",
      },
      {
        eyebrow: "Git Checkpoints & Resume",
        heading:
          "Self-verifying phases that commit green progress automatically.",
        body: "Every phase ends with an automated git commit so work is never lost, complete with --start-phase recovery if manual inspection is needed.",
      },
    ],
  },
  {
    id: "permit-pulse",
    slug: "permit-pulse",
    category: "Data Pipeline & AI",
    year: "2026",
    name: "Permit Pulse",
    role: "Creator & Lead Data Engineer",
    tagline:
      "Deterministic-first municipal permit ingestion, parcel lifecycle deduplication, and LLM demand intelligence for residential HVAC.",
    heroImage: permitPulseImg,
    description:
      "PermitPulse transforms raw municipal property and building permit archives into qualified, context-rich HVAC replacement opportunities. Using vectorized Pandas joins across parcel keys (STRAP) to eliminate 98%+ of irrelevant records before invoking an async DeepSeek + Pydantic synthesis pipeline, it reconstructs multi-trade property timelines to isolate active homeowner buying intent.",
    stack: ["Python", "Pandas", "DeepSeek", "Pydantic", "SQL"],
    stats: [
      { value: "1.68M+", label: "Raw county permits ingested & normalized" },
      {
        value: "98%+",
        label: "Noise eliminated via deterministic STRAP joins",
      },
      { value: "22,307", label: "Qualified single-family replacement targets" },
    ],
    features: [
      {
        eyebrow: "Automated Municipal Ingestion",
        heading: "Resilient archive extraction across 24 county jurisdictions.",
        body: "Automates same-origin session extraction of raw Pinellas County Property Appraiser (PCPAO) permit and parcel CSV archives with encoding-safe ingestion for legacy municipal exports.",
      },
      {
        eyebrow: "Deterministic Parcel Deduplication",
        heading: "Vectorized STRAP joins filter 1.68M records before AI runs.",
        body: "Excludes commercial properties, non-HVAC trades, and 146K+ parcels with recent replacements (2017–2026)—separating owner-occupied homes from absentee landlords at zero token cost.",
      },
      {
        eyebrow: "Multi-Trade Timeline Synthesis",
        heading:
          "Full cross-trade property history fed into DeepSeek + Pydantic.",
        body: "Reassembles each parcel's historical roof, window, solar, electrical, and mechanical permits to filter false positives, estimate tonnage, score urgency, and generate property-specific outreach hooks.",
      },
      {
        eyebrow: "Active Intent Signals",
        heading:
          "Cross-referencing deed transfers, remodels, and stalled inspections.",
        body: "Joins recent RP_SALES closings, active roof/remodel permits, and un-signed mechanical permits to flag immediate replacement triggers rather than passive equipment age alone.",
      },
    ],
  },
];
