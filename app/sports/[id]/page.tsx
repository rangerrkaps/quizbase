import Link from "next/link";
import { events, people, questions, sports } from "../../data";
import { ChipCloud, Crumb, Infobox, NotFound, QuizCta, Section, Sources, Toc } from "../../components/article";

export default async function SportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sport = sports.find((s) => s.id === id);
  if (!sport) return <NotFound what="Sport" backHref="/sports" backLabel="Sports" />;

  const relatedQuestions = questions.filter((q) => q.topic === sport.name);
  const allQuestions = [...sport.questions.map((q) => ({ ...q, category: sport.category, topic: sport.name, clues: [] as string[], relatedPerson: "", relatedEvent: "" })), ...relatedQuestions].filter(
    (q, i, all) => all.findIndex((x) => x.id === q.id) === i
  );

  const personHref = (name: string) => {
    const hit = people.find((p) => p.name.toLowerCase() === name.toLowerCase());
    return hit ? `/people/${hit.id}` : null;
  };

  return (
    <main className="pb-20 pt-10 text-white">
      <div className="article-wrap">
        <Crumb items={[{ label: "Home", href: "/" }, { label: "Sports", href: "/sports" }, { label: sport.name }]} />

        <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-amber-300">
          {sport.category} · {sport.origin}
        </p>
        <h1 className="article-title mt-3">{sport.name}</h1>
        <p className="article-lede mt-5">{sport.playingFormat}</p>

        <div className="article-grid mt-8">
          <div className="min-w-0 space-y-10">
            <Toc items={[["play", "How it is played"], ["moments", "Moments & records"], ["people", "Legends & bodies"], ["clues", "Quiz clues"], ["sources", "Sources"], ["questions", "Practice questions"]]} />

            <Section id="play" title="How it is played">
              <div className="arena-card p-6">
                <p className="leading-8 text-zinc-300">{sport.playingFormat}</p>
              </div>
              {sport.basicRules.length > 0 && (
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {sport.basicRules.map((r) => (
                    <div key={r} className="arena-card p-5 text-[0.95rem] leading-7 text-zinc-300">📜 {r}</div>
                  ))}
                </div>
              )}
              {sport.equipment.length > 0 && (
                <div className="mt-5">
                  <p className="mb-2 text-sm font-bold text-zinc-400">Equipment</p>
                  <ChipCloud items={sport.equipment} />
                </div>
              )}
              {sport.importantTerminology.length > 0 && (
                <div className="mt-5">
                  <p className="mb-2 text-sm font-bold text-zinc-400">Terminology to know</p>
                  <div className="flex flex-wrap gap-2">
                    {sport.importantTerminology.map((t) => (
                      <span key={t} className="chip !normal-case !tracking-normal py-2 text-sm text-zinc-200">🧩 {t}</span>
                    ))}
                  </div>
                </div>
              )}
            </Section>

            <Section id="moments" title="Moments & records">
              {[...sport.famousMoments, ...sport.majorHistoricalMoments].filter((x, i, a) => a.indexOf(x) === i).length > 0 ? (
                <div className="space-y-3">
                  {[...sport.famousMoments, ...sport.majorHistoricalMoments].filter((x, i, a) => a.indexOf(x) === i).map((m) => (
                    <div key={m} className="arena-card border-lime-300/20 p-5 text-zinc-300">🏟️ {m}</div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-600">Moments are being compiled from verified records.</p>
              )}
              {(sport.records.length > 0 || sport.importantDates.length > 0) && (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {sport.records.length > 0 && (
                    <div><p className="mb-2 text-sm font-bold text-zinc-400">Records</p><ChipCloud items={sport.records} /></div>
                  )}
                  {sport.importantDates.length > 0 && (
                    <div><p className="mb-2 text-sm font-bold text-zinc-400">Dates</p><ChipCloud items={sport.importantDates} /></div>
                  )}
                </div>
              )}
              {(sport.famousVenues.length > 0 || sport.importantTeams.length > 0 || sport.importantCompetitions.length > 0) && (
                <div className="mt-5 space-y-4">
                  {sport.importantCompetitions.length > 0 && <div><p className="mb-2 text-sm font-bold text-zinc-400">Competitions</p><ChipCloud items={sport.importantCompetitions} /></div>}
                  {sport.famousVenues.length > 0 && <div><p className="mb-2 text-sm font-bold text-zinc-400">Famous venues</p><ChipCloud items={sport.famousVenues} /></div>}
                  {sport.importantTeams.length > 0 && <div><p className="mb-2 text-sm font-bold text-zinc-400">Teams</p><ChipCloud items={sport.importantTeams} /></div>}
                </div>
              )}
            </Section>

            <Section id="people" title="Legends & bodies">
              {(sport.legendaryPlayers.length > 0 || sport.relatedPeople.length > 0) && (
                <div className="mb-5">
                  <p className="mb-2 text-sm font-bold text-zinc-400">Legendary players</p>
                  <ChipCloud items={[...sport.legendaryPlayers, ...sport.relatedPeople].filter((x, i, a) => a.indexOf(x) === i)} hrefOf={personHref} />
                </div>
              )}
              {(sport.governingBodies.length > 0 || sport.importantOrganizations.length > 0) && (
                <div>
                  <p className="mb-2 text-sm font-bold text-zinc-400">Bodies & organizations</p>
                  <ChipCloud items={[...sport.governingBodies, ...sport.importantOrganizations].filter((x, i, a) => a.indexOf(x) === i)} />
                </div>
              )}
              {sport.relatedEvents.length > 0 && (
                <div className="mt-5">
                  <p className="mb-2 text-sm font-bold text-zinc-400">Related</p>
                  <div className="flex flex-wrap gap-2">
                    {sport.relatedEvents.map((e) => {
                      const hit = events.find((x) => x.id === e || x.name.toLowerCase() === e.toLowerCase());
                      return hit ? (
                        <Link key={e} href={`/events/${hit.id}`} className="chip !normal-case !tracking-normal border-cyan-300/30 text-cyan-200">{hit.name}</Link>
                      ) : (
                        <span key={e} className="chip !normal-case !tracking-normal text-zinc-400">{e}</span>
                      );
                    })}
                  </div>
                </div>
              )}
            </Section>

            <Section id="clues" title="Quiz clues">
              {sport.quizClues.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {sport.quizClues.map((c) => (
                    <span key={c} className="chip !normal-case !tracking-normal py-2 text-sm text-zinc-200">💡 {c}</span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-600">Clues are being written from verified facts.</p>
              )}
            </Section>

            <Section id="sources" title="Sources">
              <Sources resources={sport.resources} />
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
              title={sport.name}
              rows={[
                ["Category", sport.category],
                ["Origin", sport.origin],
                ["Format", sport.playingFormat],
                ["Top bodies", sport.governingBodies.slice(0, 3).join(", ")],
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
