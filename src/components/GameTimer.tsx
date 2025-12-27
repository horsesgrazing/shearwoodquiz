import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useTimerSound } from '@/hooks/useTimerSound';

interface GameTimerProps {
  questionIndex: number;
  duration?: number;
  onTimeUp?: () => void;
  disabled?: boolean;
  compact?: boolean;
}

export const GameTimer = ({ 
  questionIndex, 
  duration = 15, 
  onTimeUp,
  disabled = false,
  compact = false
}: GameTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(true);
  const { playTick, playTimeUp } = useTimerSound();

  // Reset timer when question changes
  useEffect(() => {
    setTimeLeft(duration);
    setIsActive(!disabled);
  }, [questionIndex, duration, disabled]);

  // Countdown logic
  useEffect(() => {
    if (!isActive || timeLeft <= 0 || disabled) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;
        
        // Play tick sound for last 5 seconds
        if (newTime <= 5 && newTime > 0) {
          playTick(newTime <= 3);
        }
        
        // Time's up
        if (newTime <= 0) {
          setIsActive(false);
          playTimeUp();
          onTimeUp?.();
          return 0;
        }
        
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, timeLeft, disabled, playTick, playTimeUp, onTimeUp]);

  const percentage = (timeLeft / duration) * 100;

  if (compact) {
    return (
      <div className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold transition-all",
        timeLeft <= 3 && isActive ? "bg-incorrect/30 text-incorrect animate-pulse" :
        timeLeft <= 5 && isActive ? "bg-accent/30 text-accent" :
        isActive ? "bg-correct/30 text-correct" :
        "bg-muted/30 text-muted-foreground"
      )}>
        <span>⏱️</span>
        <span>{timeLeft}s</span>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className={cn(
          "text-sm font-semibold transition-colors",
          timeLeft <= 3 && isActive ? "text-incorrect" :
          timeLeft <= 5 && isActive ? "text-accent" :
          "text-muted-foreground"
        )}>
          {timeLeft > 0 ? `${timeLeft}s remaining` : "Time's up!"}
        </span>
        <span className="text-lg">
          {timeLeft <= 3 && isActive ? "🔥" : timeLeft <= 5 && isActive ? "⚡" : "⏱️"}
        </span>
      </div>
      
      <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full transition-all duration-1000 ease-linear rounded-full",
            timeLeft <= 3 && isActive ? "bg-incorrect" :
            timeLeft <= 5 && isActive ? "bg-accent" :
            "bg-correct"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
