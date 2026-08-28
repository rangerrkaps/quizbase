import { createPeople } from "../helpers";

export const people = createPeople("Military History", [
  { id: "sam-manekshaw", name: "Sam Manekshaw", country: "India", era: "20th century", summary: "Indian military leader who became India's first Field Marshal and led the Army during the 1971 war.", clues: ["India's first Field Marshal", "1971 Indo-Pakistani War", "Known for confidence and wit"], achievements: ["Became India's first Field Marshal", "Led the Indian Army during the 1971 war"], connections: ["Indira Gandhi", "Indian Army", "Bangladesh Liberation War"], relatedEvents: ["1971-indo-pakistani-war"], wikipedia: "Sam_Manekshaw" },
  { id: "k-m-cariappa", name: "K. M. Cariappa", country: "India", era: "20th century", summary: "The first Indian Commander-in-Chief of the Indian Army after independence.", clues: ["First Indian Commander-in-Chief", "Field Marshal of India"], connections: ["Indian Army", "Indian independence"], wikipedia: "K._M._Cariappa" },
  { id: "ernwin-rommel", name: "Erwin Rommel", country: "Germany", era: "20th century", summary: "German field marshal known for campaigns in North Africa during World War II.", connections: ["North African campaign", "World War II"], wikipedia: "Erwin_Rommel" },
]);
