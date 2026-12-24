import type { Question } from './questions';

// Five to Win: finalist A answers 1001–1005 and finalist B answers 1011–1015.
// Each pair is played over two turns: A first, then B. Knockout answers use 1101+.
export const FACEOFF_A_OFFSET = 1000;
export const FACEOFF_B_OFFSET = 1010;
export const KNOCKOUT_OFFSET = 1100;
export const FACEOFF_TURN_COUNT = 10;
export const MAX_FACEOFF_TURN = 19;

export const finalistAQuestions: Question[] = [
  {
    id: 1001,
    round: 'Five to Win · Finalist A',
    question: 'Which capital city stands on the River Vltava?',
    options: { A: 'Vienna', B: 'Prague', C: 'Budapest', D: 'Warsaw' },
    correctOption: 'B',
    type: 'multiple-choice',
  },
  {
    id: 1002,
    round: 'Five to Win · Finalist A',
    question: 'Which English king was defeated and killed at the Battle of Bosworth Field?',
    options: { A: 'Henry VI', B: 'Edward IV', C: 'Richard III', D: 'John' },
    correctOption: 'C',
    type: 'multiple-choice',
  },
  {
    id: 1003,
    round: 'Five to Win · Finalist A',
    question: 'Which element has the chemical symbol Sn?',
    options: { A: 'Tin', B: 'Sodium', C: 'Silicon', D: 'Silver' },
    correctOption: 'A',
    type: 'multiple-choice',
  },
  {
    id: 1004,
    round: 'Five to Win · Finalist A',
    question: 'Who painted Girl with a Pearl Earring?',
    options: { A: 'Rembrandt', B: 'Vincent van Gogh', C: 'Frans Hals', D: 'Johannes Vermeer' },
    correctOption: 'D',
    type: 'multiple-choice',
  },
  {
    id: 1005,
    round: 'Five to Win · Finalist A',
    question: 'What is the highest possible checkout in a standard game of darts?',
    options: { A: '164', B: '167', C: '170', D: '180' },
    correctOption: 'C',
    type: 'multiple-choice',
  },
];

export const finalistBQuestions: Question[] = [
  {
    id: 1011,
    round: 'Five to Win · Finalist B',
    question: 'Which capital city stands on the River Tagus?',
    options: { A: 'Madrid', B: 'Rome', C: 'Athens', D: 'Lisbon' },
    correctOption: 'D',
    type: 'multiple-choice',
  },
  {
    id: 1012,
    round: 'Five to Win · Finalist B',
    question: 'Which English king was executed in 1649 following the English Civil War?',
    options: { A: 'James I', B: 'Charles I', C: 'Charles II', D: 'James II' },
    correctOption: 'B',
    type: 'multiple-choice',
  },
  {
    id: 1013,
    round: 'Five to Win · Finalist B',
    question: 'Which element has the chemical symbol Pb?',
    options: { A: 'Lead', B: 'Platinum', C: 'Phosphorus', D: 'Palladium' },
    correctOption: 'A',
    type: 'multiple-choice',
  },
  {
    id: 1014,
    round: 'Five to Win · Finalist B',
    question: 'Who painted The Night Watch?',
    options: { A: 'Johannes Vermeer', B: 'Peter Paul Rubens', C: 'Rembrandt', D: 'Claude Monet' },
    correctOption: 'C',
    type: 'multiple-choice',
  },
  {
    id: 1015,
    round: 'Five to Win · Finalist B',
    question: 'What is the maximum standard break in snooker?',
    options: { A: '145', B: '147', C: '155', D: '180' },
    correctOption: 'B',
    type: 'multiple-choice',
  },
];

export interface KnockoutQuestion {
  id: number;
  question: string;
  correctAnswer: number;
  unit: string;
}

export const knockoutQuestions: KnockoutQuestion[] = [
  { id: 1101, question: 'How high is Mount Kilimanjaro in metres?', correctAnswer: 5895, unit: 'metres' },
  { id: 1102, question: 'How long was the RMS Titanic in metres?', correctAnswer: 269.1, unit: 'metres' },
  { id: 1103, question: 'What is the average distance between Earth and the Moon in kilometres?', correctAnswer: 384400, unit: 'kilometres' },
  { id: 1104, question: 'How many episodes of Friends were produced?', correctAnswer: 236, unit: 'episodes' },
  { id: 1105, question: 'How long is the Channel Tunnel in kilometres?', correctAnswer: 50.45, unit: 'kilometres' },
  { id: 1106, question: "What is Earth's circumference at the equator in kilometres?", correctAnswer: 40075, unit: 'kilometres' },
  { id: 1107, question: 'How tall is the Burj Khalifa in metres?', correctAnswer: 828, unit: 'metres' },
  { id: 1108, question: 'Approximately how long is the Great Wall of China, including all surveyed sections, in kilometres?', correctAnswer: 21196, unit: 'kilometres' },
  { id: 1109, question: 'How many sonnets are attributed to William Shakespeare?', correctAnswer: 154, unit: 'sonnets' },
  { id: 1110, question: 'How many minutes are there in exactly one week?', correctAnswer: 10080, unit: 'minutes' },
];

export const isKnockoutTurn = (turnIndex: number) => turnIndex >= FACEOFF_TURN_COUNT;
export const getActiveFinalistIndex = (turnIndex: number) => turnIndex % 2;
export const getFaceoffPairIndex = (turnIndex: number) => Math.floor(turnIndex / 2);

export const getFaceoffQuestion = (turnIndex: number): Question | undefined => {
  if (turnIndex < 0 || turnIndex >= FACEOFF_TURN_COUNT) return undefined;
  const pairIndex = getFaceoffPairIndex(turnIndex);
  return getActiveFinalistIndex(turnIndex) === 0
    ? finalistAQuestions[pairIndex]
    : finalistBQuestions[pairIndex];
};

export const getFaceoffQuestionId = (turnIndex: number): number => {
  const pairIndex = getFaceoffPairIndex(turnIndex);
  return getActiveFinalistIndex(turnIndex) === 0
    ? FACEOFF_A_OFFSET + pairIndex + 1
    : FACEOFF_B_OFFSET + pairIndex + 1;
};

export const getKnockoutQuestion = (turnIndex: number): KnockoutQuestion | undefined =>
  isKnockoutTurn(turnIndex) ? knockoutQuestions[turnIndex - FACEOFF_TURN_COUNT] : undefined;

export const getKnockoutQuestionId = (turnIndex: number): number =>
  KNOCKOUT_OFFSET + (turnIndex - FACEOFF_TURN_COUNT) + 1;

/** Publicly visible face-off answers: previous pairs, or the current pair after reveal. */
export const isFaceoffAnswerRevealed = (questionId: number, turnIndex: number, revealed: boolean): boolean => {
  if (turnIndex >= 99) return true;
  if (questionId >= 1001 && questionId <= 1005) {
    const pair = questionId - 1001;
    const currentPair = getFaceoffPairIndex(Math.min(turnIndex, 9));
    return turnIndex < FACEOFF_TURN_COUNT && (pair < currentPair || (pair === currentPair && revealed));
  }
  if (questionId >= 1011 && questionId <= 1015) {
    const pair = questionId - 1011;
    const currentPair = getFaceoffPairIndex(Math.min(turnIndex, 9));
    return turnIndex < FACEOFF_TURN_COUNT && (pair < currentPair || (pair === currentPair && revealed));
  }
  if (questionId >= 1101 && questionId <= 1110 && turnIndex >= FACEOFF_TURN_COUNT) {
    const round = questionId - 1101;
    const currentRound = turnIndex - FACEOFF_TURN_COUNT;
    return round < currentRound || (round === currentRound && revealed);
  }
  return false;
};

export interface KnockoutAnswerLike {
  player_name: string;
  selected_option: string;
}

export interface KnockoutResult {
  winner: string | null;
  tied: boolean;
  differences: Record<string, number>;
}

export const getKnockoutResult = (
  answers: KnockoutAnswerLike[],
  correctAnswer: number,
): KnockoutResult => {
  const differences: Record<string, number> = {};
  for (const answer of answers) {
    const value = Number(answer.selected_option);
    if (answer.player_name && Number.isFinite(value)) {
      differences[answer.player_name] = Math.abs(value - correctAnswer);
    }
  }
  const values = Object.values(differences);
  if (values.length < 2) return { winner: null, tied: false, differences };
  const closest = Math.min(...values);
  const winners = Object.entries(differences).filter(([, difference]) => difference === closest).map(([name]) => name);
  return { winner: winners.length === 1 ? winners[0] : null, tied: winners.length > 1, differences };
};
