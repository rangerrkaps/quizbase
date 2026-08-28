import type { Event, Person, Question, Resource, Topic } from "./types";

type PersonSeed = {
  id: string;
  name: string;
  country: string;
  era: string;
  summary: string;
  occupation?: string;
  birthPlace?: string;
  deathPlace?: string;
  nationality?: string;
  knownFor?: string[];
  works?: string[];
  inventions?: string[];
  organizations?: string[];
  places?: string[];
  tags?: string[];
  notableQuotes?: string[];
  timeline?: { date: string; description: string }[];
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
    occupation: seed.occupation ?? category,
    birthPlace: seed.birthPlace ?? seed.country,
    deathPlace: seed.deathPlace ?? "Unknown",
    nationality: seed.nationality ?? seed.country,
    knownFor: seed.knownFor ?? seed.connections ?? [seed.name],
    works: seed.works ?? [],
    inventions: seed.inventions ?? [],
    organizations: seed.organizations ?? [],
    places: seed.places ?? [seed.country],
    tags: seed.tags ?? [category, seed.era],
    notableQuotes: seed.notableQuotes ?? [],
    timeline: seed.timeline ?? [{ date: seed.era, description: seed.summary }],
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
  startDate?: string;
  endDate?: string;
  period?: string;
  location: string;
  participants?: string[];
  causes?: string[];
  description?: string;
  summary: string;
  keyFacts?: string[];
  importantPeople?: string[];
  relatedTopics?: string[];
  wikipedia?: string;
  consequences?: string[];
  longTermImpact?: string[];
  importantPlaces?: string[];
  relatedEvents?: string[];
  timeline?: { date: string; description: string }[];
  quizClues?: string[];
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
      startDate: event.startDate ?? event.date,
      endDate: event.endDate ?? event.date,
      period: event.period ?? event.category,
      importantPeople,
      participants: event.participants ?? importantPeople,
      causes: event.causes ?? [`Developments associated with ${event.category.toLowerCase()}.`],
      description: event.description ?? event.summary,
      relatedTopics,
      consequences: event.consequences ?? [],
      longTermImpact: event.longTermImpact ?? event.consequences ?? [],
      importantPlaces: event.importantPlaces ?? [event.location],
      relatedEvents: event.relatedEvents ?? [],
      timeline: event.timeline ?? [{ date: event.date, description: event.summary }],
      quizClues: event.quizClues ?? keyFacts.slice(0, 5),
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

export const createTopic = (topic: Omit<Topic, "resources" | "questions" | "majorConcepts" | "importantDates" | "places" | "quizClues"> & Partial<Pick<Topic, "majorConcepts" | "importantDates" | "places" | "quizClues">> & { wikipedia?: string }): Topic => ({
  ...topic,
  majorConcepts: topic.majorConcepts ?? [topic.name, topic.category],
  importantDates: topic.importantDates ?? [],
  places: topic.places ?? [],
  quizClues: topic.quizClues ?? topic.keyFacts.slice(0, 5),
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
