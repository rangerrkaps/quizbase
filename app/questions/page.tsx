"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { questions } from "../data";

type Mode = "practice" | "test" | "blitz";

const AUTHORITATIVE_HINTS = [
  "Britannica", "NASA", "Nobel", "UNESCO", "Olympics", "CERN", "Museum",
  "University", "Official", "Archives", "Foundation", "BFI", "ICC", "FIFA",
];

function isAuthoritative(source: string | undefined): boolean {
  if (!source) return false;
  if (source.trim().toLowerCase() === "wikipedia") return false;
  return AUTHORITATIVE_HINTS.some((h) => source.toLowerCase().includes(h.toLowerCase()));
}

function xpFor(difficulty: string, cluesUsed: number, streak: number): number {
  const base = difficulty === "Hard" ? 30 : difficulty === "Medium" ? 20 : 10;
  const cluePenalty = Math.max(0, (cluesUsed - 1) * 5);
  const streakBonus = Math.min(streak * 2, 10);
  return Math.max(5, base - cluePenalty + streakBonus);
}

function loadBest(): { xp: number; streak: number } {
  if (typeof window === "undefined") return { xp: 0, streak: 0 };
  try {
    return {
      xp: Number(localStorage.getItem("qb-best-xp") ?? 0),
      streak: Number(localStorage.getItem("qb-best-streak") ?? 0),
    };
  } catch {
    return { xp: 0, streak: 0 };
  }
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const BLITZ_SECONDS = 20;

export default function QuestionsPage() {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [type, setType] = useState("All");
  const [sourceFilter, setSourceFilter] = useState<"All" | "Authoritative">("All");
  const [mode, setMode] = useState<Mode>("practice");
  const [shuffled, setShuffled] = useState<string[] | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [clueCount, setClueCount] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, "right" | "wrong">>({});
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(loadBest);
  const [blitzId, setBlitzId] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(BLITZ_SECONDS);

  const difficulties = useMemo(
    () => ["All", ...Array.from(new Set(questions.map((q) => q.difficulty))).sort()],
    []
  );
  const types = useMemo(
    () => ["All", ...Array.from(new Set(questions.map((q) => q.type ?? "Direct"))).sort()],
    []
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    let list = questions.filter((item) => {
      if (difficulty !== "All" && item.difficulty !== difficulty) return false;
      if (type !== "All" && (item.type ?? "Direct") !== type) return false;
      if (sourceFilter === "Authoritative" && !isAuthoritative(item.source)) return false;
      if (!q) return true;
      return JSON.stringify(item).toLowerCase().includes(q);
    });
    if (shuffled) {
      const order = new Map(shuffled.map((id, i) => [id, i]));
      list = [...list].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
    }
    return list;
  }, [query, difficulty, type, sourceFilter, shuffled]);

  // Blitz countdown — all state updates happen inside the timeout callback
  useEffect(() => {
    if (mode !== "blitz" || !blitzId) return;
    if (timeLeft <= 0) return;
    const t = setTimeout(() => {
      if (timeLeft - 1 <= 0) {
        setMarked((p) => (p[blitzId] ? p : { ...p, [blitzId]: "wrong" }));
        setRevealed((p) => ({ ...p, [blitzId]: true }));
        setStreak(0);
        setBlitzId(null);
      } else {
        setTimeLeft(timeLeft - 1);
      }
    }, 1000);
    return () => clearTimeout(t);
  }, [mode, blitzId, timeLeft]);

  const persistBest = (nextXp: number, nextStreak: number) => {
    try {
      if (nextXp > best.xp) {
        localStorage.setItem("qb-best-xp", String(nextXp));
        setBest((b) => ({ ...b, xp: nextXp }));
      }
      if (nextStreak > best.streak) {
        localStorage.setItem("qb-best-streak", String(nextStreak));
        setBest((b) => ({ ...b, streak: nextStreak }));
      }
    } catch {
      /* private mode */
    }
  };

  const score = Object.values(marked).filter((v) => v === "right").length;
  const attempted = Object.keys(marked).length;

  const mark = (id: string, result: "right" | "wrong", diff: string) => {
    if (marked[id]) return;
    const cluesUsed = clueCount[id] ?? 1;
    if (result === "right") {
      const gain = xpFor(diff, cluesUsed, streak);
      const nextXp = xp + gain;
      const nextStreak = streak + 1;
      setXp(nextXp);
      setStreak(nextStreak);
      persistBest(nextXp, nextStreak);
    } else {
      setStreak(0);
      persistBest(xp, 0);
    }
    setMarked((p) => ({ ...p, [id]: result }));
    setRevealed((p) => ({ ...p, [id]: true }));
    if (blitzId === id) setBlitzId(null);
  };

  const startBlitz = (id: string) => {
    setBlitzId(id);
    setTimeLeft(BLITZ_SECONDS);
    setRevealed((p) => ({ ...p, [id]: false }));
  };

  return (
    <main className="min-h-screen text-white">
      <section className="mx-auto max-w-5xl px-6 pb-8 pt-16">
        <div className="chip text-lime-200">⚡ Quiz Arena</div>
        <h1 className="mt-4 text-5xl font-black sm:text-6xl">
          Play. Streak. <span className="text-lime-300">Level up.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-400">
          {questions.length} questions. Fewer clues + faster answers = more XP. Sources on every card.
        </p>

        {/* SCOREBOARD */}
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            [`⚡ ${xp} XP`, "this session"],
            [`🔥 ${streak} streak`, streak >= 3 ? "on fire!" : "keep going"],
            [`✓ ${score}/${attempted}`, "correct"],
            [`🏆 ${best.xp} XP · ${best.streak}🔥`, "your best"],
          ].map(([big, small]) => (
            <div key={small} className="arena-card p-4 text-center">
              <div className="text-xl font-black">{big}</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500">{small}</div>
            </div>
          ))}
        </div>

        {/* MODES */}
        <div className="mt-6 flex flex-wrap gap-3">
          {(
            [
              ["practice", "📖 Practice — reveal + learn"],
              ["test", `📝 Test — score ${attempted > 0 ? `(${score}/${attempted})` : ""}`],
              ["blitz", `⏱️ Blitz — ${BLITZ_SECONDS}s each`],
            ] as [Mode, string][]
          ).map(([m, label]) => (
            <button
              key={m}
              onClick={() => { setMode(m); setBlitzId(null); }}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                mode === m ? "bg-lime-300 text-black" : "arena-card text-zinc-300"
              }`}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => setShuffled(shuffle(questions.map((q) => q.id)))}
            className="rounded-full border border-white/10 px-5 py-2.5 text-sm text-zinc-300 transition hover:border-lime-300/50"
          >
            Shuffle ⟳
          </button>
          <button
            onClick={() => {
              setShuffled(null); setQuery(""); setDifficulty("All"); setType("All");
              setSourceFilter("All"); setMarked({}); setRevealed({}); setXp(0); setStreak(0); setBlitzId(null);
            }}
            className="rounded-full px-4 py-2.5 text-sm text-zinc-500 hover:text-white"
          >
            Reset ✕
          </button>
        </div>

        {/* FILTERS */}
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter: try 'ISRO', 'finale', 'treaty'…"
            className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none placeholder:text-zinc-600 focus:border-lime-300/50 md:col-span-2"
          />
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="rounded-xl border border-white/10 bg-[#12121a] px-4 py-3 text-sm outline-none">
            {difficulties.map((d) => <option key={d} value={d}>{d === "All" ? "All difficulties" : `${d} (+${d === "Hard" ? 30 : d === "Medium" ? 20 : 10} XP)`}</option>)}
          </select>
          <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-xl border border-white/10 bg-[#12121a] px-4 py-3 text-sm outline-none">
            {types.map((t) => <option key={t} value={t}>{t === "All" ? "All types" : t}</option>)}
          </select>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <button
            onClick={() => setSourceFilter(sourceFilter === "All" ? "Authoritative" : "All")}
            className={`rounded-full px-4 py-2 transition ${sourceFilter === "Authoritative" ? "border border-emerald-400/40 bg-emerald-500/20 text-emerald-300" : "border border-white/10 text-zinc-400"}`}
          >
            {sourceFilter === "Authoritative" ? "✓ Authoritative sources only" : "Authoritative sources only"}
          </button>
          <span className="text-zinc-500">{filtered.length} of {questions.length} shown</span>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-4 px-6 pb-20">
        {filtered.map((question, i) => {
          const isOpen = !!revealed[question.id];
          const showAnswer = mode === "practice" ? true : isOpen;
          const shownClues = clueCount[question.id] ?? 1;
          const isBlitzActive = mode === "blitz" && blitzId === question.id;
          return (
            <article key={question.id} className="arena-card arena-enter p-6">
              <div className="flex flex-wrap gap-3 text-xs uppercase tracking-widest text-violet-300">
                <span>{i + 1}.</span>
                <span>{question.category ?? "—"}</span>
                <span>{question.type ?? "Direct"}</span>
                <span className="text-amber-300">{question.difficulty}</span>
                {question.source ? (
                  <span className={isAuthoritative(question.source) ? "text-emerald-400" : "text-zinc-500"}>{question.source}</span>
                ) : (
                  <span className="text-amber-400">source missing</span>
                )}
                {question.id.startsWith("generated-") && <span className="text-zinc-600">auto</span>}
              </div>

              <h2 className="mt-3 text-xl font-bold">{question.question}</h2>

              {isBlitzActive && (
                <div className="mt-3">
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-red-400 transition-all" style={{ width: `${(timeLeft / BLITZ_SECONDS) * 100}%` }} />
                  </div>
                  <p className="mt-1 text-sm font-bold text-amber-300">⏱️ {timeLeft}s left — answer fast!</p>
                </div>
              )}

              {question.clues && question.clues.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {question.clues.slice(0, shownClues).map((clue) => (
                    <span key={clue} className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">💡 {clue}</span>
                  ))}
                  {shownClues < (question.clues?.length ?? 0) && !marked[question.id] && (
                    <button
                      onClick={() => setClueCount((p) => ({ ...p, [question.id]: (p[question.id] ?? 1) + 1 }))}
                      className="rounded-full border border-white/10 px-3 py-1 text-sm text-lime-300 hover:border-lime-300/50"
                    >
                      + clue (−5 XP)
                    </button>
                  )}
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {mode === "practice" && (
                  <span className="text-sm text-zinc-500">Worth ~{xpFor(question.difficulty, shownClues, streak)} XP in Test/Blitz</span>
                )}
                {(mode === "test" || mode === "blitz") && !isOpen && !marked[question.id] && (
                  <>
                    {mode === "blitz" && blitzId !== question.id && (
                      <button onClick={() => startBlitz(question.id)} className="rounded-xl bg-amber-300 px-4 py-2 text-sm font-black text-black hover:bg-amber-200">
                        Start ⏱️
                      </button>
                    )}
                    {(mode === "test" || isBlitzActive) && (
                      <button onClick={() => setRevealed((p) => ({ ...p, [question.id]: true }))} className="rounded-xl bg-lime-300 px-4 py-2 text-sm font-black text-black hover:bg-lime-200">
                        Reveal answer
                      </button>
                    )}
                  </>
                )}
                {isOpen && !marked[question.id] && mode !== "practice" && (
                  <>
                    <button onClick={() => mark(question.id, "right", question.difficulty)} className="rounded-xl bg-emerald-400 px-4 py-2 text-sm font-black text-black">✓ Got it (+XP)</button>
                    <button onClick={() => mark(question.id, "wrong", question.difficulty)} className="rounded-xl border border-red-400/40 px-4 py-2 text-sm font-bold text-red-300">✕ Missed</button>
                  </>
                )}
                {marked[question.id] && (
                  <span className={`rounded-full px-4 py-1.5 text-sm font-bold ${marked[question.id] === "right" ? "bg-emerald-500/20 text-emerald-300" : "bg-red-500/20 text-red-300"}`}>
                    {marked[question.id] === "right" ? "✓ Correct" : "✕ Review this one"}
                  </span>
                )}
              </div>

              {showAnswer && (
                <p className="mt-3 text-zinc-300">Answer: <span className="font-bold text-lime-300">{question.answer}</span></p>
              )}

              <div className="mt-3 flex flex-wrap gap-4 text-sm">
                {question.relatedPerson && <Link href={`/people/${question.relatedPerson}`} className="text-zinc-500 hover:text-lime-300">Profile →</Link>}
                {question.relatedEvent && <Link href={`/events/${question.relatedEvent}`} className="text-zinc-500 hover:text-lime-300">Event →</Link>}
              </div>
            </article>
          );
        })}
        {filtered.length === 0 && (
          <div className="arena-card p-10 text-center">
            <p className="text-lg font-bold">No questions match</p>
            <p className="mt-2 text-sm text-zinc-500">Clear filters — missing data is shown as-is, never invented.</p>
          </div>
        )}
      </section>
    </main>
  );
}
