import type { Question } from './questions';

// Championship Face-Off: the top two players after the main quiz go head to head.
// Placeholder questions — replace with the real ones when provided.
// IDs start at 1001 so face-off answers never clash with main-quiz answers.
export const FACEOFF_ID_OFFSET = 1000;

export const faceoffQuestions: Question[] = [1, 2, 3, 4, 5].map((n) => ({
  id: FACEOFF_ID_OFFSET + n,
  round: 'Championship Face-Off',
  question: `Face-off question ${n} (coming soon)`,
  options: { A: 'Option A', B: 'Option B', C: 'Option C' },
  correctOption: 'A',
  type: 'multiple-choice',
}));

export const isFaceoffQuestionId = (id: number) => id > FACEOFF_ID_OFFSET;
