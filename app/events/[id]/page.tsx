import Link from "next/link";
import { events, people, questions, topics } from "../../data";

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

  const relatedQuestions = questions.filter((question) => question.relatedEvent === event.id);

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
          {event.description}
        </p>

        <p className="mt-3 max-w-3xl leading-7 text-zinc-500">
          {event.summary}
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[["Period", event.period], ["Date range", `${event.startDate} – ${event.endDate}`], ["Location", event.location], ["Places", event.importantPlaces.join(", ")]].map(([label, value]) => <div key={label} className="rounded-xl border border-white/10 bg-white/[0.025] p-4"><p className="text-xs uppercase tracking-widest text-blue-400">{label}</p><p className="mt-2 text-sm text-zinc-300">{value}</p></div>)}
        </div>

      </section>

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Causes and Participants</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5"><p className="mb-3 text-sm font-semibold text-zinc-300">Causes</p>{event.causes.map((cause) => <p key={cause} className="mb-2 text-zinc-400">{cause}</p>)}</div>
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5"><p className="mb-3 text-sm font-semibold text-zinc-300">Participants</p>{event.participants.map((participant) => <p key={participant} className="mb-2 text-zinc-400">{participant}</p>)}</div>
        </div>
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

        <section className="mx-auto max-w-5xl px-6 pb-12">
          <h2 className="text-3xl font-bold">Related Events</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {event.relatedEvents.map((eventId) => { const related = events.find((item) => item.id === eventId); return related ? <Link key={related.id} href={`/events/${related.id}`} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 hover:border-blue-400/50">{related.name}</Link> : <span key={eventId} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">{eventId}</span>; })}
          </div>
        </section>

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Consequences and Long-term Impact</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">{event.consequences.map((item) => <p key={item} className="mb-2 text-zinc-400">{item}</p>)}</div>
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">{event.longTermImpact.map((item) => <p key={item} className="mb-2 text-zinc-400">{item}</p>)}</div>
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

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Timeline</h2>
        <div className="mt-6 space-y-3">
          {event.timeline.map((item) => (
            <div key={`${item.date}-${item.description}`} className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
              <p className="text-sm text-blue-400">{item.date}</p>
              <p className="mt-2 text-zinc-400">{item.description}</p>
            </div>
          ))}
        </div>
      </section>


      {/* RELATED TOPICS */}

      <section className="mx-auto max-w-5xl px-6 pb-12">

        <h2 className="text-3xl font-bold">
          Related Topics
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">

          {event.relatedTopics.map((topicName) => { const topic = topics.find((item) => item.id === topicName || item.name.toLowerCase() === topicName.toLowerCase()); return topic ? <Link key={topic.id} href={`/topics/${topic.id}`} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition hover:border-blue-400/50 hover:text-blue-400">{topic.name}</Link> : <span key={topicName} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">{topicName}</span>; })}

        </div>

      </section>

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Quiz Clues and Questions</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">{event.quizClues.map((clue) => <div key={clue} className="rounded-xl border border-white/10 bg-white/[0.025] p-5 text-zinc-400">{clue}</div>)}{[...event.questions, ...relatedQuestions].filter((question, index, all) => all.findIndex((item) => item.id === question.id) === index).map((question) => <div key={question.id} className="rounded-xl border border-blue-400/20 bg-blue-400/5 p-5"><p>{question.question}</p><p className="mt-2 text-sm text-blue-400">Answer: {question.answer}</p><p className="mt-1 text-xs text-zinc-500">{question.type} · {question.difficulty} · {question.source}</p></div>)}</div>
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