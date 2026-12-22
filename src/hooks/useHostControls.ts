import { getMainQuestions } from '@/data/questions';
import { fetchAnswerCount, hostAction } from '@/lib/quizApi';

export const useHostControls = () => {
  const mainQuestions = getMainQuestions();

  const startGame = async () => {
    await hostAction('start_game');
  };

  const revealQuestion = async () => {
    await hostAction('reveal_question');
  };

  const nextQuestion = async (currentIndex: number) => {
    if (currentIndex >= mainQuestions.length - 1) return;
    await hostAction('next_question', { currentIndex });
  };

  const previousQuestion = async (currentIndex: number) => {
    if (currentIndex <= 0) return;
    await hostAction('previous_question', { currentIndex });
  };

  const endGame = async () => {
    await hostAction('end_game');
  };

  const resetScores = async () => {
    await hostAction('reset_scores');
  };

  const hardReset = async () => {
    await hostAction('hard_reset');
  };

  const getAnswerCount = async (questionId: number): Promise<number> => {
    try {
      return await fetchAnswerCount(questionId);
    } catch (error) {
      console.error('Error getting answer count:', error);
      return 0;
    }
  };

  return {
    startGame,
    revealQuestion,
    nextQuestion,
    previousQuestion,
    endGame,
    resetScores,
    hardReset,
    getAnswerCount,
  };
};
