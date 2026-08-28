import type { Event, Person, Question, Resource, Topic } from "./types";

type PersonSeed = {
  id: string;
  name: string;
  country: string;
  era: string;
  summary: string;
  aliases?: string[];
  born?: string;
  died?: string;
  clues?: string[];
  achievements?: string[];
  connections?: string[];
  relatedEvents?: string[];
  relatedTopics?: string[];
  wikipedia?: string;
};

export const wikipedia = (title: string): Resource => ({
  title: "Wikipedia",
  type: "Reference",
  url: `https://en.wikipedia.org/wiki/${title.replace(/ /g, "_")}`,
});

const questionFor = (id: string, name: string, category: string): Question => ({
  id: `q-${id}`,
  question: `Which quiz-relevant figure is associated with ${category.toLowerCase()}?`,
  answer: name,
  difficulty: "Easy",
  category,
  type: "Direct",
  clues: [`The answer is ${name}.`],
  source: "Wikipedia",
});

export const createPeople = (category: string, seeds: PersonSeed[]): Person[] =>
  seeds.map((seed) => ({
    id: seed.id,
    name: seed.name,
    aliases: seed.aliases ?? [],
    category,
    country: seed.country,
    era: seed.era,
    born: seed.born ?? "Unknown",
    died: seed.died ?? "Living",
    summary: seed.summary,
    quizClues: seed.clues ?? [seed.name, category, seed.country],
    achievements: seed.achievements ?? [`A major figure in ${category.toLowerCase()}`, `Remembered through quiz-relevant work and influence`, `Connected to ${seed.country}`],
    connections: seed.connections ?? [category, seed.country, seed.era],
    relatedEvents: seed.relatedEvents ?? [],
    relatedTopics: seed.relatedTopics ?? [category],
    resources: [wikipedia(seed.wikipedia ?? seed.name)],
    questions: [questionFor(seed.id, seed.name, category)],
  }));

type EventSeed = {
  id: string;
  name: string;
  category: string;
  date: string;
  location: string;
  summary: string;
  keyFacts?: string[];
  importantPeople?: string[];
  relatedTopics?: string[];
  wikipedia?: string;
  consequences?: string[];
};

export const createEvents = (seeds: EventSeed[]): Event[] =>
  seeds.map((event) => {
    const keyFacts = event.keyFacts ?? [
      `${event.name} is a major ${event.category.toLowerCase()} milestone.`,
      `It is associated with ${event.date}.`,
      `Its principal setting was ${event.location}.`,
      "Its effects continued beyond the immediate event.",
    ];
    const importantPeople = event.importantPeople ?? [];
    const relatedTopics = event.relatedTopics ?? [event.category];

    return {
      ...event,
      keyFacts,
      importantPeople,
      relatedTopics,
      consequences: event.consequences ?? [],
      resources: [wikipedia(event.wikipedia ?? event.name)],
    questions: [{
      id: `q-${event.id}`,
      question: `What is a key fact about ${event.name}?`,
      answer: keyFacts[0],
      difficulty: "Medium",
      category: event.category,
      topic: relatedTopics[0],
      relatedEvent: event.id,
      type: "Multiple Clues",
      clues: keyFacts.slice(0, 3),
      source: "Wikipedia",
    }],
    };
  });

export const createTopic = (topic: Omit<Topic, "resources" | "questions"> & { wikipedia?: string }): Topic => ({
  ...topic,
  resources: [wikipedia(topic.wikipedia ?? topic.name)],
  questions: [{
    id: `q-${topic.id}`,
    question: `Which field does ${topic.name} represent?`,
    answer: topic.category,
    difficulty: "Easy",
    category: topic.category,
    topic: topic.id,
    type: "Direct",
    source: "Wikipedia",
  }],
});

export const uniqueById = <T extends { id: string }>(items: T[], key: (item: T) => string = (item) => item.id): T[] =>
  Array.from(items.reduce((map, item) => map.has(key(item)) ? map : map.set(key(item), item), new Map<string, T>()).values());

export const createTopics = (category: string, rows: Array<[string, string, string, string[]]>): Topic[] =>
  rows.map(([id, name, summary, relatedTopics]) => createTopic({
    id,
    name,
    category,
    summary,
    keyFacts: [`${name} is a useful ${category.toLowerCase()} reference point.`, `It connects with ${relatedTopics[0] ?? category}.`],
    importantPeople: [],
    importantEvents: [],
    relatedTopics,
  }));
