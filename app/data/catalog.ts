export type CatalogEntry = {
  id: string;
  name: string;
  category: string;
  origin: string;
  history: string[];
  basicRules: string[];
  rules: string[];
  playingFormat: string;
  equipment: string[];
  importantCompetitions: string[];
  importantOrganizations: string[];
  governingBodies: string[];
  legendaryPlayers: string[];
  importantTerminology: string[];
  majorHistoricalMoments: string[];
  famousMoments: string[];
  famousVenues: string[];
  importantDates: string[];
  importantTeams: string[];
  records: string[];
  relatedPeople: string[];
  relatedEvents: string[];
  questions: { id: string; question: string; answer: string; difficulty: string; type: string; source: string }[];
  quizClues: string[];
  resources: { title: string; type: string; url: string }[];
};

export const wikipediaResource = (title: string) => ({
  title: "Wikipedia",
  type: "Reference",
  url: `https://en.wikipedia.org/wiki/${title.replace(/ /g, "_")}`,
});

export const catalogEntry = (entry: Omit<CatalogEntry, "resources" | "history" | "rules" | "playingFormat" | "equipment" | "governingBodies" | "famousMoments" | "famousVenues" | "importantDates" | "importantTeams" | "records" | "relatedPeople" | "relatedEvents" | "questions"> & Partial<Pick<CatalogEntry, "history" | "rules" | "playingFormat" | "equipment" | "governingBodies" | "famousMoments" | "famousVenues" | "importantDates" | "importantTeams" | "records" | "relatedPeople" | "relatedEvents" | "questions">> & { wikipedia?: string }): CatalogEntry => ({
  ...entry,
  history: entry.history ?? [`${entry.name} developed from earlier ${entry.category.toLowerCase()} traditions.`],
  rules: entry.rules ?? entry.basicRules,
  playingFormat: entry.playingFormat ?? "Competitive matches or performances under recognized rules.",
  equipment: entry.equipment ?? [],
  governingBodies: entry.governingBodies ?? entry.importantOrganizations,
  famousMoments: entry.famousMoments ?? entry.majorHistoricalMoments,
  famousVenues: entry.famousVenues ?? [],
  importantDates: entry.importantDates ?? [],
  importantTeams: entry.importantTeams ?? [],
  records: entry.records ?? [],
  relatedPeople: entry.relatedPeople ?? entry.legendaryPlayers,
  relatedEvents: entry.relatedEvents ?? entry.majorHistoricalMoments,
  questions: entry.questions ?? [{ id: `q-catalog-${entry.id}`, question: `Which subject is associated with ${entry.name}?`, answer: entry.name, difficulty: "Easy", type: "Direct", source: "Wikipedia" }],
  resources: [wikipediaResource(entry.wikipedia ?? entry.name)],
});
