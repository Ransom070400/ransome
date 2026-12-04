import Link from "next/link";
import { Unbounded } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import AnimatedName from "@/components/AnimatedName";
import Reveal from "@/components/Reveal";

/*
 * The root is a fork in the road: two portfolios, one for each audience.
 * /software is the engineering-first one, /devrel the community-first one.
 */
// Wide display face for the 3D name. Loaded here so it stays off other routes.
const nameFont = Unbounded({
  variable: "--font-name",
  subsets: ["latin"],
  weight: ["700"],
});

const paths = [
  {
    href: "/software",
    kicker: "Software engineering",
    title: "Robotics, open source & AI",
    body: "Full-stack engineering across robotics, AI and open source, from robot SDKs to production web and mobile products.",
    tone: "bg-bg-dark text-white",
    kickerTone: "text-mint-deep",
    bodyTone: "text-white/65",
  },
  {
    href: "/devrel",
    kicker: "Developer relations",
    title: "Talks, workshops & community",
    body: "123+ events across 4 countries, 1000+ developers mentored, and the decks behind them.",
    tone: "bg-bg-card text-ink border border-line",
    kickerTone: "text-purple",
    bodyTone: "text-ink-soft",
  },
];

export default function Landing() {
  return (
    <main className={`${nameFont.variable} relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-20`}>
      <AnimatedName />
      <Reveal delay={0.7} mode="blur" onMount>
        <h2 className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-balance sm:text-xl">
          Engineer and developer advocate. Which side are you here for?
        </h2>
      </Reveal>

      <Reveal delay={0.85} onMount>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {paths.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className={`group flex min-h-[260px] flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1 ${p.tone}`}
          >
            <span className={`label ${p.kickerTone}`}>{p.kicker}</span>
            <span className="mt-4 font-display text-3xl font-bold tracking-tight">
              {p.title}
            </span>
            <span className={`mt-3 leading-relaxed ${p.bodyTone}`}>{p.body}</span>
            <span className="mt-auto inline-flex items-center gap-1 pt-8 text-sm font-semibold">
              {p.href}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
      </Reveal>
    </main>
  );
}
