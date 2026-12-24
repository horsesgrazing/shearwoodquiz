import taylorPuppet from '@/assets/quiz/puppets/taylor.png.asset.json';
import becksPuppet from '@/assets/quiz/puppets/becks.png.asset.json';
import gordonPuppet from '@/assets/quiz/puppets/gordon.png.asset.json';
import snoopPuppet from '@/assets/quiz/puppets/snoop.png.asset.json';
import eltonPuppet from '@/assets/quiz/puppets/elton.png.asset.json';
import adelePuppet from '@/assets/quiz/puppets/adele.png.asset.json';
import lewisPuppet from '@/assets/quiz/puppets/lewisham.png.asset.json';
import claudiaPuppet from '@/assets/quiz/puppets/claudia.png.asset.json';
import cillianPuppet from '@/assets/quiz/puppets/cillian.png.asset.json';
import tysonPuppet from '@/assets/quiz/puppets/tyson.png.asset.json';
import rayAndMariePuppet from '@/assets/quiz/puppets/rayandmari.png.asset.json';

export interface Question {
  id: number;
  roundId?: string;
  round: string;
  question: string;
  options: { A: string; B: string; C: string; D?: string };
  correctOption: 'A' | 'B' | 'C' | 'D';
  type: 'multiple-choice' | 'music';
  /** Optional quoted clue, used by Guess the Lyric. */
  clue?: string;
  /** Artist shown only after the host reveals a lyric answer. */
  artist?: string;
  timerSeconds?: number;
  clip?: string;
  audio?: string;
  image?: string;
  year?: number;
  /** Bonus questions never change the main 70-point score. */
  unscored?: boolean;
}

export const quizRounds = [
  { id: 'geography', name: 'Geography' },
  { id: 'history', name: 'History' },
  { id: 'general-knowledge', name: 'General Knowledge' },
  { id: 'merseyside-football', name: 'Merseyside Football' },
  { id: 'food-and-drink', name: 'Food and Drink' },
  { id: 'its-a-puppet', name: "It's a Puppet" },
  { id: 'guess-the-lyric', name: 'Guess the Lyric' },
] as const;

export const MAIN_QUESTION_COUNT = 70;

export const questions: Question[] = [
  {
    "id": 1,
    "roundId": "geography",
    "round": "Geography",
    "question": "Bratislava is the capital of which country?",
    "options": {
      "A": "Slovenia",
      "B": "Slovakia",
      "C": "Croatia",
      "D": "Serbia"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 2,
    "roundId": "geography",
    "round": "Geography",
    "question": "Which strait separates Spain from Morocco?",
    "options": {
      "A": "Strait of Gibraltar",
      "B": "Bosporus Strait",
      "C": "Strait of Messina",
      "D": "Kerch Strait"
    },
    "correctOption": "A",
    "type": "multiple-choice"
  },
  {
    "id": 3,
    "roundId": "geography",
    "round": "Geography",
    "question": "Which is the largest lake in Africa by surface area?",
    "options": {
      "A": "Lake Tanganyika",
      "B": "Lake Malawi",
      "C": "Lake Victoria",
      "D": "Lake Chad"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 4,
    "roundId": "geography",
    "round": "Geography",
    "question": "Which country has the longest coastline in the world?",
    "options": {
      "A": "Australia",
      "B": "Indonesia",
      "C": "Russia",
      "D": "Canada"
    },
    "correctOption": "D",
    "type": "multiple-choice"
  },
  {
    "id": 5,
    "roundId": "geography",
    "round": "Geography",
    "question": "Which of these is one of only two doubly landlocked countries in the world?",
    "options": {
      "A": "Mongolia",
      "B": "Uzbekistan",
      "C": "Nepal",
      "D": "Bolivia"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 6,
    "roundId": "geography",
    "round": "Geography",
    "question": "Which country has territory in all four hemispheres?",
    "options": {
      "A": "Indonesia",
      "B": "Brazil",
      "C": "Kiribati",
      "D": "Ecuador"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 7,
    "roundId": "geography",
    "round": "Geography",
    "question": "Which of these national capitals is the furthest south?",
    "options": {
      "A": "Canberra",
      "B": "Buenos Aires",
      "C": "Wellington",
      "D": "Cape Town"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 8,
    "roundId": "geography",
    "round": "Geography",
    "question": "Which country has more ancient pyramids than any other country in the world?",
    "options": {
      "A": "Egypt",
      "B": "Mexico",
      "C": "Sudan",
      "D": "Peru"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 9,
    "roundId": "geography",
    "round": "Geography",
    "question": "Which river flows through four national capital cities, more than any other river?",
    "options": {
      "A": "Rhine",
      "B": "Danube",
      "C": "Volga",
      "D": "Dnieper"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 10,
    "roundId": "geography",
    "round": "Geography",
    "question": "The world's shortest international land border, measuring roughly 150 metres, lies between which two countries?",
    "options": {
      "A": "Spain and Morocco",
      "B": "Botswana and Zambia",
      "C": "Italy and Vatican City",
      "D": "Belgium and the Netherlands"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 11,
    "roundId": "history",
    "round": "History",
    "question": "Which monarch was on the English throne during the Great Fire of London in 1666?",
    "options": {
      "A": "Charles I",
      "B": "Charles II",
      "C": "James II",
      "D": "William III"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 12,
    "roundId": "history",
    "round": "History",
    "question": "Who became the first woman to fly solo across the Atlantic Ocean?",
    "options": {
      "A": "Bessie Coleman",
      "B": "Amelia Earhart",
      "C": "Amy Johnson",
      "D": "Valentina Tereshkova"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 13,
    "roundId": "history",
    "round": "History",
    "question": "In which year was the Magna Carta first sealed?",
    "options": {
      "A": "1066",
      "B": "1215",
      "C": "1314",
      "D": "1415"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 14,
    "roundId": "history",
    "round": "History",
    "question": "Which Roman city was uncovered centuries after being buried by the eruption of Mount Vesuvius?",
    "options": {
      "A": "Pompeii",
      "B": "Carthage",
      "C": "Sparta",
      "D": "Troy"
    },
    "correctOption": "A",
    "type": "multiple-choice"
  },
  {
    "id": 15,
    "roundId": "history",
    "round": "History",
    "question": "Which country gave the Statue of Liberty to the United States?",
    "options": {
      "A": "Britain",
      "B": "Italy",
      "C": "France",
      "D": "Spain"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 16,
    "roundId": "history",
    "round": "History",
    "question": "Which British prime minister announced that Britain was at war with Germany in September 1939?",
    "options": {
      "A": "Winston Churchill",
      "B": "Clement Attlee",
      "C": "Neville Chamberlain",
      "D": "Stanley Baldwin"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 17,
    "roundId": "history",
    "round": "History",
    "question": "Which treaty helped end the War of the Spanish Succession in 1713?",
    "options": {
      "A": "Treaty of Utrecht",
      "B": "Treaty of Tordesillas",
      "C": "Treaty of Westphalia",
      "D": "Treaty of Paris"
    },
    "correctOption": "A",
    "type": "multiple-choice"
  },
  {
    "id": 18,
    "roundId": "history",
    "round": "History",
    "question": "Mansa Musa, believed to have been one of the wealthiest people in history, ruled which empire?",
    "options": {
      "A": "Mali Empire",
      "B": "Ottoman Empire",
      "C": "Roman Empire",
      "D": "Mughal Empire"
    },
    "correctOption": "A",
    "type": "multiple-choice"
  },
  {
    "id": 19,
    "roundId": "history",
    "round": "History",
    "question": "Which language appeared on the Rosetta Stone alongside the two ancient Egyptian scripts?",
    "options": {
      "A": "Latin",
      "B": "Ancient Greek",
      "C": "Hebrew",
      "D": "Persian"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 20,
    "roundId": "history",
    "round": "History",
    "question": "Which English monarch is remembered as the \"Nine Days' Queen\"?",
    "options": {
      "A": "Mary I",
      "B": "Anne",
      "C": "Lady Jane Grey",
      "D": "Elizabeth I"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 21,
    "roundId": "general-knowledge",
    "round": "General Knowledge",
    "question": "How many hearts does an octopus have?",
    "options": {
      "A": "One",
      "B": "Two",
      "C": "Three",
      "D": "Four"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 22,
    "roundId": "general-knowledge",
    "round": "General Knowledge",
    "question": "How many spots are there in total on a standard pair of six-sided dice?",
    "options": {
      "A": "36",
      "B": "42",
      "C": "48",
      "D": "54"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 23,
    "roundId": "general-knowledge",
    "round": "General Knowledge",
    "question": "Which element has the chemical symbol W?",
    "options": {
      "A": "Zinc",
      "B": "Tin",
      "C": "Titanium",
      "D": "Tungsten"
    },
    "correctOption": "D",
    "type": "multiple-choice"
  },
  {
    "id": 24,
    "roundId": "general-knowledge",
    "round": "General Knowledge",
    "question": "Which planet has the shortest day in our solar system?",
    "options": {
      "A": "Jupiter",
      "B": "Mercury",
      "C": "Mars",
      "D": "Saturn"
    },
    "correctOption": "A",
    "type": "multiple-choice"
  },
  {
    "id": 25,
    "roundId": "general-knowledge",
    "round": "General Knowledge",
    "question": "Who painted *The Persistence of Memory*, famous for its melting clocks?",
    "options": {
      "A": "Pablo Picasso",
      "B": "Rene Magritte",
      "C": "Salvador Dali",
      "D": "Vincent van Gogh"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 26,
    "roundId": "general-knowledge",
    "round": "General Knowledge",
    "question": "Which novel begins with the words \"Call me Ishmael\"?",
    "options": {
      "A": "Treasure Island",
      "B": "Moby-Dick",
      "C": "The Old Man and the Sea",
      "D": "Robinson Crusoe"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 27,
    "roundId": "general-knowledge",
    "round": "General Knowledge",
    "question": "Which letter does not appear in the name of any US state?",
    "options": {
      "A": "X",
      "B": "Z",
      "C": "J",
      "D": "Q"
    },
    "correctOption": "D",
    "type": "multiple-choice"
  },
  {
    "id": 28,
    "roundId": "general-knowledge",
    "round": "General Knowledge",
    "question": "Malvolio is a character in which Shakespeare play?",
    "options": {
      "A": "Twelfth Night",
      "B": "The Tempest",
      "C": "Much Ado About Nothing",
      "D": "A Midsummer Night's Dream"
    },
    "correctOption": "A",
    "type": "multiple-choice"
  },
  {
    "id": 29,
    "roundId": "general-knowledge",
    "round": "General Knowledge",
    "question": "Which number is spelled using letters that appear in alphabetical order?",
    "options": {
      "A": "Eight",
      "B": "Fifty",
      "C": "Forty",
      "D": "Ninety"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 30,
    "roundId": "general-knowledge",
    "round": "General Knowledge",
    "question": "What is the typographical name for the dot above a lowercase \"i\" or \"j\"?",
    "options": {
      "A": "Glyph",
      "B": "Tittle",
      "C": "Serif",
      "D": "Jot"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 31,
    "roundId": "merseyside-football",
    "round": "Merseyside Football",
    "question": "Liverpool signed Ian Rush from which club in 1980?",
    "options": {
      "A": "Wrexham",
      "B": "Chester City",
      "C": "Tranmere Rovers",
      "D": "Crewe Alexandra"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 32,
    "roundId": "merseyside-football",
    "round": "Merseyside Football",
    "question": "Who captained Liverpool to their first European Cup victory in 1977?",
    "options": {
      "A": "Phil Thompson",
      "B": "Tommy Smith",
      "C": "Emlyn Hughes",
      "D": "Ian Callaghan"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 33,
    "roundId": "merseyside-football",
    "round": "Merseyside Football",
    "question": "Who scored the only goal when Liverpool defeated Club Brugge in the 1978 European Cup final?",
    "options": {
      "A": "Graeme Souness",
      "B": "Kenny Dalglish",
      "C": "Terry McDermott",
      "D": "David Fairclough"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 34,
    "roundId": "merseyside-football",
    "round": "Merseyside Football",
    "question": "Which player holds Liverpool's record for the most first-team appearances?",
    "options": {
      "A": "Jamie Carragher",
      "B": "Ian Callaghan",
      "C": "Steven Gerrard",
      "D": "Billy Liddell"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 35,
    "roundId": "merseyside-football",
    "round": "Merseyside Football",
    "question": "Who scored Liverpool's winning goal against Real Madrid in the 1981 European Cup final?",
    "options": {
      "A": "Alan Kennedy",
      "B": "Phil Neal",
      "C": "Ray Kennedy",
      "D": "Sammy Lee"
    },
    "correctOption": "A",
    "type": "multiple-choice"
  },
  {
    "id": 36,
    "roundId": "merseyside-football",
    "round": "Merseyside Football",
    "question": "Which Everton legend scored a record 60 league goals during the 1927-28 season?",
    "options": {
      "A": "Tommy Lawton",
      "B": "Dixie Dean",
      "C": "Alex Young",
      "D": "Bob Latchford"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 37,
    "roundId": "merseyside-football",
    "round": "Merseyside Football",
    "question": "Before moving to Goodison Park in 1892, at which ground did Everton play?",
    "options": {
      "A": "Anfield",
      "B": "Prenton Park",
      "C": "Stanley Park",
      "D": "Walton Hall Park"
    },
    "correctOption": "A",
    "type": "multiple-choice"
  },
  {
    "id": 38,
    "roundId": "merseyside-football",
    "round": "Merseyside Football",
    "question": "Everton defeated which club in the 1985 European Cup Winners' Cup final?",
    "options": {
      "A": "Bayern Munich",
      "B": "Anderlecht",
      "C": "Rapid Vienna",
      "D": "Sporting Lisbon"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 39,
    "roundId": "merseyside-football",
    "round": "Merseyside Football",
    "question": "Which player holds Everton's record for the most first-team appearances?",
    "options": {
      "A": "Brian Labone",
      "B": "Kevin Ratcliffe",
      "C": "Howard Kendall",
      "D": "Neville Southall"
    },
    "correctOption": "D",
    "type": "multiple-choice"
  },
  {
    "id": 40,
    "roundId": "merseyside-football",
    "round": "Merseyside Football",
    "question": "In which season did Everton most recently win the English league championship?",
    "options": {
      "A": "1984-85",
      "B": "1985-86",
      "C": "1986-87",
      "D": "1987-88"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 41,
    "roundId": "food-and-drink",
    "round": "Food and Drink",
    "question": "What is the main ingredient in traditional hummus?",
    "options": {
      "A": "Lentils",
      "B": "Chickpeas",
      "C": "Butter beans",
      "D": "Split peas"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 42,
    "roundId": "food-and-drink",
    "round": "Food and Drink",
    "question": "Creme de cassis is made using which fruit?",
    "options": {
      "A": "Blackcurrants",
      "B": "Cherries",
      "C": "Blackberries",
      "D": "Plums"
    },
    "correctOption": "A",
    "type": "multiple-choice"
  },
  {
    "id": 43,
    "roundId": "food-and-drink",
    "round": "Food and Drink",
    "question": "Pecorino cheese is traditionally made using the milk of which animal?",
    "options": {
      "A": "Sheep",
      "B": "Goat",
      "C": "Cow",
      "D": "Buffalo"
    },
    "correctOption": "A",
    "type": "multiple-choice"
  },
  {
    "id": 44,
    "roundId": "food-and-drink",
    "round": "Food and Drink",
    "question": "Which type of pastry is used to make profiteroles?",
    "options": {
      "A": "Puff pastry",
      "B": "Shortcrust pastry",
      "C": "Filo pastry",
      "D": "Choux pastry"
    },
    "correctOption": "D",
    "type": "multiple-choice"
  },
  {
    "id": 45,
    "roundId": "food-and-drink",
    "round": "Food and Drink",
    "question": "In Liverpool cuisine, \"blind scouse\" is a version of scouse made without which ingredient?",
    "options": {
      "A": "Potatoes",
      "B": "Onions",
      "C": "Meat",
      "D": "Gravy"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 46,
    "roundId": "food-and-drink",
    "round": "Food and Drink",
    "question": "Halloumi cheese originated on which Mediterranean island?",
    "options": {
      "A": "Sicily",
      "B": "Cyprus",
      "C": "Crete",
      "D": "Sardinia"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 47,
    "roundId": "food-and-drink",
    "round": "Food and Drink",
    "question": "Which herb traditionally gives Bearnaise sauce its distinctive flavour?",
    "options": {
      "A": "Basil",
      "B": "Sage",
      "C": "Tarragon",
      "D": "Rosemary"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 48,
    "roundId": "food-and-drink",
    "round": "Food and Drink",
    "question": "A traditional Negroni contains gin, sweet vermouth and which other ingredient?",
    "options": {
      "A": "Aperol",
      "B": "Amaretto",
      "C": "Campari",
      "D": "Angostura bitters"
    },
    "correctOption": "C",
    "type": "multiple-choice"
  },
  {
    "id": 49,
    "roundId": "food-and-drink",
    "round": "Food and Drink",
    "question": "Vanilla comes from the fruit of which type of plant?",
    "options": {
      "A": "Orchid",
      "B": "Lily",
      "C": "Cactus",
      "D": "Fern"
    },
    "correctOption": "A",
    "type": "multiple-choice"
  },
  {
    "id": 50,
    "roundId": "food-and-drink",
    "round": "Food and Drink",
    "question": "Which herbal liqueur was originally created by Carthusian monks and is reportedly made using 130 plants and herbs?",
    "options": {
      "A": "Benedictine",
      "B": "Chartreuse",
      "C": "Jagermeister",
      "D": "Galliano"
    },
    "correctOption": "B",
    "type": "multiple-choice"
  },
  {
    "id": 51,
    "roundId": "its-a-puppet",
    "round": "It's a Puppet",
    "question": "Who is this puppet?",
    "options": {
      "A": "Sabrina Carpenter",
      "B": "Taylor Swift",
      "C": "Carrie Underwood",
      "D": "Blake Lively"
    },
    "correctOption": "B",
    "type": "multiple-choice",
    "image": taylorPuppet.url
  },
  {
    "id": 52,
    "roundId": "its-a-puppet",
    "round": "It's a Puppet",
    "question": "Who is this puppet?",
    "options": {
      "A": "Jamie Redknapp",
      "B": "Olivier Giroud",
      "C": "David Beckham",
      "D": "Robbie Savage"
    },
    "correctOption": "C",
    "type": "multiple-choice",
    "image": becksPuppet.url
  },
  {
    "id": 53,
    "roundId": "its-a-puppet",
    "round": "It's a Puppet",
    "question": "Who is this puppet?",
    "options": {
      "A": "Gordon Ramsay",
      "B": "James Martin",
      "C": "Tom Kerridge",
      "D": "Marco Pierre White"
    },
    "correctOption": "A",
    "type": "multiple-choice",
    "image": gordonPuppet.url
  },
  {
    "id": 54,
    "roundId": "its-a-puppet",
    "round": "It's a Puppet",
    "question": "Who is this puppet?",
    "options": {
      "A": "Wiz Khalifa",
      "B": "Coolio",
      "C": "Flavor Flav",
      "D": "Snoop Dogg"
    },
    "correctOption": "D",
    "type": "multiple-choice",
    "image": snoopPuppet.url
  },
  {
    "id": 55,
    "roundId": "its-a-puppet",
    "round": "It's a Puppet",
    "question": "Who is this puppet?",
    "options": {
      "A": "Barry Manilow",
      "B": "Elton John",
      "C": "Liberace",
      "D": "Rod Stewart"
    },
    "correctOption": "B",
    "type": "multiple-choice",
    "image": eltonPuppet.url
  },
  {
    "id": 56,
    "roundId": "its-a-puppet",
    "round": "It's a Puppet",
    "question": "Who is this puppet?",
    "options": {
      "A": "Kelly Clarkson",
      "B": "Meghan Trainor",
      "C": "Adele",
      "D": "Paloma Faith"
    },
    "correctOption": "C",
    "type": "multiple-choice",
    "image": adelePuppet.url
  },
  {
    "id": 57,
    "roundId": "its-a-puppet",
    "round": "It's a Puppet",
    "question": "Who is this puppet?",
    "options": {
      "A": "Lewis Hamilton",
      "B": "Anthony Joshua",
      "C": "Chris Eubank Jr.",
      "D": "Thierry Henry"
    },
    "correctOption": "A",
    "type": "multiple-choice",
    "image": lewisPuppet.url
  },
  {
    "id": 58,
    "roundId": "its-a-puppet",
    "round": "It's a Puppet",
    "question": "Who is this puppet?",
    "options": {
      "A": "Davina McCall",
      "B": "Dawn O'Porter",
      "C": "Anna Richardson",
      "D": "Claudia Winkleman"
    },
    "correctOption": "D",
    "type": "multiple-choice",
    "image": claudiaPuppet.url
  },
  {
    "id": 59,
    "roundId": "its-a-puppet",
    "round": "It's a Puppet",
    "question": "Who is this puppet?",
    "options": {
      "A": "Andrew Scott",
      "B": "Cillian Murphy",
      "C": "Jonathan Rhys Meyers",
      "D": "Aidan Turner"
    },
    "correctOption": "B",
    "type": "multiple-choice",
    "image": cillianPuppet.url
  },
  {
    "id": 60,
    "roundId": "its-a-puppet",
    "round": "It's a Puppet",
    "question": "Who is this puppet?",
    "options": {
      "A": "Evander Holyfield",
      "B": "Lennox Lewis",
      "C": "Mike Tyson",
      "D": "George Foreman"
    },
    "correctOption": "C",
    "type": "multiple-choice",
    "image": tysonPuppet.url
  },
  {
    "id": 61,
    "roundId": "guess-the-lyric",
    "round": "Guess the Lyric",
    "question": "Which song contains this lyric?",
    "options": {
      "A": "Daydream Believer",
      "B": "I'm a Believer",
      "C": "Last Train to Clarksville"
    },
    "correctOption": "B",
    "type": "multiple-choice",
    "clue": "“I thought love was only true in fairy tales”",
    "artist": "The Monkees"
  },
  {
    "id": 62,
    "roundId": "guess-the-lyric",
    "round": "Guess the Lyric",
    "question": "Which song contains this lyric?",
    "options": {
      "A": "Rosanna",
      "B": "Hold the Line",
      "C": "Africa"
    },
    "correctOption": "C",
    "type": "multiple-choice",
    "clue": "“I bless the rains down in Africa”",
    "artist": "Toto"
  },
  {
    "id": 63,
    "roundId": "guess-the-lyric",
    "round": "Guess the Lyric",
    "question": "Which song contains this lyric?",
    "options": {
      "A": "Set Fire to the Rain",
      "B": "Rolling in the Deep",
      "C": "Rumour Has It"
    },
    "correctOption": "B",
    "type": "multiple-choice",
    "clue": "“We could have had it all, rolling in the deep”",
    "artist": "Adele"
  },
  {
    "id": 64,
    "roundId": "guess-the-lyric",
    "round": "Guess the Lyric",
    "question": "Which song contains this lyric?",
    "options": {
      "A": "Go Your Own Way",
      "B": "Dreams",
      "C": "The Chain"
    },
    "correctOption": "B",
    "type": "multiple-choice",
    "clue": "“Thunder only happens when it's raining”",
    "artist": "Fleetwood Mac"
  },
  {
    "id": 65,
    "roundId": "guess-the-lyric",
    "round": "Guess the Lyric",
    "question": "Which song contains this lyric?",
    "options": {
      "A": "Paradise City",
      "B": "November Rain",
      "C": "Sweet Child o' Mine"
    },
    "correctOption": "C",
    "type": "multiple-choice",
    "clue": "“She's got a smile that it seems to me”",
    "artist": "Guns N' Roses"
  },
  {
    "id": 66,
    "roundId": "guess-the-lyric",
    "round": "Guess the Lyric",
    "question": "Which song contains this lyric?",
    "options": {
      "A": "This Charming Man",
      "B": "There Is a Light That Never Goes Out",
      "C": "How Soon Is Now?"
    },
    "correctOption": "B",
    "type": "multiple-choice",
    "clue": "“Take me out tonight, where there's music and there's people”",
    "artist": "The Smiths"
  },
  {
    "id": 67,
    "roundId": "guess-the-lyric",
    "round": "Guess the Lyric",
    "question": "Which song contains this lyric?",
    "options": {
      "A": "Hotel California",
      "B": "Life in the Fast Lane",
      "C": "New Kid in Town"
    },
    "correctOption": "A",
    "type": "multiple-choice",
    "clue": "“Her mind is Tiffany-twisted, she got the Mercedes bends”",
    "artist": "Eagles"
  },
  {
    "id": 68,
    "roundId": "guess-the-lyric",
    "round": "Guess the Lyric",
    "question": "Which song contains this lyric?",
    "options": {
      "A": "Rat Trap",
      "B": "I Don't Like Mondays",
      "C": "Someone's Looking at You"
    },
    "correctOption": "B",
    "type": "multiple-choice",
    "clue": "“The silicon chip inside her head gets switched to overload”",
    "artist": "The Boomtown Rats"
  },
  {
    "id": 69,
    "roundId": "guess-the-lyric",
    "round": "Guess the Lyric",
    "question": "Which song contains this lyric?",
    "options": {
      "A": "Strawberry Fields Forever",
      "B": "Lucy in the Sky with Diamonds",
      "C": "I Am the Walrus"
    },
    "correctOption": "C",
    "type": "multiple-choice",
    "clue": "“Sitting on a cornflake, waiting for the van to come”",
    "artist": "The Beatles"
  },
  {
    "id": 70,
    "roundId": "guess-the-lyric",
    "round": "Guess the Lyric",
    "question": "Which song contains this lyric?",
    "options": {
      "A": "People Are Strange",
      "B": "Riders on the Storm",
      "C": "The End"
    },
    "correctOption": "B",
    "type": "multiple-choice",
    "clue": "“There's a killer on the road, his brain is squirming”",
    "artist": "The Doors"
  }
];

export const bonusQuestion: Question = {
  "id": 71,
  "roundId": "bonus-family-ambush",
  "round": "Bonus Family Ambush",
  "question": "Which famous couple are these?",
  "options": {
    "A": "Richard Burton and Elizabeth Taylor",
    "B": "Ray and Marie Shearwood",
    "C": "Paul Newman and Joanne Woodward"
  },
  "correctOption": "B",
  "type": "multiple-choice",
  "image": rayAndMariePuppet.url,
  "unscored": true
};

export const getQuestionById = (id: number): Question | undefined =>
  id === bonusQuestion.id ? bonusQuestion : questions.find((question) => question.id === id);

export const getTotalQuestions = (): number => questions.length;
export const getMainQuestions = (): Question[] => questions;
export const getRoundQuestions = (roundNumber: number): Question[] =>
  questions.slice((roundNumber - 1) * 10, roundNumber * 10);
