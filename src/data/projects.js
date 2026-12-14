import upliftImg from "../assets/UpLift_Comp.png";
import permitPulseImg from "../assets/permitPulse_Comp.png";
import hotSeatImg from "../assets/hotseat_Comp.png";

export const projects = [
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
        codeLines: [
          "// Migrator.Cli — Roslyn CSharpSyntaxRewriter",
          "public override SyntaxNode? VisitInvocationExpression(InvocationExpressionSyntax node)",
          "{",
          "    if (IsLegacyMediatRRegistration(node))",
          "    {",
          '        return ParseExpression("services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(Assembly.GetExecutingAssembly()))");',
          "    }",
          "    return base.VisitInvocationExpression(node);",
          "}",
        ],
      },
      {
        eyebrow: "Compiler-Driven Context",
        heading: "7-tool DeepSeek fallback fed strictly deduplicated errors.",
        body: "When unmapped edge cases remain after Phase 1, the fallback agent uses surgical file-editing and shell tools—receiving stripped, deduplicated error CSxxxx diagnostics rather than noisy build logs to keep the context window lean.",
        codeLines: [
          "# agent.py — Deduplicated Compiler Gate",
          'build_out = run_command("dotnet build --no-restore")',
          "errors = deduplicate_cs_errors(build_out)",
          "if not errors:",
          '    git_commit("Phase 1: Deterministic Roslyn migration ($0.00)")',
          "    return Status.PASSED",
          "return run_deepseek_agent(tools=SEVEN_TOOLS, errors=errors[:15])",
        ],
      },
      {
        eyebrow: "Platform-Safe Guardrails",
        heading: "Environment-aware test handling without mutating providers.",
        body: "Detects host OS limitations like Windows-only SQL Server LocalDB on macOS or Linux and skips those integration tests cleanly instead of rewriting production database configurations.",
        codeLines: [
          "# runner.py — Host OS Environment Guardrail",
          'test_log = run_command("dotnet test --no-build")',
          'if is_posix() and "LocalDB is not supported on this platform" in test_log:',
          '    log.info("Skipping Windows LocalDB integration suite on macOS/Linux")',
          "    assert unit_tests_passed(test_log)",
          "    return Status.VERIFIED_SKIP_LOCALDB",
        ],
      },
      {
        eyebrow: "Git Checkpoints & Resume",
        heading:
          "Self-verifying phases that commit green progress automatically.",
        body: "Every phase ends with an automated git commit so work is never lost, complete with --start-phase recovery if manual inspection is needed.",
        codeLines: [
          "# CLI Execution with TFM Auto-Detection & Phase Recovery",
          "$ python runner.py --project ./CleanArchitecture \\",
          "                   --from-version netcoreapp3.1 \\",
          "                   --to-version net10.0",
          "[✓] Phase 1: Roslyn AST + NuGet updates committed (0 tokens)",
          "[✓] Phase 2: 3 remaining CS0246 errors patched ($0.02)",
          "[✓] Phase 3: 142/142 unit tests passing",
        ],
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
        codeLines: [
          "# src/ingest_pcpao.py — Resilient County Archive Loader",
          "def load_county_table(filepath: Path) -> pd.DataFrame:",
          "    return pd.read_csv(",
          "        filepath,",
          '        encoding="cp1252",',
          '        dtype={"STRAP": str, "PERMIT_TYPE": str},',
          "        low_memory=False,",
          "    )",
        ],
      },
      {
        eyebrow: "Deterministic Parcel Deduplication",
        heading: "Vectorized STRAP joins filter 1.68M records before AI runs.",
        body: "Excludes commercial properties, non-HVAC trades, and 146K+ parcels with recent replacements (2017–2026)—separating owner-occupied homes from absentee landlords at zero token cost.",
        codeLines: [
          "# src/build_candidates.py — Vectorized Parcel Deduplication",
          'hvac = permits[permits["PERMIT_TYPE"] == "95"]',
          'recent_straps = set(hvac[hvac["ISSUE_YEAR"] >= 2017]["STRAP"])',
          "candidates = (",
          '    sfh_parcels[~sfh_parcels["STRAP"].isin(recent_straps)]',
          '    .assign(is_owner_occupied=lambda df: df["SITE_ADDR"] == df["MAIL_ADDR"])',
          ")",
        ],
      },
      {
        eyebrow: "Multi-Trade Timeline Synthesis",
        heading:
          "Full cross-trade property history fed into DeepSeek + Pydantic.",
        body: "Reassembles each parcel’s historical roof, window, solar, electrical, and mechanical permits to filter false positives, estimate tonnage, score urgency, and generate property-specific outreach hooks.",
        codeLines: [
          "# src/enrich_leads.py — Concurrent Structured LLM Inference",
          "class LeadBriefing(BaseModel):",
          "    is_full_system_replacement: bool",
          "    estimated_tonnage: Optional[float]",
          "    urgency_score: int = Field(ge=1, le=10)",
          "    outreach_hook: str",
          "",
          'briefing = await client.chat.completions.parse(model="deepseek-chat", response_format=LeadBriefing)',
        ],
      },
      {
        eyebrow: "Active Intent Signals",
        heading:
          "Cross-referencing deed transfers, remodels, and stalled inspections.",
        body: "Joins recent RP_SALES closings, active roof/remodel permits, and un-signed mechanical permits to flag immediate replacement triggers rather than passive equipment age alone.",
        codeLines: [
          "# src/active_triggers.py — High-Intent Trigger Detection",
          'new_buyers = recent_sales[recent_sales["QUALIFIED_FLG"] == "Q"]',
          'active_reno = permits[permits["PERMIT_DESC"].str.contains("ROOF|REMODEL|ADDITION", na=False)]',
          "high_intent = (",
          '    aging_ac_parcels.merge(new_buyers, on="STRAP")',
          '    .assign(trigger="NEW_HOMEBUYER_AGING_AC")',
          ")",
        ],
      },
    ],
  },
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
        codeLines: [
          "// SwiftUI + Firestore Session Listener",
          'db.collection("events").document(eventId)',
          "  .addSnapshotListener { snapshot, _ in",
          "    guard let session = try? snapshot?.data(as: LiveSession.self) else { return }",
          "    self.remainingSeconds = session.endsAt.timeIntervalSinceNow",
          "    if session.status == .rotating {",
          "      await hmsClient.join(roomToken: session.nextRoomToken)",
          "    }",
          "  }",
        ],
      },
      {
        eyebrow: "Anti-Swipe Design",
        heading: "Face-to-face first, engineered for instant connection.",
        body: "Eliminates endless profile queues by matching active participants directly into timed video sessions with automatic host progression.",
        codeLines: [
          "// Cloud Function: Round-Robin Match Pairer",
          "export const advanceRound = onTaskDispatched(async (req) => {",
          "  const { eventId, roundIndex } = req.data;",
          "  const pairs = buildMutualQueue(activeParticipants, roundIndex);",
          "  await Promise.all(pairs.map(async ([userA, userB]) => {",
          "    const roomId = await create100msRoom(`${eventId}-r${roundIndex}`);",
          "    return assignPairToRoom(eventId, userA, userB, roomId);",
          "  }));",
          "});",
        ],
      },
    ],
  },
];
