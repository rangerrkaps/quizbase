export type Resource = {
  title: string;
  type: string;
  url: string;
};

export type Question = {
  id: string;
  question: string;
  answer: string;
  difficulty: string;
  category?: string;
  topic?: string;
  relatedPerson?: string;
  relatedEvent?: string;
  type?: string;
  clues?: string[];
  source: string;
};

export type Person = {
  id: string;
  name: string;
  aliases: string[];
  category: string;
  country: string;
  era: string;
  born: string;
  died: string;
  summary: string;
  biography?: string;
  keyFacts?: string[];
  occupation?: string;
  birthPlace?: string;
  deathPlace?: string;
  nationality?: string;
  knownFor: string[];
  works: string[];
  inventions: string[];
  organizations: string[];
  places: string[];
  tags: string[];
  notableQuotes: string[];
  timeline: { date: string; description: string }[];
  quizClues: string[];
  achievements: string[];
  connections: string[];
  relatedEvents: string[];
  relatedTopics: string[];
  resources: Resource[];
  questions: Question[];
};

export type Event = {
  id: string;
  name: string;
  category: string;
  date: string;
  startDate: string;
  endDate: string;
  period: string;
  location: string;
  participants: string[];
  causes: string[];
  description: string;
  summary: string;
  keyFacts: string[];
  importantPeople: string[];
  relatedTopics: string[];
  consequences: string[];
  longTermImpact: string[];
  importantPlaces: string[];
  relatedEvents: string[];
  timeline: { date: string; description: string }[];
  quizClues: string[];
  resources: Resource[];
  questions: Question[];
};

export type Topic = {
  id: string;
  name: string;
  category: string;
  summary: string;
  majorConcepts: string[];
  importantDates: string[];
  places: string[];
  quizClues: string[];
  keyFacts: string[];
  importantPeople: string[];
  importantEvents: string[];
  relatedTopics: string[];
  resources: Resource[];
  questions: Question[];
  icon?: string;
  description?: string;
};

export type KnowledgeItem = Person | Event | Topic;
