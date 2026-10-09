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
  /** Points for a correct answer (default 1). Doubled on every 10th question. */
  points?: number;
  /** Optional per-question timer override in seconds */
  timerSeconds?: number;
  /** What the quizmaster plays on the TV for audio rounds */
  clip?: string;
  /** Optional audio file URL for the clip */
  audio?: string;
  image?: string;
  artist?: string;
  year?: number;
}

export const questions: Question[] = [
  // ROUND 1: Eight Decades of Ray (10 questions)
  {
    id: 1,
    round: "Eight Decades of Ray",
    question: "Ray was born in the 1940s. Which famous British wartime Prime Minister was still in office at the end of the Second World War in 1945?",
    options: { A: "Neville Chamberlain", B: "Winston Churchill", C: "Clement Attlee" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 2,
    round: "Eight Decades of Ray",
    question: "Which British monarch came to the throne in 1952?",
    options: { A: "Queen Elizabeth II", B: "King George VI", C: "Queen Victoria" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 3,
    round: "Eight Decades of Ray",
    question: "Which Liverpool band released \"Love Me Do\" in 1962?",
    options: { A: "The Rolling Stones", B: "The Searchers", C: "The Beatles" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 4,
    round: "Eight Decades of Ray",
    question: "England won the FIFA World Cup in 1966. Which country did they beat in the final?",
    options: { A: "Brazil", B: "West Germany", C: "Argentina" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 5,
    round: "Eight Decades of Ray",
    question: "Which film character, first played by Sean Connery in 1962, has the code number 007?",
    options: { A: "James Bond", B: "Harry Palmer", C: "Austin Powers" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 6,
    round: "Eight Decades of Ray",
    question: "Which Swedish group won the Eurovision Song Contest in 1974 with \"Waterloo\"?",
    options: { A: "Boney M", B: "Ace of Base", C: "ABBA" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 7,
    round: "Eight Decades of Ray",
    question: "In 1981, Prince Charles married which woman at St Paul's Cathedral?",
    options: { A: "Camilla Parker Bowles", B: "Lady Diana Spencer", C: "Sarah Ferguson" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 8,
    round: "Eight Decades of Ray",
    question: "Which British band released \"Wonderwall\" in 1995?",
    options: { A: "Blur", B: "Pulp", C: "Oasis" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 9,
    round: "Eight Decades of Ray",
    question: "Which company launched the first iPhone in 2007?",
    options: { A: "Apple", B: "Nokia", C: "Samsung" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 10,
    round: "Eight Decades of Ray",
    question: "Which city hosted the 2012 Summer Olympic Games?",
    options: { A: "Beijing", B: "Rio de Janeiro", C: "London" },
    correctOption: "C",
    type: "multiple-choice"
  },

  // ROUND 2: Across the Decades (10 questions — album covers, who am I, lyrics, Liverpool music)
  {
    id: 11,
    round: "Across the Decades",
    question: "Take a look at the TV. Name the album.",
    image: "/quiz/abbey-road.png",
    options: { A: "Rubber Soul", B: "Abbey Road", C: "Revolver" },
    correctOption: "B",
    timerSeconds: 20,
    type: "multiple-choice"
  },
  {
    id: 12,
    round: "Across the Decades",
    question: "Take a look at the TV. Which band released this album?",
    image: "/quiz/dark-side-moon.png",
    options: { A: "Pink Floyd", B: "Led Zeppelin", C: "Genesis" },
    correctOption: "A",
    timerSeconds: 20,
    type: "multiple-choice"
  },
  {
    id: 13,
    round: "Across the Decades",
    question: "Who am I? I was born Farrokh Bulsara, fronted one of Britain's biggest bands and performed at Live Aid in 1985.",
    options: { A: "Elton John", B: "David Bowie", C: "Freddie Mercury" },
    correctOption: "C",
    timerSeconds: 20,
    type: "multiple-choice"
  },
  {
    id: 14,
    round: "Across the Decades",
    question: "Who am I? My real name is Reginald Kenneth Dwight. I have sold hundreds of millions of records and was born in Middlesex in 1947.",
    options: { A: "Rod Stewart", B: "Elton John", C: "Barry Manilow" },
    correctOption: "B",
    timerSeconds: 20,
    type: "multiple-choice"
  },
  {
    id: 15,
    round: "Across the Decades",
    question: "Finish the lyric — The Beatles: \"Well, she was just seventeen…\"",
    options: { A: "\"You know what I mean.\"", B: "\"And I love her so.\"", C: "\"She's the girl for me.\"" },
    correctOption: "A",
    timerSeconds: 20,
    type: "multiple-choice"
  },
  {
    id: 16,
    round: "Across the Decades",
    question: "Finish the lyric — Oasis: \"Today is gonna be the day…\"",
    options: { A: "\"Backbeat, the word is on the street.\"", B: "\"I don't believe that anybody feels the way I do.\"", C: "\"That they're gonna throw it back to you.\"" },
    correctOption: "C",
    timerSeconds: 20,
    type: "multiple-choice"
  },
  {
    id: 17,
    round: "Across the Decades",
    question: "Which Liverpool band had huge 1980s hits with \"Relax\" and \"Two Tribes\"?",
    options: { A: "Dead or Alive", B: "Frankie Goes to Hollywood", C: "Bronski Beat" },
    correctOption: "B",
    timerSeconds: 20,
    type: "multiple-choice"
  },
  {
    id: 18,
    round: "Across the Decades",
    question: "Which Liverpool-born singer had hits including \"Anyone Who Had a Heart\" and later became the presenter of Blind Date?",
    options: { A: "Cilla Black", B: "Lulu", C: "Dusty Springfield" },
    correctOption: "A",
    timerSeconds: 20,
    type: "multiple-choice"
  },
  {
    id: 19,
    round: "Across the Decades",
    question: "Which Swedish group became international stars after winning Eurovision in 1974 with \"Waterloo\"?",
    options: { A: "Roxette", B: "Ace of Base", C: "ABBA" },
    correctOption: "C",
    timerSeconds: 20,
    type: "multiple-choice"
  },
  {
    id: 20,
    round: "Across the Decades",
    question: "The hard one: which was the first Beatles single to reach Number One on the UK singles chart?",
    options: { A: "\"Please Please Me\"", B: "\"From Me to You\"", C: "\"She Loves You\"" },
    correctOption: "B",
    timerSeconds: 20,
    type: "multiple-choice"
  },

  // ROUND 3: Who's That? Hard Mode (10 questions — photo round)
  {
    id: 21,
    round: "Who's That? Hard Mode",
    question: "Which music icon is this?",
    clip: "Childhood photo: Freddie Mercury",
    options: { A: "Freddie Mercury", B: "Elvis Presley", C: "Frank Sinatra" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 22,
    round: "Who's That? Hard Mode",
    question: "Who is this?",
    clip: "Very early career photo: Helen Mirren",
    options: { A: "Maggie Smith", B: "Vanessa Redgrave", C: "Helen Mirren" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 23,
    round: "Who's That? Hard Mode",
    question: "Who do these belong to?",
    clip: "Eyes and eyebrows only: Paul McCartney",
    options: { A: "Paul McCartney", B: "John Lennon", C: "George Harrison" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 24,
    round: "Who's That? Hard Mode",
    question: "Which singer is this?",
    clip: "Mouth and chin only: Mick Jagger",
    options: { A: "Rod Stewart", B: "Mick Jagger", C: "David Bowie" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 25,
    round: "Who's That? Hard Mode",
    question: "Who is this?",
    clip: "Heavily blurred face: Michael Caine",
    options: { A: "Sean Connery", B: "Roger Moore", C: "Michael Caine" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 26,
    round: "Who's That? Hard Mode",
    question: "Which famous British actor is this?",
    clip: "Black-and-white young photo: Judi Dench",
    options: { A: "Judi Dench", B: "Julie Andrews", C: "Angela Lansbury" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 27,
    round: "Who's That? Hard Mode",
    question: "Name both people.",
    clip: "Face mash-up: David Bowie + Elton John",
    options: { A: "David Bowie and Elton John", B: "David Bowie and Rod Stewart", C: "Elton John and Freddie Mercury" },
    correctOption: "A",
    points: 2,
    type: "multiple-choice"
  },
  {
    id: 28,
    round: "Who's That? Hard Mode",
    question: "Which sporting legend is this?",
    clip: "Silhouette only: Muhammad Ali",
    options: { A: "Mike Tyson", B: "Muhammad Ali", C: "Joe Frazier" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 29,
    round: "Who's That? Hard Mode",
    question: "Which Liverpool legend is this?",
    clip: "Young footballer photo: Kenny Dalglish",
    options: { A: "Kevin Keegan", B: "Ian Rush", C: "Kenny Dalglish" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 30,
    round: "Who's That? Hard Mode",
    question: "Which member of the family is this?",
    clip: "Old family photograph: Ray, aged roughly 20 to 30",
    options: { A: "Ray", B: "Ray's brother", C: "Ray's dad" },
    correctOption: "A",
    points: 2,
    type: "multiple-choice"
  },

  // ROUND 4: Liverpool FC, Proper Reds Only (10 questions)
  {
    id: 31,
    round: "Liverpool FC, Proper Reds Only",
    question: "Which club did Liverpool beat in their first European Cup final in 1977?",
    options: { A: "Bayern Munich", B: "Borussia Mönchengladbach", C: "Borussia Dortmund" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 32,
    round: "Liverpool FC, Proper Reds Only",
    question: "Who scored Liverpool's first-ever goal in a European Cup final?",
    options: { A: "Phil Neal", B: "Kenny Dalglish", C: "Terry McDermott" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 33,
    round: "Liverpool FC, Proper Reds Only",
    question: "Which player scored the only goal when Liverpool beat Real Madrid in the 1981 European Cup final?",
    options: { A: "Kenny Dalglish", B: "Alan Kennedy", C: "Ian Rush" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 34,
    round: "Liverpool FC, Proper Reds Only",
    question: "Which club did Liverpool sign Ian Rush from in 1980?",
    options: { A: "Chester City", B: "Wrexham", C: "Tranmere Rovers" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 35,
    round: "Liverpool FC, Proper Reds Only",
    question: "Who holds the record for the most competitive appearances for Liverpool?",
    options: { A: "Steven Gerrard", B: "Jamie Carragher", C: "Ian Callaghan" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 36,
    round: "Liverpool FC, Proper Reds Only",
    question: "Which Liverpool manager became the first manager to win the European Cup three times?",
    options: { A: "Bill Shankly", B: "Bob Paisley", C: "Joe Fagan" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 37,
    round: "Liverpool FC, Proper Reds Only",
    question: "Who captained Liverpool in the 1984 European Cup final against Roma?",
    options: { A: "Kenny Dalglish", B: "Phil Neal", C: "Graeme Souness" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 38,
    round: "Liverpool FC, Proper Reds Only",
    question: "Which Liverpool player became the first from the club to win the Ballon d'Or?",
    options: { A: "Michael Owen", B: "Steven Gerrard", C: "Robbie Fowler" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 39,
    round: "Liverpool FC, Proper Reds Only",
    question: "Liverpool completed the League and FA Cup double in 1986. Who scored twice in the FA Cup final against Everton?",
    options: { A: "Kenny Dalglish", B: "Ian Rush", C: "John Wark" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 40,
    round: "Liverpool FC, Proper Reds Only",
    question: "Which Liverpool goalkeeper famously used the 'spaghetti legs' routine during the penalty shootout in the 1984 European Cup final?",
    options: { A: "Ray Clemence", B: "Jerzy Dudek", C: "Bruce Grobbelaar" },
    correctOption: "C",
    type: "multiple-choice"
  },

  // ROUND 5: Screen, Stage & Culture (10 questions)
  {
    id: 41,
    round: "Screen, Stage & Culture",
    question: "Which actor played Del Boy in Only Fools and Horses?",
    options: { A: "Nicholas Lyndhurst", B: "David Jason", C: "John Sullivan" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 42,
    round: "Screen, Stage & Culture",
    question: "What was the name of the pub regularly visited by the characters in The Royle Family?",
    options: { A: "The Feathers", B: "The Rovers Return", C: "The Queen Vic" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 43,
    round: "Screen, Stage & Culture",
    question: "Which actor played Alf Garnett in Till Death Us Do Part?",
    options: { A: "Tom Courtenay", B: "Warren Mitchell", C: "Albert Finney" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 44,
    round: "Screen, Stage & Culture",
    question: "Which long-running ITV soap first aired in December 1960?",
    options: { A: "Emmerdale Farm", B: "Coronation Street", C: "Crossroads" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 45,
    round: "Screen, Stage & Culture",
    question: "Who played the title character in the original 1969 film The Italian Job?",
    options: { A: "Noël Coward", B: "Michael Caine", C: "Tommy Steele" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 46,
    round: "Screen, Stage & Culture",
    question: "Which comedian created and starred as Alan Partridge?",
    options: { A: "Steve Coogan", B: "Chris Morris", C: "Ricky Gervais" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 47,
    round: "Screen, Stage & Culture",
    question: "What was the name of the fictional holiday camp in the sitcom Hi-de-Hi!?",
    options: { A: "Butlin's", B: "Maplins", C: "Pontin's" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 48,
    round: "Screen, Stage & Culture",
    question: "Which actor played Inspector Morse in the original television series?",
    options: { A: "Alec Guinness", B: "John Thaw", C: "Alan Bates" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 49,
    round: "Screen, Stage & Culture",
    question: "Which Liverpool-born comedian hosted Blind Date for nearly two decades?",
    options: { A: "Cilla Black", B: "Ken Dodd", C: "Les Dawson" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 50,
    round: "Screen, Stage & Culture",
    question: "Which British comedy duo were responsible for the catchphrase 'Bring me sunshine'?",
    options: { A: "The Two Ronnies", B: "Fry and Laurie", C: "Morecambe and Wise" },
    correctOption: "C",
    type: "multiple-choice"
  },

  // ROUND 6: The Ray & Marie Files (10 questions)
  {
    id: 51,
    round: "The Ray & Marie Files",
    question: "In what year was Ray born?",
    options: { A: "1946", B: "1948", C: "1950" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 52,
    round: "The Ray & Marie Files",
    question: "What did Ray deliver in his early days?",
    options: { A: "Newspapers", B: "Milk", C: "Bread" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 53,
    round: "The Ray & Marie Files",
    question: "What was the door number of Ray and Marie's first flat?",
    options: { A: "12", B: "26", C: "16" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 54,
    round: "The Ray & Marie Files",
    question: "Where did Ray first meet Marie?",
    options: { A: "At a dance", B: "At a wedding", C: "At work" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 55,
    round: "The Ray & Marie Files",
    question: "What school did Ray go to?",
    options: { A: "Saint Wilfred's", B: "Saint Hugh's", C: "Saint Joseph's" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 56,
    round: "The Ray & Marie Files",
    question: "What was Ray and Marie's wedding song?",
    options: { A: "Twist and Shout by The Beatles", B: "I Saw Her Standing There by The Beatles", C: "Can't Buy Me Love by The Beatles" },
    correctOption: "B",
    points: 2,
    type: "multiple-choice"
  },
  {
    id: 57,
    round: "The Ray & Marie Files",
    question: "What song was Number One in the month Ray and Marie got married?",
    options: { A: "A Hard Day's Night by The Beatles", B: "Reach Out I'll Be There by The Four Tops", C: "Downtown by Petula Clark" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 58,
    round: "The Ray & Marie Files",
    question: "Where was Ray living when he first met Marie?",
    options: { A: "16 Upper Mann Street", B: "43 Bradley Road", C: "22 Knotty Ash Road" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 59,
    round: "The Ray & Marie Files",
    question: "Who played the organ at Ray and Marie's wedding?",
    options: { A: "Marie's old headmistress", B: "The church verger", C: "Ray's sister" },
    correctOption: "A",
    points: 2,
    type: "multiple-choice"
  },
  {
    id: 60,
    round: "The Ray & Marie Files",
    question: "What was the name of the street that Marie lived on?",
    options: { A: "Bradley Road", B: "Knotty Ash Road", C: "Upper Mann Street" },
    correctOption: "C",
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
