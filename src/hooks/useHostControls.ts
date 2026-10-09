import { supabase } from '@/integrations/supabase/client';
import { getMainQuestions } from '@/data/questions';

export const useHostControls = () => {
  const mainQuestions = getMainQuestions();
  const startGame = async () => {
    await supabase
      .from('game_state')
      .update({ 
        status: 'live', 
        current_question_index: 0,
        question_revealed: false,
        updated_at: new Date().toISOString()
      })
      .eq('id', 1);
  };

  const revealQuestion = async () => {
    await supabase
      .from('game_state')
      .update({ 
        question_revealed: true,
        updated_at: new Date().toISOString()
      })
      .eq('id', 1);
  };

  const nextQuestion = async (currentIndex: number) => {
    const nextIndex = Math.min(currentIndex + 1, mainQuestions.length - 1);
    await supabase
      .from('game_state')
      .update({ 
        current_question_index: nextIndex,
        question_revealed: false,
        updated_at: new Date().toISOString()
      })
      .eq('id', 1);
  };

  const previousQuestion = async (currentIndex: number) => {
    const prevIndex = Math.max(currentIndex - 1, 0);
    await supabase
      .from('game_state')
      .update({ 
        current_question_index: prevIndex,
        question_revealed: true,
        updated_at: new Date().toISOString()
      })
      .eq('id', 1);
  };

  const endGame = async () => {
    await supabase
      .from('game_state')
      .update({ 
        status: 'finished',
        updated_at: new Date().toISOString()
      })
      .eq('id', 1);
  };

  const resetScores = async () => {
    await supabase
      .from('players')
      .update({ score: 0 })
      .neq('name', '');
  };

  const hardReset = async () => {
    // Delete all answers
    await supabase
      .from('answers')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000');

    // Reset all player scores
    await supabase
      .from('players')
      .update({ score: 0 })
      .neq('name', '');

    // Reset game state
    await supabase
      .from('game_state')
      .update({ 
        status: 'lobby', 
        current_question_index: 0,
        faceoff_players: [],
        faceoff_index: 0,
        faceoff_revealed: false,
        question_revealed: false,
        updated_at: new Date().toISOString()
      })
      .eq('id', 1);
  };

  const getAnswerCount = async (questionId: number): Promise<number> => {
    const { count, error } = await supabase
      .from('answers')
      .select('*', { count: 'exact', head: true })
      .eq('question_id', questionId);
    
    if (error) {
      console.error('Error getting answer count:', error);
      return 0;
    }
    return count ?? 0;
  };

  return {
    startGame,
    revealQuestion,
    nextQuestion,
    previousQuestion,
    endGame,
    resetScores,
    hardReset,
    getAnswerCount
  };
};
