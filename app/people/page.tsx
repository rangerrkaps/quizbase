"use client";
import Link from "next/link";
import { useState } from "react";
import { people } from "../data/people";

export default function PeoplePage() {
    const [search, setSearch] = useState("");
      const filteredPeople = people.filter((person) => {
    const searchText = search.toLowerCase();

    return (
      person.name.toLowerCase().includes(searchText) ||
      person.category.toLowerCase().includes(searchText) ||
      person.country.toLowerCase().includes(searchText) ||
      person.quizClues.some((clue) =>
        clue.toLowerCase().includes(searchText)
      ) ||
      person.connections.some((connection) =>
        connection.toLowerCase().includes(searchText)
      )
    );
  }); 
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
          People
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
          Explore people worth knowing for quizzes, competitions
          and deeper general knowledge.
          <div className="mt-8 max-w-2xl">
  <input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search people, topics, clues..."
    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-blue-400/50"
  />
</div>
        </p>

      </section>


      {/* PEOPLE */}

      <section className="mx-auto max-w-6xl px-6 pb-20">

        <div className="grid gap-5 md:grid-cols-2">

          {filteredPeople.map((person) => (

            <Link
              key={person.id}
              href={`/people/${person.id}`}
              className="group rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition hover:border-blue-400/40 hover:bg-white/[0.04]"
            >

              <div className="flex items-center justify-between">

                <span className="text-xs uppercase tracking-widest text-blue-400">
                  {person.category}
                </span>

                <span className="text-zinc-600 transition group-hover:text-blue-400">
                  →
                </span>

              </div>


              <h2 className="mt-4 text-2xl font-bold">
                {person.name}
              </h2>


              <p className="mt-3 leading-7 text-zinc-400">
                {person.summary}
              </p>


              <div className="mt-5 flex flex-wrap gap-2">

                {person.connections.slice(0, 4).map((connection) => (

                  <span
                    key={connection}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-500"
                  >
                    {connection}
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