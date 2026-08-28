import Link from "next/link";
import { events, people, questions, topics } from "../../data";

export default async function TopicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const topic = topics.find((item) => item.id === id);

  if (!topic) return <main className="min-h-screen bg-[#09090b] p-10 text-white"><h1 className="text-3xl font-bold">Topic not found</h1><Link href="/topics" className="mt-6 inline-block text-blue-400">Back to Topics</Link></main>;

  const relatedQuestions = questions.filter((question) => question.topic === topic.id || question.topic?.toLowerCase() === topic.name.toLowerCase());

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <section className="mx-auto max-w-5xl px-6 pb-12 pt-20">
        <p className="text-sm uppercase tracking-[0.3em] text-blue-400">{topic.category}</p>
        <h1 className="mt-5 text-5xl font-bold tracking-tight md:text-6xl">{topic.name}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">{topic.summary}</p>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Key Facts</h2>
        <div className="mt-6 space-y-3">{topic.keyFacts.map((fact) => <div key={fact} className="rounded-xl border border-white/10 bg-white/[0.025] p-5 text-zinc-400">{fact}</div>)}</div>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Major Concepts, Dates and Places</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {[["Concepts", topic.majorConcepts], ["Important dates", topic.importantDates], ["Places", topic.places]].map(([label, items]) => <div key={label as string} className="rounded-xl border border-white/10 bg-white/[0.025] p-5"><p className="mb-3 text-sm font-semibold text-zinc-300">{label as string}</p>{(items as string[]).length ? (items as string[]).map((item) => <p key={item} className="mb-2 text-sm text-zinc-400">{item}</p>) : <p className="text-sm text-zinc-600">Not separately listed</p>}</div>)}
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Important People</h2>
        <div className="mt-6 flex flex-wrap gap-3">{topic.importantPeople.map((name) => { const person = people.find((item) => item.name === name); return person ? <Link key={person.id} href={`/people/${person.id}`} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition hover:border-blue-400/50 hover:text-blue-400">{person.name}</Link> : <span key={name} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">{name}</span>; })}</div>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Important Events</h2>
        <div className="mt-6 flex flex-wrap gap-3">{topic.importantEvents.map((eventName) => { const event = events.find((item) => item.id === eventName || item.name.toLowerCase() === eventName.toLowerCase()); return event ? <Link key={event.id} href={`/events/${event.id}`} className="rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">{event.name}</Link> : <span key={eventName} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">{eventName}</span>; })}</div>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Related Topics</h2>
        <div className="mt-6 flex flex-wrap gap-3">{topic.relatedTopics.map((related) => { const target = topics.find((item) => item.id === related || item.name.toLowerCase() === related.toLowerCase()); return target ? <Link key={target.id} href={`/topics/${target.id}`} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 hover:border-blue-400/50">{target.name}</Link> : <span key={related} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">{related}</span>; })}</div>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-3xl font-bold">Quiz Clues and Questions</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">{topic.quizClues.map((clue) => <div key={clue} className="rounded-xl border border-white/10 bg-white/[0.025] p-5 text-zinc-400">{clue}</div>)}{[...topic.questions, ...relatedQuestions].filter((question, index, all) => all.findIndex((item) => item.id === question.id) === index).map((question) => <div key={question.id} className="rounded-xl border border-blue-400/20 bg-blue-400/5 p-5"><p>{question.question}</p><p className="mt-2 text-sm text-blue-400">Answer: {question.answer}</p><p className="mt-1 text-xs text-zinc-500">{question.type} · {question.difficulty} · {question.source}</p></div>)}</div>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="text-3xl font-bold">Resources</h2>
        <div className="mt-6 space-y-3">{topic.resources.map((resource) => <a key={resource.url} href={resource.url} target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/10 bg-white/[0.025] p-5 hover:border-blue-400/50"><p className="font-semibold">{resource.title}</p><p className="mt-1 text-sm text-zinc-500">{resource.type}</p></a>)}</div>
      </section>
    </main>
  );
}
