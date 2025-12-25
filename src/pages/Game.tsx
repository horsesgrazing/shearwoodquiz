import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerContext } from '@/contexts/PlayerContext';
import { useGameState } from '@/hooks/useGameState';
import { usePlayer } from '@/hooks/usePlayer';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { questions } from '@/data/questions';
import { isHost } from '@/data/players';
import { AnswerButton } from '@/components/AnswerButton';
import { QuizHeader } from '@/components/QuizHeader';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

const Game = () => {
  const navigate = useNavigate();
  const { currentPlayer } = usePlayerContext();
  const { gameState, loading: gameLoading } = useGameState();
  const { hasAnsweredQuestion, getAnswer, submitAnswer } = usePlayer(currentPlayer);
  const { getPlayerRank, getPlayerScore } = useLeaderboard();
  
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [waitingForNext, setWaitingForNext] = useState(false);
  const [lastQuestionIndex, setLastQuestionIndex] = useState(-1);

  // Redirect if not logged in
  useEffect(() => {
    if (!currentPlayer) {
      navigate('/select-player');
    }
    if (currentPlayer && isHost(currentPlayer)) {
      navigate('/host');
    }
  }, [currentPlayer, navigate]);

  // Reset state when question changes
  useEffect(() => {
    if (gameState && gameState.current_question_index !== lastQuestionIndex) {
      setLastQuestionIndex(gameState.current_question_index);
      setSelectedOption(null);
      setShowResult(false);
      setWaitingForNext(false);
      
      // Check if already answered this question
      const currentQuestion = questions[gameState.current_question_index];
      if (currentQuestion && hasAnsweredQuestion(currentQuestion.id)) {
        const existingAnswer = getAnswer(currentQuestion.id);
        if (existingAnswer) {
          setSelectedOption(existingAnswer.selected_option as 'A' | 'B' | 'C' | 'D');
          setShowResult(true);
        }
      }
    }
  }, [gameState?.current_question_index, lastQuestionIndex, hasAnsweredQuestion, getAnswer]);

  if (gameLoading || !gameState) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl animate-float mb-4">🎄</div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Lobby state
  if (gameState.status === 'lobby') {
    return (
      <div className="min-h-screen bg-background sparkle-bg pb-24">
        <QuizHeader />
        <div className="flex flex-col items-center justify-center px-6 py-12">
          <div className="text-6xl animate-float mb-6">🎅</div>
          <h2 className="font-display font-bold text-2xl text-foreground mb-2 text-center">
            Waiting for Host
          </h2>
          <p className="text-muted-foreground text-center mb-8">
            The quiz will begin shortly. Watch the TV!
          </p>
          <div className="bg-card rounded-2xl p-6 border border-border w-full max-w-xs">
            <p className="text-center text-muted-foreground mb-2">Your score</p>
            <p className="text-center font-display font-bold text-4xl text-accent">
              {getPlayerScore(currentPlayer || '')}
            </p>
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  // Game finished
  if (gameState.status === 'finished') {
    const rank = getPlayerRank(currentPlayer || '');
    const score = getPlayerScore(currentPlayer || '');
    
    return (
      <div className="min-h-screen bg-background sparkle-bg pb-24">
        <QuizHeader />
        <div className="flex flex-col items-center justify-center px-6 py-12">
          <div className="text-6xl animate-float mb-6">🏆</div>
          <h2 className="font-display font-bold text-2xl text-foreground mb-2 text-center">
            Quiz Complete!
          </h2>
          <p className="text-muted-foreground text-center mb-8">
            Thanks for playing!
          </p>
          <div className="bg-card rounded-2xl p-6 border border-border w-full max-w-xs text-center">
            <p className="text-muted-foreground mb-2">Your final position</p>
            <p className="font-display font-bold text-5xl text-gold mb-4">
              #{rank}
            </p>
            <p className="text-muted-foreground mb-1">Score</p>
            <p className="font-display font-bold text-3xl text-accent">
              {score} points
            </p>
          </div>
          <Button 
            onClick={() => navigate('/leaderboard')} 
            className="mt-6"
          >
            View Full Leaderboard
          </Button>
        </div>
        <BottomNav />
      </div>
    );
  }

  // Waiting for next question
  if (waitingForNext) {
    const rank = getPlayerRank(currentPlayer || '');
    const score = getPlayerScore(currentPlayer || '');
    
    return (
      <div className="min-h-screen bg-background sparkle-bg pb-24">
        <QuizHeader />
        <div className="flex flex-col items-center justify-center px-6 py-12">
          <div className="text-5xl animate-float mb-6">📺</div>
          <h2 className="font-display font-bold text-xl text-foreground mb-2 text-center">
            Waiting for next question...
          </h2>
          <p className="text-muted-foreground text-center mb-8">
            Watch the TV for the next question!
          </p>
          <div className="bg-card rounded-2xl p-6 border border-border w-full max-w-xs text-center">
            <p className="text-muted-foreground mb-2">Your position</p>
            <p className="font-display font-bold text-4xl text-gold mb-4">
              #{rank}
            </p>
            <p className="text-muted-foreground mb-1">Score</p>
            <p className="font-display font-bold text-2xl text-accent">
              {score} points
            </p>
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  // Active question
  const currentQuestion = questions[gameState.current_question_index];
  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Question not found</p>
      </div>
    );
  }

  const handleSubmit = async () => {
    if (!selectedOption || isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      const isCorrect = await submitAnswer(currentQuestion.id, selectedOption);
      setShowResult(true);
      
      if (isCorrect) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        toast.success('Correct! 🎉');
      } else {
        toast.error('Unlucky! 😅');
      }
    } catch (error) {
      toast.error('Failed to submit answer');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNextClick = () => {
    setWaitingForNext(true);
  };

  const alreadyAnswered = hasAnsweredQuestion(currentQuestion.id);

  return (
    <div className="min-h-screen bg-background pb-24">
      <QuizHeader />
      
      <div className="px-4 py-6 max-w-md mx-auto">
        {/* Question Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-primary">
              {currentQuestion.round}
            </span>
            <span className="text-sm text-muted-foreground">
              Q{gameState.current_question_index + 1} of {questions.length}
            </span>
          </div>
          <h2 className="font-display font-bold text-xl text-foreground">
            {currentQuestion.question}
          </h2>
        </div>

        {/* Answer Options */}
        <div className="space-y-3 mb-6">
          {(['A', 'B', 'C', 'D'] as const).map((option) => (
            <AnswerButton
              key={option}
              option={option}
              text={currentQuestion.options[option]}
              selected={selectedOption === option}
              disabled={showResult || alreadyAnswered}
              isCorrect={currentQuestion.correctOption === option}
              showResult={showResult}
              onClick={() => !showResult && !alreadyAnswered && setSelectedOption(option)}
            />
          ))}
        </div>

        {/* Submit or Next Button */}
        {!showResult && !alreadyAnswered ? (
          <Button
            onClick={handleSubmit}
            disabled={!selectedOption || isSubmitting}
            className="w-full h-14 text-lg font-display font-bold"
          >
            {isSubmitting ? 'Submitting...' : 'Lock In Answer'}
          </Button>
        ) : (
          <div className="space-y-4">
            {/* Result Banner */}
            <div className={`p-4 rounded-xl text-center ${
              getAnswer(currentQuestion.id)?.is_correct 
                ? 'bg-correct/20 border-2 border-correct' 
                : 'bg-incorrect/20 border-2 border-incorrect'
            }`}>
              <p className="font-display font-bold text-xl">
                {getAnswer(currentQuestion.id)?.is_correct ? '🎉 CORRECT!' : '😅 Unlucky!'}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Your score: {getPlayerScore(currentPlayer || '')} | Rank: #{getPlayerRank(currentPlayer || '')}
              </p>
            </div>
            
            <Button
              onClick={handleNextClick}
              className="w-full h-14 text-lg font-display font-bold bg-secondary hover:bg-secondary/90"
            >
              Continue →
            </Button>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Game;
