import Link from "next/link";
import { people, questions, technology, topics } from "../../data";
import { ChipCloud, Crumb, Infobox, NotFound, QuizCta, Section, Sources, Toc } from "../../components/article";

export default async function TechnologyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = technology.find((t) => t.id === id);
  if (!item) return <NotFound what="Technology" backHref="/technology" backLabel="Technology" />;

  const relatedQuestions = questions.filter((q) => q.topic === item.name);
  const allQuestions = [...item.questions.map((q) => ({ ...q, category: item.category, topic: item.name, clues: [] as string[], relatedPerson: "", relatedEvent: "" })), ...relatedQuestions].filter(
    (q, i, all) => all.findIndex((x) => x.id === q.id) === i
  );

  const personHref = (name: string) => {
    const hit = people.find((p) => p.name.toLowerCase() === name.toLowerCase());
    return hit ? `/people/${hit.id}` : null;
  };

  return (
    <main className="pb-20 pt-10 text-white">
      <div className="article-wrap">
        <Crumb items={[{ label: "Home", href: "/" }, { label: "Technology", href: "/technology" }, { label: item.name }]} />

        <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-pink-300">
          {item.category} · {item.date}
        </p>
        <h1 className="article-title mt-3">{item.name}</h1>
        <p className="article-lede mt-5">{item.summary}</p>

        <div className="article-grid mt-8">
          <div className="min-w-0 space-y-10">
            <Toc items={[["how", "How it works"], ["history", "History"], ["facts", "Key facts"], ["trail", "Follow the trail"], ["sources", "Sources"], ["questions", "Practice questions"]]} />

            <Section id="how" title="How it works">
              <div className="arena-card p-6">
                <p className="leading-8 text-zinc-300">{item.howItWorks}</p>
              </div>
              <div className="arena-card mt-4 border-lime-300/20 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Why it mattered</p>
                <p className="mt-2 leading-8 text-zinc-300">{item.whyItMattered}</p>
              </div>
              <div className="mt-5">
                <p className="mb-2 text-sm font-bold text-zinc-400">Built by</p>
                <ChipCloud items={[...item.inventor, ...item.people].filter((x, i, a) => a.indexOf(x) === i)} hrefOf={personHref} />
              </div>
              {item.organizations.length > 0 && (
                <div className="mt-4">
                  <p className="mb-2 text-sm font-bold text-zinc-400">Organizations</p>
                  <ChipCloud items={item.organizations} />
                </div>
              )}
            </Section>

            <Section id="history" title="History">
              {[...item.historicalDevelopment, ...item.historicalMilestones, ...item.milestones].filter((x, i, a) => a.indexOf(x) === i).length > 0 ? (
                <div className="timeline-rail space-y-3">
                  {[...item.historicalDevelopment, ...item.historicalMilestones, ...item.milestones].filter((x, i, a) => a.indexOf(x) === i).map((m) => (
                    <div key={m} className="arena-card relative p-5">
                      <span className="timeline-dot" aria-hidden="true" />
                      <p className="text-zinc-300">{m}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-600">History is being compiled from verified records.</p>
              )}
            </Section>

            <Section id="facts" title="Key facts">
              <div className="grid gap-3 md:grid-cols-2">
                {item.keyFacts.map((f) => (
                  <div key={f} className="arena-card p-5 text-[0.95rem] leading-7 text-zinc-300">{f}</div>
                ))}
              </div>
              {item.quizClues.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.quizClues.map((c) => (
                    <span key={c} className="chip !normal-case !tracking-normal py-2 text-sm text-zinc-200">💡 {c}</span>
                  ))}
                </div>
              )}
            </Section>

            <Section id="trail" title="Follow the trail">
              {(item.relatedPeople.length > 0 || item.relatedTechnologies.length > 0) && (
                <div className="mb-5">
                  <p className="mb-2 text-sm font-bold text-zinc-400">People & technologies</p>
                  <ChipCloud items={[...item.relatedPeople, ...item.relatedTechnologies].filter((x, i, a) => a.indexOf(x) === i)} hrefOf={personHref} />
                </div>
              )}
              {item.relatedTopics.length > 0 && (
                <div>
                  <p className="mb-2 text-sm font-bold text-zinc-400">Related topics</p>
                  <div className="flex flex-wrap gap-2">
                    {item.relatedTopics.map((t) => {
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
              {item.connections.length > 0 && (
                <div className="mt-5">
                  <p className="mb-2 text-sm font-bold text-zinc-400">Connections</p>
                  <ChipCloud items={item.connections} />
                </div>
              )}
            </Section>

            <Section id="sources" title="Sources">
              <Sources resources={item.resources} />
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

            <QuizCta href="/tech-prep" />
          </div>

          <div className="space-y-4 lg:sticky lg:top-24">
            <Infobox
              title={item.name}
              rows={[
                ["Category", item.category],
                ["Date", item.date],
                ["Origin", item.origin],
                ["Invention", item.invention],
                ["Inventor", item.inventor.slice(0, 3).join(", ")],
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
