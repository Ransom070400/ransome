/*
 * Content for /software — the engineering-first portfolio (robotics, open
 * source, applied AI). Kept separate from the DevRel-led home page data so the
 * two can evolve independently.
 *
 */

export interface ContributedProject {
  org: string;
  repo: string;
  blurb: string;
  url: string;
  area: "Robotics" | "AI" | "Dev tooling";
}

/** Open-source projects I've contributed to, linked to the upstream repo. */
export const contributedTo: ContributedProject[] = [
  {
    org: "pollen-robotics",
    repo: "reachy_mini",
    blurb:
      "The open-source SDK behind Pollen Robotics' Reachy Mini — contributing across its runtime, robot control APIs and developer documentation.",
    url: "https://github.com/pollen-robotics/reachy_mini",
    area: "Robotics",
  },
  {
    org: "huggingface",
    repo: "hub-docs",
    blurb:
      "The documentation for the Hugging Face Hub, home to the open models and datasets the AI community builds on.",
    url: "https://github.com/huggingface/hub-docs",
    area: "AI",
  },
  {
    org: "0gfoundation",
    repo: "reachy-mini-hackathon",
    blurb:
      "Starter kits that connect robots to AI models, used by builders at 0G × Reachy Mini hackathons.",
    url: "https://github.com/0gfoundation/reachy-mini-hackathon",
    area: "Robotics",
  },
  {
    org: "0gfoundation",
    repo: "0g-doc",
    blurb: "Developer documentation for 0G's decentralized AI infrastructure.",
    url: "https://github.com/0gfoundation/0g-doc",
    area: "Dev tooling",
  },
];

export interface Workshop {
  format: string;
  title: string;
  body: string;
}

/** Reachy Mini teaching — virtual and in-person. */
export const workshops: Workshop[] = [
  {
    format: "In person",
    title: "Hands-on robotics workshops",
    body: "Running IRL sessions like 0G Onsite Lagos, where a full day of robotics had builders take their own ideas from the 0G Compute API onto a real Reachy Mini — tested on the robot, not in a sim.",
  },
  {
    format: "Virtual",
    title: "Virtual workshops",
    body: "Guiding developers worldwide through robot programming, AI integration and shipping their first robotics apps, with or without hardware on hand.",
  },
  {
    format: "Education",
    title: "Teaching physical AI",
    body: "Making robotics and AI approachable for developers at every level, with talks, explainer decks, starter code and hands-on mentoring.",
  },
];

export interface Moment {
  src: string;
  alt: string;
  caption: string;
  date: string;
  /** The original post. */
  href: string;
}

/** Photos from workshops and builds, each linked to the original post on X. */
export const moments: Moment[] = [
  {
    src: "/images/software/lagos-onsite-cover.jpg",
    alt: "A Reachy Mini robot in the foreground while a speaker presents to builders at 0G Onsite Lagos",
    caption:
      "0G Onsite Lagos, day one: robotics. Builders shipped their own ideas to Reachy Mini on the 0G Compute API",
    date: "May 2026",
    href: "https://x.com/ezeransome/status/2060272990814663064",
  },
  {
    src: "/images/software/reachy-mini-build.jpg",
    alt: "Ransom at a desk with a laptop and a Reachy Mini robot",
    caption: "Building a Reachy Mini app",
    date: "Aug 2026",
    href: "https://x.com/ezeransome/status/2091637708011557266",
  },
  {
    src: "/images/software/lagos-onsite-0g.jpg",
    alt: "Developers coding during the 0G Onsite in Lagos, with a 0G banner in the background",
    caption: "Third time in Lagos, first time with real hardware in front of builders",
    date: "May 2026",
    href: "https://x.com/ezeransome/status/2060272990814663064",
  },
];

export interface BuildLink {
  label: string;
  href: string;
}

export interface Build {
  id: string;
  name: string;
  kind: string;
  summary: string;
  /** Short, concrete engineering points — what is actually interesting. */
  details: string[];
  stack: string[];
  links: BuildLink[];
}

/** Apps that run on a real robot. */
export const robotApps: Build[] = [
  {
    id: "cheta",
    name: "cheta",
    kind: "Python library · on PyPI",
    summary:
      "On-device face and voice recognition, memory and forgetting for Reachy Mini apps. The robot knows who is in front of it, remembers facts about them, and forgets them completely on request.",
    details: [
      "Only encrypted embeddings are stored, never raw images or audio",
      "Consent-gated enrolment with liveness checks; forgetting is a hard delete",
      "Runs fully offline on onnxruntime + OpenCV, light enough for a Raspberry Pi",
    ],
    stack: ["Python", "Computer vision", "Speaker recognition", "ONNX"],
    links: [
      { label: "code", href: "https://github.com/Ransom070400/cheta" },
      { label: "pypi", href: "https://pypi.org/project/cheta/" },
    ],
  },
  {
    id: "ante",
    name: "Ante",
    kind: "Conversational robot",
    summary:
      "A Reachy Mini you can ask anything out loud. Its hearing and thinking run on a decentralised inference network rather than one company's data centre.",
    details: [
      "Local server that speaks the OpenAI Realtime protocol, backed by 0G",
      "Speech-to-text, LLM reasoning and on-robot speech synthesis as one voice loop",
      "Drop-in for the official conversation app, keeping its tools and motion",
    ],
    stack: ["Python", "Realtime voice", "LLMs", "Whisper"],
    links: [
      { label: "code", href: "https://github.com/Ransom070400/Ante" },
      { label: "space", href: "https://huggingface.co/spaces/Ransom070/Ante" },
    ],
  },
  {
    id: "hunu",
    name: "Hụnụ",
    kind: "Accessibility · Sign language",
    summary:
      "Igbo for “see and hear”. A two-way interpreter helper: live captions of speech for a Deaf person, and recognition of taught sign phrases, spoken aloud for a hearing person.",
    details: [
      "In-browser Whisper speech recognition in a web worker",
      "Hand-landmark sign recognition with DTW + k-NN, teachable on the spot",
      "Tested signal-processing core: segmentation, features, matching",
    ],
    stack: ["JavaScript", "Whisper", "Gesture recognition", "Accessibility"],
    links: [
      { label: "code", href: "https://github.com/Ransom070400/hunu" },
      { label: "space", href: "https://huggingface.co/spaces/Ransom070/hunu" },
    ],
  },
  {
    id: "aya",
    name: "Aya",
    kind: "Generative performance",
    summary:
      "Ask for a song and a language model writes the words, melody, chords and choreography. Then the robot sings it out loud and dances to it.",
    details: [
      "Spoken request → Whisper → LLM composition → singing + dance on the robot",
      "Structured generation of lyrics, melody and motion from one prompt",
    ],
    stack: ["Python", "LLMs", "Speech", "Motion"],
    links: [{ label: "space", href: "https://huggingface.co/spaces/Ransom070/Aya" }],
  },
  {
    id: "reachyconverse",
    name: "Reachyconverse",
    kind: "Voice assistant · 0G Onsite",
    summary:
      "A voice-first assistant built for the 0G Onsite: talk to the robot, and the reply comes back through its speaker in real time.",
    details: [
      "Whisper STT + chat completion on 0G Compute",
      "Audio streamed to and from the robot over WebRTC",
    ],
    stack: ["JavaScript", "WebRTC", "Speech", "LLMs"],
    links: [
      { label: "space", href: "https://huggingface.co/spaces/Ransom070/reachyconverse" },
    ],
  },
];

/** AI products and developer tooling. */
export const builds: Build[] = [
  {
    id: "askzero",
    name: "AskZero",
    kind: "Applied AI · Product",
    summary:
      "Verifiable, pay-as-you-go AI chat. Inference runs on 0G Compute so every answer can be traced to the model and provider that produced it.",
    details: [
      "Mobile + mobile-web client over an OpenAI-compatible inference layer",
      "Provider attestation surfaced to the user instead of a black box",
      "Durable conversation context persisted to 0G Storage",
    ],
    stack: ["TypeScript", "React Native", "LLM inference"],
    links: [
      { label: "code", href: "https://github.com/Ransom070400/AskZero" },
      { label: "live", href: "https://askzerochat.xyz" },
    ],
  },
  {
    id: "knitnode",
    name: "KnitNode",
    kind: "AI infrastructure",
    summary:
      "Decentralized vector search. An HNSW index exposed through a native Node addon, with the index persisted to 0G Storage instead of a central server.",
    details: [
      "Approximate nearest-neighbour search via HNSW",
      "Native addon for the hot path, TypeScript API on top",
      "Building block for retrieval / RAG without a hosted vector DB",
    ],
    stack: ["TypeScript", "Native addon", "HNSW", "RAG"],
    links: [{ label: "code", href: "https://github.com/Ransom070400/knitnode" }],
  },
  {
    id: "pingou",
    name: "Pingou",
    kind: "Full-stack · Mobile",
    summary:
      "A networking app for events: share profiles instantly by QR code or NFC tap, and earn rewards for real-world connections.",
    details: [
      "React Native / Expo app with auth, onboarding and realtime updates",
      "Supabase backend with Postgres, plus QR scanning and NFC sharing",
      "Move smart contract for on-chain profiles and rewards",
    ],
    stack: ["React Native", "TypeScript", "Supabase", "Move"],
    links: [{ label: "code", href: "https://github.com/Ransom070400/pingou" }],
  },
  {
    id: "0g-cli-setup",
    name: "0G in your terminal",
    kind: "Developer tooling · AI agents",
    summary:
      "One API key, 100+ models, in the coding agents developers already use: Claude Code, Codex, OpenCode, Kilo and Kimi Code.",
    details: [
      "One-command installer plus hand-tested configs for each agent",
      "Maps which models each tool can use across OpenAI and Anthropic API formats",
    ],
    stack: ["Shell", "Coding agents", "LLM APIs"],
    links: [{ label: "code", href: "https://github.com/Ransom070400/0g-cli-setup" }],
  },
];

export interface StackGroup {
  label: string;
  items: string[];
}

export const stack: StackGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "Python", "JavaScript", "Solidity", "Move"],
  },
  {
    label: "AI",
    items: [
      "LLMs & inference",
      "Multimodal AI (vision / speech)",
      "AI agents",
      "Retrieval & vector search",
      "Hugging Face ecosystem",
      "Verifiable compute",
    ],
  },
  {
    label: "Robotics",
    items: [
      "Physical AI",
      "Robot SDKs & control APIs",
      "Human-robot interaction",
      "Simulation & real hardware",
    ],
  },
  {
    label: "Full stack",
    items: [
      "React · Next.js",
      "React Native · Expo",
      "Node.js · Python backends",
      "Postgres · Supabase",
      "REST, WebSocket & realtime APIs",
      "Smart contracts (Solidity, Move)",
    ],
  },
];
