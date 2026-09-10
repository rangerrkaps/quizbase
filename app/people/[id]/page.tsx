import Link from "next/link";
import { events, people, questions, topics } from "../../data";
import { ChipCloud, Crumb, Infobox, NotFound, QuizCta, Section, Sources, Toc } from "../../components/article";

export default async function PersonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const person = people.find((p) => p.id === id);
  if (!person) return <NotFound what="Person" backHref="/people" backLabel="People" />;

  const relatedQuestions = questions.filter((q) => q.relatedPerson === person.id);
  const allQuestions = [...person.questions, ...relatedQuestions].filter(
    (q, i, all) => all.findIndex((x) => x.id === q.id) === i
  );

  const toc: [string, string][] = [
    ["facts", "Key facts"],
    ["timeline", "Timeline"],
    ["clues", "Quiz clues"],
    ["works", "Works & inventions"],
    ["trail", "Follow the trail"],
    ["sources", "Sources"],
    ["questions", "Practice questions"],
  ];

  return (
    <main className="pb-20 pt-10 text-white">
      <div className="article-wrap">
        <Crumb items={[{ label: "Home", href: "/" }, { label: "People", href: "/people" }, { label: person.name }]} />

        <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-violet-300">
          {person.category} · {person.country} · {person.era}
        </p>
        <h1 className="article-title mt-3">{person.name}</h1>
        {person.aliases.length > 0 && (
          <p className="mt-2 text-sm text-zinc-500">Also known as: {person.aliases.join(" · ")}</p>
        )}
        <p className="article-lede mt-5">{person.summary}</p>

        <div className="article-grid mt-8">
          <div className="min-w-0 space-y-10">
            <Toc items={toc} />

            {person.biography && (
              <div className="arena-card p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Biography</p>
                <p className="mt-3 leading-8 text-zinc-300">{person.biography}</p>
              </div>
            )}

            <Section id="facts" title="Key facts">
              {person.keyFacts && person.keyFacts.length > 0 ? (
                <div className="grid gap-3 md:grid-cols-2">
                  {person.keyFacts.map((f) => (
                    <div key={f} className="arena-card p-5 text-[0.95rem] leading-7 text-zinc-300">{f}</div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-600">Key facts are being verified for this profile.</p>
              )}
              {person.knownFor.length > 0 && (
                <>
                  <p className="mb-3 mt-6 text-sm font-bold uppercase tracking-[0.2em] text-zinc-500">Known for</p>
                  <ChipCloud items={person.knownFor} />
                </>
              )}
              {person.achievements.length > 0 && (
                <div className="mt-6 space-y-3">
                  {person.achievements.map((a) => (
                    <div key={a} className="arena-card border-lime-300/20 p-5 text-zinc-300">🏅 {a}</div>
                  ))}
                </div>
              )}
            </Section>

            <Section id="timeline" title="Timeline">
              {person.timeline.length > 0 ? (
                <div className="timeline-rail space-y-3">
                  {person.timeline.map((t) => (
                    <div key={`${t.date}-${t.description}`} className="arena-card relative p-5">
                      <span className="timeline-dot" aria-hidden="true" />
                      <p className="text-sm font-bold text-lime-300">{t.date}</p>
                      <p className="mt-1 text-zinc-300">{t.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-600">No verified timeline entries yet.</p>
              )}
            </Section>

            <Section id="clues" title="Quiz clues">
              {person.quizClues.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {person.quizClues.map((c) => (
                    <span key={c} className="chip !normal-case !tracking-normal py-2 text-sm text-zinc-200">💡 {c}</span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-600">Clues are being written from verified facts.</p>
              )}
              {person.notableQuotes.length > 0 && (
                <div className="mt-5 space-y-3">
                  {person.notableQuotes.map((q) => (
                    <blockquote key={q} className="border-l-2 border-violet-400/60 pl-4 italic text-zinc-300">{q}</blockquote>
                  ))}
                </div>
              )}
              {person.tags.length > 0 && <div className="mt-5"><ChipCloud items={person.tags} /></div>}
            </Section>

            <Section id="works" title="Works & inventions">
              <ChipCloud items={[...person.works, ...person.inventions]} />
              {(person.organizations.length > 0 || person.places.length > 0) && (
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {person.organizations.length > 0 && (
                    <div><p className="mb-2 text-sm font-bold text-zinc-400">Organizations</p><ChipCloud items={person.organizations} /></div>
                  )}
                  {person.places.length > 0 && (
                    <div><p className="mb-2 text-sm font-bold text-zinc-400">Places</p><ChipCloud items={person.places} /></div>
                  )}
                </div>
              )}
            </Section>

            <Section id="trail" title="Follow the trail">
              <div className="flex flex-wrap gap-2">
                {person.connections.map((c) => {
                  const hit = people.find((p) => p.name.toLowerCase() === c.toLowerCase());
                  return hit ? (
                    <Link key={c} href={`/people/${hit.id}`} className="chip !normal-case !tracking-normal text-zinc-200 transition hover:border-lime-300/60 hover:text-lime-300">{c}</Link>
                  ) : (
                    <span key={c} className="chip !normal-case !tracking-normal text-zinc-400">{c}</span>
                  );
                })}
                {person.connections.length === 0 && <p className="text-sm text-zinc-600">No connections mapped yet.</p>}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {person.relatedEvents.map((eid) => {
                  const e = events.find((x) => x.id === eid);
                  return e ? (
                    <Link key={e.id} href={`/events/${e.id}`} className="chip !normal-case !tracking-normal border-cyan-300/30 text-cyan-200">{e.name}</Link>
                  ) : (
                    <span key={eid} className="chip !normal-case !tracking-normal text-zinc-500">{eid}</span>
                  );
                })}
                {person.relatedTopics.map((t) => {
                  const topic = topics.find((x) => x.id === t || x.name.toLowerCase() === t.toLowerCase());
                  return topic ? (
                    <Link key={topic.id} href={`/topics/${topic.id}`} className="chip !normal-case !tracking-normal text-zinc-200 transition hover:border-lime-300/60 hover:text-lime-300">{topic.name}</Link>
                  ) : (
                    <span key={t} className="chip !normal-case !tracking-normal text-zinc-400">{t}</span>
                  );
                })}
              </div>
            </Section>

            <Section id="sources" title="Sources">
              <Sources resources={person.resources} />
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
              title={person.name}
              rows={[
                ["Occupation", person.occupation ?? ""],
                ["Nationality", person.nationality ?? ""],
                ["Born", [person.born, person.birthPlace].filter((x) => x && x !== "Not recorded").join(" · ")],
                ["Died", [person.died, person.deathPlace].filter((x) => x && x !== "Not recorded").join(" · ")],
                ["Era", person.era],
                ["Country", person.country],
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
