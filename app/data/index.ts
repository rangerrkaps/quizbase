import { people as historyPeople } from "./people/history";
import { people as sciencePeople } from "./people/science";
import { people as politicsPeople } from "./people/politics";
import { people as militaryPeople } from "./people/military";
import { people as sportsPeople } from "./people/sports";
import { people as technologyPeople } from "./people/technology";
import { people as artsPeople } from "./people/arts";
import { people as literaturePeople } from "./people/literature";
import { people as cinemaPeople } from "./people/cinema";
import { people as indiaPeople } from "./people/science-india";
import { people as ancientPeople } from "./people/ancient";
import { people as medievalPeople } from "./people/medieval";
import { people as modernPeople } from "./people/modern";
import { people as indiaCategoryPeople } from "./people/india";
import { people as musicPeople } from "./people/music";
import { people as explorersPeople } from "./people/explorers";
import { events as historyEvents } from "./events/history";
import { events as warEvents } from "./events/wars";
import { events as scienceEvents } from "./events/science";
import { events as technologyEvents } from "./events/technology";
import { events as sportsEvents } from "./events/sports";
import { events as cultureEvents } from "./events/culture";
import { events as spaceEvents } from "./events/space";
import { events as ancientEvents } from "./events/ancient";
import { events as medievalEvents } from "./events/medieval";
import { events as modernEvents } from "./events/modern";
import { events as revolutionEvents } from "./events/revolutions";
import { events as indiaEvents } from "./events/india";
import { topics as scienceTopics } from "./topics/science";
import { topics as historyTopics } from "./topics/history";
import { topics as geographyTopics } from "./topics/geography";
import { topics as technologyTopics } from "./topics/technology";
import { topics as sportsTopics } from "./topics/sports";
import { topics as cinemaTopics } from "./topics/cinema";
import { topics as artsTopics } from "./topics/arts";
import { topics as generalTopics } from "./topics/general";
import { topics as literatureTopics } from "./topics/literature";
import { topics as musicTopics } from "./topics/music";
import { topics as religionTopics } from "./topics/religion";
import { topics as economicsTopics } from "./topics/economics";
import { topics as politicsTopics } from "./topics/politics";
import { topics as militaryTopics } from "./topics/military";
import { sports as football } from "./sports/football";
import { sports as cricket } from "./sports/cricket";
import { sports as tennis } from "./sports/tennis";
import { sports as olympics } from "./sports/olympics";
import { sports as basketball } from "./sports/basketball";
import { sports as baseball } from "./sports/baseball";
import { sports as hockey } from "./sports/hockey";
import { sports as athletics } from "./sports/athletics";
import { sports as swimming } from "./sports/swimming";
import { sports as boxing } from "./sports/boxing";
import { sports as wrestling } from "./sports/wrestling";
import { sports as gymnastics } from "./sports/gymnastics";
import { sports as formula1 } from "./sports/formula1";
import { sports as motogp } from "./sports/motogp";
import { sports as golf } from "./sports/golf";
import { sports as chess } from "./sports/chess";
import { sports as badminton } from "./sports/badminton";
import { sports as tableTennis } from "./sports/tabletennis";
import { sports as volleyball } from "./sports/volleyball";
import { sports as rugby } from "./sports/rugby";
import { sports as cycling } from "./sports/cycling";
import { technology as computing } from "./technology/computing";
import { technology as internet } from "./technology/internet";
import { technology as ai } from "./technology/ai";
import { technology as spaceTechnology } from "./technology/space";
import { technology as companies } from "./technology/companies";
import { technology as inventions } from "./technology/inventions";
import { technology as expandedTechnology } from "./technology/expanded";
import { technology as technologyMilestones } from "./technology/milestones";
import { cinema as films } from "./cinema/films";
import { cinema as cinemaCatalogPeople } from "./cinema/people";
import { cinema as awards } from "./cinema/awards";
import { cinema as hollywoodCinema } from "./cinema/hollywood";
import { cinema as indiaCinema } from "./cinema/india";
import { cinema as japaneseCinema } from "./cinema/japanese";
import { cinema as europeanCinema } from "./cinema/europe";
import { cinema as cinemaLandmarks } from "./cinema/landmarks";
import { questions as baseQuestions } from "./questions/questions";
import { questions as expandedQuestions } from "./questions/expanded";
import { uniqueById } from "./helpers";
import { createGeneratedQuestions } from "./questions/generated";

export const people = uniqueById([...historyPeople, ...sciencePeople, ...politicsPeople, ...militaryPeople, ...sportsPeople, ...technologyPeople, ...artsPeople, ...literaturePeople, ...cinemaPeople, ...indiaPeople, ...ancientPeople, ...medievalPeople, ...modernPeople, ...indiaCategoryPeople, ...musicPeople, ...explorersPeople], (person) => person.name.toLowerCase());
export const events = uniqueById([...historyEvents, ...warEvents, ...scienceEvents, ...technologyEvents, ...sportsEvents, ...cultureEvents, ...spaceEvents, ...ancientEvents, ...medievalEvents, ...modernEvents, ...revolutionEvents, ...indiaEvents]);
export const topics = uniqueById([...scienceTopics, ...historyTopics, ...geographyTopics, ...technologyTopics, ...sportsTopics, ...cinemaTopics, ...artsTopics, ...generalTopics, ...literatureTopics, ...musicTopics, ...religionTopics, ...economicsTopics, ...politicsTopics, ...militaryTopics]);
export const sports = uniqueById([...football, ...cricket, ...tennis, ...olympics, ...basketball, ...baseball, ...hockey, ...athletics, ...swimming, ...boxing, ...wrestling, ...gymnastics, ...formula1, ...motogp, ...golf, ...chess, ...badminton, ...tableTennis, ...volleyball, ...rugby, ...cycling]);
export const technology = uniqueById([...computing, ...internet, ...ai, ...spaceTechnology, ...companies, ...inventions, ...expandedTechnology, ...technologyMilestones]);
export const cinema = uniqueById([...films, ...cinemaCatalogPeople, ...awards, ...hollywoodCinema, ...indiaCinema, ...japaneseCinema, ...europeanCinema, ...cinemaLandmarks]);
export const questions = uniqueById([...baseQuestions, ...expandedQuestions, ...createGeneratedQuestions({ people, events, topics, sports, technology, cinema })].map((question) => ({
	...question,
	category: question.category ?? "General Knowledge",
	topic: question.topic ?? "General Knowledge",
	type: question.type ?? "Direct",
	clues: question.clues ?? [],
	relatedPerson: question.relatedPerson ?? "",
	relatedEvent: question.relatedEvent ?? "",
	source: question.source || "Wikipedia",
})));
