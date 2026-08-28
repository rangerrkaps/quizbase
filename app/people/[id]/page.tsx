import Link from "next/link";
import { people } from "../../data/people";

export default async function PersonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const person = people.find(
    (person) => person.id === id
  );

  if (!person) {
    return (
      <main className="min-h-screen bg-[#09090b] text-white p-10">
        <h1 className="text-3xl font-bold">
          Person not found
        </h1>

        <Link
          href="/people"
          className="mt-6 inline-block text-blue-400"
        >
          ← Back to People
        </Link>
      </main>
    );
  }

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

      <section className="mx-auto max-w-5xl px-6 pb-16 pt-20">

        <p className="text-sm uppercase tracking-[0.3em] text-blue-400">
          {person.category} · {person.country}
        </p>

        <h1 className="mt-5 text-5xl font-bold md:text-6xl">
          {person.name}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
          {person.summary}
        </p>

      </section>


      {/* QUIZ CLUES */}

      <section className="mx-auto max-w-5xl px-6 pb-12">

        <h2 className="text-3xl font-bold">
          Quiz Clues
        </h2>

        <div className="mt-6 grid gap-3 md:grid-cols-2">

          {person.quizClues.map((clue) => (

            <div
              key={clue}
              className="rounded-xl border border-white/10 bg-white/[0.025] p-5 text-zinc-400"
            >
              {clue}
            </div>

          ))}

        </div>

      </section>


      {/* ACHIEVEMENTS */}

      <section className="mx-auto max-w-5xl px-6 pb-12">

        <h2 className="text-3xl font-bold">
          Major Achievements
        </h2>

        <div className="mt-6 space-y-3">

          {person.achievements.map((achievement) => (

            <div
              key={achievement}
              className="rounded-xl border border-white/10 bg-white/[0.025] p-5 text-zinc-400"
            >
              {achievement}
            </div>

          ))}

        </div>

      </section>


      {/* CONNECTIONS */}

      <section className="mx-auto max-w-5xl px-6 pb-12">

        <h2 className="text-3xl font-bold">
          Follow the Trail
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">

          {person.connections.map((connection) => (

            <span
              key={connection}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300"
            >
              {connection}
            </span>

          ))}

        </div>

      </section>


      {/* RESOURCES */}

      <section className="mx-auto max-w-5xl px-6 pb-12">

        <h2 className="text-3xl font-bold">
          Resources
        </h2>

        <div className="mt-6 space-y-3">

          {person.resources.map((resource) => (

            <a
              key={resource.url}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-white/10 bg-white/[0.025] p-5 hover:border-blue-400/50"
            >
              <p className="font-semibold">
                {resource.title}
              </p>

              <p className="mt-1 text-sm text-zinc-500">
                {resource.type} ↗
              </p>
            </a>

          ))}

        </div>

      </section>


      {/* QUESTIONS */}

      <section className="mx-auto max-w-5xl px-6 pb-20">

        <h2 className="text-3xl font-bold">
          Sample Question
        </h2>

        {person.questions.map((question) => (

          <div
            key={question.question}
            className="mt-6 rounded-2xl border border-white/10 bg-white/[0.025] p-6"
          >

            <p className="text-lg leading-7">
              {question.question}
            </p>

            <p className="mt-4 text-blue-400">
              Answer: {question.answer}
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              Difficulty: {question.difficulty}
            </p>

          </div>

        ))}

      </section>

    </main>
  );
}