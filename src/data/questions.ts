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
  // ROUND 1: General Knowledge (10 questions)
  {
    id: 1,
    round: "General Knowledge",
    question: "Which everyday object was originally invented to help people read in bed?",
    options: { A: "Bookmark", B: "Paperback book", C: "Book light" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 2,
    round: "General Knowledge",
    question: "What is the only continent without an active volcano?",
    options: { A: "Australia", B: "Europe", C: "Africa" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 3,
    round: "General Knowledge",
    question: "Which chemical element is named after a planet?",
    options: { A: "Uranium", B: "Helium", C: "Mercury" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 4,
    round: "General Knowledge",
    question: "What does the term \"mortgage\" literally translate to?",
    options: { A: "Death pledge", B: "Long debt", C: "House bond" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 5,
    round: "General Knowledge",
    question: "Which country has the highest average life expectancy?",
    options: { A: "Japan", B: "Switzerland", C: "Monaco" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 6,
    round: "General Knowledge",
    question: "What is the smallest bone in the human body?",
    options: { A: "Stapes", B: "Ulna", C: "Patella" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 7,
    round: "General Knowledge",
    question: "Which invention came first?",
    options: { A: "The fax machine", B: "The telephone", C: "The light bulb" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 8,
    round: "General Knowledge",
    question: "What does the \"S\" stand for in GPS?",
    options: { A: "Satellite", B: "System", C: "Signal" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 9,
    round: "General Knowledge",
    question: "Which Shakespeare play contains the most deaths?",
    options: { A: "Hamlet", B: "Macbeth", C: "Titus Andronicus" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 10,
    round: "General Knowledge",
    question: "Which metal has the highest electrical conductivity?",
    options: { A: "Copper", B: "Gold", C: "Silver" },
    correctOption: "C",
    type: "multiple-choice"
  },

  // ROUND 2: Music Knowledge (10 questions)
  {
    id: 11,
    round: "Music Knowledge",
    question: "Who spent the most weeks at UK number one during the 1990s?",
    options: { A: "Spice Girls", B: "Oasis", C: "Take That" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 12,
    round: "Music Knowledge",
    question: "Which song was UK Christmas number one in 1984?",
    options: { A: "Do They Know It's Christmas?", B: "Last Christmas", C: "Merry Xmas Everybody" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 13,
    round: "Music Knowledge",
    question: "Who had a UK number one with Tainted Love in 1981?",
    options: { A: "Soft Cell", B: "Depeche Mode", C: "Yazoo" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 14,
    round: "Music Knowledge",
    question: "Which artist replaced themselves at number one in the UK charts in 1997?",
    options: { A: "Elton John", B: "Oasis", C: "Spice Girls" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 15,
    round: "Music Knowledge",
    question: "Who held the UK number one spot the longest in the 2000s?",
    options: { A: "Rihanna", B: "Eminem", C: "Madonna" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 16,
    round: "Music Knowledge",
    question: "Which band released Brothers in Arms, the first CD to sell over one million copies?",
    options: { A: "Dire Straits", B: "U2", C: "Pink Floyd" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 17,
    round: "Music Knowledge",
    question: "Who had a hit with Fast Car in 1988?",
    options: { A: "Tracy Chapman", B: "Joan Armatrading", C: "Suzanne Vega" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 18,
    round: "Music Knowledge",
    question: "Which song famously spent 16 weeks at UK number one in 1955?",
    options: { A: "Rock Around the Clock", B: "Unchained Melody", C: "Jailhouse Rock" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 19,
    round: "Music Knowledge",
    question: "Which artist has the most UK number one singles without ever reaching number one in the US?",
    options: { A: "Cliff Richard", B: "Kylie Minogue", C: "Westlife" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 20,
    round: "Music Knowledge",
    question: "Who broke the Beatles' record for consecutive UK number one singles in the 1990s?",
    options: { A: "Take That", B: "Spice Girls", C: "Boyzone" },
    correctOption: "B",
    type: "multiple-choice"
  },

  // ROUND 3: Logos & Brands (5 questions) - Placeholder images
  {
    id: 21,
    round: "Logos & Brands",
    question: "Which brand's logo was inspired by the wing of a Greek goddess?",
    options: { A: "Nike", B: "Hermes", C: "Adidas" },
    correctOption: "A",
    type: "multiple-choice",
    image: "/quiz/logo-placeholder.png"
  },
  {
    id: 22,
    round: "Logos & Brands",
    question: "Which company originally used a rainbow-striped logo?",
    options: { A: "IBM", B: "Apple", C: "Google" },
    correctOption: "B",
    type: "multiple-choice",
    image: "/quiz/logo-placeholder.png"
  },
  {
    id: 23,
    round: "Logos & Brands",
    question: "Which brand name translates to \"three stripes\"?",
    options: { A: "Adidas", B: "Puma", C: "Reebok" },
    correctOption: "A",
    type: "multiple-choice",
    image: "/quiz/logo-placeholder.png"
  },
  {
    id: 24,
    round: "Logos & Brands",
    question: "Which logo was redesigned in 2010 to remove all text globally?",
    options: { A: "Starbucks", B: "Pepsi", C: "Mastercard" },
    correctOption: "A",
    type: "multiple-choice",
    image: "/quiz/logo-placeholder.png"
  },
  {
    id: 25,
    round: "Logos & Brands",
    question: "Which brand's logo is based on a fingerprint?",
    options: { A: "LG", B: "Samsung", C: "Sony" },
    correctOption: "A",
    type: "multiple-choice",
    image: "/quiz/logo-placeholder.png"
  },

  // ROUND 4: Picture Round – Celebrities (5 questions) - Placeholder images
  {
    id: 26,
    round: "Celebrities",
    question: "Actor known for method acting and weight transformations",
    options: { A: "Christian Bale", B: "Joaquin Phoenix", C: "Jared Leto" },
    correctOption: "A",
    type: "multiple-choice",
    image: "/quiz/celebrity-placeholder.png"
  },
  {
    id: 27,
    round: "Celebrities",
    question: "British actress who has won three Oscars",
    options: { A: "Judi Dench", B: "Meryl Streep", C: "Maggie Smith" },
    correctOption: "B",
    type: "multiple-choice",
    image: "/quiz/celebrity-placeholder.png"
  },
  {
    id: 28,
    round: "Celebrities",
    question: "Musician famous for face paint and theatrical performances",
    options: { A: "Alice Cooper", B: "Gene Simmons", C: "Marilyn Manson" },
    correctOption: "B",
    type: "multiple-choice",
    image: "/quiz/celebrity-placeholder.png"
  },
  {
    id: 29,
    round: "Celebrities",
    question: "Actor who starred in both Gladiator and A Beautiful Mind",
    options: { A: "Russell Crowe", B: "Joaquin Phoenix", C: "Gerard Butler" },
    correctOption: "A",
    type: "multiple-choice",
    image: "/quiz/celebrity-placeholder.png"
  },
  {
    id: 30,
    round: "Celebrities",
    question: "British TV presenter and polymath",
    options: { A: "Hugh Laurie", B: "Stephen Fry", C: "Alan Davies" },
    correctOption: "B",
    type: "multiple-choice",
    image: "/quiz/celebrity-placeholder.png"
  },

  // ROUND 5: History (5 questions)
  {
    id: 31,
    round: "History",
    question: "The Magna Carta was signed in which year?",
    options: { A: "1215", B: "1315", C: "1415" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 32,
    round: "History",
    question: "Which empire collapsed first?",
    options: { A: "Roman", B: "Ottoman", C: "Austro-Hungarian" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 33,
    round: "History",
    question: "Who was UK Prime Minister during the Suez Crisis?",
    options: { A: "Harold Macmillan", B: "Anthony Eden", C: "Winston Churchill" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 34,
    round: "History",
    question: "What year did women gain the vote on equal terms with men in the UK?",
    options: { A: "1918", B: "1928", C: "1938" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 35,
    round: "History",
    question: "Which war ended with the Treaty of Versailles?",
    options: { A: "World War I", B: "World War II", C: "Franco-Prussian War" },
    correctOption: "A",
    type: "multiple-choice"
  },

  // ROUND 6: Geography (5 questions)
  {
    id: 36,
    round: "Geography",
    question: "Which country has the most bordering nations?",
    options: { A: "China", B: "Russia", C: "Brazil" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 37,
    round: "Geography",
    question: "What is the capital of Sri Lanka?",
    options: { A: "Colombo", B: "Kandy", C: "Sri Jayawardenepura Kotte" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 38,
    round: "Geography",
    question: "Which sea is the saltiest?",
    options: { A: "Dead Sea", B: "Red Sea", C: "Caspian Sea" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 39,
    round: "Geography",
    question: "Which mountain range separates Europe and Asia?",
    options: { A: "Alps", B: "Urals", C: "Caucasus" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 40,
    round: "Geography",
    question: "Which country has the most UNESCO World Heritage Sites?",
    options: { A: "China", B: "Italy", C: "Spain" },
    correctOption: "B",
    type: "multiple-choice"
  },

  // ROUND 7: Sport (5 questions)
  {
    id: 41,
    round: "Sport",
    question: "Which country has won the Rugby World Cup the most times?",
    options: { A: "England", B: "New Zealand", C: "South Africa" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 42,
    round: "Sport",
    question: "How many holes are played in a standard round of golf?",
    options: { A: "9", B: "18", C: "27" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 43,
    round: "Sport",
    question: "Which boxer retired undefeated with 49 wins?",
    options: { A: "Mike Tyson", B: "Floyd Mayweather", C: "Manny Pacquiao" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 44,
    round: "Sport",
    question: "The Ballon d'Or is awarded in which sport?",
    options: { A: "Football", B: "Tennis", C: "Cricket" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 45,
    round: "Sport",
    question: "In athletics, what distance is a marathon?",
    options: { A: "26.2 miles", B: "24 miles", C: "25 miles" },
    correctOption: "A",
    type: "multiple-choice"
  },

  // ROUND 8: Riddles (5 questions)
  {
    id: 46,
    round: "Riddles",
    question: "What has a heart that doesn't beat?",
    options: { A: "Artichoke", B: "Clock", C: "Mountain" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 47,
    round: "Riddles",
    question: "What can travel around the world while staying in one place?",
    options: { A: "Cloud", B: "Stamp", C: "Shadow" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 48,
    round: "Riddles",
    question: "What has a thumb and four fingers but isn't alive?",
    options: { A: "Glove", B: "Coat", C: "Shoe" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 49,
    round: "Riddles",
    question: "What goes up but never comes down?",
    options: { A: "Age", B: "Smoke", C: "Temperature" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 50,
    round: "Riddles",
    question: "What has many teeth but cannot bite?",
    options: { A: "Zipper", B: "Comb", C: "Saw" },
    correctOption: "B",
    type: "multiple-choice"
  },

  // ROUND 9: Liverpool FC History (5 questions)
  {
    id: 51,
    round: "Liverpool FC History",
    question: "Liverpool's first European Cup win was in which year?",
    options: { A: "1975", B: "1977", C: "1979" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 52,
    round: "Liverpool FC History",
    question: "Which manager signed Kenny Dalglish as a player?",
    options: { A: "Bob Paisley", B: "Bill Shankly", C: "Joe Fagan" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 53,
    round: "Liverpool FC History",
    question: "Liverpool's record home unbeaten run was broken in which season?",
    options: { A: "2019–20", B: "2020–21", C: "2018–19" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 54,
    round: "Liverpool FC History",
    question: "Which club did Liverpool beat in the 2005 Champions League final?",
    options: { A: "Juventus", B: "AC Milan", C: "Bayern Munich" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 55,
    round: "Liverpool FC History",
    question: "Who captained Liverpool in the 1984 European Cup Final?",
    options: { A: "Graeme Souness", B: "Phil Thompson", C: "Alan Hansen" },
    correctOption: "C",
    type: "multiple-choice"
  },

  // ROUND 10: Liverpool City History (5 questions)
  {
    id: 56,
    round: "Liverpool City History",
    question: "Liverpool became a city in which year?",
    options: { A: "1207", B: "1700", C: "1880" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 57,
    round: "Liverpool City History",
    question: "Which dock is the largest single enclosed dock system in the world?",
    options: { A: "Albert Dock", B: "Stanley Dock", C: "Bramley-Moore Dock" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 58,
    round: "Liverpool City History",
    question: "Which famous shipping line was headquartered in Liverpool?",
    options: { A: "Cunard", B: "White Star", C: "P&O" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 59,
    round: "Liverpool City History",
    question: "Which Liverpool building was the tallest in Europe when completed in 1911?",
    options: { A: "Liver Building", B: "Anglican Cathedral", C: "St George's Hall" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 60,
    round: "Liverpool City History",
    question: "Liverpool was granted European Capital of Culture in which year?",
    options: { A: "2006", B: "2008", C: "2010" },
    correctOption: "B",
    type: "multiple-choice"
  },

  // BONUS ROUND: Tie-Breaker
  {
    id: 61,
    round: "Tie-Breaker",
    question: "How many total goals has Liverpool FC scored all time?",
    options: { A: "9,500", B: "10,500", C: "11,500" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 62,
    round: "Tie-Breaker",
    question: "How many keys on a standard piano?",
    options: { A: "82", B: "85", C: "88" },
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
