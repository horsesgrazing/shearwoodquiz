import { cn } from '@/lib/utils';

interface AnswerButtonProps {
  option: 'A' | 'B' | 'C' | 'D';
  text: string;
  selected: boolean;
  disabled: boolean;
  isCorrect?: boolean;
  showResult?: boolean;
  onClick: () => void;
}

export const AnswerButton = ({
  option,
  text,
  selected,
  disabled,
  isCorrect,
  showResult,
  onClick
}: AnswerButtonProps) => {
  const getStyles = () => {
    if (showResult) {
      if (isCorrect) {
        return "bg-correct/20 border-correct text-foreground shadow-lg shadow-correct/30";
      }
      if (selected && !isCorrect) {
        return "bg-incorrect/20 border-incorrect text-foreground animate-shake";
      }
      return "bg-muted/50 border-muted text-muted-foreground opacity-60";
    }
    if (selected) {
      return "bg-primary/20 border-primary text-foreground";
    }
    return "bg-card border-border text-foreground hover:border-primary/50 hover:bg-primary/5";
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "w-full p-4 rounded-xl border-2 text-left transition-all duration-200",
        "flex items-center gap-4",
        getStyles(),
        disabled && !showResult && "opacity-50 cursor-not-allowed"
      )}
    >
      <span className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center",
        "font-display font-bold text-lg",
        showResult && isCorrect 
          ? "bg-correct text-white" 
          : showResult && selected && !isCorrect
          ? "bg-incorrect text-white"
          : selected 
          ? "bg-primary text-primary-foreground" 
          : "bg-muted text-muted-foreground"
      )}>
        {option}
      </span>
      <span className="font-medium text-base flex-1">{text}</span>
      {showResult && isCorrect && (
        <span className="text-2xl">✓</span>
      )}
      {showResult && selected && !isCorrect && (
        <span className="text-2xl">✗</span>
      )}
    </button>
  );
};
