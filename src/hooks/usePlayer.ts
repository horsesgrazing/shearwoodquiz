import { useState, useEffect } from 'react';
import { questions } from '@/data/questions';
import { getPredefinedAvatarForName, isHost } from '@/data/players';
import {
  fetchOwnAnswers,
  joinQuiz,
  loginHost,
  submitQuizAnswer,
  type QuizAnswer,
} from '@/lib/quizApi';
import { getPlayerToken, setHostToken, setPlayerToken } from '@/lib/quizSession';

export const usePlayer = (playerName: string | null) => {
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (playerName) {
      fetchAnswers();
    }
  }, [playerName]);

  const ensurePlayerSession = async (): Promise<string> => {
    if (!playerName || isHost(playerName)) throw new Error('No player selected.');
    const existingToken = getPlayerToken(playerName);
    if (existingToken) return existingToken;

    const token = await joinQuiz(playerName, getPredefinedAvatarForName(playerName) ?? '');
    setPlayerToken(playerName, token);
    return token;
  };

  const fetchAnswers = async () => {
    if (!playerName || isHost(playerName)) {
      setLoading(false);
      return;
    }

    try {
      const token = await ensurePlayerSession();
      setAnswers(await fetchOwnAnswers(token));
    } catch (error) {
      console.error('Error fetching answers:', error);
    } finally {
      setLoading(false);
    }
  };

  const hasAnsweredQuestion = (questionId: number): boolean => {
    return answers.some((answer) => answer.question_id === questionId);
  };

  const getAnswer = (questionId: number): QuizAnswer | undefined => {
    return answers.find((answer) => answer.question_id === questionId);
  };

  const submitAnswer = async (questionId: number, selectedOption: string, questionIndex?: number): Promise<boolean> => {
    if (!playerName) return false;

    const question = questions.find((item) => item.id === questionId);
    if (!question) return false;

    const isCorrect = selectedOption === question.correctOption;
    const isDoublePoints = questionIndex !== undefined && (questionIndex + 1) % 10 === 0;
    const points = isCorrect ? (question.points ?? 1) * (isDoublePoints ? 2 : 1) : 0;
    const token = await ensurePlayerSession();

    await submitQuizAnswer(token, questionId, selectedOption, isCorrect, points);
    await fetchAnswers();
    return isCorrect;
  };

  const submitMusicAnswer = async (
    questionId: number,
    artistGuess: string,
    yearGuess: number,
    questionIndex?: number,
  ): Promise<number> => {
    if (!playerName) return 0;

    const question = questions.find((item) => item.id === questionId);
    if (!question || question.type !== 'music') return 0;

    const artistCorrect = artistGuess.toLowerCase().trim() === question.artist?.toLowerCase().trim();
    const yearCorrect = question.year !== undefined && Math.abs(yearGuess - question.year) <= 1;
    let points = (artistCorrect ? 1 : 0) + (yearCorrect ? 1 : 0);
    const isCorrect = points > 0;

    if (questionIndex !== undefined && (questionIndex + 1) % 10 === 0 && points > 0) {
      points *= 2;
    }

    const token = await ensurePlayerSession();
    await submitQuizAnswer(token, questionId, `${artistGuess}|${yearGuess}`, isCorrect, points);
    await fetchAnswers();
    return points;
  };

  const joinGame = async (name: string, avatar: string, hostPassword?: string) => {
    if (isHost(name)) {
      if (!hostPassword) throw new Error('Enter the host password.');
      const hostToken = await loginHost(hostPassword);
      setHostToken(hostToken);
      await joinQuiz(name, avatar, hostToken);
      return;
    }

    const token = await joinQuiz(name, avatar, getPlayerToken(name) ?? undefined);
    setPlayerToken(name, token);
  };

  return {
    answers,
    loading,
    hasAnsweredQuestion,
    getAnswer,
    submitAnswer,
    submitMusicAnswer,
    joinGame,
    refetch: fetchAnswers,
  };
};
