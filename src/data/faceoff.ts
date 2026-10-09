import type { Question } from './questions';

// Championship Face-Off: the top two players after the main quiz go head to head.
// IDs start at 1001 so face-off answers never clash with main-quiz answers.
export const FACEOFF_ID_OFFSET = 1000;

export const faceoffQuestions: Question[] = [
  {
    id: FACEOFF_ID_OFFSET + 1,
    round: 'Championship Face-Off',
    question: 'Which planet in our solar system has the shortest day?',
    options: { A: 'Saturn', B: 'Jupiter', C: 'Mercury' },
    correctOption: 'B',
    type: 'multiple-choice',
  },
  {
    id: FACEOFF_ID_OFFSET + 2,
    round: 'Championship Face-Off',
    question: 'Which British author created the detective Hercule Poirot?',
    options: { A: 'Barbara Cartland', B: 'J.K. Rowling', C: 'Agatha Christie' },
    correctOption: 'C',
    type: 'multiple-choice',
  },
  {
    id: FACEOFF_ID_OFFSET + 3,
    round: 'Championship Face-Off',
    question: "Which country has won the men's FIFA World Cup more times than any other?",
    options: { A: 'Germany', B: 'Italy', C: 'Brazil' },
    correctOption: 'C',
    type: 'multiple-choice',
  },
  {
    id: FACEOFF_ID_OFFSET + 4,
    round: 'Championship Face-Off',
    question: 'What is the capital city of Slovenia?',
    options: { A: 'Ljubljana', B: 'Zagreb', C: 'Bratislava' },
    correctOption: 'A',
    type: 'multiple-choice',
  },
  {
    id: FACEOFF_ID_OFFSET + 5,
    round: 'Championship Face-Off',
    question:
      "THE GRAND PRIZE QUESTION — In the year Ray and Marie got married, England won the World Cup. Who scored the famous hat-trick in the final?",
    options: { A: 'Martin Peters', B: 'Geoff Hurst', C: 'Bobby Charlton' },
    correctOption: 'B',
    type: 'multiple-choice',
  },
];

// Sudden death, only played if the face-off is level after five questions.
// Closest answer wins — options are deliberately spaced so the true figure stands out.
export const suddenDeathQuestion: Question = {
  id: FACEOFF_ID_OFFSET + 6,
  round: 'Sudden Death',
  question: 'SUDDEN DEATH — Closest answer wins: approximately how many days are there in 80 years?',
  options: { A: 'About 24,500 days', B: 'About 29,220 days', C: 'About 33,800 days' },
  correctOption: 'B',
  type: 'multiple-choice',
};

// Everything the face-off can step through — 5 questions, then sudden death.
export const allFaceoffQuestions: Question[] = [...faceoffQuestions, suddenDeathQuestion];

export const isFaceoffQuestionId = (id: number) => id > FACEOFF_ID_OFFSET;
