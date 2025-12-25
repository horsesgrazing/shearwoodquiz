import { cn } from '@/lib/utils';
import { usePlayerContext } from '@/contexts/PlayerContext';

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
    return `#${rank}`;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return "text-gold";
    if (rank === 2) return "text-silver";
    if (rank === 3) return "text-bronze";
    return "text-muted-foreground";
  };

  if (players.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No players yet!</p>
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
              "flex items-center gap-3 p-3 rounded-xl transition-all",
              isCurrentPlayer 
                ? "bg-primary/20 border-2 border-primary" 
                : "bg-card border border-border",
              compact ? "p-2" : "p-3"
            )}
          >
            <span className={cn(
              "font-display font-bold text-lg w-10 text-center",
              getRankColor(rank)
            )}>
              {getRankIcon(rank)}
            </span>
            <span className="text-2xl">{player.avatar || "🎄"}</span>
            <span className={cn(
              "flex-1 font-medium",
              isCurrentPlayer ? "text-primary-foreground" : "text-foreground"
            )}>
              {player.name}
              {isCurrentPlayer && <span className="ml-2 text-xs">(You)</span>}
            </span>
            <span className={cn(
              "font-display font-bold text-xl",
              isCurrentPlayer ? "text-primary" : "text-accent"
            )}>
              {player.score}
            </span>
          </div>
        );
      })}
    </div>
  );
};
