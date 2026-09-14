import { cinema, people, questions } from "../../data";
import { ChipCloud, Crumb, Infobox, NotFound, QuizCta, Section, Sources, Toc } from "../../components/article";

export default async function CinemaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entry = cinema.find((c) => c.id === id);
  if (!entry) return <NotFound what="Cinema entry" backHref="/cinema" backLabel="Cinema" />;

  const relatedQuestions = questions.filter((q) => q.topic === entry.name);
  const allQuestions = [...entry.questions.map((q) => ({ ...q, category: entry.category, topic: entry.name, clues: [] as string[], relatedPerson: "", relatedEvent: "" })), ...relatedQuestions].filter(
    (q, i, all) => all.findIndex((x) => x.id === q.id) === i
  );

  const personHref = (name: string) => {
    const hit = people.find((p) => p.name.toLowerCase() === name.toLowerCase());
    return hit ? `/people/${hit.id}` : null;
  };
  const filmHref = (name: string) => {
    const hit = cinema.find((c) => c.name.toLowerCase() === name.toLowerCase());
    return hit ? `/cinema/${hit.id}` : null;
  };

  return (
    <main className="pb-20 pt-10 text-white">
      <div className="article-wrap">
        <Crumb items={[{ label: "Home", href: "/" }, { label: "Cinema", href: "/cinema" }, { label: entry.name }]} />

        <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-orange-300">
          {entry.category} · {entry.region} · {entry.period}
        </p>
        <h1 className="article-title mt-3">{entry.name}</h1>
        <p className="article-lede mt-5">{entry.summary}</p>

        <div className="article-grid mt-8">
          <div className="min-w-0 space-y-10">
            <Toc items={[["story", "The story"], ["craft", "Craft & screen language"], ["facts", "Key facts"], ["trail", "Follow the trail"], ["sources", "Sources"], ["questions", "Practice questions"]]} />

            <Section id="story" title="The story">
              <div className="arena-card p-6">
                <p className="leading-8 text-zinc-300">{entry.plotSummary}</p>
              </div>
              <div className="arena-card mt-4 border-lime-300/20 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Why it matters</p>
                <p className="mt-2 leading-8 text-zinc-300">{entry.historicalSignificance}</p>
              </div>
              {(entry.director.length > 0 || entry.cast.length > 0) && (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {entry.director.length > 0 && (
                    <div><p className="mb-2 text-sm font-bold text-zinc-400">Directors</p><ChipCloud items={entry.director} hrefOf={personHref} /></div>
                  )}
                  {entry.cast.length > 0 && (
                    <div><p className="mb-2 text-sm font-bold text-zinc-400">Cast</p><ChipCloud items={entry.cast} hrefOf={personHref} /></div>
                  )}
                </div>
              )}
              {(entry.writer.length > 0 || entry.cinematographer.length > 0 || entry.studio.length > 0) && (
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  {entry.writer.length > 0 && <div><p className="mb-2 text-sm font-bold text-zinc-400">Writers</p><ChipCloud items={entry.writer} hrefOf={personHref} /></div>}
                  {entry.cinematographer.length > 0 && <div><p className="mb-2 text-sm font-bold text-zinc-400">Cinematography</p><ChipCloud items={entry.cinematographer} /></div>}
                  {entry.studio.length > 0 && <div><p className="mb-2 text-sm font-bold text-zinc-400">Studios</p><ChipCloud items={entry.studio} /></div>}
                </div>
              )}
            </Section>

            <Section id="craft" title="Craft & screen language">
              {(entry.genre.length > 0 || entry.filmMovement.length > 0 || entry.terminology.length > 0) && (
                <div className="flex flex-wrap gap-2">
                  {[...entry.genre, ...entry.filmMovement, ...entry.terminology].filter((x, i, a) => a.indexOf(x) === i).map((t) => (
                    <span key={t} className="chip !normal-case !tracking-normal py-2 text-sm text-zinc-200">🎬 {t}</span>
                  ))}
                </div>
              )}
              {entry.language.length > 0 && (
                <div className="mt-4"><p className="mb-2 text-sm font-bold text-zinc-400">Languages</p><ChipCloud items={entry.language} /></div>
              )}
              {(entry.awards.length > 0 || entry.technicalInnovations.length > 0) && (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {entry.awards.length > 0 && <div><p className="mb-2 text-sm font-bold text-zinc-400">Awards</p><ChipCloud items={entry.awards} /></div>}
                  {entry.technicalInnovations.length > 0 && <div><p className="mb-2 text-sm font-bold text-zinc-400">Innovations</p><ChipCloud items={entry.technicalInnovations} /></div>}
                </div>
              )}
            </Section>

            <Section id="facts" title="Key facts">
              <div className="grid gap-3 md:grid-cols-2">
                {entry.keyFacts.map((f) => (
                  <div key={f} className="arena-card p-5 text-[0.95rem] leading-7 text-zinc-300">{f}</div>
                ))}
              </div>
              {entry.quizClues.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {entry.quizClues.map((c) => (
                    <span key={c} className="chip !normal-case !tracking-normal py-2 text-sm text-zinc-200">💡 {c}</span>
                  ))}
                </div>
              )}
            </Section>

            <Section id="trail" title="Follow the trail">
              {(entry.relatedFilms.length > 0 || entry.importantFilms.length > 0) && (
                <div className="mb-5">
                  <p className="mb-2 text-sm font-bold text-zinc-400">Related films</p>
                  <ChipCloud items={[...entry.relatedFilms, ...entry.importantFilms].filter((x, i, a) => a.indexOf(x) === i)} hrefOf={filmHref} />
                </div>
              )}
              {(entry.relatedPeople.length > 0 || entry.importantPeople.length > 0) && (
                <div className="mb-5">
                  <p className="mb-2 text-sm font-bold text-zinc-400">People</p>
                  <ChipCloud items={[...entry.relatedPeople, ...entry.importantPeople].filter((x, i, a) => a.indexOf(x) === i)} hrefOf={personHref} />
                </div>
              )}
              {entry.organizations.length > 0 && (
                <div><p className="mb-2 text-sm font-bold text-zinc-400">Organizations</p><ChipCloud items={entry.organizations} /></div>
              )}
            </Section>

            <Section id="sources" title="Sources">
              <Sources resources={entry.resources} />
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
              title={entry.name}
              rows={[
                ["Category", entry.category],
                ["Region", entry.region],
                ["Period", entry.period],
                ["Country", entry.country],
                ["Movement", entry.filmMovement.slice(0, 3).join(", ")],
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
