import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { faceoffQuestions, allFaceoffQuestions, FACEOFF_ID_OFFSET } from '@/data/faceoff';

export interface FaceoffAnswer {
  player_name: string;
  question_id: number;
  selected_option: string;
  is_correct: boolean;
}

/** Live face-off answers + per-finalist tallies. Polls so every screen stays in sync. */
export const useFaceoff = (finalists: string[], index = 0, revealed = false) => {
  const [answers, setAnswers] = useState<FaceoffAnswer[]>([]);

  const fetchAnswers = useCallback(async () => {
    const { data } = await supabase
      .from('answers')
      .select('player_name, question_id, selected_option, is_correct')
      .gt('question_id', FACEOFF_ID_OFFSET);
    if (data) setAnswers(data as FaceoffAnswer[]);
  }, []);

  useEffect(() => {
    fetchAnswers();
    const t = setInterval(fetchAnswers, 1500);
    return () => clearInterval(t);
  }, [fetchAnswers]);

  // Only count questions whose answer has been revealed, so scores never spoil the reveal
  const lastCounted = FACEOFF_ID_OFFSET + index + (revealed ? 1 : 0);
  const scoreFor = (name: string) =>
    answers.filter((a) => a.player_name === name && a.is_correct && a.question_id <= lastCounted).length;

  const answerFor = (name: string, questionId: number) =>
    answers.find((a) => a.player_name === name && a.question_id === questionId);

  const submit = async (name: string, questionId: number, option: string) => {
    const q = allFaceoffQuestions.find((x) => x.id === questionId);
    if (!q || answerFor(name, questionId)) return false;
    const is_correct = q.correctOption === option;
    const { error } = await supabase.from('answers').insert({
      player_name: name,
      question_id: questionId,
      selected_option: option,
      is_correct,
    });
    if (error) throw error;
    await fetchAnswers();
    return is_correct;
  };

  const scores = finalists.map((n) => ({ name: n, score: scoreFor(n) }));
  const [a, b] = scores;
  const winner = a && b ? (a.score > b.score ? a.name : b.score > a.score ? b.name : null) : null;

  return { answers, scoreFor, answerFor, submit, scores, winner, refetch: fetchAnswers };
};

export const faceoffControls = {
  start: async (finalists: string[]) => {
    await supabase.from('answers').delete().gt('question_id', FACEOFF_ID_OFFSET);
    await supabase.from('game_state').update({
      status: 'faceoff',
      faceoff_players: finalists,
      faceoff_index: 0,
      faceoff_revealed: false,
      updated_at: new Date().toISOString(),
    }).eq('id', 1);
  },
  goTo: async (index: number) => {
    const i = Math.max(0, Math.min(index, allFaceoffQuestions.length - 1));
    await supabase.from('game_state').update({
      faceoff_index: i,
      faceoff_revealed: false,
      updated_at: new Date().toISOString(),
    }).eq('id', 1);
  },
  reveal: async () => {
    await supabase.from('game_state').update({
      faceoff_revealed: true,
      updated_at: new Date().toISOString(),
    }).eq('id', 1);
  },
  crown: async () => {
    await supabase.from('game_state').update({
      status: 'champion',
      updated_at: new Date().toISOString(),
    }).eq('id', 1);
  },
};
