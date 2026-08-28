"use client";
import Link from "next/link";
import { useState } from "react";
import { topics } from "../data";
import type { Topic } from "../data/types";

export default function TopicsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const filteredTopics = topics.filter((topic) => `${topic.name} ${topic.summary} ${topic.category} ${topic.keyFacts.join(" ")}`.toLowerCase().includes(search.toLowerCase()) && (category === "All" || topic.category === category)).sort((first, second) => first.name.localeCompare(second.name));
  const categories = [...new Set(topics.map((topic) => topic.category))].sort();
  return (
    <main className="min-h-screen bg-[#09090b] text-white">

      {/* NAVBAR */}

      <nav className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5">

          <Link
            href="/"
            className="text-xl font-bold tracking-tight"
          >
            QUIZ<span className="text-blue-400">BASE</span>
          </Link>

        </div>
      </nav>


      {/* HEADER */}

      <section className="mx-auto max-w-6xl px-6 pb-12 pt-20">

        <p className="text-sm uppercase tracking-[0.3em] text-blue-400">
          Knowledge Database
        </p>

        <h1 className="mt-4 text-5xl font-bold tracking-tight">
          Topics
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
          Explore subjects, concepts and areas of knowledge
          that frequently appear in quizzes.
        </p>
        <div className="mt-8 flex max-w-3xl flex-wrap gap-3">
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search topics, facts and concepts..." className="min-w-64 flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none placeholder:text-zinc-600" />
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none"><option value="All">All categories</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select>
        </div>
        <p className="mt-4 text-sm text-zinc-500">Showing {filteredTopics.length} of {topics.length} topics</p>

      </section>


      {/* TOPIC CARDS */}

      <section className="mx-auto max-w-6xl px-6 pb-20">

        <div className="grid gap-5 md:grid-cols-2">

          {filteredTopics.map((topic: Topic) => (

            <Link
              key={topic.id}
              href={`/topics/${topic.id}`}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition hover:border-blue-400/40 hover:bg-white/[0.04]"
            >
              <span className="text-xs uppercase tracking-widest text-blue-400">
                {topic.category}
              </span>

              <h2 className="mt-4 text-2xl font-bold">
                {topic.name}
              </h2>

              <p className="mt-3 leading-7 text-zinc-400">
                {topic.summary}
              </p>


              {/* KEY FACTS */}

              <div className="mt-6">

                <p className="text-sm font-semibold text-zinc-300">
                  Key facts
                </p>

                <ul className="mt-3 space-y-2">

                  {topic.keyFacts.map((fact: string) => (

                    <li
                      key={fact}
                      className="text-sm leading-6 text-zinc-500"
                    >
                      • {fact}
                    </li>

                  ))}

                </ul>

              </div>


              {/* RELATED TOPICS */}

              <div className="mt-6 flex flex-wrap gap-2">

                {topic.relatedTopics.map((related: string) => (

                  <span
                    key={related}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-500"
                  >
                    {related}
                  </span>

                ))}

              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* FOOTER */}

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-600">
        QUIZBASE · Learn beyond the question
      </footer>

    </main>
  );
}