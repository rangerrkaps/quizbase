import Link from "next/link";
import { cinema, events, people, questions, sports, technology, topics } from "./data";

const HINTS = [
  "Britannica", "NASA", "Nobel", "UNESCO", "Olympics", "CERN", "Museum",
  "University", "Official", "Archives", "Foundation", "BFI", "ICC", "FIFA",
];

function authoritative(q: { source?: string }): boolean {
  if (!q.source || q.source.trim().toLowerCase() === "wikipedia") return false;
  return HINTS.some((h) => q.source!.toLowerCase().includes(h.toLowerCase()));
}

function questionOfTheDay() {
  const pool = questions.filter(authoritative);
  const list = pool.length > 0 ? pool : questions;
  const now = new Date();
  const day =
    Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
  return list[day % list.length];
}

const AREAS: {
  name: string;
  href: string;
  icon: string;
  blurb: string;
  count: number;
  accent: string;
}[] = [
  { name: "People", href: "/people", icon: "🧠", blurb: "Scientists, leaders, artists, athletes — who's who and why they matter.", count: people.length, accent: "from-violet-500/30" },
  { name: "Events", href: "/events", icon: "🌍", blurb: "Wars, revolutions, discoveries, tournaments — dates with consequences.", count: events.length, accent: "from-cyan-400/25" },
  { name: "Topics", href: "/topics", icon: "📚", blurb: "History to economics to religion — big ideas broken into quiz clues.", count: topics.length, accent: "from-lime-300/25" },
  { name: "Sports", href: "/sports", icon: "🏆", blurb: "Rules, records, venues and legends across 20+ disciplines.", count: sports.length, accent: "from-amber-300/25" },
  { name: "Technology", href: "/technology", icon: "💡", blurb: "Computing, internet, AI, space — how the modern world was built.", count: technology.length, accent: "from-pink-400/25" },
  { name: "Cinema", href: "/cinema", icon: "🎬", blurb: "Movements, masters, awards and landmark films to drop in quizzes.", count: cinema.length, accent: "from-orange-400/25" },
  { name: "Quiz Arena", href: "/questions", icon: "⚡", blurb: "Timed rounds, streaks, XP and clue-by-clue practice.", count: questions.length, accent: "from-emerald-300/25" },
  { name: "Search", href: "/search", icon: "🔍", blurb: "One box across everything — names, clues, facts, connections.", count: people.length + events.length + topics.length, accent: "from-sky-400/25" },
];

export default function Home() {
  const qotd = questionOfTheDay();
  const total =
    people.length + events.length + topics.length + sports.length + technology.length + cinema.length;

  return (
    <main className="text-white">
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-16 md:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="chip text-lime-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime-300" />
              Season 01 · Built for juniors prepping for quizzes
            </div>
            <h1 className="mt-6 text-6xl font-black leading-[0.92] tracking-tight sm:text-7xl">
              PREP
              <br />
              <span className="bg-gradient-to-r from-lime-300 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                SMARTER.
              </span>
              <br />
              QUIZ HARDER.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
              {total} knowledge cards and {questions.length} questions across
              every quizzing area — each one showing its source. Learn the
              story, drill the clues, then enter the arena.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/questions" className="btn-arena btn-primary text-base">
                ⚡ Enter Quiz Arena
              </Link>
              <Link href="/search" className="btn-arena btn-ghost text-base">
                🔍 Explore the base
              </Link>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              {[
                [`${total}`, "knowledge cards"],
                [`${questions.length}`, "quiz questions"],
                ["8", "quizzing arenas"],
              ].map(([n, label]) => (
                <div key={label} className="arena-card p-4 text-center">
                  <div className="text-3xl font-black text-lime-300">{n}</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-zinc-500">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative min-h-[480px]">
            <div className="arena-card arena-float absolute inset-x-8 top-2 p-6">
              <div className="chip text-cyan-200">⚡ Question of the day</div>
              <p className="mt-4 text-xl font-bold leading-8">{qotd.question}</p>
              <p className="mt-3 text-sm text-zinc-400">
                Answer: <span className="font-semibold text-lime-300">{qotd.answer}</span>
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-zinc-500">
                {qotd.category ?? "—"} · {qotd.difficulty} · {qotd.source || "source missing"}
              </p>
              <Link href="/questions" className="btn-arena btn-primary mt-5 !py-2.5 text-sm">
                Play it in the arena →
              </Link>
            </div>
            <div className="arena-card arena-float absolute -left-2 bottom-24 w-52 p-4 [animation-delay:-2s]">
              <div className="text-2xl">🔥</div>
              <div className="mt-1 text-2xl font-black">Streaks + XP</div>
              <p className="text-sm text-zinc-400">Timed rounds. Clues cost points.</p>
            </div>
            <div className="arena-card arena-float absolute -right-2 bottom-2 w-56 p-4 [animation-delay:-4s]">
              <div className="text-2xl">🛡️</div>
              <div className="mt-1 text-2xl font-black">Sources shown</div>
              <p className="text-sm text-zinc-400">Missing stays missing. Never invented.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="overflow-hidden border-y border-white/10 bg-white/[0.02] py-3" aria-hidden="true">
        <div className="arena-marquee-track gap-0 text-sm font-bold uppercase tracking-[0.25em] text-zinc-400">
          {[0, 1].map((k) => (
            <span key={k} className="whitespace-nowrap px-2">
              People ✦ Events ✦ Topics ✦ Sports ✦ Technology ✦ Cinema ✦ Buzzer Rounds ✦ Clues ✦ Connections ✦ Chronology ✦&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* AREAS */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-lime-300">Every quizzing area</p>
        <h2 className="mt-3 text-4xl font-black sm:text-5xl">Pick your battlefield.</h2>
        <p className="mt-3 max-w-2xl text-zinc-400">
          Every card below leads somewhere real, with live counts straight from the database — no dead boxes.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((a) => (
            <Link key={a.name} href={a.href} className={`arena-card group relative overflow-hidden p-6 bg-gradient-to-b ${a.accent} to-transparent`}>
              <div className="text-3xl">{a.icon}</div>
              <h3 className="mt-4 text-2xl font-black">{a.name}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{a.blurb}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="chip text-white">{a.count} entries</span>
                <span className="font-bold text-lime-300 opacity-0 transition group-hover:opacity-100">Open →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TECH PREP BAND */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="arena-card arena-glow relative overflow-hidden p-8 md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <div className="chip text-lime-200">🏆 New · Exun / XINO / TCS IT Wiz style</div>
              <h2 className="mt-4 text-4xl font-black sm:text-5xl">
                Tech Quiz Prep <span className="text-lime-300">is live.</span>
              </h2>
              <p className="mt-3 max-w-xl text-zinc-400">
                Acronyms, founders, languages, platforms — plus a 15-question timed prelims
                simulator with MCQ papers and full answer review.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/tech-prep/prelims" className="btn-arena btn-primary">📝 Prelims Simulator</Link>
              <Link href="/tech-prep" className="btn-arena btn-ghost">Explore tracks →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* MINI-WIKI BAND */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="stat-band grid items-center gap-8 p-8 md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <div className="chip text-cyan-200">📖 New · One-stop reference</div>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              A mini-Wikipedia <span className="text-lime-300">inside the arena.</span>
            </h2>
            <p className="mt-3 max-w-xl text-zinc-400">
              Search Quizbase first — then the whole of Wikipedia, live and attributed.
              Random articles, surprise picks, full summaries with sources. Nothing invented, ever.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/wiki" className="btn-arena btn-primary">📖 Open Mini-Wiki</Link>
            <Link href="/wiki" className="btn-arena btn-ghost">🎲 I&apos;m feeling quizzy</Link>
          </div>
        </div>
      </section>

      {/* HOW TO PREP */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="arena-card grid gap-6 p-8 md:grid-cols-3 md:p-12">
          {[
            ["01 / LEARN", "📖", "Open any card. Read the story, timeline, key facts and connections. Sources are listed — chase the good ones."],
            ["02 / DRILL", "🎯", "Hit the arena in Practice mode. Reveal clues one by one. Fewer clues = more XP."],
            ["03 / COMPETE", "🏁", "Switch to Test or Blitz. Timer on, streaks live, XP banked in your browser. Beat yesterday."],
          ].map(([step, icon, text]) => (
            <div key={step}>
              <div className="text-3xl">{icon}</div>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">{step}</p>
              <p className="mt-2 leading-7 text-zinc-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEARCH CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="arena-card flex flex-col items-center p-10 text-center md:p-14">
          <div className="chip text-amber-200">🔍 Gathering info?</div>
          <h2 className="mt-4 max-w-2xl text-4xl font-black sm:text-5xl">
            One search across <span className="text-lime-300">everything.</span>
          </h2>
          <form action="/search" method="get" className="mt-8 flex w-full max-w-2xl items-center gap-2 rounded-2xl border border-white/10 bg-black/40 p-2">
            <input
              name="q"
              placeholder="Try 'ISRO', 'Field Marshal', 'Grand Slam'…"
              className="w-full bg-transparent px-4 py-3 text-white outline-none placeholder:text-zinc-600"
            />
            <button type="submit" className="btn-arena btn-primary shrink-0 !py-3 text-sm">Search →</button>
          </form>
          <p className="mt-4 text-sm text-zinc-500">Names, summaries, clues, facts, connections and questions — all in one place.</p>
        </div>
      </section>
    </main>
  );
}
