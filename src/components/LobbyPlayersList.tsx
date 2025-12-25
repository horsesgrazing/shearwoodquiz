import { useLeaderboard } from '@/hooks/useLeaderboard';
import { isHost } from '@/data/players';

interface LobbyPlayersListProps {
  compact?: boolean;
}

export const LobbyPlayersList = ({ compact = false }: LobbyPlayersListProps) => {
  const { players } = useLeaderboard();
  
  // Filter out the host from the lobby list
  const visiblePlayers = players.filter(player => !isHost(player.name));

  if (visiblePlayers.length === 0) {
    return (
      <div className="text-center py-4 text-muted-foreground text-sm">
        No players have joined yet
      </div>
    );
  }

  if (compact) {
    return (
      <div className="flex flex-wrap gap-2">
        {visiblePlayers.map((player) => (
          <div
            key={player.id}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-muted/30 rounded-full"
          >
            <span className="text-lg">{player.avatar || '🎅'}</span>
            <span className="text-sm font-medium text-foreground">{player.name}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      {visiblePlayers.map((player) => (
        <div
          key={player.id}
          className="flex items-center gap-2 p-3 bg-muted/30 rounded-xl"
        >
          <span className="text-2xl">{player.avatar || '🎅'}</span>
          <span className="font-medium text-foreground text-sm truncate">{player.name}</span>
        </div>
      ))}
    </div>
  );
};
