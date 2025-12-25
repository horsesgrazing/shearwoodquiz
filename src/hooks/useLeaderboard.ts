import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface Player {
  id: string;
  name: string;
  avatar: string | null;
  score: number;
  joined_at: string;
  last_seen_at: string;
}

export const useLeaderboard = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlayers();
    
    const channel = supabase
      .channel('players_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'players'
        },
        () => {
          fetchPlayers();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchPlayers = async () => {
    const { data, error } = await supabase
      .from('players')
      .select('*')
      .order('score', { ascending: false });
    
    if (error) {
      console.error('Error fetching players:', error);
    } else {
      setPlayers(data as Player[]);
    }
    setLoading(false);
  };

  const getPlayerRank = (playerName: string): number => {
    const index = players.findIndex(p => p.name === playerName);
    return index === -1 ? 0 : index + 1;
  };

  const getPlayerScore = (playerName: string): number => {
    const player = players.find(p => p.name === playerName);
    return player?.score ?? 0;
  };

  return { players, loading, getPlayerRank, getPlayerScore, refetch: fetchPlayers };
};
