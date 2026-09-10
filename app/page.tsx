import Link from "next/link";
import { topics } from "./data/topics";

const topLevelRoutes: Record<string, string> = {
  People: "/people",
  Events: "/events",
  Topics: "/topics",
  Sports: "/sports",
  Technology: "/technology",
  Cinema: "/cinema",
  Questions: "/questions",
  Search: "/search",
};
export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090b] text-white">

      {/* NAVBAR */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div>
            <h1 className="text-xl font-bold tracking-tight">
              QUIZ<span className="text-blue-400">BASE</span>
            </h1>

            <p className="text-xs text-zinc-500">
              Knowledge for curious minds
            </p>
          </div>

          <div className="hidden gap-8 text-sm text-zinc-400 md:flex">
              {Object.entries(topLevelRoutes).map(([label, href]) => (
                <Link key={label} href={href} className="transition hover:text-white">
                  {label}
                </Link>
              ))}
          </div>

        </div>
      </nav>


      {/* HERO */}
      <section className="px-6 pb-20 pt-28 text-center">

        <div className="mx-auto max-w-4xl">

          <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            The Quizzing Knowledge Base
          </p>

          <h2 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Learn.
            <br />

            <span className="text-zinc-400">
              Connect.
            </span>

            <br />

            Discover.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-zinc-400">
            A growing collection of knowledge, questions and resources
            designed to help you become a better quizzer.
          </p>


          {/* SEARCH BAR */}

          <form
            action="/search"
            method="get"
            className="mx-auto mt-10 flex max-w-2xl items-center rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition focus-within:border-blue-400/50"
          >

            <span className="mr-3 text-xl text-zinc-500">
              🔍
            </span>

            <input
              type="text"
              name="q"
              placeholder="Search a person, event, topic or anything..."
              className="w-full bg-transparent text-white outline-none placeholder:text-zinc-600"
            />

            <button
              type="submit"
              className="ml-3 shrink-0 rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold hover:bg-blue-400"
            >
              Search
            </button>

          </form>

        </div>

      </section>


      {/* TOPICS */}

      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="mb-8">

          <p className="text-sm font-medium uppercase tracking-widest text-blue-400">
            Explore
          </p>

          <h3 className="mt-2 text-3xl font-semibold">
            Knowledge, organised.
          </h3>

          <p className="mt-2 text-zinc-500">
            Start with a subject and follow the connections.
          </p>

        </div>


        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {topics.map((category) => (
    <Link
      key={category.id}
      href={topLevelRoutes[category.name] ?? `/topics/${category.id}`}
    className="group cursor-pointer rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]"
  >
    <div className="mb-6 text-sm font-medium uppercase tracking-widest text-blue-400">
      {category.category}
    </div>

    <h4 className="text-xl font-semibold">
      {category.name}
    </h4>

    <p className="mt-2 text-sm leading-6 text-zinc-500">
      {category.summary}
    </p>

    <p className="mt-6 text-sm text-blue-400 opacity-0 transition group-hover:opacity-100">
      Explore →
    </p>
  </Link>
))}

        </div>

      </section>


      {/* FEATURED CONNECTION */}

      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-8 md:p-12">

          <p className="text-sm font-medium uppercase tracking-widest text-blue-400">
            Featured Connection
          </p>

          <h3 className="mt-4 text-4xl font-bold">
            Apollo 11
          </h3>

          <p className="mt-3 max-w-xl text-zinc-500">
            One fact can lead to another. That&apos;s how quiz knowledge grows.
          </p>


          <div className="mt-10 flex flex-wrap items-center gap-3">

            {[
              "Apollo 11",
              "NASA",
              "Space Race",
              "Cold War",
              "1969",
            ].map((item, index) => (

              <div key={item} className="flex items-center gap-3">

                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">
                  {item}
                </span>

                {index < 4 && (
                  <span className="text-zinc-600">
                    →
                  </span>
                )}

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-600">

        QUIZBASE · Built for curious quizzers

      </footer>

    </main>
  );
}