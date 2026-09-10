"use client";

import Link from "next/link";
import { useState } from "react";
import { cinema, events, people, questions, sports, technology, topics } from "../data";

const searchable = (value: unknown) => JSON.stringify(value).toLowerCase();

function initialQuery(): string {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

export default function SearchPage() {
  const [search, setSearch] = useState(initialQuery);
  const query = search.toLowerCase().trim();
  const matches = <T,>(items: T[]) => query ? items.filter((item) => searchable(item).includes(query)) : [];
  const matchingPeople = matches(people);
  const matchingEvents = matches(events);
  const matchingTopics = matches(topics);
  const matchingSports = matches(sports);
  const matchingTechnology = matches(technology);
  const matchingCinema = matches(cinema);
  const matchingQuestions = matches(questions);
  const total = matchingPeople.length + matchingEvents.length + matchingTopics.length + matchingSports.length + matchingTechnology.length + matchingCinema.length + matchingQuestions.length;

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <section className="mx-auto max-w-5xl px-6 pb-12 pt-20">
        <p className="text-sm uppercase tracking-[0.3em] text-blue-400">Quizbase Search</p>
        <h1 className="mt-4 text-5xl font-bold">Search the Knowledge Base</h1>
        <p className="mt-5 max-w-2xl text-lg text-zinc-400">Search names, summaries, clues, facts, connections, catalogs and questions.</p>
        <input type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try '1971', 'ISRO', 'Field Marshal'..." className="mt-8 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-blue-400/50" />
      </section>
      {query && <section className="mx-auto max-w-5xl px-6 pb-20"><p className="mb-6 text-sm text-zinc-500">{total} result{total === 1 ? "" : "s"}</p><ResultGroup title="People" items={matchingPeople} hrefPrefix="/people/" /><ResultGroup title="Events" items={matchingEvents} hrefPrefix="/events/" /><ResultGroup title="Topics" items={matchingTopics} hrefPrefix="/topics/" /><ResultGroup title="Sports" items={matchingSports} hrefPrefix="/sports/" /><ResultGroup title="Technology" items={matchingTechnology} hrefPrefix="/technology/" /><ResultGroup title="Cinema" items={matchingCinema} hrefPrefix="/cinema/" /><ResultGroup title="Questions" items={matchingQuestions} /><>{total === 0 && <div className="rounded-2xl border border-white/10 p-8 text-center"><p className="text-lg font-semibold">Nothing found</p><p className="mt-2 text-sm text-zinc-500">Try another name, topic or clue.</p></div>}</></section>}
    </main>
  );
}

function ResultGroup({ title, items, hrefPrefix }: { title: string; items: unknown[]; hrefPrefix?: string }) {
  if (items.length === 0) return null;
  return <div className="mb-10"><h2 className="mb-4 text-2xl font-bold">{title}</h2><div className="space-y-3">{items.map((item, index) => { const value = item as { id?: string; name?: string; question?: string; summary?: string; category?: string }; const label = value.name ?? value.question ?? "Question"; const href = hrefPrefix && value.id ? `${hrefPrefix}${value.id}` : undefined; return href ? <Link key={value.id} href={href} className="block rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-blue-400/40"><p className="text-xs uppercase tracking-widest text-blue-400">{value.category}</p><h3 className="mt-2 text-xl font-bold">{label}</h3><p className="mt-2 text-sm leading-6 text-zinc-500">{value.summary ?? "Explore this entry in the knowledge base."}</p></Link> : <div key={`${label}-${index}`} className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"><p className="text-xs uppercase tracking-widest text-blue-400">{value.category ?? "Question"}</p><h3 className="mt-2 text-xl font-bold">{label}</h3></div>; })}</div></div>;
}
