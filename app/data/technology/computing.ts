export type TechnologyEntry = { id: string; name: string; category: string; date: string; people: string[]; organizations: string[]; invention: string; summary: string; connections: string[]; quizClues: string[]; resources: { title: string; type: string; url: string }[] };
const wiki = (name: string) => ({ title: "Wikipedia", type: "Reference", url: `https://en.wikipedia.org/wiki/${name.replace(/ /g, "_")}` });
const make = (id: string, name: string, date: string, invention: string, people: string[], organizations: string[], summary: string): TechnologyEntry => ({ id, name, category: "Computing", date, people, organizations, invention, summary, connections: ["Technology", invention], quizClues: [name, date, invention], resources: [wiki(name)] });
export const technology = [
  make("ancient-inventions", "Ancient inventions", "Antiquity", "Writing, wheels and irrigation", ["Unknown innovators"], ["Mesopotamian civilizations", "Ancient China"], "Early tools and systems created foundations for later engineering and administration."),
  make("computer", "Computer", "20th century", "Programmable electronic computation", ["Alan Turing", "John von Neumann"], ["Universities", "Research laboratories"], "General-purpose machines automated calculation, storage and information processing."),
  make("eniac-tech", "ENIAC", "1946", "Electronic numerical computation", ["John Mauchly", "J. Presper Eckert"], ["University of Pennsylvania"], "ENIAC was an early large-scale general-purpose electronic digital computer."),
  make("univac-tech", "UNIVAC", "1951", "Commercial electronic computer", ["John Mauchly", "J. Presper Eckert"], ["Remington Rand"], "UNIVAC I helped bring electronic computing into commercial and governmental work."),
  make("programming-languages", "Major programming languages", "1950s onward", "Software abstraction", ["Grace Hopper", "Dennis Ritchie", "Bjarne Stroustrup"], ["Research laboratories", "Open-source communities"], "Languages such as Fortran, COBOL, C, JavaScript and Python let people express computation."),
  make("gui", "Graphical user interface", "1970s–1980s", "Windows, icons and pointers", ["Douglas Engelbart", "Alan Kay"], ["Xerox PARC", "Apple", "Microsoft"], "The GUI made personal computing more approachable through visual interaction."),
];
export { make };
