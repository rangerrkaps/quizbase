import { createEvents } from "../helpers";

const rows = [
  ["world-war-i", "World War I", "1914–1918", "Europe"], ["russian-revolution", "Russian Revolution", "1917", "Russia"], ["world-war-ii", "World War II", "1939–1945", "Global"], ["holocaust", "The Holocaust", "1941–1945", "German-occupied Europe"], ["atomic-bombings", "Atomic bombings of Hiroshima and Nagasaki", "August 1945", "Japan"], ["cold-war", "Cold War", "c. 1947–1991", "Global"], ["korean-war", "Korean War", "1950–1953", "Korean Peninsula"], ["vietnam-war", "Vietnam War", "1955–1975", "Vietnam"], ["cuban-missile-crisis", "Cuban Missile Crisis", "1962", "Cuba and Caribbean"], ["bangladesh-liberation-war", "Bangladesh Liberation War", "1971", "East Pakistan"], ["1971-indo-pakistani-war", "1971 Indo-Pakistani War", "December 1971", "Indian subcontinent"], ["gulf-war", "Gulf War", "1990–1991", "Kuwait and Iraq"], ["september-11-attacks", "September 11 attacks", "2001", "United States"], ["fall-of-berlin-wall", "Fall of the Berlin Wall", "1989", "Berlin"], ["dissolution-of-soviet-union", "Dissolution of the Soviet Union", "1991", "Soviet Union"]
].map(([id, name, date, location]) => ({ id, name, category: "Wars and Conflict", date, location, summary: `${name} reshaped international politics and remains a central subject of modern-history quizzes.`, keyFacts: [`The event took place in ${date}.`, `Its main setting was ${location}.`], importantPeople: ["Winston Churchill", "Franklin D. Roosevelt"], relatedTopics: ["War", "Modern History"], consequences: ["Changed borders, alliances or international institutions."] }));
rows[10].importantPeople = ["Sam Manekshaw", "Indira Gandhi"];
rows[10].summary = "A short and decisive conflict that resulted in the creation of Bangladesh.";
rows[10].keyFacts = ["India intervened in support of the Bengali independence movement.", "Pakistani forces surrendered in East Pakistan.", "Bangladesh emerged as an independent country."];

export const events = createEvents(rows);
