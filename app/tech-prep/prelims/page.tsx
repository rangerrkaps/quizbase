"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { TECH_TRACKS, techPrepQuestions, type TechTrack } from "../../data/tech-prep";

const PAPER_SIZE = 15;
const TOTAL_SECONDS = 12 * 60;
const MARKS_CORRECT = 2;

type PaperQ = {
  qid: string;
  options: string[];
};

function initialTrack(): TechTrack | "all" {
  if (typeof window === "undefined") return "all";
  const t = new URLSearchParams(window.location.search).get("track");
  return t === "acronyms" || t === "companies" || t === "programming" || t === "internet" ? t : "all";
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function bestKey(track: string): string {
  return `qb-prelims-best-${track}`;
}

export default function PrelimsPage() {
  const [track, setTrack] = useState<TechTrack | "all">(initialTrack);
  const [paper, setPaper] = useState<PaperQ[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [seconds, setSeconds] = useState(TOTAL_SECONDS);
  const [timerOn, setTimerOn] = useState(false);

  const pool = useMemo(
    () => (track === "all" ? techPrepQuestions : techPrepQuestions.filter((q) => q.track === track)),
    [track]
  );

  const byId = useMemo(() => new Map(techPrepQuestions.map((q) => [q.id, q])), []);

  const [best, setBest] = useState(0);

  const finish = () => {
    const finalScore = paper
      ? paper.filter((p) => answers[p.qid] === byId.get(p.qid)?.answer).length * MARKS_CORRECT
      : 0;
    setSubmitted(true);
    setTimerOn(false);
    try {
      const prev = Number(localStorage.getItem(bestKey(track)) ?? 0);
      setBest(Math.max(prev, finalScore));
      if (finalScore > prev) localStorage.setItem(bestKey(track), String(finalScore));
    } catch {
      /* ignore */
    }
  };

  // Countdown — updates only inside the timeout callback (lint-safe)
  useEffect(() => {
    if (!timerOn || submitted) return;
    if (seconds <= 0) return;
    const t = setTimeout(() => {
      if (seconds - 1 <= 0) {
        finish();
      } else {
        setSeconds(seconds - 1);
      }
    }, 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerOn, submitted, seconds]);

  const start = () => {
    const picked = shuffle(pool).slice(0, Math.min(PAPER_SIZE, pool.length));
    const others = pool.map((q) => q.answer);
    setPaper(
      picked.map((q) => ({
        qid: q.id,
        options: shuffle([q.answer, ...shuffle(others.filter((a) => a !== q.answer)).slice(0, 3)]),
      }))
    );
    setAnswers({});
    setSubmitted(false);
    setSeconds(TOTAL_SECONDS);
    setTimerOn(true);
    try {
      setBest(Number(localStorage.getItem(bestKey(track)) ?? 0));
    } catch {
      setBest(0);
    }
  };

  const score = paper
    ? paper.filter((p) => answers[p.qid] === byId.get(p.qid)?.answer).length * MARKS_CORRECT
    : 0;
  const maxScore = (paper?.length ?? 0) * MARKS_CORRECT;

  const mm = Math.floor(seconds / 60);
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <main className="min-h-screen text-white">
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-16">
        <Link href="/tech-prep" className="text-sm text-zinc-500 hover:text-lime-300">← Tech Prep hub</Link>
        <h1 className="mt-3 text-5xl font-black">Prelims Simulator</h1>
        <p className="mt-3 text-zinc-400">
          {PAPER_SIZE} questions · {TOTAL_SECONDS / 60} minutes · +{MARKS_CORRECT} per correct, no negative.
          Options are shuffled every attempt.
        </p>

        {!paper && (
          <div className="arena-card mt-8 p-8">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Pick a track</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[{ id: "all", name: "Mixed paper" }, ...TECH_TRACKS].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTrack(t.id as TechTrack | "all")}
                  className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${track === t.id ? "bg-lime-300 text-black" : "arena-card text-zinc-300"}`}
                >
                  {t.id === "all" ? `🎲 Mixed (${techPrepQuestions.length})` : `${"icon" in t ? (t as { icon: string }).icon : ""} ${t.name}`}
                </button>
              ))}
            </div>
            <p className="mt-4 text-sm text-zinc-500">{pool.length} questions available in this pool.</p>
            <button onClick={start} className="btn-arena btn-primary mt-6">Start paper →</button>
          </div>
        )}

        {paper && !submitted && (
          <>
            <div className="arena-card mt-6 flex flex-wrap items-center justify-between gap-3 p-5">
              <div className="text-2xl font-black">⏱️ {mm}:{ss}</div>
              <div className="text-sm text-zinc-400">
                Answered {Object.keys(answers).length}/{paper.length}
              </div>
              <button onClick={finish} className="btn-arena btn-primary !py-2.5 text-sm">
                Submit paper →
              </button>
            </div>
            <div className="mt-6 space-y-4">
              {paper.map((p, i) => {
                const q = byId.get(p.qid)!;
                return (
                  <div key={p.qid} className="arena-card p-6">
                    <p className="text-xs uppercase tracking-widest text-violet-300">Q{i + 1} · {q.difficulty}</p>
                    <h2 className="mt-2 text-lg font-bold">{q.question}</h2>
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      {p.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setAnswers((a) => ({ ...a, [p.qid]: opt }))}
                          className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${answers[p.qid] === opt ? "border-lime-300 bg-lime-300/10 text-white" : "border-white/10 text-zinc-300 hover:border-lime-300/40"}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {paper && submitted && (
          <>
            <div className="arena-card mt-6 p-8 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-lime-300">Prelims result</p>
              <p className="mt-2 text-6xl font-black">{score}<span className="text-2xl text-zinc-500">/{maxScore}</span></p>
              <p className="mt-2 text-zinc-400">
                {score >= maxScore * 0.7 ? "🔥 Finals material. Now drill Blitz mode." : score >= maxScore * 0.4 ? "Solid base. Review the misses below, then retry." : "Start with the track drills, then come back."}
                {" "}Best on this track: {Math.max(best, score)}/{maxScore}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button onClick={() => { setPaper(null); setSubmitted(false); }} className="btn-arena btn-primary !py-2.5 text-sm">↻ New paper</button>
                <Link href="/questions" className="btn-arena btn-ghost !py-2.5 text-sm">⚡ Blitz training</Link>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {paper.map((p, i) => {
                const q = byId.get(p.qid)!;
                const got = answers[p.qid] === q.answer;
                return (
                  <div key={p.qid} className={`arena-card p-6 ${got ? "" : "!border-red-400/40"}`}>
                    <p className="text-xs uppercase tracking-widest text-violet-300">Q{i + 1} · {got ? "✓ +2" : "✕ 0"}</p>
                    <h2 className="mt-2 font-bold">{q.question}</h2>
                    <p className="mt-2 text-sm">Your answer: <span className={got ? "text-emerald-300" : "text-red-300"}>{answers[p.qid] ?? "— skipped"}</span></p>
                    {!got && <p className="mt-1 text-sm">Correct: <span className="font-bold text-lime-300">{q.answer}</span></p>}
                    <p className="mt-2 text-sm text-zinc-400">💡 {q.fact}</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">Source: {q.source}</p>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
