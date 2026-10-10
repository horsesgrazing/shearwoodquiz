import type { Question } from './questions';

// Championship Face-Off: the top two players after the main quiz go head to head.
// IDs start at 1001 so face-off answers never clash with main-quiz answers.
export const FACEOFF_ID_OFFSET = 1000;

export const faceoffQuestions: Question[] = [
  {
    id: FACEOFF_ID_OFFSET + 1,
    round: 'Championship Face-Off',
    question: 'Which city is the capital of Canada?',
    options: { A: 'Toronto', B: 'Ottawa', C: 'Montreal' },
    correctOption: 'B',
    type: 'multiple-choice',
  },
  {
    id: FACEOFF_ID_OFFSET + 2,
    round: 'Championship Face-Off',
    question: 'Which British actor played both Gandalf in The Lord of the Rings and Magneto in X-Men?',
    options: { A: 'Patrick Stewart', B: 'Michael Gambon', C: 'Ian McKellen' },
    correctOption: 'C',
    type: 'multiple-choice',
  },
  {
    id: FACEOFF_ID_OFFSET + 3,
    round: 'Championship Face-Off',
    question: 'Which country has the most natural lakes in the world?',
    options: { A: 'Canada', B: 'Finland', C: 'Russia' },
    correctOption: 'A',
    type: 'multiple-choice',
  },
  {
    id: FACEOFF_ID_OFFSET + 4,
    round: 'Championship Face-Off',
    question: 'Which band released the album Brothers in Arms in 1985?',
    options: { A: 'Simple Minds', B: 'Dire Straits', C: 'Genesis' },
    correctOption: 'B',
    type: 'multiple-choice',
  },
  {
    id: FACEOFF_ID_OFFSET + 5,
    round: 'Championship Face-Off',
    question: 'THE GRAND PRIZE QUESTION — Who was the first man to run a mile in under four minutes?',
    options: { A: 'Roger Bannister', B: 'Sebastian Coe', C: 'Steve Ovett' },
    correctOption: 'A',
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
