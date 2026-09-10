import Link from "next/link";
import { TECH_TRACKS, techPrepQuestions } from "../data/tech-prep";

export default function TechPrepPage() {
  return (
    <main className="text-white">
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-16">
        <div className="chip text-lime-200">🏆 Exun · XINO · Code Wars · TCS IT Wiz style</div>
        <h1 className="mt-4 text-5xl font-black sm:text-6xl">
          Tech Quiz <span className="text-lime-300">Prep.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-400">
          {techPrepQuestions.length} hand-checked questions across the rounds that actually appear in
          school tech quizzes — acronyms, founders, languages, platforms. Every answer carries its source.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/tech-prep/prelims" className="btn-arena btn-primary">📝 Start Prelims Simulator</Link>
          <Link href="/questions" className="btn-arena btn-ghost">⚡ Full Quiz Arena</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_TRACKS.map((t) => {
            const n = techPrepQuestions.filter((q) => q.track === t.id).length;
            return (
              <Link key={t.id} href={`/tech-prep/prelims?track=${t.id}`} className="arena-card group p-6">
                <div className="text-3xl">{t.icon}</div>
                <h2 className="mt-3 text-xl font-black">{t.name}</h2>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{t.blurb}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="chip">{n} questions</span>
                  <span className="font-bold text-lime-300 opacity-0 transition group-hover:opacity-100">Drill →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="arena-card grid gap-6 p-8 md:grid-cols-3 md:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Round 1 · Prelims</p>
            <h3 className="mt-2 text-xl font-black">Written qualifier</h3>
            <p className="mt-2 text-sm leading-7 text-zinc-400">
              15 mixed questions, 12 minutes, +2 per correct answer. Acronyms and founders dominate —
              speed plus accuracy qualifies you.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Round 2 · Buzzer</p>
            <h3 className="mt-2 text-xl font-black">Rapid fire</h3>
            <p className="mt-2 text-sm leading-7 text-zinc-400">
              Train in the main arena&apos;s Blitz mode — 20 seconds per question. Wrong answers reset
              your streak, exactly like a bounce round punishes guesses.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Round 3 · Connect</p>
            <h3 className="mt-2 text-xl font-black">Theme spotting</h3>
            <p className="mt-2 text-sm leading-7 text-zinc-400">
              Read every card&apos;s connections and related links. Finals connect rounds reward the
              team that sees the thread — founders, years, companies.
            </p>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-zinc-500">
          Circuit guide: Exun (DPS R.K. Puram) · XINO (DPS Rohini) · Code Wars (DPS Vasant Kunj) ·
          MINET · TCS IT Wiz — prelims first, stage finals after.
        </p>
      </section>
    </main>
  );
}
