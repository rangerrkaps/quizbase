import Link from "next/link";

const sections = [
  {
    title: "Ancient History",
    description: "Civilisations, empires, archaeology and mythology",
  },
  {
    title: "Medieval History",
    description: "Kingdoms, rulers, religions and cultural exchange",
  },
  {
    title: "Modern History",
    description: "Revolutions, colonialism, wars and nation building",
  },
  {
    title: "Indian History",
    description: "From ancient India to independence and beyond",
  },
  {
    title: "Military History",
    description: "Battles, commanders, strategies and conflicts",
  },
  {
    title: "World History",
    description: "People and events that shaped the modern world",
  },
];

export default function HistoryPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-white">

      {/* HEADER */}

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


      {/* HERO */}

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20">

        <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
          Explore Topic
        </p>

        <h1 className="mt-5 text-5xl font-bold tracking-tight md:text-6xl">
          History
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          Go beyond dates and names. Explore the people, events,
          ideas and connections that shaped the world.
        </p>

      </section>


      {/* SECTIONS */}

      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {sections.map((section) => (

            <div
              key={section.title}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]"
            >

              <h2 className="text-xl font-semibold">
                {section.title}
              </h2>

              <p className="mt-3 text-sm leading-6 text-zinc-500">
                {section.description}
              </p>

              <p className="mt-6 text-sm text-blue-400">
                Explore →
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* FEATURED TOPIC */}

      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-8 md:p-12">

          <p className="text-sm uppercase tracking-widest text-blue-400">
            Featured
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            The 1971 Indo-Pakistani War
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
            A single event can connect military history, geopolitics,
            personalities, diplomacy and the creation of Bangladesh.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">

            {[
              "Sam Manekshaw",
              "Indira Gandhi",
              "Bangladesh",
              "Cold War",
              "Military History",
            ].map((tag) => (

              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300"
              >
                {tag}
              </span>

            ))}

          </div>

        </div>

      </section>


      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-600">
        QUIZBASE · Built for curious quizzers
      </footer>

    </main>
  );
}