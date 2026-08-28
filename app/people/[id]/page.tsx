import Link from "next/link";
import { events, people, questions, topics } from "../../data";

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

  const relatedQuestions = questions.filter((question) => question.relatedPerson === person.id);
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

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Aliases", person.aliases.join(", ") || "None listed"],
            ["Occupation / role", person.occupation],
            ["Born", `${person.born} · ${person.birthPlace}`],
            ["Died", `${person.died} · ${person.deathPlace}`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <p className="text-xs uppercase tracking-widest text-blue-400">{label}</p>
              <p className="mt-2 text-sm text-zinc-300">{value}</p>
            </div>
          ))}
        </div>

      </section>

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Why They Matter</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {person.knownFor.map((fact) => <div key={fact} className="rounded-xl border border-white/10 bg-white/[0.025] p-5 text-zinc-400">{fact}</div>)}
        </div>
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

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Works and Inventions</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {[...person.works, ...person.inventions].map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">{item}</span>)}
          {person.works.length === 0 && person.inventions.length === 0 && <p className="text-zinc-500">No separate works or inventions are listed for this profile.</p>}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Institutions and Places</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {[...person.organizations, ...person.places].map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">{item}</span>)}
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

          {person.connections.map((connection) => {
            const connectedPerson = people.find((candidate) => candidate.name.toLowerCase() === connection.toLowerCase());
            return connectedPerson ? <Link key={connection} href={`/people/${connectedPerson.id}`} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition hover:border-blue-400/50 hover:text-blue-400">{connection}</Link> : <span key={connection} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">{connection}</span>;
          })}

        </div>

      </section>

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Related Events and Topics</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {person.relatedEvents.map((eventId) => { const event = events.find((item) => item.id === eventId); return event ? <Link key={event.id} href={`/events/${event.id}`} className="rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">{event.name}</Link> : null; })}
          {person.relatedTopics.map((topicName) => { const topic = topics.find((item) => item.id === topicName || item.name.toLowerCase() === topicName.toLowerCase()); return topic ? <Link key={topic.id} href={`/topics/${topic.id}`} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">{topic.name}</Link> : <span key={topicName} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">{topicName}</span>; })}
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

        {[...person.questions, ...relatedQuestions].filter((question, index, all) => all.findIndex((item) => item.id === question.id) === index).map((question) => (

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