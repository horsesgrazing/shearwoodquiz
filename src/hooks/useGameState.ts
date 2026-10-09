import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface GameState {
  id: number;
  status: 'lobby' | 'live' | 'finished' | 'bonus' | 'faceoff' | 'champion';
  current_question_index: number;
  faceoff_players: string[];
  faceoff_index: number;
  faceoff_revealed: boolean;
  question_revealed: boolean;
  updated_at: string;
}

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGameState();
    
    const channel = supabase
      .channel('game_state_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'game_state'
        },
        (payload) => {
          console.log('Game state changed:', payload);
          if (payload.new) {
            setGameState(payload.new as GameState);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchGameState = async () => {
    const { data, error } = await supabase
      .from('game_state')
      .select('*')
      .eq('id', 1)
      .single();
    
    if (error) {
      console.error('Error fetching game state:', error);
    } else {
      setGameState(data as GameState);
    }
    setLoading(false);
  };

  const updateGameState = async (updates: Partial<Omit<GameState, 'id'>>) => {
    const { error } = await supabase
      .from('game_state')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', 1);
    
    if (error) {
      console.error('Error updating game state:', error);
      throw error;
    }
  };

  return { gameState, loading, updateGameState, refetch: fetchGameState };
};
