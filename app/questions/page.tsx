"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { questions } from "../data";

type Mode = "practice" | "test";

const AUTHORITATIVE_HINTS = [
  "Britannica",
  "NASA",
  "Nobel",
  "UNESCO",
  "Olympics",
  "CERN",
  "Museum",
  "University",
  "Official",
  "Archives",
  "Foundation",
  "BFI",
  "ICC",
  "FIFA",
];

function isAuthoritative(source: string | undefined): boolean {
  if (!source) return false;
  if (source.trim().toLowerCase() === "wikipedia") return false;
  return AUTHORITATIVE_HINTS.some((h) =>
    source.toLowerCase().includes(h.toLowerCase())
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuestionsPage() {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [type, setType] = useState("All");
  const [sourceFilter, setSourceFilter] = useState<"All" | "Authoritative">(
    "All"
  );
  const [mode, setMode] = useState<Mode>("practice");
  const [shuffled, setShuffled] = useState<string[] | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [clueCount, setClueCount] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, "right" | "wrong">>({});

  const difficulties = useMemo(
    () => ["All", ...Array.from(new Set(questions.map((q) => q.difficulty))).sort()],
    []
  );
  const types = useMemo(
    () =>
      ["All", ...Array.from(new Set(questions.map((q) => q.type ?? "Direct"))).sort()],
    []
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    let list = questions.filter((item) => {
      if (difficulty !== "All" && item.difficulty !== difficulty) return false;
      if (type !== "All" && (item.type ?? "Direct") !== type) return false;
      if (sourceFilter === "Authoritative" && !isAuthoritative(item.source))
        return false;
      if (!q) return true;
      return JSON.stringify(item).toLowerCase().includes(q);
    });
    if (shuffled) {
      const order = new Map(shuffled.map((id, i) => [id, i]));
      list = [...list].sort(
        (a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0)
      );
    }
    return list;
  }, [query, difficulty, type, sourceFilter, shuffled]);

  const score = Object.values(marked).filter((v) => v === "right").length;
  const attempted = Object.keys(marked).length;

  const toggleReveal = (id: string) =>
    setRevealed((p) => ({ ...p, [id]: !p[id] }));

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <section className="mx-auto max-w-5xl px-6 pb-8 pt-20">
        <p className="text-sm uppercase tracking-[0.3em] text-blue-400">
          Central Question Bank
        </p>
        <h1 className="mt-4 text-5xl font-bold">Questions</h1>
        <p className="mt-5 text-lg text-zinc-400">
          Direct, chronology, connection and clue-based prompts.{" "}
          {questions.length} questions in bank.
        </p>

        {/* MODE + CONTROLS */}
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => setMode("practice")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              mode === "practice"
                ? "bg-blue-500 text-white"
                : "border border-white/10 text-zinc-400 hover:text-white"
            }`}
          >
            Practice — reveal answers
          </button>
          <button
            onClick={() => setMode("test")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              mode === "test"
                ? "bg-blue-500 text-white"
                : "border border-white/10 text-zinc-400 hover:text-white"
            }`}
          >
            Test — score yourself {attempted > 0 && `(${score}/${attempted})`}
          </button>
          <button
            onClick={() =>
              setShuffled(shuffle(questions.map((q) => q.id)))
            }
            className="rounded-full border border-white/10 px-5 py-2 text-sm text-zinc-300 transition hover:border-blue-400/50"
          >
            Shuffle ⟳
          </button>
          {(shuffled || query || difficulty !== "All" || type !== "All" || sourceFilter !== "All") && (
            <button
              onClick={() => {
                setShuffled(null);
                setQuery("");
                setDifficulty("All");
                setType("All");
                setSourceFilter("All");
                setMarked({});
                setRevealed({});
              }}
              className="rounded-full px-5 py-2 text-sm text-zinc-500 transition hover:text-white"
            >
              Reset ✕
            </button>
          )}
        </div>

        {/* FILTERS */}
        <div className="mt-6 grid gap-3 md:grid-cols-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter questions…"
            className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none placeholder:text-zinc-600 focus:border-blue-400/50 md:col-span-2"
          />
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#121214] px-4 py-3 text-sm outline-none"
          >
            {difficulties.map((d) => (
              <option key={d} value={d}>
                {d === "All" ? "All difficulties" : d}
              </option>
            ))}
          </select>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#121214] px-4 py-3 text-sm outline-none"
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {t === "All" ? "All types" : t}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <button
            onClick={() =>
              setSourceFilter(sourceFilter === "All" ? "Authoritative" : "All")
            }
            className={`rounded-full px-4 py-2 transition ${
              sourceFilter === "Authoritative"
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                : "border border-white/10 text-zinc-400"
            }`}
          >
            {sourceFilter === "Authoritative"
              ? "✓ Authoritative sources only"
              : "Show authoritative sources only"}
          </button>
          <span className="text-zinc-500">
            {filtered.length} of {questions.length} shown
            {sourceFilter === "Authoritative" && " (Wikipedia-only hidden)"}
          </span>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-4 px-6 pb-20">
        {filtered.map((question, i) => {
          const isOpen = !!revealed[question.id];
          const showAnswer = mode === "practice" ? true : isOpen;
          const shownClues = clueCount[question.id] ?? 1;
          return (
            <article
              key={question.id}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"
            >
              <div className="flex flex-wrap gap-3 text-xs uppercase tracking-widest text-blue-400">
                <span>{i + 1}.</span>
                <span>{question.category ?? "—"}</span>
                <span>{question.type ?? "Direct"}</span>
                <span>{question.difficulty}</span>
                {question.source ? (
                  <span
                    className={
                      isAuthoritative(question.source)
                        ? "text-emerald-400"
                        : "text-zinc-500"
                    }
                  >
                    {question.source}
                  </span>
                ) : (
                  <span className="text-amber-400">source missing</span>
                )}
              </div>

              <h2 className="mt-3 text-xl font-semibold">{question.question}</h2>

              {question.clues && question.clues.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {question.clues.slice(0, shownClues).map((clue) => (
                    <span
                      key={clue}
                      className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300"
                    >
                      💡 {clue}
                    </span>
                  ))}
                  {shownClues < (question.clues?.length ?? 0) && (
                    <button
                      onClick={() =>
                        setClueCount((p) => ({
                          ...p,
                          [question.id]: (p[question.id] ?? 1) + 1,
                        }))
                      }
                      className="rounded-full border border-white/10 px-3 py-1 text-sm text-blue-400 hover:border-blue-400/50"
                    >
                      + clue
                    </button>
                  )}
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {mode === "test" && !isOpen && (
                  <button
                    onClick={() => toggleReveal(question.id)}
                    className="rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold hover:bg-blue-400"
                  >
                    Reveal answer
                  </button>
                )}
                {mode === "test" && isOpen && (
                  <>
                    <button
                      onClick={() => toggleReveal(question.id)}
                      className="rounded-xl border border-white/10 px-4 py-2 text-sm text-zinc-400"
                    >
                      Hide
                    </button>
                    <button
                      onClick={() =>
                        setMarked((p) => ({ ...p, [question.id]: "right" }))
                      }
                      className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                        marked[question.id] === "right"
                          ? "bg-emerald-500 text-white"
                          : "border border-emerald-400/40 text-emerald-300"
                      }`}
                    >
                      ✓ I got it
                    </button>
                    <button
                      onClick={() =>
                        setMarked((p) => ({ ...p, [question.id]: "wrong" }))
                      }
                      className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                        marked[question.id] === "wrong"
                          ? "bg-red-500 text-white"
                          : "border border-red-400/40 text-red-300"
                      }`}
                    >
                      ✕ Missed
                    </button>
                  </>
                )}
              </div>

              {showAnswer && (
                <p className="mt-3 text-zinc-400">
                  Answer:{" "}
                  <span className="font-semibold text-blue-400">
                    {question.answer}
                  </span>
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-4 text-sm">
                {question.relatedPerson && (
                  <Link
                    href={`/people/${question.relatedPerson}`}
                    className="text-zinc-500 hover:text-blue-400"
                  >
                    Open related profile →
                  </Link>
                )}
                {question.relatedEvent && (
                  <Link
                    href={`/events/${question.relatedEvent}`}
                    className="text-zinc-500 hover:text-blue-400"
                  >
                    Open related event →
                  </Link>
                )}
              </div>
            </article>
          );
        })}
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-white/10 p-10 text-center">
            <p className="text-lg font-semibold">No questions match</p>
            <p className="mt-2 text-sm text-zinc-500">
              Try clearing filters — missing data is shown as-is, never invented.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
