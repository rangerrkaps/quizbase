import { createPeople } from "../helpers";

export const people = createPeople("Cinema", [
  { id: "charlie-chaplin", name: "Charlie Chaplin", country: "United Kingdom", era: "20th century", summary: "Silent-film performer and filmmaker whose Little Tramp became an enduring screen character.", connections: ["Silent cinema", "Little Tramp", "United Artists"] },
  { id: "alfred-hitchcock", name: "Alfred Hitchcock", country: "United Kingdom / United States", era: "20th century", summary: "Director known for suspense films including Vertigo, Psycho and Rear Window.", connections: ["Suspense", "Psycho", "Hollywood"] },
  { id: "akira-kurosawa", name: "Akira Kurosawa", country: "Japan", era: "20th century", summary: "Japanese director whose films influenced world cinema and modern action storytelling.", connections: ["Seven Samurai", "Japanese cinema", "Rashomon"] },
  { id: "satyajit-ray", name: "Satyajit Ray", country: "India", era: "20th century", summary: "Indian filmmaker celebrated for the Apu Trilogy and humanist Bengali cinema.", connections: ["Apu Trilogy", "Bengali cinema", "Cannes"] },
  { id: "steven-spielberg", name: "Steven Spielberg", country: "United States", era: "20th–21st century", summary: "Director and producer whose films helped define the modern blockbuster.", connections: ["Jaws", "E.T.", "DreamWorks"] },
  { id: "martin-scorsese", name: "Martin Scorsese", country: "United States", era: "20th–21st century", summary: "Director known for influential studies of crime, identity and American life.", connections: ["New Hollywood", "Raging Bull", "Film preservation"] },
  { id: "hayao-miyazaki", name: "Hayao Miyazaki", country: "Japan", era: "20th–21st century", summary: "Animator and Studio Ghibli co-founder known for richly imagined films such as Spirited Away.", connections: ["Animation", "Studio Ghibli", "Spirited Away"] },
  { id: "a-r-rahman", name: "A. R. Rahman", country: "India", era: "20th–21st century", summary: "Indian composer whose film scores brought Indian musical traditions to global audiences.", connections: ["Indian cinema", "Slumdog Millionaire", "Film music"] },
]);
