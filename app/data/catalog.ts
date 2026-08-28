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
  importantTeams: string[];
  records: string[];
  relatedPeople: string[];
  relatedEvents: string[];
  quizClues: string[];
  resources: { title: string; type: string; url: string }[];
};

export const wikipediaResource = (title: string) => ({
  title: "Wikipedia",
  type: "Reference",
  url: `https://en.wikipedia.org/wiki/${title.replace(/ /g, "_")}`,
});

export const catalogEntry = (entry: Omit<CatalogEntry, "resources" | "history" | "rules" | "playingFormat" | "equipment" | "governingBodies" | "famousMoments" | "importantTeams" | "records" | "relatedPeople" | "relatedEvents"> & Partial<Pick<CatalogEntry, "history" | "rules" | "playingFormat" | "equipment" | "governingBodies" | "famousMoments" | "importantTeams" | "records" | "relatedPeople" | "relatedEvents">> & { wikipedia?: string }): CatalogEntry => ({
  ...entry,
  history: entry.history ?? [`${entry.name} developed from earlier ${entry.category.toLowerCase()} traditions.`],
  rules: entry.rules ?? entry.basicRules,
  playingFormat: entry.playingFormat ?? "Competitive matches or performances under recognized rules.",
  equipment: entry.equipment ?? [],
  governingBodies: entry.governingBodies ?? entry.importantOrganizations,
  famousMoments: entry.famousMoments ?? entry.majorHistoricalMoments,
  importantTeams: entry.importantTeams ?? [],
  records: entry.records ?? [],
  relatedPeople: entry.relatedPeople ?? entry.legendaryPlayers,
  relatedEvents: entry.relatedEvents ?? entry.majorHistoricalMoments,
  resources: [wikipediaResource(entry.wikipedia ?? entry.name)],
});
