import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Cpu,
  Layers,
  GitPullRequest,
  Mail,
  MapPin,
  MonitorPlay,
  Presentation,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/BrandIcons";
import {
  builds,
  contributedTo,
  robotApps,
  moments,
  stack,
  workshops,
  type Build,
} from "@/data/engineering";
import { experience } from "@/data/experience";
import { email, social } from "@/data/social";

const github = social.find((s) => s.id === "github")!;
const linkedin = social.find((s) => s.id === "linkedin")!;
const x = social.find((s) => s.id === "x")!;

const workshopIcons = [MapPin, MonitorPlay, Presentation];

// The engineering roles, plus 0G — that's where the robotics + AI work happens.
const roles = experience.filter(
  (e) => e.type === "Engineering" || e.id === "0g-labs",
);

const pillars = [
  {
    icon: Bot,
    title: "Robotics",
    body: "Physical AI: giving robots the ability to see, listen, speak and move with intelligence, from SDK internals to finished, model-driven apps.",
  },
  {
    icon: Layers,
    title: "Full stack",
    body: "Shipping complete products: React and React Native frontends, Node and Python backends, databases, auth, realtime and on-chain logic.",
  },
  {
    icon: GitPullRequest,
    title: "Open source",
    body: "An active contributor across robotics, machine learning and developer infrastructure, improving the tools other engineers depend on.",
  },
  {
    icon: Cpu,
    title: "Applied AI",
    body: "Taking AI from model to product: inference, retrieval, agents and verifiable compute, built into apps people actually use.",
  },
];

function SectionTitle({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="mb-10 flex items-baseline gap-4 border-b border-white/10 pb-4">
      <span className="mono text-sm text-mint-deep">{n}</span>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
        {children}
      </h2>
    </div>
  );
}

function BuildCard({ b, featured }: { b: Build; featured?: boolean }) {
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-6 ${
        featured
          ? "border-mint-deep/30 bg-gradient-to-br from-mint-deep/[0.08] to-transparent"
          : "border-white/10 bg-white/[0.03]"
      }`}
    >
      <p className="mono text-xs uppercase tracking-wider text-mint-deep">{b.kind}</p>
      <h3 className="mt-3 font-display text-2xl font-bold">{b.name}</h3>
      <p className="mt-3 leading-relaxed text-white/70">{b.summary}</p>
      <ul className="mt-5 space-y-2 text-sm text-white/60">
        {b.details.map((d) => (
          <li key={d} className="flex gap-2">
            <span className="mono text-mint-deep">›</span>
            {d}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-1.5">
        {b.stack.map((t) => (
          <span
            key={t}
            className="mono rounded-md border border-white/10 px-2 py-0.5 text-xs text-white/55"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mono mt-auto flex gap-4 pt-6 text-sm">
        {b.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-white/70 hover:text-white"
          >
            {l.label === "code" ? (
              <>
                <GithubIcon className="h-4 w-4" /> code
              </>
            ) : (
              <>
                {l.label} <ArrowUpRight className="h-4 w-4" />
              </>
            )}
          </a>
        ))}
      </div>
    </article>
  );
}

export default function EngineeringPage() {
  return (
    <main id="top">
      {/* ---------------------------------------------------------------- Hero */}
      <header className="relative overflow-hidden">
        <div className="eng-grid pointer-events-none absolute inset-0" />
        <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <Link href="/" className="mono text-sm text-white/70 hover:text-white">~/ransom-eze</Link>
          <div className="mono flex items-center gap-5 text-sm text-white/60">
            <a href="#robots" className="hover:text-white">robots</a>
            <a href="#builds" className="hidden hover:text-white sm:inline">ai</a>
            <a href="#oss" className="hover:text-white">oss</a>
            <a href="#teaching" className="hidden hover:text-white sm:inline">teaching</a>
            <a href="#experience" className="hover:text-white">experience</a>
            <a href="#contact" className="hover:text-white">contact</a>
            <Link href="/devrel" className="hidden hover:text-white sm:inline">
              devrel ↗
            </Link>
          </div>
        </nav>

        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-24">
          <Reveal mode="blur">
            <p className="mono mb-6 text-sm text-mint-deep">
              $ whoami<span className="eng-cursor ml-1" />
            </p>
            <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-balance sm:text-7xl">
              Ransom Eze.
              <br />
              <span className="text-white/50">
                Full-stack engineer for robots, AI and open source.
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70">
              I build where AI meets the real world: robotics, AI
              infrastructure and production software. I&apos;m full stack, so I
              take products end to end, from mobile and web frontends to the
              backends, APIs and data behind them.
              I contribute to the open-source tools the field runs on, and I
              teach developers to build intelligent robots, online and in
              person.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mono mt-12 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 text-sm sm:grid-cols-3 lg:grid-cols-5">
              {[
                ["robotics", "physical ai"],
                ["ai", "models → production"],
                ["full stack", "web · mobile · api"],
                ["open source", "robotics · ml"],
                ["teaching", "virtual + irl"],
              ].map(([k, v]) => (
                <div key={k} className="bg-bg-dark px-4 py-4">
                  <dt className="text-white/45">{k}</dt>
                  <dd className="mt-1 text-lg font-bold text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={github.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-mint"
              >
                <GithubIcon className="h-4 w-4" /> {github.handle}
              </a>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold transition hover:border-white/60"
              >
                <Mail className="h-4 w-4" /> Get in touch
              </a>
            </div>
          </Reveal>
        </div>
      </header>

      {/* ------------------------------------------------------------ Pillars */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p.icon className="h-6 w-6 text-mint-deep" />
                <h3 className="mt-5 font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-white/65">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------- Robot apps */}
      <section id="robots" className="mx-auto max-w-6xl px-6 py-20">
        <SectionTitle n="01">Robots I&apos;ve built</SectionTitle>
        <p className="-mt-4 mb-10 max-w-2xl text-lg leading-relaxed text-white/70">
          Apps that run on a real robot: recognising people, holding
          conversations, interpreting sign, even singing. Each pairs on-robot
          perception and motion with AI models.
        </p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {robotApps.map((b, i) => (
            <Reveal
              key={b.id}
              delay={(i % 3) * 0.08}
              className={`h-full ${i === 0 ? "lg:col-span-2" : ""}`}
            >
              <BuildCard b={b} featured={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- Builds */}
      <section id="builds" className="mx-auto max-w-6xl px-6 py-20">
        <SectionTitle n="02">AI &amp; full-stack products</SectionTitle>
        <div className="grid gap-4 md:grid-cols-2">
          {builds.map((b, i) => (
            <Reveal key={b.id} delay={(i % 2) * 0.08} className="h-full">
              <BuildCard b={b} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- OSS */}
      <section id="oss" className="mx-auto max-w-6xl px-6 py-20">
        <SectionTitle n="03">Open source I&apos;ve contributed to</SectionTitle>
        <div className="grid gap-4 md:grid-cols-2">
          {contributedTo.map((c, i) => (
            <Reveal key={c.url} delay={(i % 2) * 0.08} className="h-full">
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/25 hover:bg-white/[0.05]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="mono text-lg font-bold group-hover:text-mint">
                    <span className="text-white/45">{c.org}/</span>
                    {c.repo}
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 opacity-40 transition group-hover:opacity-100" />
                </div>
                <p className="mt-3 leading-relaxed text-white/65">{c.blurb}</p>
                <span className="mono mt-auto pt-5 text-xs uppercase tracking-wider text-mint-deep">
                  {c.area}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ----------------------------------------------------------- Teaching */}
      <section id="teaching" className="mx-auto max-w-6xl px-6 py-20">
        <SectionTitle n="04">Teaching robotics</SectionTitle>
        <p className="-mt-4 mb-10 max-w-2xl text-lg leading-relaxed text-white/70">
          I lead robotics and AI workshops online and in person, taking
          developers from first setup to robots that see, listen and respond
          with AI.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {workshops.map((w, i) => {
            const Icon = workshopIcons[i % workshopIcons.length];
            return (
              <Reveal key={w.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-mint-deep" />
                    <span className="mono text-xs uppercase tracking-wider text-white/45">
                      {w.format}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold">{w.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/65">{w.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {moments.map((m, i) => (
            <Reveal key={m.src} delay={i * 0.08} className="h-full">
              <a
                href={m.href}
                target="_blank"
                rel="noreferrer"
                className="group block h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={m.src}
                    alt={m.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <p className="mono flex items-center justify-between text-xs text-white/45">
                    {m.date}
                    <span className="inline-flex items-center gap-1 group-hover:text-white">
                      view post <XIcon className="h-3 w-3" />
                    </span>
                  </p>
                  <p className="mt-2 leading-snug text-white/85">{m.caption}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Link
          href="/slides/0g-reachy-mini"
          className="mono mt-8 inline-flex items-center gap-1 text-sm text-white/70 hover:text-white"
        >
          See the Reachy Mini workshop deck <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>

      {/* -------------------------------------------------------------- Stack */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionTitle n="05">Stack</SectionTitle>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((g) => (
            <Reveal key={g.label}>
              <h3 className="mono text-sm text-white/45">{g.label.toLowerCase()}</h3>
              <ul className="mt-3 space-y-1.5">
                {g.items.map((item) => (
                  <li key={item} className="text-white/85">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------- Experience */}
      <section id="experience" className="mx-auto max-w-6xl px-6 py-20">
        <SectionTitle n="06">Experience</SectionTitle>
        <ol className="space-y-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
          {roles.map((r) => (
            <li
              key={r.id}
              className="grid gap-2 bg-bg-dark p-6 md:grid-cols-[220px_1fr]"
            >
              <div>
                <p className="mono text-sm text-white/45">{r.period}</p>
                <p className="mt-1 font-display text-lg font-bold">{r.company}</p>
              </div>
              <div>
                <p className="font-semibold text-white/90">{r.role}</p>
                <p className="mt-1 leading-relaxed text-white/60">{r.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ------------------------------------------------------------ Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-6 pb-28 pt-20">
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-10 sm:p-14">
            <p className="mono text-sm text-mint-deep">$ ./contact --hire</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Building robots, AI systems or full-stack products — or want a Reachy Mini workshop? Let&apos;s talk.
            </h2>
            <div className="mono mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <a href={`mailto:${email}`} className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                <Mail className="h-4 w-4" /> {email}
              </a>
              <a href={github.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                <GithubIcon className="h-4 w-4" /> {github.handle}
              </a>
              <a href={linkedin.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                <LinkedinIcon className="h-4 w-4" /> {linkedin.handle}
              </a>
              <a href={x.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                <XIcon className="h-4 w-4" /> {x.handle}
              </a>
            </div>
          </div>
        </Reveal>
        <p className="mono mt-10 text-center text-xs text-white/35">
          Looking for talks and community work?{" "}
          <Link href="/devrel" className="underline hover:text-white">
            See the DevRel portfolio →
          </Link>
        </p>
      </section>
    </main>
  );
}
