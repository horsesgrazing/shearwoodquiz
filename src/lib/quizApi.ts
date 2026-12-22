import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import { getHostToken } from '@/lib/quizSession';

export type QuizAnswer = Tables<'answers'>;

export interface FaceoffAnswer {
  player_name: string;
  question_id: number;
  selected_option: string;
  is_correct: boolean;
}

interface HostActionOptions {
  currentIndex?: number;
  finalists?: string[];
  faceoffIndex?: number;
}

export const loginHost = async (password: string): Promise<string> => {
  const { data, error } = await supabase.rpc('host_login', { p_password: password });
  if (error) throw error;
  return data;
};

export const joinQuiz = async (name: string, avatar: string, existingToken?: string): Promise<string> => {
  const { data, error } = await supabase.rpc('join_quiz', {
    p_name: name,
    p_avatar: avatar,
    p_existing_token: existingToken,
  });
  if (error) throw error;
  return data;
};

export const sendPlayerHeartbeat = async (token: string) => {
  const { error } = await supabase.rpc('player_heartbeat', { p_token: token });
  if (error) throw error;
};

export const fetchOwnAnswers = async (token: string): Promise<QuizAnswer[]> => {
  const { data, error } = await supabase.rpc('get_my_answers', { p_token: token });
  if (error) throw error;
  return data;
};

export const fetchFaceoffAnswers = async (token?: string): Promise<FaceoffAnswer[]> => {
  const { data, error } = await supabase.rpc('get_faceoff_answers', { p_token: token });
  if (error) throw error;
  return data;
};

export const submitQuizAnswer = async (
  token: string,
  questionId: number,
  selectedOption: string,
  isCorrect: boolean,
  points: number,
) => {
  const { data, error } = await supabase.rpc('submit_quiz_answer', {
    p_token: token,
    p_question_id: questionId,
    p_selected_option: selectedOption,
    p_is_correct: isCorrect,
    p_points: points,
  });
  if (error) throw error;
  return data;
};

export const fetchAnswerCount = async (questionId: number): Promise<number> => {
  const { data, error } = await supabase.rpc('get_answer_count', { p_question_id: questionId });
  if (error) throw error;
  return data;
};

export const hostAction = async (action: string, options: HostActionOptions = {}) => {
  const token = getHostToken();
  if (!token) throw new Error('Please sign in as Quizmaster again.');

  const { error } = await supabase.rpc('host_action', {
    p_token: token,
    p_action: action,
    p_current_index: options.currentIndex,
    p_finalists: options.finalists,
    p_faceoff_index: options.faceoffIndex,
  });
  if (error) throw error;
};
