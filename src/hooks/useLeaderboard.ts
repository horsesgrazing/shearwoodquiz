import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { isHost } from '@/data/players';

interface Player {
  id: string;
  name: string;
  avatar: string | null;
  score: number;
  joined_at: string;
  last_seen_at: string;
}

// Players seen within this many minutes are considered "active"
const ACTIVE_THRESHOLD_MINUTES = 5;

const isActivePlayer = (player: Player): boolean => {
  const lastSeen = new Date(player.last_seen_at).getTime();
  const threshold = Date.now() - ACTIVE_THRESHOLD_MINUTES * 60 * 1000;
  return lastSeen >= threshold;
};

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
          table: 'players',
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
      // Filter out the host and only keep active players
      const filteredPlayers = (data as Player[]).filter(
        (p) => !isHost(p.name) && isActivePlayer(p)
      );
      setPlayers(filteredPlayers);
    }
    setLoading(false);
  };

  const getPlayerRank = (playerName: string): number => {
    const index = players.findIndex((p) => p.name === playerName);
    return index === -1 ? 0 : index + 1;
  };

  const getPlayerScore = (playerName: string): number => {
    const player = players.find((p) => p.name === playerName);
    return player?.score ?? 0;
  };

  return { players, loading, getPlayerRank, getPlayerScore, refetch: fetchPlayers };
};
