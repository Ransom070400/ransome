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
    src: "/images/software/reachy-mini-build.jpg",
    alt: "Ransom at a desk with a laptop and a Reachy Mini robot",
    caption: "Building a Reachy Mini app",
    date: "Aug 2026",
    href: "https://x.com/ezeransome/status/2091637708011557266",
  },
  {
    src: "/images/software/lagos-onsite-room.jpg",
    alt: "Builders working on laptops at the 0G Onsite in Lagos",
    caption:
      "0G Onsite Lagos, day one: robotics. Builders shipped their own ideas to Reachy Mini on the 0G Compute API",
    date: "May 2026",
    href: "https://x.com/ezeransome/status/2060272990814663064",
  },
  {
    src: "/images/software/lagos-onsite-0g.jpg",
    alt: "Developers coding during the 0G Onsite in Lagos, with a 0G banner in the background",
    caption: "Third time in Lagos, first time with real hardware in front of builders",
    date: "May 2026",
    href: "https://x.com/ezeransome/status/2060272990814663064",
  },
];

export interface Build {
  id: string;
  name: string;
  kind: string;
  summary: string;
  /** Short, concrete engineering points — what is actually interesting. */
  details: string[];
  stack: string[];
  link?: string;
  github?: string;
}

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
    stack: ["TypeScript", "React Native", "0G Compute", "LLM inference"],
    link: "https://askzerochat.xyz",
    github: "https://github.com/Ransom070400/AskZero",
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
    stack: ["TypeScript", "Node native addon", "HNSW", "0G Storage"],
    github: "https://github.com/Ransom070400/knitnode",
  },
  {
    id: "reachy-0g",
    name: "Reachy Mini × 0G",
    kind: "Robotics · Physical AI",
    summary:
      "Connecting a physical robot to hosted models: camera and microphone in, model response out as speech, head movement and expression.",
    details: [
      "Vision, speech and chat models routed through an OpenAI-compatible endpoint",
      "Model output mapped to motion and voice on the robot",
      "Taught to developers in virtual and in-person workshops",
    ],
    stack: ["Python", "JavaScript", "Reachy Mini SDK", "Multimodal models"],
    link: "/slides/0g-reachy-mini",
    github: "https://github.com/0gfoundation/reachy-mini-hackathon",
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
    label: "Engineering",
    items: [
      "Full-stack web & mobile",
      "APIs & SDKs",
      "Realtime systems",
      "Web3 & decentralized infra",
    ],
  },
];
