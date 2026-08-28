import Link from "next/link";

const events: Array<{
  id: string;
  name: string;
  category: string;
  date: string;
  location: string;
  summary: string;
  relatedTopics: string[];
}> = [];

export default function EventsPage() {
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
          Events
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
          Explore important events, turning points and moments
          that frequently appear in quizzes.
        </p>

      </section>


      {/* EVENT CARDS */}

      <section className="mx-auto max-w-6xl px-6 pb-20">

        <div className="grid gap-5 md:grid-cols-2">

          {events.map((event) => (

            <Link
              key={event.id}
              href={`/events/${event.id}`}
              className="group rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition hover:border-blue-400/40 hover:bg-white/[0.04]"
            >

              <div className="flex items-center justify-between">

                <span className="text-xs uppercase tracking-widest text-blue-400">
                  {event.category}
                </span>

                <span className="text-zinc-600 transition group-hover:text-blue-400">
                  →
                </span>

              </div>


              <h2 className="mt-4 text-2xl font-bold">
                {event.name}
              </h2>


              <p className="mt-2 text-sm text-zinc-500">
                {event.date} · {event.location}
              </p>


              <p className="mt-4 leading-7 text-zinc-400">
                {event.summary}
              </p>


              <div className="mt-6 flex flex-wrap gap-2">

                {event.relatedTopics.map((topic) => (

                  <span
                    key={topic}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-500"
                  >
                    {topic}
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