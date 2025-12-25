import { cn } from '@/lib/utils';
import { isImageAvatar } from '@/data/players';

interface PlayerCardProps {
  name: string;
  avatar: string;
  onClick: () => void;
  isHost?: boolean;
}

export const PlayerCard = ({ name, avatar, onClick, isHost }: PlayerCardProps) => {
  const hasImage = isImageAvatar(avatar);

  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center p-5 rounded-2xl",
        "card-christmas transition-all duration-300 transform",
        "hover:scale-[1.03] active:scale-[0.97]",
        "hover:border-primary/50",
        isHost && "border-accent/50 glow-gold"
      )}
    >
      {hasImage ? (
        <div className="w-16 h-16 mb-2 rounded-full overflow-hidden border-2 border-primary/30 shadow-lg">
          <img 
            src={avatar} 
            alt={name} 
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <span className="text-4xl mb-2 animate-float" style={{ animationDelay: `${Math.random()}s` }}>
          {avatar}
        </span>
      )}
      <span className={cn(
        "font-semibold text-base",
        isHost ? "text-gradient-gold" : "text-foreground"
      )}>
        {name}
      </span>
      {isHost && (
        <span className="text-[10px] text-accent mt-1 font-medium uppercase tracking-wider">
          Quizmaster
        </span>
      )}
    </button>
  );
};
