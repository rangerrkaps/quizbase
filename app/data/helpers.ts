import type { Event, Person, Question, Resource, Topic } from "./types";

type PersonSeed = {
  id: string;
  name: string;
  country: string;
  era: string;
  summary: string;
  biography?: string;
  keyFacts?: string[];
  occupation?: string;
  birthPlace?: string;
  deathPlace?: string;
  nationality?: string;
  knownFor?: string[];
  works?: string[];
  inventions?: string[];
  organizations?: string[];
  places?: string[];
  tags?: string[];
  notableQuotes?: string[];
  timeline?: { date: string; description: string }[];
  aliases?: string[];
  born?: string;
  died?: string;
  clues?: string[];
  achievements?: string[];
  connections?: string[];
  relatedEvents?: string[];
  relatedTopics?: string[];
  wikipedia?: string;
};

export const wikipedia = (title: string): Resource => ({
  title: "Wikipedia",
  type: "Reference",
  url: `https://en.wikipedia.org/wiki/${title.replace(/ /g, "_")}`,
});

const authoritativeByPerson: Record<string, Resource[]> = {
  "sam-manekshaw": [{ title: "Encyclopaedia Britannica", type: "Article", url: "https://www.britannica.com/biography/Sam-Manekshaw" }],
  "apj-abdul-kalam": [{ title: "President of India", type: "Official Website", url: "https://presidentofindia.nic.in/former-presidents/dr-apj-abdul-kalam" }],
};

type PersonEditorial = Partial<Omit<Person, "id" | "name" | "category" | "country" | "summary" | "resources" | "questions">> & { resources?: Resource[] };

const editorialPeople: Record<string, PersonEditorial> = {
  "apj-abdul-kalam": { aliases: ["A. P. J. Abdul Kalam", "Avul Pakir Jainulabdeen Abdul Kalam"], nationality: "Indian", era: "20th–21st century", born: "15 October 1931", died: "27 July 2015", birthPlace: "Rameswaram, Tamil Nadu, India", deathPlace: "Shillong, Meghalaya, India", occupation: "Aerospace engineer, author and President of India", knownFor: ["India's space and missile programmes", "President of India (2002–2007)", "Popular science writing"], keyFacts: ["He was the 11th President of India.", "He served as Director General of DRDO.", "He was Principal Scientific Adviser to the Government of India.", "He worked with ISRO and DRDO.", "He received the Bharat Ratna in 1997."], works: ["Wings of Fire", "India 2020", "Ignited Minds", "Indomitable Spirit"], organizations: ["ISRO", "DRDO", "Government of India"], places: ["Rameswaram", "Madras Institute of Technology", "Shillong"], connections: ["ISRO", "DRDO", "SLV-3", "Integrated Guided Missile Development Programme", "Atal Bihari Vajpayee"], relatedEvents: ["indian-independence"], timeline: [{ date: "1931", description: "Born in Rameswaram." }, { date: "1960s", description: "Joined India's space and defence research programmes." }, { date: "2002", description: "Became President of India." }, { date: "2015", description: "Died while delivering a lecture at IIM Shillong." }], quizClues: ["Missile Man of India", "11th President of India", "Wings of Fire", "ISRO and DRDO", "Bharat Ratna in 1997"], achievements: ["Led major aerospace and missile programme work.", "Served as President of India.", "Received Padma Bhushan, Padma Vibhushan and Bharat Ratna."], resources: authoritativeByPerson["apj-abdul-kalam"] },
  "a-r-rahman": { aliases: ["Allah Rakha Rahman", "A. S. Dileep Kumar", "ARR"], nationality: "Indian", era: "20th–21st century", born: "6 January 1967", birthPlace: "Madras, Tamil Nadu, India", occupation: "Composer, record producer, playback singer and songwriter", knownFor: ["Indian film scores", "Roja", "Slumdog Millionaire"], keyFacts: ["His breakthrough film score was Roja.", "He won two Academy Awards for Slumdog Millionaire.", "He won two Grammy Awards.", "He received a BAFTA Award and a Golden Globe.", "He founded the KM Music Conservatory."], works: ["Roja", "Bombay", "Dil Se..", "Lagaan", "Slumdog Millionaire"], organizations: ["KM Music Conservatory", "Panchathan Record Inn and AM Studios"], places: ["Chennai", "Mumbai", "Los Angeles"], connections: ["Mani Ratnam", "Bollywood", "Tamil cinema", "Slumdog Millionaire", "The Academy"], relatedTopics: ["Cinema", "Music", "Indian Cinema"], timeline: [{ date: "1967", description: "Born in Madras." }, { date: "1992", description: "Entered feature-film scoring with Roja." }, { date: "2009", description: "Won Academy Awards for Slumdog Millionaire." }, { date: "2010", description: "Received the Padma Bhushan." }], quizClues: ["Mozart of Madras", "Roja soundtrack", "Two Academy Awards", "Jai Ho", "KM Music Conservatory"], achievements: ["Won two Academy Awards.", "Won two Grammy Awards.", "Won a BAFTA Award and Golden Globe.", "Received Padma Shri and Padma Bhushan."], resources: [{ title: "Encyclopaedia Britannica", type: "Biography", url: "https://www.britannica.com/biography/A-R-Rahman" }, { title: "A. R. Rahman official website", type: "Official Website", url: "https://www.arrahman.com/" }] },
  "abhinav-bindra": { nationality: "Indian", era: "21st century", born: "28 September 1982", birthPlace: "Dehradun, Uttarakhand, India", occupation: "Sport shooter and businessman", knownFor: ["10-metre air rifle", "2008 Olympic gold medal", "Abhinav Bindra Foundation"], keyFacts: ["He won India's first individual Olympic gold medal at Beijing 2008.", "He won the 2006 ISSF World Championship.", "He was the first Indian to hold Olympic and world titles concurrently in the 10-metre air rifle.", "He won seven Commonwealth Games medals.", "He served on the IOC Athletes' Commission."], works: ["A Shot at History: My Obsessive Journey to Olympic Gold"], organizations: ["International Shooting Sport Federation", "International Olympic Committee", "Abhinav Bindra Foundation"], places: ["Dehradun", "Beijing", "Bhubaneswar"], connections: ["Shooting", "Olympics", "2008 Summer Olympics", "ISSF", "India"], relatedEvents: ["first-modern-olympics"], relatedTopics: ["Sports", "Olympics"], timeline: [{ date: "1982", description: "Born in Dehradun." }, { date: "2006", description: "Won the ISSF World Championship 10-metre air rifle title." }, { date: "2008", description: "Won Olympic gold in Beijing." }, { date: "2016", description: "Announced his retirement from competition." }], quizClues: ["India's first individual Olympic gold medallist", "10-metre air rifle", "Beijing 2008", "2006 world champion", "ISSF Blue Cross"], achievements: ["Won Olympic gold in 2008.", "Won the 2006 world championship.", "Received the Padma Bhushan.", "Received the Olympic Order in 2024."], resources: [{ title: "Olympics.com", type: "Official Sports Profile", url: "https://olympics.com/en/athletes/abhinav-bindra" }, { title: "ISSF", type: "Official Sports Organization", url: "https://issf-sports.org/athletes/athlete.ashx?personissfid=SHINDM2809198201" }] },
  "ada-lovelace": { aliases: ["Augusta Ada King, Countess of Lovelace", "Ada Byron"], nationality: "British", era: "19th century", born: "10 December 1815", died: "27 November 1852", birthPlace: "London, England", deathPlace: "Marylebone, London, England", occupation: "Mathematician and writer", knownFor: ["Notes on the Analytical Engine", "Bernoulli-number algorithm", "Early computing concepts"], keyFacts: ["She translated Luigi Menabrea's paper on Babbage's Analytical Engine.", "Her 1843 notes included an algorithm for Bernoulli numbers.", "She described the potential of machines to manipulate symbols beyond arithmetic.", "She worked intellectually with Charles Babbage.", "The Ada programming language was named after her."], works: ["Notes on the Analytical Engine"], inventions: ["Bernoulli-number algorithm for the Analytical Engine"], organizations: ["Science Museum", "Bodleian Libraries"], places: ["London", "University of Turin", "St James's Square"], connections: ["Charles Babbage", "Analytical Engine", "Charles Wheatstone", "Mary Somerville", "Ada programming language"], relatedTopics: ["Computing", "Mathematics"], timeline: [{ date: "1815", description: "Born in London." }, { date: "1833", description: "Met Charles Babbage through Mary Somerville." }, { date: "1843", description: "Published her translation and notes on the Analytical Engine." }, { date: "1852", description: "Died in London." }], quizClues: ["Notes A–G", "Analytical Engine", "Bernoulli numbers", "Daughter of Lord Byron", "Ada programming language"], achievements: ["Produced influential notes on the Analytical Engine.", "Described a machine capable of manipulating symbols beyond numbers.", "Authored the first published algorithm intended for machine processing."], resources: [{ title: "English Heritage", type: "Official Heritage Record", url: "https://www.english-heritage.org.uk/visit/blue-plaques/ada-byron/" }, { title: "Science Museum", type: "Museum", url: "https://www.sciencemuseum.org.uk/objects-and-stories/ada-lovelace" }] },
  "alan-turing": { aliases: ["Alan Mathison Turing"], nationality: "British", era: "20th century", born: "23 June 1912", died: "7 June 1954", birthPlace: "Maida Vale, London, England", deathPlace: "Wilmslow, Cheshire, England", occupation: "Mathematician, computer scientist, logician and cryptanalyst", knownFor: ["Turing machine", "Enigma cryptanalysis", "Turing test", "Computability theory"], keyFacts: ["He formalized computation through the Turing machine.", "He worked at Bletchley Park during World War II.", "He led Hut 8's work on German naval cryptanalysis.", "He worked on the ACE computer design at the National Physical Laboratory.", "He wrote Computing Machinery and Intelligence, which introduced the imitation game."], works: ["On Computable Numbers, with an Application to the Entscheidungsproblem", "Computing Machinery and Intelligence", "Systems of Logic Based on Ordinals"], organizations: ["Government Code and Cypher School", "Bletchley Park", "National Physical Laboratory", "University of Manchester", "University of Cambridge"], places: ["Bletchley Park", "King's College, Cambridge", "Princeton", "Wilmslow"], connections: ["Joan Clarke", "Max Newman", "Enigma", "World War II", "John von Neumann"], relatedEvents: ["world-war-ii"], relatedTopics: ["Computing", "Cryptography", "Artificial Intelligence"], timeline: [{ date: "1912", description: "Born in Maida Vale, London." }, { date: "1936", description: "Published his paper on computable numbers." }, { date: "1939–1945", description: "Worked on wartime cryptanalysis at Bletchley Park." }, { date: "1950", description: "Published Computing Machinery and Intelligence." }, { date: "1954", description: "Died in Wilmslow." }], quizClues: ["Turing machine", "Bletchley Park", "Hut 8", "Enigma", "Imitation game", "ACE computer"], achievements: ["Established foundations of theoretical computer science.", "Contributed to Allied codebreaking during World War II.", "Advanced early thinking about machine intelligence."], resources: [{ title: "National Physical Laboratory", type: "Official Institution", url: "https://www.npl.co.uk/about/history/notable-individuals/turing/" }, { title: "Turing Digital Archive", type: "University Archive", url: "https://turingarchive.kings.cam.ac.uk/" }] },
  "al-biruni": { aliases: ["Abu Rayhan al-Biruni", "Abū Rayḥān Muḥammad ibn Aḥmad al-Bīrūnī"], nationality: "Khwarezmian / Persian cultural background", era: "Islamic Golden Age", born: "973", died: "c. 1050", birthPlace: "Kath, Khwarezm", occupation: "Mathematician, astronomer, geographer, historian and polymath", knownFor: ["Kitab al-Hind", "Astronomy and geodesy", "Comparative study of religions", "Measurement of the Earth's radius"], keyFacts: ["He studied astronomy, mathematics, geography, medicine and history.", "He wrote a major account of Indian culture and scholarship.", "He used trigonometry and horizon measurements to estimate the Earth's radius.", "He wrote works on calendars and chronology.", "He used a hydrostatic balance to investigate density."], works: ["Kitab al-Hind", "The Remaining Signs of Past Centuries", "The Mas'udi Canon", "Gems"], organizations: ["Ghaznavid court", "Scholarly circles of the Islamic Golden Age"], places: ["Khwarezm", "Bukhara", "Ghazni", "India", "Nandana"], connections: ["Avicenna", "Mahmud of Ghazni", "Islamic Golden Age", "Indian astronomy", "Sanskrit scholarship"], relatedTopics: ["Science", "Geography", "Islamic Golden Age"], timeline: [{ date: "973", description: "Born in Kath in Khwarezm." }, { date: "998–1000", description: "Wrote an early work on chronology at the Ziyarid court." }, { date: "1017", description: "Was taken to Ghazni after the Ghaznavid conquest of Khwarazm." }, { date: "c. 1030", description: "Completed his major study of India." }], quizClues: ["Kitab al-Hind", "Khwarezm", "Earth-radius measurement", "Hydrostatic balance", "Comparative religion", "Ghazni"], achievements: ["Made major contributions to astronomy and mathematical geography.", "Documented Indian science, religion and culture.", "Developed experimental approaches to density and geodesy."], resources: [{ title: "Encyclopaedia Britannica", type: "Biography", url: "https://www.britannica.com/biography/al-Biruni" }, { title: "Encyclopaedia Iranica", type: "Reference Encyclopedia", url: "https://iranicaonline.org/articles/biruni-abu-rayhan-index" }] },
  "al-khwarizmi": { aliases: ["Muhammad ibn Musa al-Khwarizmi", "Abū Ja'far Muḥammad ibn Mūsā al-Khwārizmī"], nationality: "Persian", era: "Islamic Golden Age", born: "c. 780", died: "c. 850", birthPlace: "Khwarazm", occupation: "Mathematician, astronomer and geographer", knownFor: ["Algebra", "Algorithms", "Hindu–Arabic numerals", "Astronomical tables"], keyFacts: ["He worked in Baghdad around the early ninth century.", "His book on al-jabr gave algebra its name.", "The word algorithm derives from the Latinized form of his name.", "He wrote on astronomy, geography, calendars and instruments.", "His geography revised coordinates inherited from Ptolemy."], works: ["Al-Jabr", "Zīj al-Sindhind", "Kitab Surat al-Ard"], organizations: ["House of Wisdom", "Abbasid scholarly community"], places: ["Khwarazm", "Baghdad", "House of Wisdom"], connections: ["Algebra", "Algorithms", "Hindu–Arabic numerals", "Ptolemy", "Islamic Golden Age"], relatedTopics: ["Mathematics", "Computing", "Geography"], timeline: [{ date: "c. 780", description: "Born in or associated with Khwarazm." }, { date: "c. 820", description: "Worked in Baghdad and composed his algebra treatise." }, { date: "833", description: "Completed his work on the description of the Earth." }], quizClues: ["Al-jabr", "Origin of the word algorithm", "House of Wisdom", "Zīj al-Sindhind", "Khwarazm", "Kitab Surat al-Ard"], achievements: ["Systematized methods for solving linear and quadratic equations.", "Advanced astronomical tables and mathematical geography.", "Helped transmit Indian calculation methods into Arabic scholarship."], resources: [{ title: "Encyclopaedia Britannica", type: "Biography", url: "https://www.britannica.com/biography/al-Khwarizmi" }, { title: "MacTutor History of Mathematics", type: "University Archive", url: "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi.html" }] },
  "amrita-sher-gil": { aliases: ["Amrita Sher-Gil"], nationality: "Hungarian–Indian", era: "20th century", born: "30 January 1913", died: "5 December 1941", birthPlace: "Budapest, Hungary", deathPlace: "Lahore, Punjab, British India", occupation: "Painter", knownFor: ["Modern Indian art", "Young Girls", "South Indian paintings"], keyFacts: ["She studied at the École des Beaux-Arts in Paris.", "Her 1932 painting Young Girls brought early recognition.", "She returned to India in 1934 and developed a distinct Indian phase.", "Her work drew on European modernism and precolonial Indian traditions.", "The Government of India has declared her works National Art Treasures."], works: ["Young Girls", "Bride's Toilet", "Brahmacharis", "South Indian Villagers Going to Market", "Three Girls"], organizations: ["École des Beaux-Arts", "National Gallery of Modern Art"], places: ["Budapest", "Shimla", "Paris", "Ajanta", "Lahore"], connections: ["Bengal School of Art", "Rabindranath Tagore", "Ajanta Caves", "National Gallery of Modern Art", "Modern Indian art"], relatedTopics: ["Arts", "Indian Art"], timeline: [{ date: "1913", description: "Born in Budapest." }, { date: "1930–1934", description: "Studied at the École des Beaux-Arts in Paris." }, { date: "1934", description: "Returned to India." }, { date: "1937", description: "Painted works in her South Indian phase." }, { date: "1941", description: "Died in Lahore." }], quizClues: ["Young Girls", "Hungarian–Indian painter", "École des Beaux-Arts", "South Indian trilogy", "National Art Treasures", "Lahore"], achievements: ["Became a major pioneer of modern Indian art.", "Won recognition at the Paris Grand Salon.", "Created influential paintings combining European and Indian traditions."], resources: [{ title: "National Gallery of Modern Art", type: "Official Museum", url: "http://ngmaindia.gov.in/sh-amrita.asp" }, { title: "Tate", type: "Museum", url: "https://www.tate.org.uk/whats-on/tate-modern/exhibition/amrita-sher-gil" }] },
  "archimedes": { aliases: ["Archimedes of Syracuse"], nationality: "Greek", era: "3rd century BCE", born: "c. 287 BCE", died: "c. 212 BCE", birthPlace: "Syracuse, Sicily", deathPlace: "Syracuse, Sicily", occupation: "Mathematician, physicist, engineer, astronomer and inventor", knownFor: ["Archimedes' principle", "Law of the lever", "Method of exhaustion", "Archimedean spiral"], keyFacts: ["He worked in mathematics, mechanics, hydrostatics and astronomy.", "He approximated pi using bounds.", "He proved results about spheres and cylinders.", "He wrote The Sand Reckoner about very large numbers.", "The Archimedes Palimpsest later revealed lost works."], works: ["On the Sphere and Cylinder", "The Sand Reckoner", "On Spirals", "On Floating Bodies", "The Method of Mechanical Theorems"], inventions: ["Archimedes' screw is traditionally associated with him, though its attribution is debated"], organizations: ["Court of Hiero II"], places: ["Syracuse", "Alexandria", "Archimedes Palimpsest"], connections: ["Hiero II", "Siege of Syracuse", "Eratosthenes", "Galileo Galilei", "Fields Medal"], relatedEvents: ["siege-of-syracuse"], relatedTopics: ["Ancient Science", "Mathematics", "Physics"], timeline: [{ date: "c. 287 BCE", description: "Born in Syracuse." }, { date: "3rd century BCE", description: "Developed major results in geometry, mechanics and hydrostatics." }, { date: "212 BCE", description: "Died during the Roman sack of Syracuse." }, { date: "1906", description: "The Archimedes Palimpsest was identified as containing lost works." }], quizClues: ["Eureka", "Buoyancy", "Law of the lever", "Syracuse", "The Sand Reckoner", "Archimedean spiral"], achievements: ["Established foundational results in geometry and mechanics.", "Developed rigorous methods later compared with integral calculus.", "Designed or advised on mechanical devices and defensive machines."], resources: [{ title: "University of Oklahoma", type: "University Resource", url: "https://galileo.ou.edu/exhibits/works-archimedes" }, { title: "Walters Art Museum Palimpsest Project", type: "Museum Project", url: "http://www.archimedespalimpsest.org/" }] },
  "aretha-franklin": { aliases: ["Queen of Soul", "Aretha Louise Franklin"], nationality: "American", era: "20th–21st century", born: "25 March 1942", died: "16 August 2018", birthPlace: "Memphis, Tennessee, United States", deathPlace: "Detroit, Michigan, United States", occupation: "Singer-songwriter, pianist, record producer and civil rights activist", knownFor: ["Respect", "Soul music", "Amazing Grace", "Civil rights performances"], keyFacts: ["She was widely known as the Queen of Soul.", "She began recording as a teenager.", "Her Atlantic Records period produced major soul hits.", "She performed at Martin Luther King Jr.'s funeral.", "She received the Presidential Medal of Freedom and a posthumous Pulitzer Prize Special Citation."], works: ["I Never Loved a Man the Way I Love You", "Lady Soul", "Amazing Grace", "Respect"], organizations: ["Columbia Records", "Atlantic Records", "Arista Records", "Recording Academy"], places: ["Memphis", "Detroit", "New Bethel Baptist Church", "Muscle Shoals"], connections: ["Martin Luther King Jr.", "Jerry Wexler", "Stevie Wonder", "Atlantic Records", "Soul music"], relatedTopics: ["Music", "Civil Rights"], timeline: [{ date: "1942", description: "Born in Memphis." }, { date: "1967", description: "Released Respect during her breakthrough Atlantic period." }, { date: "1987", description: "Became the first woman inducted into the Rock and Roll Hall of Fame." }, { date: "2018", description: "Died in Detroit." }], quizClues: ["Queen of Soul", "Respect", "Amazing Grace", "Atlantic Records", "Piano and gospel roots", "Rock and Roll Hall of Fame"], achievements: ["Won 18 Grammy Awards.", "Became the first woman inducted into the Rock and Roll Hall of Fame.", "Received the Presidential Medal of Freedom.", "Received a posthumous Pulitzer Prize Special Citation."], resources: [{ title: "GRAMMY Awards", type: "Official Music Organization", url: "https://www.grammy.com/artists/aretha-franklin/11503" }, { title: "Clinton Presidential Library", type: "Presidential Library", url: "https://clinton.presidentiallibraries.us/exhibits/show/rock/franklin" }] },
};

const questionFor = (id: string, name: string, category: string): Question => ({
  id: `q-${id}`,
  question: `Which quiz-relevant figure is associated with ${category.toLowerCase()}?`,
  answer: name,
  difficulty: "Easy",
  category,
  type: "Direct",
  clues: [`The answer is ${name}.`],
  source: "Wikipedia",
});

export const createPeople = (category: string, seeds: PersonSeed[]): Person[] =>
  seeds.map((seed) => ({
    id: seed.id,
    name: seed.name,
    aliases: seed.aliases ?? [],
    category,
    country: seed.country,
    era: seed.era,
    born: seed.born ?? "Not recorded",
    died: seed.died ?? "Not recorded",
    summary: seed.summary,
    ...(seed.biography ? { biography: seed.biography } : {}),
    ...(seed.keyFacts ? { keyFacts: seed.keyFacts } : {}),
    ...(seed.occupation ? { occupation: seed.occupation } : {}),
    ...(seed.birthPlace ? { birthPlace: seed.birthPlace } : {}),
    ...(seed.deathPlace ? { deathPlace: seed.deathPlace } : {}),
    ...(seed.nationality ? { nationality: seed.nationality } : {}),
    knownFor: seed.knownFor ?? [],
    works: seed.works ?? [],
    inventions: seed.inventions ?? [],
    organizations: seed.organizations ?? [],
    places: seed.places ?? [],
    tags: seed.tags ?? [],
    notableQuotes: seed.notableQuotes ?? [],
    timeline: seed.timeline ?? [],
    quizClues: seed.clues ?? [],
    achievements: seed.achievements ?? [],
    connections: seed.connections ?? [],
    relatedEvents: seed.relatedEvents ?? [],
    relatedTopics: seed.relatedTopics ?? [],
    ...editorialPeople[seed.id],
    resources: [wikipedia(seed.wikipedia ?? seed.name), ...(authoritativeByPerson[seed.id] ?? []), ...(editorialPeople[seed.id]?.resources ?? [])],
    questions: [questionFor(seed.id, seed.name, category)],
  }));

type EventSeed = {
  id: string;
  name: string;
  category: string;
  date: string;
  startDate?: string;
  endDate?: string;
  period?: string;
  location: string;
  participants?: string[];
  causes?: string[];
  description?: string;
  summary: string;
  keyFacts?: string[];
  importantPeople?: string[];
  relatedTopics?: string[];
  wikipedia?: string;
  consequences?: string[];
  longTermImpact?: string[];
  importantPlaces?: string[];
  relatedEvents?: string[];
  timeline?: { date: string; description: string }[];
  quizClues?: string[];
};

export const createEvents = (seeds: EventSeed[]): Event[] =>
  seeds.map((event) => {
    const keyFacts = event.keyFacts ?? [
      `${event.name} is a major ${event.category.toLowerCase()} milestone.`,
      `It is associated with ${event.date}.`,
      `Its principal setting was ${event.location}.`,
      "Its effects continued beyond the immediate event.",
    ];
    const importantPeople = event.importantPeople ?? [];
    const relatedTopics = event.relatedTopics ?? [event.category];

    return {
      ...event,
      keyFacts,
      startDate: event.startDate ?? event.date,
      endDate: event.endDate ?? event.date,
      period: event.period ?? event.category,
      importantPeople,
      participants: event.participants ?? importantPeople,
      causes: event.causes ?? [`Developments associated with ${event.category.toLowerCase()}.`],
      description: event.description ?? event.summary,
      relatedTopics,
      consequences: event.consequences ?? [],
      longTermImpact: event.longTermImpact ?? event.consequences ?? [],
      importantPlaces: event.importantPlaces ?? [event.location],
      relatedEvents: event.relatedEvents ?? [],
      timeline: event.timeline ?? [{ date: event.date, description: event.summary }],
      quizClues: event.quizClues ?? keyFacts.slice(0, 5),
      resources: [wikipedia(event.wikipedia ?? event.name)],
    questions: [{
      id: `q-${event.id}`,
      question: `What is a key fact about ${event.name}?`,
      answer: keyFacts[0],
      difficulty: "Medium",
      category: event.category,
      topic: relatedTopics[0],
      relatedEvent: event.id,
      type: "Multiple Clues",
      clues: keyFacts.slice(0, 3),
      source: "Wikipedia",
    }],
    };
  });

export const createTopic = (topic: Omit<Topic, "resources" | "questions" | "majorConcepts" | "importantDates" | "places" | "quizClues"> & Partial<Pick<Topic, "majorConcepts" | "importantDates" | "places" | "quizClues">> & { wikipedia?: string }): Topic => ({
  ...topic,
  majorConcepts: topic.majorConcepts ?? [topic.name, topic.category],
  importantDates: topic.importantDates ?? [],
  places: topic.places ?? [],
  quizClues: topic.quizClues ?? topic.keyFacts.slice(0, 5),
  resources: [wikipedia(topic.wikipedia ?? topic.name)],
  questions: [{
    id: `q-${topic.id}`,
    question: `Which field does ${topic.name} represent?`,
    answer: topic.category,
    difficulty: "Easy",
    category: topic.category,
    topic: topic.id,
    type: "Direct",
    source: "Wikipedia",
  }],
});

export const uniqueById = <T extends { id: string }>(items: T[], key: (item: T) => string = (item) => item.id): T[] =>
  Array.from(items.reduce((map, item) => map.has(key(item)) ? map : map.set(key(item), item), new Map<string, T>()).values());

export const createTopics = (category: string, rows: Array<[string, string, string, string[]]>): Topic[] =>
  rows.map(([id, name, summary, relatedTopics]) => createTopic({
    id,
    name,
    category,
    summary,
    keyFacts: [`${name} is a useful ${category.toLowerCase()} reference point.`, `It connects with ${relatedTopics[0] ?? category}.`],
    importantPeople: [],
    importantEvents: [],
    relatedTopics,
  }));
