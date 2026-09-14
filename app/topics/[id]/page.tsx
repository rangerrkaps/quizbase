import Link from "next/link";
import { events, people, questions, topics } from "../../data";
import { ChipCloud, Crumb, Infobox, NotFound, QuizCta, Section, Sources, Toc } from "../../components/article";

export default async function TopicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const topic = topics.find((t) => t.id === id);
  if (!topic) return <NotFound what="Topic" backHref="/topics" backLabel="Topics" />;

  const relatedQuestions = questions.filter((q) => q.topic === topic.id || q.topic === topic.name);
  const allQuestions = [...topic.questions, ...relatedQuestions].filter(
    (q, i, all) => all.findIndex((x) => x.id === q.id) === i
  );

  const personHref = (name: string) => {
    const hit = people.find((p) => p.name.toLowerCase() === name.toLowerCase());
    return hit ? `/people/${hit.id}` : null;
  };
  const eventHref = (ref: string) => {
    const hit = events.find((e) => e.id === ref || e.name.toLowerCase() === ref.toLowerCase());
    return hit ? `/events/${hit.id}` : null;
  };

  return (
    <main className="pb-20 pt-10 text-white">
      <div className="article-wrap">
        <Crumb items={[{ label: "Home", href: "/" }, { label: "Topics", href: "/topics" }, { label: topic.name }]} />

        <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-lime-300">
          {topic.category}
        </p>
        <h1 className="article-title mt-3">{topic.icon ? `${topic.icon} ` : ""}{topic.name}</h1>
        <p className="article-lede mt-5">{topic.description ?? topic.summary}</p>

        <div className="article-grid mt-8">
          <div className="min-w-0 space-y-10">
            <Toc items={[["facts", "Key facts"], ["concepts", "Major concepts"], ["people", "People & events"], ["clues", "Quiz clues"], ["sources", "Sources"], ["questions", "Practice questions"]]} />

            <Section id="facts" title="Key facts">
              <div className="grid gap-3 md:grid-cols-2">
                {topic.keyFacts.map((f) => (
                  <div key={f} className="arena-card p-5 text-[0.95rem] leading-7 text-zinc-300">{f}</div>
                ))}
              </div>
              {topic.importantDates.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {topic.importantDates.map((d) => (
                    <span key={d} className="chip !normal-case !tracking-normal text-zinc-200">📅 {d}</span>
                  ))}
                </div>
              )}
              {topic.places.length > 0 && (
                <div className="mt-5">
                  <p className="mb-2 text-sm font-bold text-zinc-400">Places</p>
                  <ChipCloud items={topic.places} />
                </div>
              )}
            </Section>

            <Section id="concepts" title="Major concepts">
              {topic.majorConcepts.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {topic.majorConcepts.map((c) => (
                    <span key={c} className="chip !normal-case !tracking-normal py-2 text-sm text-zinc-200">🧩 {c}</span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-600">Concepts are being mapped from verified material.</p>
              )}
            </Section>

            <Section id="people" title="People & events">
              {topic.importantPeople.length > 0 && (
                <div className="mb-5">
                  <p className="mb-2 text-sm font-bold text-zinc-400">Important people</p>
                  <ChipCloud items={topic.importantPeople} hrefOf={personHref} />
                </div>
              )}
              {topic.importantEvents.length > 0 && (
                <div className="mb-5">
                  <p className="mb-2 text-sm font-bold text-zinc-400">Important events</p>
                  <div className="flex flex-wrap gap-2">
                    {topic.importantEvents.map((e) => {
                      const href = eventHref(e);
                      return href ? (
                        <Link key={e} href={href} className="chip !normal-case !tracking-normal border-cyan-300/30 text-cyan-200">{e}</Link>
                      ) : (
                        <span key={e} className="chip !normal-case !tracking-normal text-zinc-400">{e}</span>
                      );
                    })}
                  </div>
                </div>
              )}
              {topic.relatedTopics.length > 0 && (
                <div>
                  <p className="mb-2 text-sm font-bold text-zinc-400">Related topics</p>
                  <div className="flex flex-wrap gap-2">
                    {topic.relatedTopics.map((t) => {
                      const hit = topics.find((x) => x.id === t || x.name.toLowerCase() === t.toLowerCase());
                      return hit ? (
                        <Link key={hit.id} href={`/topics/${hit.id}`} className="chip !normal-case !tracking-normal text-zinc-200 transition hover:border-lime-300/60 hover:text-lime-300">{hit.name}</Link>
                      ) : (
                        <span key={t} className="chip !normal-case !tracking-normal text-zinc-400">{t}</span>
                      );
                    })}
                  </div>
                </div>
              )}
            </Section>

            <Section id="clues" title="Quiz clues">
              {topic.quizClues.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {topic.quizClues.map((c) => (
                    <span key={c} className="chip !normal-case !tracking-normal py-2 text-sm text-zinc-200">💡 {c}</span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-600">Clues are being written from verified facts.</p>
              )}
            </Section>

            <Section id="sources" title="Sources">
              <Sources resources={topic.resources} />
            </Section>

            <Section id="questions" title={`Practice questions (${allQuestions.length})`}>
              <div className="space-y-3">
                {allQuestions.map((q) => (
                  <div key={q.id} className="arena-card p-5">
                    <p className="font-bold leading-7">{q.question}</p>
                    <p className="mt-2 text-sm">Answer: <span className="font-bold text-lime-300">{q.answer}</span></p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">{q.difficulty} · {q.type} · {q.source || "source missing"}</p>
                  </div>
                ))}
                {allQuestions.length === 0 && <p className="text-sm text-zinc-600">Questions from verified facts are on the way.</p>}
              </div>
            </Section>

            <QuizCta href="/questions" />
          </div>

          <div className="space-y-4 lg:sticky lg:top-24">
            <Infobox
              title={topic.name}
              rows={[
                ["Category", topic.category],
                ["Key people", topic.importantPeople.slice(0, 4).join(", ")],
                ["Key events", topic.importantEvents.slice(0, 3).join(", ")],
              ]}
            />
            <div className="arena-card p-5 text-sm leading-7 text-zinc-400">
              🛡️ Verified where sourced. Anything unconfirmed is left blank — never invented.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
