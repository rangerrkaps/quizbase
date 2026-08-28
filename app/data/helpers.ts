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

const questionFor = (name: string, category: string): Question => ({
  question: `Which quiz-relevant figure is associated with ${category.toLowerCase()}?`,
  answer: name,
  difficulty: "Easy",
  category,
  type: "Direct",
  clues: [`The answer is ${name}.`],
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
    achievements: seed.achievements ?? [`Major contributor to ${category.toLowerCase()}.`],
    connections: seed.connections ?? [category, seed.country],
    relatedEvents: seed.relatedEvents ?? [],
    relatedTopics: seed.relatedTopics ?? [category],
    resources: [wikipedia(seed.wikipedia ?? seed.name)],
    questions: [questionFor(seed.name, category)],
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
    const keyFacts = event.keyFacts ?? [`${event.name} is a major ${event.category.toLowerCase()} milestone.`];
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
      question: `What is a key fact about ${event.name}?`,
      answer: keyFacts[0],
      difficulty: "Medium",
      category: event.category,
      topic: relatedTopics[0],
      relatedEvent: event.id,
      type: "Multiple Clues",
      clues: keyFacts.slice(0, 3),
    }],
    };
  });

export const createTopic = (topic: Omit<Topic, "resources" | "questions"> & { wikipedia?: string }): Topic => ({
  ...topic,
  resources: [wikipedia(topic.wikipedia ?? topic.name)],
  questions: [{
    question: `Which field does ${topic.name} represent?`,
    answer: topic.category,
    difficulty: "Easy",
    category: topic.category,
    topic: topic.id,
    type: "Direct",
  }],
});
