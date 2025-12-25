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
  spotifyUrl?: string;
}

export const questions: Question[] = [
  // ROUND 1: General Knowledge (10 questions)
  {
    id: 1,
    round: "General Knowledge",
    question: "What is the only metal that is liquid at room temperature?",
    options: { A: "Gallium", B: "Mercury", C: "Sodium" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 2,
    round: "General Knowledge",
    question: "Which country has won the most Eurovision Song Contests?",
    options: { A: "Sweden", B: "Ireland", C: "UK" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 3,
    round: "General Knowledge",
    question: "Which invention came first?",
    options: { A: "Bicycle", B: "Steam train", C: "Light bulb" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 4,
    round: "General Knowledge",
    question: "Which planet has the most moons?",
    options: { A: "Jupiter", B: "Saturn", C: "Uranus" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 5,
    round: "General Knowledge",
    question: "What does the 'E' in postcode E1 stand for?",
    options: { A: "East", B: "England", C: "Europe" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 6,
    round: "General Knowledge",
    question: "Which Shakespeare play is the longest?",
    options: { A: "Macbeth", B: "Hamlet", C: "King Lear" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 7,
    round: "General Knowledge",
    question: "What is the capital of New Zealand?",
    options: { A: "Auckland", B: "Wellington", C: "Christchurch" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 8,
    round: "General Knowledge",
    question: "Which language has the most native speakers worldwide?",
    options: { A: "English", B: "Spanish", C: "Mandarin Chinese" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 9,
    round: "General Knowledge",
    question: "What does DIY stand for?",
    options: { A: "Do It Yourself", B: "Design It Yourself", C: "Develop It Yourself" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 10,
    round: "General Knowledge",
    question: "Which country has the longest coastline in the world?",
    options: { A: "Russia", B: "Australia", C: "Canada" },
    correctOption: "C",
    type: "multiple-choice"
  },

  // ROUND 2: Picture Round (10 questions)
  {
    id: 11,
    round: "Picture Round",
    question: "Celebrity eyes only - Who is this?",
    options: { A: "Tom Hardy", B: "Cillian Murphy", C: "Jude Law" },
    correctOption: "B",
    type: "multiple-choice",
    image: "/quiz/question-11.png"
  },
  {
    id: 12,
    round: "Picture Round",
    question: "Celebrity silhouette - Who is this?",
    options: { A: "Elton John", B: "Mick Jagger", C: "David Bowie" },
    correctOption: "C",
    type: "multiple-choice",
    image: "/quiz/question-12.png"
  },
  {
    id: 13,
    round: "Picture Round",
    question: "Early career celebrity photo - Who is this?",
    options: { A: "Glenn Close", B: "Meryl Streep", C: "Jane Fonda" },
    correctOption: "B",
    type: "multiple-choice",
    image: "/quiz/question-13.png"
  },
  {
    id: 14,
    round: "Picture Round",
    question: "Logo showing arrow only - Which company?",
    options: { A: "FedEx", B: "Amazon", C: "Nike" },
    correctOption: "B",
    type: "multiple-choice",
    image: "/quiz/question-14.png"
  },
  {
    id: 15,
    round: "Picture Round",
    question: "Red background, white curved script - Which brand?",
    options: { A: "Kellogg's", B: "Coca-Cola", C: "Levi's" },
    correctOption: "B",
    type: "multiple-choice",
    image: "/quiz/question-15.png"
  },
  {
    id: 16,
    round: "Picture Round",
    question: "Landmark from ground looking up - What is this?",
    options: { A: "Eiffel Tower", B: "Statue of Liberty", C: "Christ the Redeemer" },
    correctOption: "B",
    type: "multiple-choice",
    image: "/quiz/question-16.png"
  },
  {
    id: 17,
    round: "Picture Round",
    question: "Interior ceiling detail - Which building?",
    options: { A: "Notre Dame", B: "Vatican", C: "Sagrada Família" },
    correctOption: "C",
    type: "multiple-choice",
    image: "/quiz/question-17.png"
  },
  {
    id: 18,
    round: "Picture Round",
    question: "Stone lions and fountains - Which square?",
    options: { A: "Piccadilly Circus", B: "Trafalgar Square", C: "Times Square" },
    correctOption: "B",
    type: "multiple-choice",
    image: "/quiz/question-18.png"
  },
  {
    id: 19,
    round: "Picture Round",
    question: "Historic logo version - Which company?",
    options: { A: "BP", B: "Shell", C: "Texaco" },
    correctOption: "B",
    type: "multiple-choice",
    image: "/quiz/question-19.png"
  },
  {
    id: 20,
    round: "Picture Round",
    question: "Celebrity with iconic prop (no face) - Who is this?",
    options: { A: "Stephen Fry", B: "Hugh Grant", C: "Rowan Atkinson" },
    correctOption: "A",
    type: "multiple-choice",
    image: "/quiz/question-20.png"
  },

  // ROUND 3: Music Round (10 questions)
  {
    id: 21,
    round: "Music Round",
    question: "Name the Artist and Year: Bohemian Rhapsody",
    options: { A: "Queen", B: "The Beatles", C: "Led Zeppelin" },
    correctOption: "A",
    type: "music",
    artist: "Queen",
    year: 1975,
    spotifyUrl: "https://open.spotify.com/track/4u7EnebtmKWzUH433cf5Qv"
  },
  {
    id: 22,
    round: "Music Round",
    question: "Name the Artist and Year: Imagine",
    options: { A: "Paul McCartney", B: "John Lennon", C: "George Harrison" },
    correctOption: "B",
    type: "music",
    artist: "John Lennon",
    year: 1971,
    spotifyUrl: "https://open.spotify.com/track/0OnzB7ZlwHIWKAnM8G2XZg"
  },
  {
    id: 23,
    round: "Music Round",
    question: "Name the Artist and Year: Dancing Queen",
    options: { A: "Bee Gees", B: "ABBA", C: "Donna Summer" },
    correctOption: "B",
    type: "music",
    artist: "ABBA",
    year: 1976,
    spotifyUrl: "https://open.spotify.com/track/0GjEhVFGZW8afUYGChu3Rr"
  },
  {
    id: 24,
    round: "Music Round",
    question: "Name the Artist and Year: Sweet Caroline",
    options: { A: "Elvis Presley", B: "Neil Diamond", C: "Tom Jones" },
    correctOption: "B",
    type: "music",
    artist: "Neil Diamond",
    year: 1969,
    spotifyUrl: "https://open.spotify.com/track/62AuGbAkt8Ox2IrFFb8GKV"
  },
  {
    id: 25,
    round: "Music Round",
    question: "Name the Artist and Year: Billie Jean",
    options: { A: "Prince", B: "Michael Jackson", C: "Stevie Wonder" },
    correctOption: "B",
    type: "music",
    artist: "Michael Jackson",
    year: 1983,
    spotifyUrl: "https://open.spotify.com/track/7J1uxwnxfQLu4APicE5Rnj"
  },
  {
    id: 26,
    round: "Music Round",
    question: "Name the Artist and Year: Smells Like Teen Spirit",
    options: { A: "Pearl Jam", B: "Nirvana", C: "Soundgarden" },
    correctOption: "B",
    type: "music",
    artist: "Nirvana",
    year: 1991,
    spotifyUrl: "https://open.spotify.com/track/4CeeEOM32jQcH3eN9Q2dGj"
  },
  {
    id: 27,
    round: "Music Round",
    question: "Name the Artist and Year: Wonderwall",
    options: { A: "Blur", B: "Oasis", C: "Pulp" },
    correctOption: "B",
    type: "music",
    artist: "Oasis",
    year: 1995,
    spotifyUrl: "https://open.spotify.com/track/1qPbGZqppFwLwcBC1JQ6Vr"
  },
  {
    id: 28,
    round: "Music Round",
    question: "Name the Artist and Year: Rolling in the Deep",
    options: { A: "Amy Winehouse", B: "Adele", C: "Duffy" },
    correctOption: "B",
    type: "music",
    artist: "Adele",
    year: 2010,
    spotifyUrl: "https://open.spotify.com/track/4OSBTYWVwsQhGLF9NHvIbR"
  },
  {
    id: 29,
    round: "Music Round",
    question: "Name the Artist and Year: Don't Stop Believin'",
    options: { A: "Foreigner", B: "Journey", C: "Boston" },
    correctOption: "B",
    type: "music",
    artist: "Journey",
    year: 1981,
    spotifyUrl: "https://open.spotify.com/track/77NNZQSqzLNqh2A9JhLRkg"
  },
  {
    id: 30,
    round: "Music Round",
    question: "Name the Artist and Year: Shape of You",
    options: { A: "Justin Bieber", B: "Ed Sheeran", C: "Shawn Mendes" },
    correctOption: "B",
    type: "music",
    artist: "Ed Sheeran",
    year: 2017,
    spotifyUrl: "https://open.spotify.com/track/7qiZfU4dY1lWllzX7mPBI3"
  },

  // ROUND 4: History (5 questions)
  {
    id: 31,
    round: "History",
    question: "In which year did World War I end?",
    options: { A: "1914", B: "1918", C: "1921" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 32,
    round: "History",
    question: "Who was the first woman to win a Nobel Prize?",
    options: { A: "Marie Curie", B: "Florence Nightingale", C: "Rosalind Franklin" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 33,
    round: "History",
    question: "Which empire was ruled by Genghis Khan?",
    options: { A: "Ottoman", B: "Mongol", C: "Roman" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 34,
    round: "History",
    question: "When did the UK decimalise its currency?",
    options: { A: "1965", B: "1971", C: "1980" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 35,
    round: "History",
    question: "Which wall fell in 1989?",
    options: { A: "Iron Curtain", B: "Great Wall", C: "Berlin Wall" },
    correctOption: "C",
    type: "multiple-choice"
  },

  // ROUND 5: Geography (5 questions)
  {
    id: 36,
    round: "Geography",
    question: "Which is the largest hot desert in the world?",
    options: { A: "Gobi", B: "Sahara", C: "Arabian" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 37,
    round: "Geography",
    question: "What is the capital of Spain?",
    options: { A: "Barcelona", B: "Madrid", C: "Seville" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 38,
    round: "Geography",
    question: "Mount Fuji is in which country?",
    options: { A: "China", B: "South Korea", C: "Japan" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 39,
    round: "Geography",
    question: "Which European country has the most islands?",
    options: { A: "Greece", B: "Norway", C: "Sweden" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 40,
    round: "Geography",
    question: "Which ocean is the largest?",
    options: { A: "Atlantic", B: "Indian", C: "Pacific" },
    correctOption: "C",
    type: "multiple-choice"
  },

  // ROUND 6: Liverpool History & Sport (10 questions)
  {
    id: 41,
    round: "Liverpool",
    question: "In which year was Liverpool FC founded?",
    options: { A: "1888", B: "1892", C: "1901" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 42,
    round: "Liverpool",
    question: "What is Liverpool FC's home stadium?",
    options: { A: "Goodison Park", B: "Wembley", C: "Anfield" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 43,
    round: "Liverpool",
    question: "Who is Liverpool's all-time top goalscorer?",
    options: { A: "Steven Gerrard", B: "Ian Rush", C: "Robbie Fowler" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 44,
    round: "Liverpool",
    question: "How many European Cups has Liverpool won?",
    options: { A: "Five", B: "Six", C: "Seven" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 45,
    round: "Liverpool",
    question: "Which manager won the Champions League in 2005?",
    options: { A: "Jürgen Klopp", B: "Rafael Benítez", C: "Gérard Houllier" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 46,
    round: "Liverpool",
    question: "Which river runs through Liverpool?",
    options: { A: "Thames", B: "Mersey", C: "Severn" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 47,
    round: "Liverpool",
    question: "Which song is sung before every home game?",
    options: { A: "Hey Jude", B: "You'll Never Walk Alone", C: "Imagine" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 48,
    round: "Liverpool",
    question: "In what year did Liverpool win their first Premier League title?",
    options: { A: "2018", B: "2019", C: "2020" },
    correctOption: "C",
    type: "multiple-choice"
  },
  {
    id: 49,
    round: "Liverpool",
    question: "What is the name of the famous stand behind the goal?",
    options: { A: "The Kop", B: "The Main Stand", C: "The Anfield End" },
    correctOption: "A",
    type: "multiple-choice"
  },
  {
    id: 50,
    round: "Liverpool",
    question: "Which venue launched The Beatles' career?",
    options: { A: "Royal Albert Hall", B: "The Cavern Club", C: "Abbey Road" },
    correctOption: "B",
    type: "multiple-choice"
  },

  // BONUS ROUND: Tie-Breaker
  {
    id: 51,
    round: "Tie-Breaker",
    question: "How many total goals has Liverpool FC scored in all official competitions (all time)?",
    options: { A: "9,500", B: "10,500", C: "11,500" },
    correctOption: "B",
    type: "multiple-choice"
  },
  {
    id: 52,
    round: "Tie-Breaker",
    question: "How many keys are there on a standard piano?",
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
