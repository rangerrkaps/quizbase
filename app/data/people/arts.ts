import { createPeople } from "../helpers";

export const people = createPeople("Arts and Music", [
  { id: "leonardo-da-vinci", name: "Leonardo da Vinci", country: "Italy", era: "Renaissance", summary: "Renaissance artist and polymath who painted the Mona Lisa and The Last Supper.", connections: ["Renaissance", "Mona Lisa", "Anatomy"] },
  { id: "michelangelo", name: "Michelangelo", country: "Italy", era: "Renaissance", summary: "Sculptor, painter and architect known for David and the Sistine Chapel ceiling.", connections: ["Renaissance", "David", "Sistine Chapel"] },
  { id: "vincent-van-gogh", name: "Vincent van Gogh", country: "Netherlands", era: "19th century", summary: "Post-Impressionist painter known for expressive colour and works such as The Starry Night.", connections: ["Post-Impressionism", "The Starry Night"] },
  { id: "pablo-picasso", name: "Pablo Picasso", country: "Spain / France", era: "20th century", summary: "Artist who co-founded Cubism and produced an exceptionally wide-ranging body of work.", connections: ["Cubism", "Guernica", "Modern art"] },
  { id: "rembrandt", name: "Rembrandt", country: "Dutch Republic", era: "17th century", summary: "Dutch Golden Age painter and printmaker renowned for portraits and dramatic light.", connections: ["Dutch Golden Age", "The Night Watch"] },
  { id: "mozart", name: "Wolfgang Amadeus Mozart", country: "Austria", era: "18th century", summary: "Classical composer who wrote influential operas, symphonies and chamber works.", connections: ["Classical music", "The Magic Flute", "Vienna"] },
  { id: "ludwig-van-beethoven", name: "Ludwig van Beethoven", country: "German states", era: "18th–19th century", summary: "Composer whose symphonies bridged the Classical and Romantic periods.", connections: ["Symphony No. 9", "Classical music", "Romanticism"] },
  { id: "johann-sebastian-bach", name: "Johann Sebastian Bach", country: "German states", era: "18th century", summary: "Baroque composer celebrated for contrapuntal mastery and sacred music.", connections: ["Baroque", "The Well-Tempered Clavier"] },
  { id: "bob-dylan", name: "Bob Dylan", country: "United States", era: "20th–21st century", summary: "Singer-songwriter whose poetic work reshaped popular music and earned the Nobel Prize in Literature.", connections: ["Folk music", "The Times They Are a-Changin'", "Nobel Prize"] },
  { id: "the-beatles", name: "The Beatles", country: "United Kingdom", era: "20th century", summary: "Liverpool band whose recordings transformed popular music and studio production.", connections: ["British Invasion", "Abbey Road", "Liverpool"] },
]);
