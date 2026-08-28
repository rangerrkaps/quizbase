export type TechnologyEntry = { id: string; name: string; category: string; date: string; origin: string; whatIs: string; people: string[]; inventor: string[]; organizations: string[]; company: string[]; invention: string; howItWorks: string; whyItMattered: string; historicalDevelopment: string[]; historicalMilestones: string[]; milestones: string[]; keyFacts: string[]; relatedTechnologies: string[]; relatedPeople: string[]; relatedTopics: string[]; summary: string; connections: string[]; quizClues: string[]; questions: { id: string; question: string; answer: string; difficulty: string; type: string; source: string }[]; resources: { title: string; type: string; url: string }[] };
const wiki = (name: string) => ({ title: "Wikipedia", type: "Reference", url: `https://en.wikipedia.org/wiki/${name.replace(/ /g, "_")}` });
function make(id: string, name: string, date: string, invention: string, people: string[], organizations: string[], summary: string): TechnologyEntry;
function make(id: string, name: string, category: string, date: string, invention: string, people: string[], organizations: string[], summary: string): TechnologyEntry;
function make(id: string, name: string, third: string, fourth: string, fifth: string | string[], sixth: string[] | undefined, seventh: string[] | string | undefined, eighth?: string): TechnologyEntry {
  const expanded = eighth !== undefined;
  const category = expanded ? third : "Technology";
  const date = expanded ? fourth : third;
  const invention = expanded ? fifth as string : fourth;
  const people = expanded ? sixth as string[] : fifth as string[];
  const organizations = expanded ? seventh as string[] : sixth as string[];
  const summary = expanded ? String(eighth) : String(seventh);
  return { id, name, category, date, origin: organizations[0] ?? "Global research and industry", whatIs: summary, people, inventor: people, organizations, company: organizations, invention, howItWorks: `It applies ${invention.toLowerCase()} to solve practical problems.`, whyItMattered: summary, historicalDevelopment: [date, "Adoption expanded through research and industry."], historicalMilestones: [date], milestones: [date], keyFacts: [summary, `It is associated with ${date}.`, `Its development involved ${people.join(", ")}.`], relatedTechnologies: [invention], relatedPeople: people, relatedTopics: ["Technology", "Computing"], summary, connections: ["Technology", invention, ...organizations], quizClues: [name, date, invention], questions: [{ id: `q-tech-${id}`, question: `Which technology is associated with ${invention.toLowerCase()}?`, answer: name, difficulty: "Easy", type: "Identify X", source: "Wikipedia" }], resources: [wiki(name)] };
}
export const technology = [
  make("ancient-inventions", "Ancient inventions", "Antiquity", "Writing, wheels and irrigation", ["Unknown innovators"], ["Mesopotamian civilizations", "Ancient China"], "Early tools and systems created foundations for later engineering and administration."),
  make("computer", "Computer", "20th century", "Programmable electronic computation", ["Alan Turing", "John von Neumann"], ["Universities", "Research laboratories"], "General-purpose machines automated calculation, storage and information processing."),
  make("eniac-tech", "ENIAC", "1946", "Electronic numerical computation", ["John Mauchly", "J. Presper Eckert"], ["University of Pennsylvania"], "ENIAC was an early large-scale general-purpose electronic digital computer."),
  make("univac-tech", "UNIVAC", "1951", "Commercial electronic computer", ["John Mauchly", "J. Presper Eckert"], ["Remington Rand"], "UNIVAC I helped bring electronic computing into commercial and governmental work."),
  make("programming-languages", "Major programming languages", "1950s onward", "Software abstraction", ["Grace Hopper", "Dennis Ritchie", "Bjarne Stroustrup"], ["Research laboratories", "Open-source communities"], "Languages such as Fortran, COBOL, C, JavaScript and Python let people express computation."),
  make("gui", "Graphical user interface", "1970s–1980s", "Windows, icons and pointers", ["Douglas Engelbart", "Alan Kay"], ["Xerox PARC", "Apple", "Microsoft"], "The GUI made personal computing more approachable through visual interaction."),
];
export { make };
