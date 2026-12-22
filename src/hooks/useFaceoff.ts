import { useCallback, useEffect, useState } from 'react';
import { faceoffQuestions, allFaceoffQuestions, FACEOFF_ID_OFFSET } from '@/data/faceoff';
import {
  fetchFaceoffAnswers,
  hostAction,
  submitQuizAnswer,
  type FaceoffAnswer,
} from '@/lib/quizApi';
import { getCurrentPlayerToken } from '@/lib/quizSession';

export type { FaceoffAnswer } from '@/lib/quizApi';

/** Live face-off answers + per-finalist tallies. Polls so every screen stays in sync. */
export const useFaceoff = (finalists: string[], index = 0, revealed = false) => {
  const [answers, setAnswers] = useState<FaceoffAnswer[]>([]);

  const fetchAnswers = useCallback(async () => {
    try {
      setAnswers(await fetchFaceoffAnswers(getCurrentPlayerToken() ?? undefined));
    } catch (error) {
      console.error('Error fetching face-off answers:', error);
    }
  }, []);

  useEffect(() => {
    fetchAnswers();
    const timer = setInterval(fetchAnswers, 1500);
    return () => clearInterval(timer);
  }, [fetchAnswers]);

  const lastCounted = FACEOFF_ID_OFFSET + index + (revealed ? 1 : 0);
  const scoreFor = (name: string) =>
    answers.filter((answer) => answer.player_name === name && answer.is_correct && answer.question_id <= lastCounted).length;

  const answerFor = (name: string, questionId: number) =>
    answers.find((answer) => answer.player_name === name && answer.question_id === questionId);

  const submit = async (name: string, questionId: number, option: string) => {
    const question = allFaceoffQuestions.find((item) => item.id === questionId);
    const token = getCurrentPlayerToken();
    if (!question || !token || answerFor(name, questionId)) return false;

    const isCorrect = question.correctOption === option;
    await submitQuizAnswer(token, questionId, option, isCorrect, 0);
    await fetchAnswers();
    return isCorrect;
  };

  const scores = finalists.map((name) => ({ name, score: scoreFor(name) }));
  const [a, b] = scores;
  const winner = a && b ? (a.score > b.score ? a.name : b.score > a.score ? b.name : null) : null;

  return { answers, scoreFor, answerFor, submit, scores, winner, refetch: fetchAnswers };
};

export const faceoffControls = {
  start: async (finalists: string[]) => {
    await hostAction('faceoff_start', { finalists });
  },
  goTo: async (index: number) => {
    const faceoffIndex = Math.max(0, Math.min(index, allFaceoffQuestions.length - 1));
    await hostAction('faceoff_go_to', { faceoffIndex });
  },
  reveal: async () => {
    await hostAction('faceoff_reveal');
  },
  crown: async () => {
    await hostAction('crown');
  },
};
