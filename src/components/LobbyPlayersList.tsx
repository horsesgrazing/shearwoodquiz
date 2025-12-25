import { useLeaderboard } from '@/hooks/useLeaderboard';
import { isHost, isImageAvatar } from '@/data/players';

interface LobbyPlayersListProps {
  compact?: boolean;
}

const renderAvatar = (avatar: string | null, size: 'sm' | 'md' = 'md') => {
  const sizeClasses = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const textSize = size === 'sm' ? 'text-lg' : 'text-2xl';
  
  if (avatar && isImageAvatar(avatar)) {
    return (
      <div className={`${sizeClasses} rounded-full overflow-hidden border-2 border-primary/30 shadow-md flex-shrink-0`}>
        <img src={avatar} alt="" className="w-full h-full object-cover" />
      </div>
    );
  }
  return <span className={`${textSize} flex-shrink-0`}>{avatar || '🎅'}</span>;
};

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
            {renderAvatar(player.avatar, 'sm')}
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
          {renderAvatar(player.avatar)}
          <span className="font-medium text-foreground text-sm truncate">{player.name}</span>
        </div>
      ))}
    </div>
  );
};
