"use client";

import Link from "next/link";
import { useState } from "react";
import { people } from "../data/people";
import { topics } from "../data/topics";

interface Person {
  id: string;
  name: string;
  category: string;
  country: string;
  summary: string;
  quizClues: string[];
  connections: string[];
}

interface Topic {
  id: string;
  name: string;
  category: string;
  summary: string;
  keyFacts: string[];
  relatedTopics: string[];
}

export default function SearchPage() {
  const [search, setSearch] = useState("");

  const query = search.toLowerCase().trim();

  const matchingPeople = (people as Person[]).filter((person: Person) => {
    return (
      person.name.toLowerCase().includes(query) ||
      person.category.toLowerCase().includes(query) ||
      person.country.toLowerCase().includes(query) ||
      person.summary.toLowerCase().includes(query) ||
      person.quizClues.some((clue: string) =>
        clue.toLowerCase().includes(query)
      ) ||
      person.connections.some((connection: string) =>
        connection.toLowerCase().includes(query)
      )
    );
  });

  const matchingTopics = (topics as Topic[]).filter((topic: Topic) => {
    return (
      topic.name.toLowerCase().includes(query) ||
      topic.category.toLowerCase().includes(query) ||
      topic.summary.toLowerCase().includes(query) ||
      topic.keyFacts.some((fact: string) =>
        fact.toLowerCase().includes(query)
      ) ||
      topic.relatedTopics.some((related: string) =>
        related.toLowerCase().includes(query)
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


      {/* SEARCH */}

      <section className="mx-auto max-w-5xl px-6 pb-12 pt-20">

        <p className="text-sm uppercase tracking-[0.3em] text-blue-400">
          Quizbase Search
        </p>

        <h1 className="mt-4 text-5xl font-bold">
          Search the Knowledge Base
        </h1>

        <p className="mt-5 max-w-2xl text-lg text-zinc-400">
          Search people, topics, clues and connections.
        </p>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Try '1971', 'ISRO', 'Field Marshal'..."
          className="mt-8 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-blue-400/50"
        />

      </section>


      {/* RESULTS */}

      {query && (
        <section className="mx-auto max-w-5xl px-6 pb-20">

          <p className="mb-6 text-sm text-zinc-500">
            {matchingPeople.length + matchingTopics.length} result
            {matchingPeople.length + matchingTopics.length !== 1
              ? "s"
              : ""}
          </p>


          {/* PEOPLE */}

          {matchingPeople.length > 0 && (
            <div className="mb-10">

              <h2 className="mb-4 text-2xl font-bold">
                People
              </h2>

              <div className="space-y-3">

                {matchingPeople.map((person) => (

                  <Link
                    key={person.id}
                    href={`/people/${person.id}`}
                    className="block rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-blue-400/40"
                  >

                    <p className="text-xs uppercase tracking-widest text-blue-400">
                      {person.category}
                    </p>

                    <h3 className="mt-2 text-xl font-bold">
                      {person.name}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-zinc-500">
                      {person.summary}
                    </p>

                  </Link>

                ))}

              </div>

            </div>
          )}


          {/* TOPICS */}

          {matchingTopics.length > 0 && (
            <div>

              <h2 className="mb-4 text-2xl font-bold">
                Topics
              </h2>

              <div className="space-y-3">

                {matchingTopics.map((topic) => (

                  <Link
                    key={topic.id}
                    href={`/topics/${topic.id}`}
                    className="block rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-blue-400/40"
                  >

                    <p className="text-xs uppercase tracking-widest text-blue-400">
                      {topic.category}
                    </p>

                    <h3 className="mt-2 text-xl font-bold">
                      {topic.name}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-zinc-500">
                      {topic.summary}
                    </p>

                  </Link>

                ))}

              </div>

            </div>
          )}


          {/* NO RESULTS */}

          {matchingPeople.length === 0 &&
            matchingTopics.length === 0 && (

              <div className="rounded-2xl border border-white/10 p-8 text-center">

                <p className="text-lg font-semibold">
                  Nothing found
                </p>

                <p className="mt-2 text-sm text-zinc-500">
                  Try another name, topic or clue.
                </p>

              </div>
            )}

        </section>
      )}

    </main>
  );
}