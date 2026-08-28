export type CatalogEntry = {
  id: string;
  name: string;
  category: string;
  origin: string;
  basicRules: string[];
  importantCompetitions: string[];
  importantOrganizations: string[];
  legendaryPlayers: string[];
  importantTerminology: string[];
  majorHistoricalMoments: string[];
  quizClues: string[];
  resources: { title: string; type: string; url: string }[];
};

export const wikipediaResource = (title: string) => ({
  title: "Wikipedia",
  type: "Reference",
  url: `https://en.wikipedia.org/wiki/${title.replace(/ /g, "_")}`,
});

export const catalogEntry = (entry: Omit<CatalogEntry, "resources"> & { wikipedia?: string }): CatalogEntry => ({
  ...entry,
  resources: [wikipediaResource(entry.wikipedia ?? entry.name)],
});
