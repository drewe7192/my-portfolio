import upliftImg from '../assets/UpLift_Comp.png';
import permitPulseImg from '../assets/permitPulse_Comp.png';
import hotSeatImg from '../assets/hotseat_Comp.png';

export const projects = [
  {
    id: 'hotseat-live',
    slug: 'hotseat-live',
    category: 'iOS & Real-Time Video',
    year: '2026',
    name: 'HotSeat Live',
    tagline:
      'Live 1v1 video speed dating built natively in SwiftUI with synchronized countdown timers and zero swiping.',
    heroImage: hotSeatImg,
    stack: ['Swift', 'SwiftUI', 'Firebase', '100ms SDK'],
    stats: [
      { value: '<120ms', label: 'Real-time video latency' },
      { value: '100%', label: 'Native SwiftUI architecture' },
      { value: '1v1', label: 'Synchronized live sessions' },
    ],
    features: [
      {
        eyebrow: 'Real-Time Sync',
        heading: 'Zero-latency video rooms with state-driven timers.',
        body: 'Built on 100ms WebRTC rooms and Firestore listeners to synchronize countdowns, participant queues, and instant transitions between live dates.',
      },
      {
        eyebrow: 'Anti-Swipe Design',
        heading: 'Face-to-face first, engineered for instant connection.',
        body: 'Eliminates endless profile queues by matching active participants directly into timed video sessions with automatic host progression.',
      },
    ],
  },
  {
    id: 'dotnet-migration',
    slug: 'uplift-migration',
    category: 'Developer Tooling & AI',
    year: '2026',
    name: 'UpLift — AI .NET Migration Agent',
    tagline:
      'Deterministic-first code migration engine combining Roslyn syntax analysis with LLMs to modernize legacy repositories.',
    heroImage: upliftImg,
    stack: ['C#', '.NET', 'Roslyn', 'Python'],
    stats: [
      { value: '5+', label: 'Large OSS repos migrated' },
      { value: 'AST-First', label: 'Deterministic Roslyn transforms' },
      { value: '90%+', label: 'Automated build-pass rate' },
    ],
    features: [
      {
        eyebrow: 'Syntax Tree Precision',
        heading: 'Roslyn handles structure before AI touches a single token.',
        body: 'Uses C# compiler syntax trees to deterministically upgrade project files, namespaces, and APIs, reserving LLM calls strictly for ambiguous edge cases.',
      },
      {
        eyebrow: 'Verification Loop',
        heading: 'Automated compiler feedback and self-healing patches.',
        body: 'Runs dotnet build diagnostics after every transformation pass, feeding compiler errors back into the agent loop until tests compile cleanly.',
      },
    ],
  },
  {
    id: 'permit-pulse',
    slug: 'permit-pulse',
    category: 'Data Pipeline',
    year: '2026',
    name: 'Permit Pulse',
    tagline:
      'Automated county building permit ingestion and LLM-powered description parsing for residential HVAC & plumbing demand.',
    heroImage: permitPulseImg,
    stack: ['Python', 'SQL', 'Cloud Functions'],
    stats: [
      { value: 'Daily', label: 'Automated county ingestion' },
      { value: 'LLM', label: 'Unstructured scope extraction' },
      { value: 'High-Intent', label: 'Active homeowner lead signals' },
    ],
    features: [
      {
        eyebrow: 'Data Ingestion',
        heading: 'Turning raw municipal permit records into structured signals.',
        body: 'Normalizes county permit, property, and sales tables into a unified pipeline that flags active renovations and aging equipment replacements.',
      },
      {
        eyebrow: 'Semantic Parsing',
        heading: 'Extracting trade-specific work scopes from messy contractor notes.',
        body: 'Uses cost-optimized LLM classification to categorize free-text permit descriptions into actionable HVAC and plumbing opportunities.',
      },
    ],
  },
];
