export interface Question {
  id: number;
  round: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D?: string;
  };
  correctOption: 'A' | 'B' | 'C' | 'D';
  type: 'multiple-choice' | 'music';
  image?: string;
  artist?: string;
  year?: number;
}

export const questions: Question[] = [
  // ROUND 1: Wales vs England (10 questions)
  {
    id: 1,
    round: "Wales vs England",
    question: "Which country has the older national flag?",
    options: { A: "Wales", B: "England", C: "They're the same age" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 2,
    round: "Wales vs England",
    question: "Which Welsh castle is the largest in Wales?",
    options: { A: "Caernarfon", B: "Cardiff", C: "Conwy" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 3,
    round: "Wales vs England",
    question: "What is the longest river in England?",
    options: { A: "Thames", B: "Severn", C: "Trent" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 4,
    round: "Wales vs England",
    question: "What does 'Cymru' mean?",
    options: { A: "Land of dragons", B: "Fellow countrymen", C: "Red land" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 5,
    round: "Wales vs England",
    question: "Which English city was the first to have a public railway?",
    options: { A: "Manchester", B: "Liverpool", C: "Stockton" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 6,
    round: "Wales vs England",
    question: "What is the highest mountain in Wales?",
    options: { A: "Pen y Fan", B: "Snowdon (Yr Wyddfa)", C: "Cadair Idris" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 7,
    round: "Wales vs England",
    question: "Which Welsh town has the longest place name in Europe?",
    options: { A: "Llanfairpwllgwyngyll", B: "Machynlleth", C: "Pontrhydfendigaid" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 8,
    round: "Wales vs England",
    question: "In which year was the first Wales vs England rugby match played?",
    options: { A: "1881", B: "1895", C: "1905" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 9,
    round: "Wales vs England",
    question: "Which English monarch was the first Prince of Wales?",
    options: { A: "Edward I", B: "Edward II", C: "Henry VII" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 10,
    round: "Wales vs England",
    question: "What is the national flower of Wales?",
    options: { A: "Daffodil", B: "Leek", C: "Both are national emblems" },
    correctOption: "C",
    type: "multiple-choice"
  },

  // ROUND 2: General Knowledge (10 questions)
  {
    id: 11,
    round: "General Knowledge",
    question: "What is the hardest natural substance on Earth?",
    options: { A: "Titanium", B: "Diamond", C: "Quartz" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 12,
    round: "General Knowledge",
    question: "How many bones does an adult human have?",
    options: { A: "186", B: "206", C: "226" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 13,
    round: "General Knowledge",
    question: "What is the smallest country in the world by area?",
    options: { A: "Monaco", B: "Vatican City", C: "San Marino" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 14,
    round: "General Knowledge",
    question: "Which planet has the most moons?",
    options: { A: "Jupiter", B: "Saturn", C: "Uranus" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 15,
    round: "General Knowledge",
    question: "What year was the first iPhone released?",
    options: { A: "2005", B: "2007", C: "2009" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 16,
    round: "General Knowledge",
    question: "Which animal can sleep for up to 3 years?",
    options: { A: "Sloth", B: "Tortoise", C: "Snail" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 17,
    round: "General Knowledge",
    question: "What is the only food that never spoils?",
    options: { A: "Rice", B: "Honey", C: "Salt" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 18,
    round: "General Knowledge",
    question: "Which country invented tea?",
    options: { A: "India", B: "Japan", C: "China" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 19,
    round: "General Knowledge",
    question: "How many time zones does Russia have?",
    options: { A: "9", B: "11", C: "13" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 20,
    round: "General Knowledge",
    question: "What is the rarest blood type?",
    options: { A: "O negative", B: "AB negative", C: "B negative" },
    correctOption: "B",
    type: "multiple-choice"
  },

  // ROUND 3: Music (10 questions)
  {
    id: 21,
    round: "Music",
    question: "Which Welsh singer had a hit with 'It's Not Unusual'?",
    options: { A: "Shirley Bassey", B: "Tom Jones", C: "Bonnie Tyler" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 22,
    round: "Music",
    question: "Which band released the album 'Gold Against the Soul'?",
    options: { A: "Stereophonics", B: "Manic Street Preachers", C: "Catatonia" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 23,
    round: "Music",
    question: "Who sang 'Goldfinger' for the James Bond film?",
    options: { A: "Shirley Bassey", B: "Adele", C: "Cilla Black" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 24,
    round: "Music",
    question: "Which English band had a hit with 'Wonderwall'?",
    options: { A: "Blur", B: "Oasis", C: "Pulp" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 25,
    round: "Music",
    question: "Duffy, who had a hit with 'Mercy', is from which Welsh town?",
    options: { A: "Swansea", B: "Neath", C: "Bangor" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 26,
    round: "Music",
    question: "Which English city are the Arctic Monkeys from?",
    options: { A: "Manchester", B: "Sheffield", C: "Leeds" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 27,
    round: "Music",
    question: "What was the Stereophonics' first UK number one single?",
    options: { A: "Dakota", B: "Have a Nice Day", C: "Maybe Tomorrow" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 28,
    round: "Music",
    question: "Which Welsh singer performed at the 2012 Olympics closing ceremony?",
    options: { A: "Katherine Jenkins", B: "Charlotte Church", C: "Bryn Terfel" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 29,
    round: "Music",
    question: "The song 'Total Eclipse of the Heart' was sung by which Welsh artist?",
    options: { A: "Shirley Bassey", B: "Bonnie Tyler", C: "Mary Hopkin" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 30,
    round: "Music",
    question: "Which English band's debut album was 'Definitely Maybe'?",
    options: { A: "Blur", B: "Radiohead", C: "Oasis" },
    correctOption: "C",
    type: "multiple-choice"
  },

  // ROUND 4: Food & Drink (10 questions)
  {
    id: 31,
    round: "Food & Drink",
    question: "What is the traditional Welsh dish made from seaweed?",
    options: { A: "Laverbread", B: "Cawl", C: "Welsh rarebit" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 32,
    round: "Food & Drink",
    question: "What type of pastry is a Cornish pasty traditionally made with?",
    options: { A: "Puff pastry", B: "Shortcrust pastry", C: "Filo pastry" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 33,
    round: "Food & Drink",
    question: "Which cheese is traditionally from the Caerphilly area of Wales?",
    options: { A: "Cheddar", B: "Stilton", C: "Caerphilly" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 34,
    round: "Food & Drink",
    question: "What is the main ingredient in a traditional English trifle?",
    options: { A: "Sponge cake", B: "Meringue", C: "Biscuits" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 35,
    round: "Food & Drink",
    question: "Welsh cakes are traditionally cooked on what?",
    options: { A: "An oven tray", B: "A bakestone/griddle", C: "A frying pan" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 36,
    round: "Food & Drink",
    question: "What is the most popular Easter egg brand in the UK?",
    options: { A: "Cadbury", B: "Lindt", C: "Thorntons" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 37,
    round: "Food & Drink",
    question: "What type of bread is traditionally eaten on Good Friday?",
    options: { A: "Sourdough", B: "Hot cross buns", C: "Bara brith" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 38,
    round: "Food & Drink",
    question: "What is 'cawl'?",
    options: { A: "A Welsh stew", B: "A Welsh cake", C: "A Welsh beer" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 39,
    round: "Food & Drink",
    question: "Which English county is famous for its cream tea?",
    options: { A: "Cornwall", B: "Devon", C: "Both claim it" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 40,
    round: "Food & Drink",
    question: "Simnel cake is traditionally associated with which holiday?",
    options: { A: "Christmas", B: "Easter", C: "Harvest Festival" },
    correctOption: "B",
    type: "multiple-choice"
  },

  // ROUND 5: Sport (10 questions)
  {
    id: 41,
    round: "Sport",
    question: "How many Grand Slams has the Wales rugby team won?",
    options: { A: "10", B: "12", C: "14" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 42,
    round: "Sport",
    question: "Who is England's all-time top goal scorer?",
    options: { A: "Wayne Rooney", B: "Harry Kane", C: "Gary Lineker" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 43,
    round: "Sport",
    question: "Which Welsh footballer played for Real Madrid?",
    options: { A: "Ryan Giggs", B: "Gareth Bale", C: "Aaron Ramsey" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 44,
    round: "Sport",
    question: "What is the capacity of Wembley Stadium?",
    options: { A: "80,000", B: "90,000", C: "100,000" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 45,
    round: "Sport",
    question: "Which Welsh rugby player holds the record for most international points?",
    options: { A: "Neil Jenkins", B: "Stephen Jones", C: "Leigh Halfpenny" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 46,
    round: "Sport",
    question: "England won the football World Cup in which year?",
    options: { A: "1962", B: "1966", C: "1970" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 47,
    round: "Sport",
    question: "What sport is played at the Principality Stadium besides rugby?",
    options: { A: "Cricket", B: "Football", C: "Boxing" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 48,
    round: "Sport",
    question: "Which Welshman became the youngest ever F1 driver in 2000?",
    options: { A: "Tom Pryce", B: "Jenson Button", C: "None - trick question" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 49,
    round: "Sport",
    question: "How many times has England won the Rugby World Cup?",
    options: { A: "0", B: "1", C: "2" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 50,
    round: "Sport",
    question: "Which Welsh boxer became world heavyweight champion in 2024?",
    options: { A: "Joe Calzaghe", B: "Enzo Maccarinelli", C: "None" },
    correctOption: "C",
    type: "multiple-choice"
  },

  // ROUND 6: Easter Knowledge (10 questions)
  {
    id: 51,
    round: "Easter Knowledge",
    question: "What day does Lent begin?",
    options: { A: "Ash Wednesday", B: "Shrove Tuesday", C: "Palm Sunday" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 52,
    round: "Easter Knowledge",
    question: "How many days does Lent last?",
    options: { A: "30", B: "40", C: "46" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 53,
    round: "Easter Knowledge",
    question: "In which country did the Easter egg hunt tradition originate?",
    options: { A: "France", B: "England", C: "Germany" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 54,
    round: "Easter Knowledge",
    question: "What animal delivers Easter eggs in Australia instead of a bunny?",
    options: { A: "Kangaroo", B: "Bilby", C: "Koala" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 55,
    round: "Easter Knowledge",
    question: "What is the day before Easter Sunday called?",
    options: { A: "Good Saturday", B: "Black Saturday", C: "Holy Saturday" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 56,
    round: "Easter Knowledge",
    question: "The world's largest Easter egg was made in which country?",
    options: { A: "Italy", B: "Belgium", C: "Switzerland" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 57,
    round: "Easter Knowledge",
    question: "What colour are traditional Cadbury Creme Eggs wrapped in?",
    options: { A: "Gold and red", B: "Purple and yellow", C: "Blue and red" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 58,
    round: "Easter Knowledge",
    question: "Easter Island belongs to which country?",
    options: { A: "Peru", B: "Chile", C: "Ecuador" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 59,
    round: "Easter Knowledge",
    question: "What flower is most associated with Easter?",
    options: { A: "Rose", B: "Lily", C: "Tulip" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 60,
    round: "Easter Knowledge",
    question: "In the UK, what can you legally only sell fresh on Good Friday?",
    options: { A: "Hot cross buns", B: "Nothing special", C: "Simnel cake" },
    correctOption: "B",
    type: "multiple-choice"
  },

  // BONUS ROUND: Tie-Breaker
  {
    id: 61,
    round: "Tie-Breaker",
    question: "How many Easter eggs are sold in the UK each year (approximately)?",
    options: { A: "60 million", B: "80 million", C: "100 million" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 62,
    round: "Tie-Breaker",
    question: "The longest Wales vs England rugby match streak was how many consecutive Welsh wins?",
    options: { A: "8", B: "10", C: "12" },
    correctOption: "C",
    type: "multiple-choice"
  }
];

export const getQuestionById = (id: number): Question | undefined => {
  return questions.find(q => q.id === id);
};

export const getTotalQuestions = (): number => {
  return questions.length;
};

export const getMainQuestions = (): Question[] => {
  return questions.filter(q => q.round !== "Tie-Breaker");
};

export const getTieBreakerQuestions = (): Question[] => {
  return questions.filter(q => q.round === "Tie-Breaker");
};
