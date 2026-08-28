import { cinema, events, people, questions, sports, technology, topics } from "./index";

export type DataAudit = {
  records: number;
  duplicateIds: string[];
  brokenRelationships: string[];
  missingSources: string[];
  missingWikipedia: string[];
  missingAuthoritativeSources: string[];
  malformedUrls: string[];
  missingFields: string[];
  suspiciousDefaults: string[];
  duplicateFacts: string[];
  weakQuizClues: string[];
  manualReview: string[];
  peopleQuality: PeopleQuality[];
};

export type PeopleQuality = {
  id: string;
  score: number;
  classification: "VERIFIED" | "NEEDS_REVIEW" | "INSUFFICIENT_DATA";
  reasons: string[];
};

const authoritativeNames = ["Britannica", "NASA", "Nobel", "UNESCO", "United Nations", "Olympics", "FIFA", "ICC", "CERN", "Archives", "Museum", "University", "Official"];

const checkResources = (collection: { id: string; resources?: { title?: string; url?: string }[] }[], missingSources: string[], missingWikipedia: string[], missingAuthoritativeSources: string[], malformedUrls: string[]) => {
  collection.forEach((record) => {
    if (!record.resources?.length) missingSources.push(record.id);
    if (!record.resources?.some((resource) => resource.title?.toLowerCase() === "wikipedia")) missingWikipedia.push(record.id);
    if (!record.resources?.some((resource) => authoritativeNames.some((name) => resource.title?.includes(name)))) missingAuthoritativeSources.push(record.id);
    record.resources?.forEach((resource) => {
      try {
        new URL(resource.url ?? "");
      } catch {
        malformedUrls.push(record.id);
      }
    });
  });
};

const hasDisplayValue = (record: { name?: string; question?: string }): boolean => Boolean(record.name || record.question);

export const auditData = (): DataAudit => {
  const duplicateIds: string[] = [];
  const brokenRelationships: string[] = [];
  const missingSources: string[] = [];
  const missingWikipedia: string[] = [];
  const missingAuthoritativeSources: string[] = [];
  const malformedUrls: string[] = [];
  const missingFields: string[] = [];
  const suspiciousDefaults: string[] = [];
  const duplicateFacts: string[] = [];
  const weakQuizClues: string[] = [];
  const manualReview: string[] = [];
  const peopleQuality: PeopleQuality[] = [];
  const personIds = new Set(people.map((person) => person.id));
  const eventIds = new Set(events.map((event) => event.id));
  const allCollections = [people, events, topics, sports, technology, cinema, questions];

  const globalIds = new Set<string>();
  allCollections.forEach((collection) => {
    const seen = new Set<string>();
    collection.forEach((record) => {
      if (seen.has(record.id)) duplicateIds.push(record.id);
      if (globalIds.has(record.id)) duplicateIds.push(record.id);
      globalIds.add(record.id);
      seen.add(record.id);
      if (!hasDisplayValue(record)) missingFields.push(record.id);
      const values = Object.values(record).flatMap((value) => Array.isArray(value) ? value : [value]).filter((value): value is string => typeof value === "string");
      const normalized = values.map((value) => value.toLowerCase().trim());
      if (new Set(normalized).size !== normalized.length) duplicateFacts.push(record.id);
      if (values.some((value) => value.includes("A major figure in") || value.includes("useful ") || value === "Not recorded")) suspiciousDefaults.push(record.id);
      if ("quizClues" in record && (!record.quizClues || record.quizClues.length < 5)) weakQuizClues.push(record.id);
      if ("summary" in record && !record.summary.trim()) missingFields.push(record.id);
    });
  });
  people.forEach((person) => person.relatedEvents.forEach((id) => { if (!eventIds.has(id)) brokenRelationships.push(`person:${person.id}->event:${id}`); }));
  people.forEach((person) => {
    const resources = person.resources ?? [];
    const facts = person.keyFacts ?? [];
    const clues = person.quizClues ?? [];
    const connections = person.connections ?? [];
    const timeline = person.timeline ?? [];
    const reasons: string[] = [];
    let score = 0;
    if (person.name && person.country && person.era && person.born !== "Not recorded" && person.died !== "Not recorded") score += 2; else reasons.push("identity or life dates incomplete");
    if (resources.some((resource) => resource.title.toLowerCase() === "wikipedia")) score += 1; else reasons.push("missing Wikipedia source");
    if (resources.some((resource) => authoritativeNames.some((name) => resource.title.includes(name)))) score += 2; else reasons.push("no authoritative source");
    if (facts.length >= 5) score += 2; else reasons.push(`only ${facts.length} verified key facts`);
    if (clues.length >= 5) score += 1; else reasons.push(`only ${clues.length} useful quiz clues`);
    if (connections.length >= 3) score += 1; else reasons.push("fewer than 3 meaningful connections");
    if (timeline.length > 0) score += 1; else reasons.push("timeline absent");
    const classification = score >= 9 && reasons.length === 0 ? "VERIFIED" : score >= 5 ? "NEEDS_REVIEW" : "INSUFFICIENT_DATA";
    peopleQuality.push({ id: person.id, score, classification, reasons });
  });
  events.forEach((event) => event.relatedEvents.forEach((id) => { if (!eventIds.has(id)) brokenRelationships.push(`event:${event.id}->event:${id}`); }));
  topics.forEach((topic) => topic.importantEvents.forEach((id) => { if (!eventIds.has(id) && !events.some((event) => event.name === id)) brokenRelationships.push(`topic:${topic.id}->event:${id}`); }));
  questions.forEach((question) => {
    if (question.relatedPerson && !personIds.has(question.relatedPerson)) brokenRelationships.push(`question:${question.id}->person:${question.relatedPerson}`);
    if (question.relatedEvent && !eventIds.has(question.relatedEvent)) brokenRelationships.push(`question:${question.id}->event:${question.relatedEvent}`);
  });
  checkResources(people, missingSources, missingWikipedia, missingAuthoritativeSources, malformedUrls);
  checkResources(events, missingSources, missingWikipedia, missingAuthoritativeSources, malformedUrls);
  checkResources(topics, missingSources, missingWikipedia, missingAuthoritativeSources, malformedUrls);
  checkResources(sports, missingSources, missingWikipedia, missingAuthoritativeSources, malformedUrls);
  checkResources(technology, missingSources, missingWikipedia, missingAuthoritativeSources, malformedUrls);
  checkResources(cinema, missingSources, missingWikipedia, missingAuthoritativeSources, malformedUrls);
  const reviewIds = new Set([...suspiciousDefaults, ...missingWikipedia, ...missingAuthoritativeSources, ...weakQuizClues, ...brokenRelationships]);
  reviewIds.forEach((id) => manualReview.push(id));
  return { records: allCollections.reduce((total, collection) => total + collection.length, 0), duplicateIds: [...new Set(duplicateIds)], brokenRelationships, missingSources, missingWikipedia, missingAuthoritativeSources, malformedUrls, missingFields: [...new Set(missingFields)], suspiciousDefaults: [...new Set(suspiciousDefaults)], duplicateFacts: [...new Set(duplicateFacts)], weakQuizClues: [...new Set(weakQuizClues)], manualReview, peopleQuality };
};
