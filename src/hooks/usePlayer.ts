import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { questions } from '@/data/questions';

interface Answer {
  id: string;
  player_name: string;
  question_id: number;
  selected_option: string;
  is_correct: boolean;
  answered_at: string;
}

export const usePlayer = (playerName: string | null) => {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (playerName) {
      fetchAnswers();
    }
  }, [playerName]);

  const fetchAnswers = async () => {
    if (!playerName) return;
    
    const { data, error } = await supabase
      .from('answers')
      .select('*')
      .eq('player_name', playerName);
    
    if (error) {
      console.error('Error fetching answers:', error);
    } else {
      setAnswers(data as Answer[]);
    }
    setLoading(false);
  };

  const hasAnsweredQuestion = (questionId: number): boolean => {
    return answers.some(a => a.question_id === questionId);
  };

  const getAnswer = (questionId: number): Answer | undefined => {
    return answers.find(a => a.question_id === questionId);
  };

  const submitAnswer = async (questionId: number, selectedOption: string, questionIndex?: number): Promise<boolean> => {
    if (!playerName) return false;
    
    const question = questions.find(q => q.id === questionId);
    if (!question) return false;

    const isCorrect = selectedOption === question.correctOption;

    // Insert answer
    const { error: answerError } = await supabase
      .from('answers')
      .insert({
        player_name: playerName,
        question_id: questionId,
        selected_option: selectedOption,
        is_correct: isCorrect
      });

    if (answerError) {
      console.error('Error submitting answer:', answerError);
      throw answerError;
    }

    // Update player score if correct
    // Double points for every 10th question (index 9, 19, 29, etc.)
    if (isCorrect) {
      const isDoublePoints = questionIndex !== undefined && (questionIndex + 1) % 10 === 0;
      const basePoints = questions.find(q => q.id === questionId)?.points ?? 1;
      const pointsToAdd = basePoints * (isDoublePoints ? 2 : 1);
      
      const { data: player } = await supabase
        .from('players')
        .select('score')
        .eq('name', playerName)
        .single();
      
      if (player) {
        await supabase
          .from('players')
          .update({ score: (player.score || 0) + pointsToAdd })
          .eq('name', playerName);
      }
    }

    // Refresh answers
    await fetchAnswers();
    return isCorrect;
  };

  const submitMusicAnswer = async (questionId: number, artistGuess: string, yearGuess: number, questionIndex?: number): Promise<number> => {
    if (!playerName) return 0;
    
    const question = questions.find(q => q.id === questionId);
    if (!question || question.type !== 'music') return 0;

    // Check if artist is correct (case insensitive)
    const artistCorrect = artistGuess.toLowerCase().trim() === question.artist?.toLowerCase().trim();
    
    // Check if year is correct (±1 tolerance)
    const yearCorrect = question.year !== undefined && Math.abs(yearGuess - question.year) <= 1;

    let points = (artistCorrect ? 1 : 0) + (yearCorrect ? 1 : 0);
    const isCorrect = points > 0;

    // Double points for every 10th question
    const isDoublePoints = questionIndex !== undefined && (questionIndex + 1) % 10 === 0;
    if (isDoublePoints && points > 0) {
      points = points * 2;
    }

    // Store as combined string for retrieval
    const combinedAnswer = `${artistGuess}|${yearGuess}`;

    // Insert answer
    const { error: answerError } = await supabase
      .from('answers')
      .insert({
        player_name: playerName,
        question_id: questionId,
        selected_option: combinedAnswer,
        is_correct: isCorrect
      });

    if (answerError) {
      console.error('Error submitting answer:', answerError);
      throw answerError;
    }

    // Update player score
    if (points > 0) {
      const { data: player } = await supabase
        .from('players')
        .select('score')
        .eq('name', playerName)
        .single();
      
      if (player) {
        await supabase
          .from('players')
          .update({ score: (player.score || 0) + points })
          .eq('name', playerName);
      }
    }

    // Refresh answers
    await fetchAnswers();
    return points;
  };

  const joinGame = async (name: string, avatar: string) => {
    const { error } = await supabase
      .from('players')
      .upsert({
        name,
        avatar,
        last_seen_at: new Date().toISOString()
      }, { 
        onConflict: 'name'
      });

    if (error) {
      console.error('Error joining game:', error);
      throw error;
    }
  };

  return { 
    answers, 
    loading, 
    hasAnsweredQuestion, 
    getAnswer, 
    submitAnswer,
    submitMusicAnswer,
    joinGame,
    refetch: fetchAnswers 
  };
};
