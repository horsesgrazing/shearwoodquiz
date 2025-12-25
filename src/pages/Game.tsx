import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerContext } from '@/contexts/PlayerContext';
import { useGameState } from '@/hooks/useGameState';
import { usePlayer } from '@/hooks/usePlayer';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { useTimerSound } from '@/hooks/useTimerSound';
import { questions, getMainQuestions } from '@/data/questions';
import { isHost } from '@/data/players';
import { cn } from '@/lib/utils';
import { AnswerButton } from '@/components/AnswerButton';
import { MusicRoundInput } from '@/components/MusicRoundInput';
import { GameTimer } from '@/components/GameTimer';
import { QuizHeader } from '@/components/QuizHeader';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

const Game = () => {
  const navigate = useNavigate();
  const { currentPlayer } = usePlayerContext();
  const { gameState, loading: gameLoading } = useGameState();
  const { hasAnsweredQuestion, getAnswer, submitAnswer, submitMusicAnswer } = usePlayer(currentPlayer);
  const { getPlayerRank, getPlayerScore, players } = useLeaderboard();
  const { playCorrect, playIncorrect, playVictory } = useTimerSound();
  const hasPlayedVictoryRef = useRef(false);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [waitingForNext, setWaitingForNext] = useState(false);
  const [lastQuestionIndex, setLastQuestionIndex] = useState(-1);
  const [musicSubmission, setMusicSubmission] = useState<{ artist: string; year: number } | null>(null);

  const mainQuestions = getMainQuestions();

  useEffect(() => {
    if (!currentPlayer) {
      navigate('/select-player');
    }
    if (currentPlayer && isHost(currentPlayer)) {
      navigate('/host');
    }
  }, [currentPlayer, navigate]);

  useEffect(() => {
    if (gameState && gameState.current_question_index !== lastQuestionIndex) {
      setLastQuestionIndex(gameState.current_question_index);
      setSelectedOption(null);
      setShowResult(false);
      setWaitingForNext(false);
      setMusicSubmission(null);
      
      const currentQuestion = mainQuestions[gameState.current_question_index];
      if (currentQuestion && hasAnsweredQuestion(currentQuestion.id)) {
        const existingAnswer = getAnswer(currentQuestion.id);
        if (existingAnswer) {
          setSelectedOption(existingAnswer.selected_option as 'A' | 'B' | 'C' | 'D');
          setShowResult(true);
        }
      }
    }
  }, [gameState?.current_question_index, lastQuestionIndex, hasAnsweredQuestion, getAnswer, mainQuestions]);

  if (gameLoading || !gameState) {
    return (
      <div className="min-h-screen bg-background bg-holly-pattern flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl animate-float mb-4">🎄</div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (gameState.status === 'lobby') {
    return (
      <div className="min-h-screen bg-background bg-holly-pattern pb-28">
        <QuizHeader />
        <div className="flex flex-col items-center justify-center px-6 py-12">
          <div className="text-6xl animate-float mb-6">🎅</div>
          <h2 className="font-display font-bold text-2xl text-foreground mb-2 text-center">
            Waiting for Host
          </h2>
          <p className="text-muted-foreground text-center mb-8 text-sm">
            The quiz will begin shortly. Watch the TV!
          </p>
          <div className="card-christmas rounded-2xl p-6 w-full max-w-xs text-center">
            <p className="text-sm text-muted-foreground mb-2">Your score</p>
            <p className="font-display font-bold text-5xl text-gradient-gold">
              {getPlayerScore(currentPlayer || '')}
            </p>
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  if (gameState.status === 'finished') {
    const rank = getPlayerRank(currentPlayer || '');
    const score = getPlayerScore(currentPlayer || '');
    
    // Get rank-based celebration message
    const getCelebrationMessage = () => {
      if (rank === 1) return { emoji: '🎉', title: 'You Won!', subtitle: 'Champion of the Shearwoods Quiz!' };
      if (rank === 2) return { emoji: '🥈', title: 'Amazing!', subtitle: '2nd Place - So close!' };
      if (rank === 3) return { emoji: '🥉', title: 'Great Job!', subtitle: '3rd Place - Well played!' };
      return { emoji: '🎄', title: 'Quiz Complete!', subtitle: 'Thanks for playing!' };
    };

    const celebration = getCelebrationMessage();

    // Play victory sound and confetti for top 3
    useEffect(() => {
      if (!hasPlayedVictoryRef.current && rank <= 3) {
        hasPlayedVictoryRef.current = true;
        playVictory();
        
        const particleCount = rank === 1 ? 150 : rank === 2 ? 100 : 60;
        confetti({
          particleCount,
          spread: 100,
          origin: { y: 0.5 },
          colors: rank === 1 
            ? ['#FFD700', '#FFA500', '#ffffff'] 
            : rank === 2 
            ? ['#C0C0C0', '#A0A0A0', '#ffffff']
            : ['#CD7F32', '#8B4513', '#ffffff']
        });
      }
    }, [rank, playVictory]);

    // Reset on game restart
    useEffect(() => {
      return () => {
        hasPlayedVictoryRef.current = false;
      };
    }, []);
    
    return (
      <div className="min-h-screen bg-background bg-holly-pattern pb-28">
        <QuizHeader />
        <div className="flex flex-col items-center justify-center px-6 py-12">
          <div className={cn(
            "text-6xl mb-6",
            rank <= 3 ? "animate-bounce" : "animate-float"
          )}>
            {celebration.emoji}
          </div>
          <h2 className="font-display font-bold text-2xl text-foreground mb-2 text-center">
            {celebration.title}
          </h2>
          <p className="text-muted-foreground text-center mb-8 text-sm">
            {celebration.subtitle}
          </p>
          <div className={cn(
            "card-christmas rounded-2xl p-6 w-full max-w-xs text-center",
            rank === 1 && "glow-gold",
            rank === 2 && "border-2 border-accent/50",
            rank === 3 && "border-2 border-correct/50"
          )}>
            <p className="text-sm text-muted-foreground mb-2">Your final position</p>
            <p className={cn(
              "font-display font-bold text-5xl mb-4",
              rank === 1 ? "text-gradient-gold" : rank <= 3 ? "text-primary" : "text-foreground"
            )}>
              #{rank}
            </p>
            <p className="text-sm text-muted-foreground mb-1">Score</p>
            <p className="font-display font-bold text-3xl text-accent">
              {score} points
            </p>
          </div>
          <Button 
            onClick={() => navigate('/leaderboard')} 
            className="mt-6 btn-christmas-green rounded-xl"
          >
            View Full Leaderboard
          </Button>
        </div>
        <BottomNav />
      </div>
    );
  }

  // Auto-advance from waiting when question changes
  useEffect(() => {
    if (waitingForNext && gameState) {
      // When question index changes, exit waiting state
      setWaitingForNext(false);
    }
  }, [gameState?.current_question_index]);

  if (waitingForNext) {
    const rank = getPlayerRank(currentPlayer || '');
    const score = getPlayerScore(currentPlayer || '');
    
    return (
      <div className="min-h-screen bg-background bg-holly-pattern pb-28">
        <QuizHeader />
        <div className="flex flex-col items-center justify-center px-6 py-12">
          <div className="text-5xl animate-float mb-6">📺</div>
          <h2 className="font-display font-bold text-xl text-foreground mb-2 text-center">
            Waiting for next question...
          </h2>
          <p className="text-muted-foreground text-center mb-8 text-sm">
            Watch the TV for the next question!
          </p>
          <div className="card-christmas rounded-2xl p-6 w-full max-w-xs text-center">
            <p className="text-sm text-muted-foreground mb-2">Your position</p>
            <p className="font-display font-bold text-4xl text-gradient-gold mb-4">
              #{rank}
            </p>
            <p className="text-sm text-muted-foreground mb-1">Score</p>
            <p className="font-display font-bold text-2xl text-accent">
              {score} points
            </p>
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  const currentQuestion = mainQuestions[gameState.current_question_index];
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
        playCorrect();
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#22c55e', '#f59e0b', '#ef4444', '#ffffff']
        });
        toast.success('Correct! 🎉');
      } else {
        playIncorrect();
        toast.error('Unlucky! 😅');
      }
    } catch (error) {
      toast.error('Failed to submit answer');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMusicSubmit = async (artistGuess: string, yearGuess: number) => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    setMusicSubmission({ artist: artistGuess, year: yearGuess });
    
    try {
      const points = await submitMusicAnswer(currentQuestion.id, artistGuess, yearGuess);
      setShowResult(true);
      
      if (points > 0) {
        playCorrect();
        confetti({
          particleCount: points === 2 ? 150 : 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#22c55e', '#f59e0b', '#ef4444', '#ffffff']
        });
        toast.success(`${points === 2 ? 'Perfect! Both correct!' : 'Partial correct!'} +${points} points 🎉`);
      } else {
        playIncorrect();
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
  const isMusicRound = currentQuestion.type === 'music';

  return (
    <div className="min-h-screen bg-background bg-holly-pattern pb-28">
      <QuizHeader />
      
      <div className="px-4 py-5 max-w-md mx-auto">
        {/* Question Header */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
              {currentQuestion.round}
            </span>
            <span className="text-xs text-muted-foreground font-medium">
              Q{gameState.current_question_index + 1}/{mainQuestions.length}
            </span>
          </div>
          <h2 className="font-display font-bold text-xl text-foreground leading-snug mb-4">
            {currentQuestion.question}
          </h2>
          
          {/* Timer */}
          {!showResult && !alreadyAnswered && (
            <GameTimer 
              questionIndex={gameState.current_question_index}
              duration={10}
              disabled={showResult || alreadyAnswered}
            />
          )}
        </div>

        {/* Music Round or Multiple Choice */}
        {isMusicRound && !showResult && !alreadyAnswered ? (
          <MusicRoundInput
            question={currentQuestion}
            onSubmit={handleMusicSubmit}
            disabled={alreadyAnswered}
            isSubmitting={isSubmitting}
            showResult={showResult}
          />
        ) : isMusicRound && showResult ? (
          <div className="space-y-4">
            <MusicRoundInput
              question={currentQuestion}
              onSubmit={handleMusicSubmit}
              disabled={true}
              isSubmitting={false}
              showResult={true}
              submittedArtist={musicSubmission?.artist || getAnswer(currentQuestion.id)?.selected_option?.split('|')[0]}
              submittedYear={musicSubmission?.year || parseInt(getAnswer(currentQuestion.id)?.selected_option?.split('|')[1] || '0')}
            />
            
            <Button
              onClick={handleNextClick}
              className="w-full h-14 text-base font-semibold btn-christmas-green rounded-xl"
            >
              Continue →
            </Button>
          </div>
        ) : (
          <>
            {/* Answer Options */}
            <div className="space-y-3 mb-5">
              {(['A', 'B', 'C'] as const).map((option) => (
                currentQuestion.options[option] && (
                  <AnswerButton
                    key={option}
                    option={option}
                    text={currentQuestion.options[option]!}
                    selected={selectedOption === option}
                    disabled={showResult || alreadyAnswered}
                    isCorrect={currentQuestion.correctOption === option}
                    showResult={showResult}
                    onClick={() => !showResult && !alreadyAnswered && setSelectedOption(option)}
                  />
                )
              ))}
            </div>

            {/* Submit or Next Button */}
            {!showResult && !alreadyAnswered ? (
              <Button
                onClick={handleSubmit}
                disabled={!selectedOption || isSubmitting}
                className="w-full h-14 text-base font-semibold btn-christmas-red rounded-xl"
              >
                {isSubmitting ? 'Submitting...' : '🔒 Lock In Answer'}
              </Button>
            ) : (
              <div className="space-y-4">
                <div className={`p-4 rounded-xl text-center ${
                  getAnswer(currentQuestion.id)?.is_correct 
                    ? 'bg-correct/20 border-2 border-correct' 
                    : 'bg-incorrect/20 border-2 border-incorrect'
                }`}>
                  <p className="font-display font-bold text-xl">
                    {getAnswer(currentQuestion.id)?.is_correct ? '🎉 CORRECT!' : '😅 Unlucky!'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Score: {getPlayerScore(currentPlayer || '')} • Rank: #{getPlayerRank(currentPlayer || '')}
                  </p>
                </div>
                
                <Button
                  onClick={handleNextClick}
                  className="w-full h-14 text-base font-semibold btn-christmas-green rounded-xl"
                >
                  Continue →
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Game;
