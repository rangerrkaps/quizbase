"use client";

import Link from "next/link";
import { useState } from "react";
import { cinema, events, people, questions, sports, technology, topics } from "../data";

type WikiResult = { title: string; snippet: string; pageid: number };
type WikiArticle = {
  title: string;
  extract: string;
  thumbnail?: { source: string };
  content_urls?: { desktop?: { page: string } };
  description?: string;
};

function initialQuery(): string {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

const searchable = (value: unknown) => JSON.stringify(value).toLowerCase();

export default function WikiPage() {
  const [query, setQuery] = useState(initialQuery);
  const [tab, setTab] = useState<"base" | "wikipedia">("base");
  const [results, setResults] = useState<WikiResult[]>([]);
  const [article, setArticle] = useState<WikiArticle | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [surprise, setSurprise] = useState<string | null>(null);

  const q = query.toLowerCase().trim();
  const match = <T,>(items: T[]) => (q ? items.filter((i) => searchable(i).includes(q)) : []);
  const basePeople = match(people).slice(0, 6);
  const baseEvents = match(events).slice(0, 6);
  const baseTopics = match(topics).slice(0, 6);
  const baseQuestions = match(questions).slice(0, 4);
  const baseTotal = match(people).length + match(events).length + match(topics).length + match(sports).length + match(technology).length + match(cinema).length + match(questions).length;

  const searchWikipedia = async (term: string) => {
    const t = term.trim();
    if (!t) return;
    setLoading(true);
    setError("");
    setArticle(null);
    try {
      const res = await fetch(
        `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(t)}&srlimit=8&format=json&origin=*`
      );
      const data = await res.json();
      setResults(data.query?.search ?? []);
      if ((data.query?.search ?? []).length === 0) setError("No Wikipedia articles found. Try another term.");
    } catch {
      setError("Wikipedia is unreachable right now. Check your connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  const openArticle = async (title: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
      const data = await res.json();
      setArticle(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Could not load that article. Try another.");
    } finally {
      setLoading(false);
    }
  };

  const randomArticle = async () => {
    setLoading(true);
    setError("");
    setArticle(null);
    try {
      const res = await fetch("https://en.wikipedia.org/api/rest_v1/page/random/summary");
      const data = await res.json();
      setArticle(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Random article failed to load. Retry.");
    } finally {
      setLoading(false);
    }
  };

  const surpriseMe = () => {
    const pool = [...people, ...events, ...topics];
    const pick = pool[Math.floor(Math.random() * pool.length)] as { id?: string; name?: string };
    const kind = "name" in pick && people.some((p) => p.id === pick.id) ? "people" : events.some((e) => e.id === pick.id) ? "events" : "topics";
    setSurprise(`/${kind}/${pick.id}`);
  };

  return (
    <main className="min-h-screen text-white">
      <section className="mx-auto max-w-5xl px-6 pb-8 pt-16">
        <div className="chip text-cyan-200">📖 One-stop reference</div>
        <h1 className="mt-4 text-5xl font-black sm:text-6xl">
          Mini <span className="text-lime-300">Wikipedia.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-400">
          Search Quizbase first — then the whole of Wikipedia, live. Summaries are fetched from
          Wikipedia itself, so nothing here is invented.
        </p>

        <form
          onSubmit={(e) => { e.preventDefault(); if (tab === "wikipedia") searchWikipedia(query); }}
          className="mt-8 flex w-full items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-2"
        >
          <span className="pl-3 text-xl text-zinc-500">🔍</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try 'Ashoka', 'Photosynthesis', 'Chola dynasty'…"
            className="w-full bg-transparent px-2 py-3 text-white outline-none placeholder:text-zinc-600"
          />
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => setTab("base")} className={`rounded-xl px-4 py-2.5 text-sm font-bold ${tab === "base" ? "bg-lime-300 text-black" : "border border-white/10 text-zinc-300"}`}>Quizbase</button>
            <button type="submit" onClick={() => setTab("wikipedia")} className={`rounded-xl px-4 py-2.5 text-sm font-bold ${tab === "wikipedia" ? "bg-lime-300 text-black" : "border border-white/10 text-zinc-300"}`}>Wikipedia →</button>
          </div>
        </form>

        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={randomArticle} className="btn-arena btn-ghost !py-2.5 text-sm">🎲 Random Wikipedia article</button>
          <button onClick={surpriseMe} className="btn-arena btn-ghost !py-2.5 text-sm">⚡ Surprise me from Quizbase</button>
        </div>
        {surprise && (
          <Link href={surprise} className="arena-card mt-4 block p-5 text-lime-300">
            → Open your surprise pick: {surprise}
          </Link>
        )}
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        {loading && <div className="arena-card p-10 text-center text-zinc-400">Fetching…</div>}
        {error && <div className="arena-card border-red-400/40 p-6 text-center text-red-300">{error}</div>}

        {tab === "base" && q && !loading && (
          <div>
            <p className="mb-5 text-sm text-zinc-500">{baseTotal} Quizbase results</p>
            {basePeople.length > 0 && (
              <Group title="People" items={basePeople.map((p) => ({ id: p.id, label: p.name, sub: p.summary, href: `/people/${p.id}` }))} />
            )}
            {baseEvents.length > 0 && (
              <Group title="Events" items={baseEvents.map((e) => ({ id: e.id, label: e.name, sub: e.summary, href: `/events/${e.id}` }))} />
            )}
            {baseTopics.length > 0 && (
              <Group title="Topics" items={baseTopics.map((t) => ({ id: t.id, label: t.name, sub: t.summary, href: `/topics/${t.id}` }))} />
            )}
            {baseQuestions.length > 0 && (
              <div className="mb-8">
                <h2 className="mb-3 text-xl font-black">Related questions</h2>
                {baseQuestions.map((x) => (
                  <div key={x.id} className="arena-card mb-3 p-5">
                    <p className="font-bold">{x.question}</p>
                    <p className="mt-1 text-sm text-zinc-400">Answer: <span className="text-lime-300">{x.answer}</span> · {x.source || "source missing"}</p>
                  </div>
                ))}
              </div>
            )}
            {baseTotal === 0 && (
              <div className="arena-card p-10 text-center">
                <p className="font-bold">Nothing in Quizbase — try the Wikipedia tab ↑</p>
                <p className="mt-2 text-sm text-zinc-500">The whole encyclopedia is one click away.</p>
              </div>
            )}
          </div>
        )}

        {tab === "wikipedia" && article && !loading && (
          <article className="arena-card arena-enter p-8">
            {article.description && <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">{article.description}</p>}
            <h2 className="mt-2 text-4xl font-black">{article.title}</h2>
            {article.thumbnail && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={article.thumbnail.source} alt={article.title} className="mt-5 max-h-72 rounded-2xl border border-white/10" />
            )}
            <p className="mt-5 leading-8 text-zinc-300">{article.extract}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {article.content_urls?.desktop?.page && (
                <a href={article.content_urls.desktop.page} target="_blank" rel="noreferrer" className="btn-arena btn-primary !py-2.5 text-sm">Full article on Wikipedia ↗</a>
              )}
              <button onClick={randomArticle} className="btn-arena btn-ghost !py-2.5 text-sm">🎲 Another random</button>
            </div>
            <p className="mt-4 text-xs text-zinc-600">Summary via the Wikipedia API · CC BY-SA · quiz yourself on it in the Arena after reading.</p>
          </article>
        )}

        {tab === "wikipedia" && !article && results.length > 0 && !loading && (
          <div className="space-y-3">
            {results.map((r) => (
              <button key={r.pageid} onClick={() => openArticle(r.title)} className="arena-card block w-full p-5 text-left">
                <p className="font-bold text-lime-200">{r.title}</p>
                <p className="mt-1 text-sm text-zinc-400" dangerouslySetInnerHTML={{ __html: r.snippet + "…" }} />
              </button>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function Group({ title, items }: { title: string; items: { id: string; label: string; sub: string; href: string }[] }) {
  return (
    <div className="mb-8">
      <h2 className="mb-3 text-xl font-black">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((i) => (
          <Link key={i.id} href={i.href} className="arena-card p-5">
            <p className="font-bold">{i.label}</p>
            <p className="mt-1 line-clamp-2 text-sm text-zinc-500">{i.sub}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
