import { cn } from '@/lib/utils';

interface PlayerCardProps {
  name: string;
  avatar: string;
  onClick: () => void;
  isHost?: boolean;
}

export const PlayerCard = ({ name, avatar, onClick, isHost }: PlayerCardProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center p-6 rounded-2xl",
        "bg-card border-2 border-border",
        "transition-all duration-200 transform",
        "hover:scale-105 hover:border-primary hover:shadow-lg hover:shadow-primary/20",
        "active:scale-95",
        isHost && "border-gold bg-gold/10"
      )}
    >
      <span className="text-5xl mb-3 animate-float">{avatar}</span>
      <span className={cn(
        "font-display font-bold text-lg",
        isHost ? "text-gold" : "text-foreground"
      )}>
        {name}
      </span>
      {isHost && (
        <span className="text-xs text-gold mt-1">Host</span>
      )}
    </button>
  );
};
