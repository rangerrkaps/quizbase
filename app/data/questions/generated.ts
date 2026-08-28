import type { Event, Person, Question, Topic } from "../types";
import type { CatalogEntry } from "../catalog";
import type { CinemaEntry } from "../cinema/films";
import type { TechnologyEntry } from "../technology/computing";

type SourceRecord = { resources: { title: string }[] };

const difficulties = ["Easy", "Medium", "Medium", "Hard"] as const;
const types = ["Direct", "Identify X", "Who Am I", "What Am I", "Connect", "Chronology", "Odd One Out", "Multiple Clues", "Linked", "Buzzer", "Conceptual", "Picture-ready", "Audio-ready"] as const;

const metadata = (index: number) => ({ difficulty: difficulties[index % difficulties.length], type: types[index % types.length] });
const source = (record: SourceRecord) => record.resources[0]?.title ?? "Wikipedia";

const personQuestions = (person: Person, index: number): Question[] => {
  const firstClue = person.quizClues[0] ?? person.name;
  const secondClue = person.quizClues[1] ?? person.category;
  const connection = person.connections[0] ?? person.country;
  const details = metadata(index);
  const relatedEvent = person.relatedEvents[0] ?? "";

  return [
    { id: `generated-person-clue-${person.id}`, question: `Which ${person.category.toLowerCase()} figure is associated with ${firstClue}?`, answer: person.name, ...details, category: person.category, topic: person.relatedTopics[0] ?? person.category, clues: [firstClue, secondClue, person.country], source: source(person), relatedPerson: person.id, relatedEvent },
    { id: `generated-person-connection-${person.id}`, question: `Which person connects ${connection} with ${person.country} and ${secondClue}?`, answer: person.name, ...metadata(index + 1), category: person.category, topic: person.relatedTopics[0] ?? person.category, clues: person.quizClues.slice(0, 5), source: source(person), relatedPerson: person.id, relatedEvent },
  ];
};

const eventQuestion = (event: Event, index: number, people: Person[]): Question => {
  const person = people.find((candidate) => event.importantPeople.includes(candidate.name));
  const details = metadata(index);
  return { id: `generated-event-${event.id}`, question: `Which event is associated with ${event.location}, ${event.date}, and the clue "${event.keyFacts[0]}"?`, answer: event.name, ...details, category: event.category, topic: event.relatedTopics[0] ?? event.category, clues: event.quizClues.slice(0, 5), source: source(event), relatedPerson: person?.id ?? "", relatedEvent: event.id };
};

const topicQuestion = (topic: Topic, index: number): Question => {
  const details = metadata(index);
  return { id: `generated-topic-${topic.id}`, question: `Which topic brings together ${topic.majorConcepts.slice(0, 2).join(" and ") || topic.name}?`, answer: topic.name, ...details, category: topic.category, topic: topic.id, clues: topic.quizClues.slice(0, 5), source: source(topic), relatedPerson: topic.importantPeople[0] ?? "", relatedEvent: topic.importantEvents[0] ?? "" };
};

const catalogQuestion = (record: CatalogEntry | TechnologyEntry | CinemaEntry, index: number, kind: string): Question => {
  const details = metadata(index);
  const clues = record.quizClues.slice(0, 5);
  const relatedEvents = "relatedEvents" in record ? record.relatedEvents : [];
  return { id: `generated-${kind}-${record.id}`, question: `What is the quiz connection between ${record.name} and ${clues[1] ?? record.category}?`, answer: record.name, ...details, category: record.category, topic: record.name, clues, source: source(record), relatedPerson: "", relatedEvent: relatedEvents?.[0] ?? "" };
};

export const createGeneratedQuestions = (data: { people: Person[]; events: Event[]; topics: Topic[]; sports: CatalogEntry[]; technology: TechnologyEntry[]; cinema: CinemaEntry[] }): Question[] => {
  const generated: Question[] = [];
  data.people.forEach((person, index) => generated.push(...personQuestions(person, index)));
  data.events.forEach((event, index) => generated.push(eventQuestion(event, index + generated.length, data.people)));
  data.topics.forEach((topic, index) => generated.push(topicQuestion(topic, index + generated.length)));
  data.sports.forEach((sport, index) => generated.push(catalogQuestion(sport, index + generated.length, "sport")));
  data.technology.forEach((item, index) => generated.push(catalogQuestion(item, index + generated.length, "technology")));
  data.cinema.forEach((item, index) => generated.push(catalogQuestion(item, index + generated.length, "cinema")));
  return generated;
};
