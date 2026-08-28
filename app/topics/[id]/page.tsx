import Link from "next/link";
import { events, people, questions, topics } from "../../data";

type InformationGroup = {
  label: string;
  items: string[];
};

type TopicResource = {
  title: string;
  type: string;
  url: string;
};

export default async function TopicPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const topic = topics.find((item) => item.id === id);

  if (!topic) {
    return (
      <main className="min-h-screen bg-[#09090b] p-10 text-white">
        <h1 className="text-3xl font-bold">Topic not found</h1>

        <Link
          href="/topics"
          className="mt-6 inline-block text-blue-400 hover:text-blue-300"
        >
          Back to Topics
        </Link>
      </main>
    );
  }

  const relatedQuestions = questions.filter(
    (question) =>
      question.topic === topic.id ||
      question.topic?.toLowerCase() === topic.name.toLowerCase()
  );

  const allQuestions = [...topic.questions, ...relatedQuestions].filter(
    (question, index, all) =>
      all.findIndex((item) => item.id === question.id) === index
  );

  const informationGroups: InformationGroup[] = [
    {
      label: "Concepts",
      items: topic.majorConcepts,
    },
    {
      label: "Important dates",
      items: topic.importantDates,
    },
    {
      label: "Places",
      items: topic.places,
    },
  ];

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

      <section className="mx-auto max-w-5xl px-6 pb-12 pt-20">
        <p className="text-sm uppercase tracking-[0.3em] text-blue-400">
          {topic.category}
        </p>

        <h1 className="mt-5 text-5xl font-bold tracking-tight md:text-6xl">
          {topic.name}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
          {topic.summary}
        </p>
      </section>

      {/* KEY FACTS */}

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">
          Key Facts
        </h2>

        <div className="mt-6 space-y-3">
          {topic.keyFacts.length > 0 ? (
            topic.keyFacts.map((fact: string) => (
              <div
                key={fact}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-5 text-zinc-400"
              >
                {fact}
              </div>
            ))
          ) : (
            <p className="text-zinc-600">
              No key facts are currently listed.
            </p>
          )}
        </div>
      </section>

      {/* CONCEPTS / DATES / PLACES */}

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">
          Major Concepts, Dates and Places
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {informationGroups.map(
            (group: InformationGroup) => (
              <div
                key={group.label}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-5"
              >
                <p className="mb-4 text-sm font-semibold text-zinc-300">
                  {group.label}
                </p>

                {group.items.length > 0 ? (
                  <div className="space-y-2">
                    {group.items.map((item: string) => (
                      <p
                        key={item}
                        className="text-sm leading-6 text-zinc-400"
                      >
                        {item}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-600">
                    Not separately listed
                  </p>
                )}
              </div>
            )
          )}
        </div>
      </section>

      {/* IMPORTANT PEOPLE */}

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">
          Important People
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">
          {topic.importantPeople.length > 0 ? (
            topic.importantPeople.map((name: string) => {
              const person = people.find(
                (item) =>
                  item.name.toLowerCase() === name.toLowerCase()
              );

              if (person) {
                return (
                  <Link
                    key={person.id}
                    href={`/people/${person.id}`}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition hover:border-blue-400/50 hover:text-blue-400"
                  >
                    {person.name}
                  </Link>
                );
              }

              return (
                <span
                  key={name}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300"
                >
                  {name}
                </span>
              );
            })
          ) : (
            <p className="text-zinc-600">
              No people are currently listed.
            </p>
          )}
        </div>
      </section>

      {/* IMPORTANT EVENTS */}

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">
          Important Events
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">
          {topic.importantEvents.length > 0 ? (
            topic.importantEvents.map(
              (eventName: string) => {
                const event = events.find(
                  (item) =>
                    item.id === eventName ||
                    item.name.toLowerCase() ===
                      eventName.toLowerCase()
                );

                if (event) {
                  return (
                    <Link
                      key={event.id}
                      href={`/events/${event.id}`}
                      className="rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-300 transition hover:border-blue-400/60"
                    >
                      {event.name}
                    </Link>
                  );
                }

                return (
                  <span
                    key={eventName}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300"
                  >
                    {eventName}
                  </span>
                );
              }
            )
          ) : (
            <p className="text-zinc-600">
              No events are currently listed.
            </p>
          )}
        </div>
      </section>

      {/* RELATED TOPICS */}

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">
          Related Topics
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">
          {topic.relatedTopics.length > 0 ? (
            topic.relatedTopics.map((related: string) => {
              const target = topics.find(
                (item) =>
                  item.id === related ||
                  item.name.toLowerCase() ===
                    related.toLowerCase()
              );

              if (target) {
                return (
                  <Link
                    key={target.id}
                    href={`/topics/${target.id}`}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition hover:border-blue-400/50 hover:text-blue-400"
                  >
                    {target.name}
                  </Link>
                );
              }

              return (
                <span
                  key={related}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300"
                >
                  {related}
                </span>
              );
            })
          ) : (
            <p className="text-zinc-600">
              No related topics are currently listed.
            </p>
          )}
        </div>
      </section>

      {/* QUIZ CLUES */}

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">
          Quiz Clues
        </h2>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {topic.quizClues.length > 0 ? (
            topic.quizClues.map((clue: string) => (
              <div
                key={clue}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-5 text-zinc-400"
              >
                {clue}
              </div>
            ))
          ) : (
            <p className="text-zinc-600">
              No quiz clues are currently listed.
            </p>
          )}
        </div>
      </section>

      {/* QUESTIONS */}

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">
          Related Questions
        </h2>

        <div className="mt-6 space-y-3">
          {allQuestions.length > 0 ? (
            allQuestions.map((question) => (
              <div
                key={question.id}
                className="rounded-xl border border-blue-400/20 bg-blue-400/5 p-5"
              >
                <p className="leading-7 text-zinc-200">
                  {question.question}
                </p>

                <p className="mt-3 text-sm text-blue-400">
                  Answer: {question.answer}
                </p>

                <div className="mt-2 flex flex-wrap gap-2 text-xs text-zinc-500">
                  <span>{question.type}</span>

                  <span>·</span>

                  <span>{question.difficulty}</span>

                  {question.source && (
                    <>
                      <span>·</span>
                      <span>{question.source}</span>
                    </>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-zinc-600">
              No questions are currently linked to this topic.
            </p>
          )}
        </div>
      </section>

      {/* RESOURCES */}

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="text-3xl font-bold">
          Resources
        </h2>

        <div className="mt-6 space-y-3">
          {topic.resources.length > 0 ? (
            topic.resources.map(
              (resource: TopicResource) => (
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
                    {resource.type}
                  </p>
                </a>
              )
            )
          ) : (
            <p className="text-zinc-600">
              No resources are currently listed.
            </p>
          )}
        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-600">
        QUIZBASE · Learn beyond the question
      </footer>
    </main>
  );
}