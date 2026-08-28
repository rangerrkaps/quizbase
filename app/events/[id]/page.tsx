import Link from "next/link";
import { events } from "../../data/events";
import { people } from "../../data/people";

export default async function EventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const event = events.find(
    (event) => event.id === id
  );

  if (!event) {
    return (
      <main className="min-h-screen bg-[#09090b] text-white p-10">
        <h1 className="text-3xl font-bold">
          Event not found
        </h1>

        <Link
          href="/events"
          className="mt-6 inline-block text-blue-400"
        >
          ← Back to Events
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
          {event.category}
        </p>

        <h1 className="mt-5 text-5xl font-bold tracking-tight md:text-6xl">
          {event.name}
        </h1>

        <p className="mt-4 text-zinc-500">
          {event.date} · {event.location}
        </p>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
          {event.summary}
        </p>

      </section>


      {/* KEY FACTS */}

      <section className="mx-auto max-w-5xl px-6 pb-12">

        <h2 className="text-3xl font-bold">
          Key Facts
        </h2>

        <div className="mt-6 space-y-3">

          {event.keyFacts.map((fact) => (

            <div
              key={fact}
              className="rounded-xl border border-white/10 bg-white/[0.025] p-5 text-zinc-400"
            >
              {fact}
            </div>

          ))}

        </div>

      </section>


      {/* IMPORTANT PEOPLE */}

      <section className="mx-auto max-w-5xl px-6 pb-12">

        <h2 className="text-3xl font-bold">
          Important People
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">

          {event.importantPeople.map((personName) => {

            const person = people.find(
              (person) => person.name === personName
            );

            if (!person) {
              return (
                <span
                  key={personName}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300"
                >
                  {personName}
                </span>
              );
            }

            return (
              <Link
                key={person.id}
                href={`/people/${person.id}`}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition hover:border-blue-400/50 hover:text-blue-400"
              >
                {person.name} →
              </Link>
            );
          })}

        </div>

      </section>


      {/* RELATED TOPICS */}

      <section className="mx-auto max-w-5xl px-6 pb-12">

        <h2 className="text-3xl font-bold">
          Related Topics
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">

          {event.relatedTopics.map((topic) => (

            <span
              key={topic}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300"
            >
              {topic}
            </span>

          ))}

        </div>

      </section>


      {/* RESOURCES */}

      <section className="mx-auto max-w-5xl px-6 pb-20">

        <h2 className="text-3xl font-bold">
          Resources
        </h2>

        <div className="mt-6 space-y-3">

          {event.resources.map((resource) => (

            <a
              key={resource.url}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-blue-400/50"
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


      {/* FOOTER */}

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-600">
        QUIZBASE · Learn beyond the question
      </footer>

    </main>
  );
}