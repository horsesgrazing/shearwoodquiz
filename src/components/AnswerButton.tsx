import { Check, X } from "lucide-react";
import { cn } from '@/lib/utils';

interface AnswerButtonProps {
  option: 'A' | 'B' | 'C' | 'D';
  text: string;
  selected: boolean;
  disabled: boolean;
  isCorrect?: boolean;
  showResult?: boolean;
  className?: string;
  onClick: () => void;
}

export const AnswerButton = ({
  option,
  text,
  selected,
  disabled,
  isCorrect,
  showResult,
  className,
  onClick
}: AnswerButtonProps) => {
  const getStyles = () => {
    if (showResult) {
      if (isCorrect) {
        return "bg-correct/20 border-correct text-foreground shadow-lg shadow-correct/20";
      }
      if (selected && !isCorrect) {
        return "bg-incorrect/20 border-incorrect text-foreground animate-shake";
      }
      return "bg-muted/30 border-muted/50 text-muted-foreground opacity-50";
    }
    if (selected) {
      return "bg-primary/20 border-primary text-foreground glow-red";
    }
    return "card-christmas hover:border-primary/40";
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "w-full p-4 rounded-xl border-2 text-left transition-all duration-200",
        "flex items-center gap-4 overflow-hidden",
        getStyles(),
        disabled && !showResult && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <span className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
        "font-display font-bold text-lg",
        showResult && isCorrect 
          ? "bg-correct text-on-solid" 
          : showResult && selected && !isCorrect
          ? "bg-incorrect text-on-solid"
          : selected 
          ? "bg-primary text-primary-foreground" 
          : "bg-muted text-muted-foreground"
      )}>
        {option}
      </span>
      <span className="font-medium text-[15px] flex-1 leading-snug">{text}</span>
      {showResult && isCorrect && <Check className="w-5 h-5 text-correct" />}
      {showResult && selected && !isCorrect && <X className="w-5 h-5 text-incorrect" />}
    </button>
  );
};
