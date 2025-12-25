import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Question } from '@/data/questions';

interface MusicRoundInputProps {
  question: Question;
  onSubmit: (artistGuess: string, yearGuess: number) => void;
  disabled: boolean;
  isSubmitting: boolean;
  showResult: boolean;
  submittedArtist?: string;
  submittedYear?: number;
}

export const MusicRoundInput = ({
  question,
  onSubmit,
  disabled,
  isSubmitting,
  showResult,
  submittedArtist,
  submittedYear
}: MusicRoundInputProps) => {
  const [artistGuess, setArtistGuess] = useState('');
  const [yearGuess, setYearGuess] = useState('');

  const handleSubmit = () => {
    if (!artistGuess.trim() || !yearGuess.trim()) return;
    onSubmit(artistGuess.trim(), parseInt(yearGuess));
  };

  const isArtistCorrect = submittedArtist?.toLowerCase() === question.artist?.toLowerCase();
  const isYearCorrect = submittedYear !== undefined && question.year !== undefined && 
    Math.abs(submittedYear - question.year) <= 1;

  if (showResult) {
    return (
      <div className="space-y-4">
        <div className="space-y-3">
          <div className={`p-4 rounded-xl border-2 ${
            isArtistCorrect 
              ? 'bg-correct/20 border-correct' 
              : 'bg-incorrect/20 border-incorrect'
          }`}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Artist</span>
              <span className="text-lg">{isArtistCorrect ? '✅' : '❌'}</span>
            </div>
            <p className="font-medium text-foreground">Your answer: {submittedArtist}</p>
            {!isArtistCorrect && (
              <p className="text-sm text-correct mt-1">Correct: {question.artist}</p>
            )}
          </div>
          
          <div className={`p-4 rounded-xl border-2 ${
            isYearCorrect 
              ? 'bg-correct/20 border-correct' 
              : 'bg-incorrect/20 border-incorrect'
          }`}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Year (±1 allowed)</span>
              <span className="text-lg">{isYearCorrect ? '✅' : '❌'}</span>
            </div>
            <p className="font-medium text-foreground">Your answer: {submittedYear}</p>
            {!isYearCorrect && (
              <p className="text-sm text-correct mt-1">Correct: {question.year}</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
            🎤 Artist Name
          </label>
          <Input
            type="text"
            placeholder="Enter artist name..."
            value={artistGuess}
            onChange={(e) => setArtistGuess(e.target.value)}
            disabled={disabled}
            className="h-14 bg-card/50 border-border/50 text-lg font-medium placeholder:text-muted-foreground/50"
          />
        </div>
        
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
            📅 Year Released
          </label>
          <Input
            type="number"
            placeholder="Enter year..."
            value={yearGuess}
            onChange={(e) => setYearGuess(e.target.value)}
            disabled={disabled}
            min={1900}
            max={2025}
            className="h-14 bg-card/50 border-border/50 text-lg font-medium placeholder:text-muted-foreground/50"
          />
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={!artistGuess.trim() || !yearGuess.trim() || disabled || isSubmitting}
        className="w-full h-14 text-base font-semibold btn-christmas-red rounded-xl"
      >
        {isSubmitting ? 'Submitting...' : '🔒 Lock In Answer'}
      </Button>
    </div>
  );
};
