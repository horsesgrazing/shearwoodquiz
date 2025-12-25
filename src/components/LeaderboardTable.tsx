import { cn } from '@/lib/utils';
import { usePlayerContext } from '@/contexts/PlayerContext';
import { getPredefinedAvatarForName, isImageAvatar } from '@/data/players';

interface Player {
  id: string;
  name: string;
  avatar: string | null;
  score: number;
}

interface LeaderboardTableProps {
  players: Player[];
  compact?: boolean;
}

export const LeaderboardTable = ({ players, compact = false }: LeaderboardTableProps) => {
  const { currentPlayer } = usePlayerContext();

  const getRankIcon = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `${rank}`;
  };

  const getRankStyle = (rank: number) => {
    if (rank === 1) return "text-accent";
    if (rank === 2) return "text-silver";
    if (rank === 3) return "text-bronze";
    return "text-muted-foreground";
  };

  const renderAvatar = (name: string, storedAvatar: string | null) => {
    const avatar = getPredefinedAvatarForName(name) ?? storedAvatar;

    if (avatar && isImageAvatar(avatar)) {
      return (
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/30 shadow-md">
          <img src={avatar} alt={name} className="w-full h-full object-cover" />
        </div>
      );
    }

    const initials = name.trim().slice(0, 1).toUpperCase() || '?';
    return (
      <div
        className="w-10 h-10 rounded-full bg-primary/15 text-primary border-2 border-primary/20 flex items-center justify-center font-display font-bold text-sm"
        aria-label={name}
        title={name}
      >
        {initials}
      </div>
    );
  };

  if (players.length === 0) {
    return (
      <div className="text-center py-12">
        <span className="text-4xl mb-3 block">🎄</span>
        <p className="text-muted-foreground">No players yet!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {players.map((player, index) => {
        const rank = index + 1;
        const isCurrentPlayer = player.name === currentPlayer;
        
        return (
          <div
            key={player.id}
            className={cn(
              "flex items-center gap-3 rounded-xl transition-all",
              "card-christmas",
              isCurrentPlayer && "border-primary/50 glow-red",
              compact ? "p-3" : "p-4"
            )}
          >
            <span className={cn(
              "font-display font-bold text-xl w-10 text-center",
              getRankStyle(rank)
            )}>
              {getRankIcon(rank)}
            </span>
            {renderAvatar(player.name, player.avatar)}
            <span className={cn(
              "flex-1 font-medium text-sm",
              isCurrentPlayer ? "text-foreground" : "text-foreground/90"
            )}>
              {player.name}
              {isCurrentPlayer && <span className="ml-1.5 text-[10px] text-primary uppercase">(You)</span>}
            </span>
            <div className="text-right">
              <span className={cn(
                "font-display font-bold text-xl",
                isCurrentPlayer ? "text-primary" : "text-accent"
              )}>
                {player.score}
              </span>
              <span className="text-[10px] text-muted-foreground block">pts</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
