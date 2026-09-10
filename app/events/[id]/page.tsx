import Link from "next/link";
import { events, people, questions, topics } from "../../data";
import { ChipCloud, Crumb, Infobox, NotFound, QuizCta, Section, Sources, Toc } from "../../components/article";

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) return <NotFound what="Event" backHref="/events" backLabel="Events" />;

  const relatedQuestions = questions.filter((q) => q.relatedEvent === event.id);
  const allQuestions = [...event.questions, ...relatedQuestions].filter(
    (q, i, all) => all.findIndex((x) => x.id === q.id) === i
  );

  const toc: [string, string][] = [
    ["story", "The story"],
    ["facts", "Key facts"],
    ["timeline", "Timeline"],
    ["impact", "Impact"],
    ["trail", "Follow the trail"],
    ["sources", "Sources"],
    ["questions", "Practice questions"],
  ];

  return (
    <main className="pb-20 pt-10 text-white">
      <div className="article-wrap">
        <Crumb items={[{ label: "Home", href: "/" }, { label: "Events", href: "/events" }, { label: event.name }]} />

        <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">
          {event.category} · {event.date} · {event.location}
        </p>
        <h1 className="article-title mt-3">{event.name}</h1>
        <p className="article-lede mt-5">{event.summary}</p>

        <div className="article-grid mt-8">
          <div className="min-w-0 space-y-10">
            <Toc items={toc} />

            <Section id="story" title="The story">
              <div className="arena-card p-6">
                <p className="leading-8 text-zinc-300">{event.description}</p>
              </div>
              {event.causes.length > 0 && (
                <>
                  <p className="mb-3 mt-6 text-sm font-bold uppercase tracking-[0.2em] text-zinc-500">Causes & background</p>
                  <div className="grid gap-3 md:grid-cols-2">
                    {event.causes.map((c) => (
                      <div key={c} className="arena-card p-5 text-[0.95rem] leading-7 text-zinc-300">{c}</div>
                    ))}
                  </div>
                </>
              )}
              {event.participants.length > 0 && (
                <div className="mt-6">
                  <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-zinc-500">Key participants</p>
                  <ChipCloud
                    items={event.participants}
                    hrefOf={(name) => {
                      const hit = people.find((p) => p.name.toLowerCase() === name.toLowerCase());
                      return hit ? `/people/${hit.id}` : null;
                    }}
                  />
                </div>
              )}
            </Section>

            <Section id="facts" title="Key facts">
              <div className="grid gap-3 md:grid-cols-2">
                {event.keyFacts.map((f) => (
                  <div key={f} className="arena-card p-5 text-[0.95rem] leading-7 text-zinc-300">{f}</div>
                ))}
              </div>
              {event.quizClues.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {event.quizClues.map((c) => (
                    <span key={c} className="chip !normal-case !tracking-normal py-2 text-sm text-zinc-200">💡 {c}</span>
                  ))}
                </div>
              )}
            </Section>

            <Section id="timeline" title="Timeline">
              <div className="timeline-rail space-y-3">
                {event.timeline.map((t) => (
                  <div key={`${t.date}-${t.description}`} className="arena-card relative p-5">
                    <span className="timeline-dot" aria-hidden="true" />
                    <p className="text-sm font-bold text-lime-300">{t.date}</p>
                    <p className="mt-1 text-zinc-300">{t.description}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="impact" title="Impact">
              {(event.consequences.length > 0 || event.longTermImpact.length > 0) ? (
                <div className="space-y-3">
                  {[...event.consequences, ...event.longTermImpact].filter((x, i, a) => a.indexOf(x) === i).map((c) => (
                    <div key={c} className="arena-card border-lime-300/20 p-5 text-zinc-300">🌍 {c}</div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-600">Impact notes are being verified for this event.</p>
              )}
              {(event.importantPeople.length > 0 || event.importantPlaces.length > 0) && (
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {event.importantPeople.length > 0 && (
                    <div>
                      <p className="mb-2 text-sm font-bold text-zinc-400">Important people</p>
                      <ChipCloud
                        items={event.importantPeople}
                        hrefOf={(name) => {
                          const hit = people.find((p) => p.name.toLowerCase() === name.toLowerCase());
                          return hit ? `/people/${hit.id}` : null;
                        }}
                      />
                    </div>
                  )}
                  {event.importantPlaces.length > 0 && (
                    <div><p className="mb-2 text-sm font-bold text-zinc-400">Important places</p><ChipCloud items={event.importantPlaces} /></div>
                  )}
                </div>
              )}
            </Section>

            <Section id="trail" title="Follow the trail">
              <div className="flex flex-wrap gap-2">
                {event.relatedEvents.map((eid) => {
                  const e = events.find((x) => x.id === eid);
                  return e ? (
                    <Link key={e.id} href={`/events/${e.id}`} className="chip !normal-case !tracking-normal border-cyan-300/30 text-cyan-200">{e.name}</Link>
                  ) : (
                    <span key={eid} className="chip !normal-case !tracking-normal text-zinc-500">{eid}</span>
                  );
                })}
                {event.relatedTopics.map((t) => {
                  const topic = topics.find((x) => x.id === t || x.name.toLowerCase() === t.toLowerCase());
                  return topic ? (
                    <Link key={topic.id} href={`/topics/${topic.id}`} className="chip !normal-case !tracking-normal text-zinc-200 transition hover:border-lime-300/60 hover:text-lime-300">{topic.name}</Link>
                  ) : (
                    <span key={t} className="chip !normal-case !tracking-normal text-zinc-400">{t}</span>
                  );
                })}
                {event.relatedEvents.length === 0 && event.relatedTopics.length === 0 && (
                  <p className="text-sm text-zinc-600">Links are being mapped.</p>
                )}
              </div>
            </Section>

            <Section id="sources" title="Sources">
              <Sources resources={event.resources} />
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
              title={event.name}
              rows={[
                ["Date", event.date],
                ["Period", event.period],
                ["Location", event.location],
                ["Category", event.category],
                ["Start", event.startDate],
                ["End", event.endDate],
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
