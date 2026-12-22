import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerContext } from '@/contexts/PlayerContext';
import { useGameState } from '@/hooks/useGameState';
import { usePlayer } from '@/hooks/usePlayer';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { useTimerSound } from '@/hooks/useTimerSound';
import { FaceoffPlayer } from '@/components/faceoff/FaceoffPlayer';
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
import { sendPlayerHeartbeat } from '@/lib/quizApi';
import { getPlayerToken } from '@/lib/quizSession';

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

  // Heartbeat: keep player's last_seen_at updated
  useEffect(() => {
    if (!currentPlayer) return;

    const updateLastSeen = async () => {
      const token = getPlayerToken(currentPlayer);
      if (!token) return;
      try {
        await sendPlayerHeartbeat(token);
      } catch (error) {
        console.error('Error updating player activity:', error);
      }
    };

    // Update immediately on mount
    updateLastSeen();

    // Then update every 60 seconds
    const interval = setInterval(updateLastSeen, 60_000);
    return () => clearInterval(interval);
  }, [currentPlayer]);

  useEffect(() => {
    if (gameState && gameState.current_question_index !== lastQuestionIndex) {
      setLastQuestionIndex(gameState.current_question_index);
      setSelectedOption(null);
      setShowResult(false);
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

  // Victory effects for finished state - must be before any returns
  const rank = getPlayerRank(currentPlayer || '');
  const score = getPlayerScore(currentPlayer || '');
  
  useEffect(() => {
    if (gameState?.status === 'finished' && !hasPlayedVictoryRef.current && rank <= 3) {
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
  }, [gameState?.status, rank, playVictory]);

  // Reset victory ref when game restarts
  useEffect(() => {
    if (gameState?.status !== 'finished') {
      hasPlayedVictoryRef.current = false;
    }
  }, [gameState?.status]);

  if (gameLoading || !gameState) {
    return (
      <div className="min-h-screen bg-background bg-holly-pattern flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (gameState.status === 'faceoff' || gameState.status === 'champion') {
    return (
      <div className="min-h-screen bg-background pb-28">
        <QuizHeader />
        <FaceoffPlayer me={currentPlayer} status={gameState.status} finalists={gameState.faceoff_players ?? []} index={gameState.faceoff_index ?? 0} revealed={!!gameState.faceoff_revealed} />
        <BottomNav />
      </div>
    );
  }

  if (gameState.status === 'lobby') {
    return (
      <div className="min-h-screen bg-background bg-holly-pattern pb-28">
        <QuizHeader />
        <div className="flex flex-col items-center justify-center px-6 py-12">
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
    // Get rank-based celebration message
    const getCelebrationMessage = () => {
      if (rank === 1) return { title: 'You Won!', subtitle: 'Champion of the Shearwoods Quiz!' };
      if (rank === 2) return { title: 'Amazing!', subtitle: '2nd Place - So close!' };
      if (rank === 3) return { title: 'Great Job!', subtitle: '3rd Place - Well played!' };
      return { title: 'Quiz Complete!', subtitle: 'Thanks for playing!' };
    };

    const celebration = getCelebrationMessage();
    
    return (
      <div className="min-h-screen bg-background bg-holly-pattern pb-28">
        <QuizHeader />
        <div className="flex flex-col items-center justify-center px-6 py-12">
          <div className="font-display text-7xl text-foreground mb-4 tabular-nums">{rank}<span className="text-2xl align-top ml-1 text-muted-foreground">{rank===1?'st':rank===2?'nd':rank===3?'rd':'th'}</span></div>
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

  // Phones stay locked until the Quizmaster shows the question
  if ((gameState.status === 'live' || gameState.status === 'bonus') && !gameState.question_revealed) {
    return (
      <div className="min-h-screen bg-background bg-holly-pattern pb-28">
        <QuizHeader />
        <div className="flex flex-col items-center justify-center px-6 py-12">
          <h2 className="font-display font-bold text-2xl text-foreground mb-2 text-center">
            Watch the TV!
          </h2>
          <p className="text-muted-foreground text-center mb-8 text-sm">
            Waiting for the Quizmaster to show the next question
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

  const currentQuestion = mainQuestions[gameState.current_question_index];
  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Question not found</p>
      </div>
    );
  }

  const isDoublePoints = (gameState.current_question_index + 1) % 10 === 0;

  const handleSubmit = async () => {
    if (!selectedOption || isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      const isCorrect = await submitAnswer(currentQuestion.id, selectedOption, gameState.current_question_index);
      setShowResult(true);
      
      if (isCorrect) {
        playCorrect();
        confetti({
          particleCount: isDoublePoints ? 200 : 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#22c55e', '#f59e0b', '#ef4444', '#ffffff']
        });
        toast.success(isDoublePoints ? 'Correct! DOUBLE POINTS!' : 'Correct!');
      } else {
        playIncorrect();
        toast.error('Unlucky!');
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
      const points = await submitMusicAnswer(currentQuestion.id, artistGuess, yearGuess, gameState.current_question_index);
      setShowResult(true);
      
      if (points > 0) {
        playCorrect();
        confetti({
          particleCount: points >= 3 ? 200 : points === 2 ? 150 : 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#22c55e', '#f59e0b', '#ef4444', '#ffffff']
        });
        const basePoints = isDoublePoints ? points / 2 : points;
        const message = isDoublePoints 
          ? `${basePoints === 2 ? 'Perfect!' : 'Partial!'} DOUBLE POINTS! +${points}`
          : `${points === 2 ? 'Perfect! Both correct!' : 'Partial correct!'} +${points} points`;
        toast.success(message);
      } else {
        playIncorrect();
        toast.error('Unlucky!');
      }
    } catch (error) {
      toast.error('Failed to submit answer');
    } finally {
      setIsSubmitting(false);
    }
  };


  const alreadyAnswered = hasAnsweredQuestion(currentQuestion.id);
  const isMusicRound = currentQuestion.type === 'music';

  return (
    <div className="h-[100dvh] bg-background bg-holly-pattern flex flex-col overflow-hidden">
      <QuizHeader />
      
      <div className="flex-1 min-h-0 px-4 py-3 max-w-md mx-auto w-full flex flex-col">
        {/* Question Header */}
        <div className="shrink-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
              {currentQuestion.round}
            </span>
            {isDoublePoints && (
              <span className="text-xs font-bold text-primary-foreground uppercase tracking-[0.2em] bg-primary px-3 py-1 rounded-full">
                2x POINTS </span>
            )}
            {(currentQuestion.points ?? 1) > 1 && (
              <span className="text-xs font-bold text-accent-foreground uppercase tracking-[0.2em] bg-accent px-3 py-1 rounded-full">
                {currentQuestion.points} PTS </span>
            )}
            <span className="text-xs text-muted-foreground font-medium">
              Q{gameState.current_question_index + 1}/{mainQuestions.length}
            </span>
          </div>
          <h2 className="font-display font-bold text-lg text-foreground leading-snug mb-2">
            {currentQuestion.question}
          </h2>
          
          {/* Timer */}
          {!showResult && !alreadyAnswered && (
            <GameTimer 
              questionIndex={gameState.current_question_index}
              duration={currentQuestion.timerSeconds ?? (isMusicRound ? 20 : 15)}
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
          <MusicRoundInput
            question={currentQuestion}
            onSubmit={handleMusicSubmit}
            disabled={true}
            isSubmitting={false}
            showResult={true}
            submittedArtist={musicSubmission?.artist || getAnswer(currentQuestion.id)?.selected_option?.split('|')[0]}
            submittedYear={musicSubmission?.year || parseInt(getAnswer(currentQuestion.id)?.selected_option?.split('|')[1] || '0')}
          />
        ) : (
          <>
            {/* Answer Options — flex to fill remaining space, never push the page taller */}
            <div className="flex-1 min-h-0 flex flex-col justify-center gap-2 py-2">
              {(['A', 'B', 'C'] as const).map((option) => (
                currentQuestion.options[option] && (
                  <AnswerButton
                    key={option}
                    option={option}
                    text={currentQuestion.options[option]!}
                    className="flex-1 min-h-[52px] max-h-24"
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
                className="shrink-0 w-full h-12 text-base font-semibold btn-christmas-red rounded-xl"
              >
                {isSubmitting ? 'Submitting...' : 'Lock In Answer'}
              </Button>
            ) : (
              <div className={`shrink-0 p-3 rounded-xl text-center ${
                getAnswer(currentQuestion.id)?.is_correct 
                  ? 'bg-correct/20 border-2 border-correct' 
                  : 'bg-incorrect/20 border-2 border-incorrect'
              }`}>
                <p className="font-display font-bold text-xl">
                  {getAnswer(currentQuestion.id)?.is_correct ? 'CORRECT!' : 'Unlucky!'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Score: {getPlayerScore(currentPlayer || '')} • Rank: #{getPlayerRank(currentPlayer || '')}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Watch the TV for the next question
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Reserves the space under the bottom nav so nothing scrolls */}
      <div className="shrink-0 h-[calc(4rem+env(safe-area-inset-bottom))] bg-card/95 border-t border-border/50" />

      <BottomNav />
    </div>
  );
};

export default Game;
