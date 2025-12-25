export interface Question {
  id: number;
  round: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctOption: 'A' | 'B' | 'C' | 'D';
}

export const questions: Question[] = [
  // Round 1: Christmas Classics
  {
    id: 1,
    round: "Christmas Classics",
    question: "In 'Home Alone', where are the McCallisters going on holiday when they leave Kevin behind?",
    options: {
      A: "London",
      B: "Paris",
      C: "Rome",
      D: "Madrid"
    },
    correctOption: "B"
  },
  {
    id: 2,
    round: "Christmas Classics",
    question: "What colour is the Grinch?",
    options: {
      A: "Red",
      B: "Blue",
      C: "Green",
      D: "Purple"
    },
    correctOption: "C"
  },
  {
    id: 3,
    round: "Christmas Classics",
    question: "In 'Elf', what is Buddy's favourite food group?",
    options: {
      A: "Chocolate",
      B: "Candy",
      C: "Sugar",
      D: "Syrup"
    },
    correctOption: "C"
  },
  // Round 2: Christmas Music
  {
    id: 4,
    round: "Christmas Music",
    question: "Who sang 'Last Christmas' originally?",
    options: {
      A: "Take That",
      B: "Wham!",
      C: "Spandau Ballet",
      D: "Duran Duran"
    },
    correctOption: "B"
  },
  {
    id: 5,
    round: "Christmas Music",
    question: "In '12 Days of Christmas', how many swans are swimming?",
    options: {
      A: "Five",
      B: "Six",
      C: "Seven",
      D: "Eight"
    },
    correctOption: "C"
  },
  {
    id: 6,
    round: "Christmas Music",
    question: "Which reindeer is named after a famous comet?",
    options: {
      A: "Dasher",
      B: "Comet",
      C: "Cupid",
      D: "Blitzen"
    },
    correctOption: "B"
  },
  // Round 3: Christmas Traditions
  {
    id: 7,
    round: "Christmas Traditions",
    question: "What do people traditionally put on top of a Christmas tree?",
    options: {
      A: "Star or Angel",
      B: "Snowflake",
      C: "Bell",
      D: "Candy Cane"
    },
    correctOption: "A"
  },
  {
    id: 8,
    round: "Christmas Traditions",
    question: "Which country started the tradition of putting up a Christmas tree?",
    options: {
      A: "England",
      B: "USA",
      C: "Germany",
      D: "France"
    },
    correctOption: "C"
  },
  {
    id: 9,
    round: "Christmas Traditions",
    question: "What do you traditionally hang on a fireplace at Christmas?",
    options: {
      A: "Wreaths",
      B: "Stockings",
      C: "Lights",
      D: "Tinsel"
    },
    correctOption: "B"
  },
  // Round 4: Christmas Food & Drink
  {
    id: 10,
    round: "Christmas Food & Drink",
    question: "What vegetable is traditionally left out for Santa's reindeer?",
    options: {
      A: "Parsnip",
      B: "Potato",
      C: "Carrot",
      D: "Sprout"
    },
    correctOption: "C"
  }
];

export const getQuestionById = (id: number): Question | undefined => {
  return questions.find(q => q.id === id);
};

export const getTotalQuestions = (): number => {
  return questions.length;
};
