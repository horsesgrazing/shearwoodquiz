import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerContext } from '@/contexts/PlayerContext';
import { useGameState } from '@/hooks/useGameState';
import { useHostControls } from '@/hooks/useHostControls';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { questions, getTotalQuestions } from '@/data/questions';
import { isHost } from '@/data/players';
import { QuizHeader } from '@/components/QuizHeader';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { LeaderboardTable } from '@/components/LeaderboardTable';
import { toast } from 'sonner';
import { 
  Play, 
  SkipForward, 
  SkipBack, 
  Square, 
  RotateCcw, 
  Trash2,
  Users
} from 'lucide-react';

const Host = () => {
  const navigate = useNavigate();
  const { currentPlayer } = usePlayerContext();
  const { gameState, loading } = useGameState();
  const { players } = useLeaderboard();
  const { 
    startGame, 
    nextQuestion, 
    previousQuestion, 
    endGame, 
    resetScores, 
    hardReset,
    getAnswerCount 
  } = useHostControls();
  
  const [answerCount, setAnswerCount] = useState(0);

  useEffect(() => {
    if (!currentPlayer || !isHost(currentPlayer)) {
      navigate('/select-player');
    }
  }, [currentPlayer, navigate]);

  useEffect(() => {
    const fetchCount = async () => {
      if (gameState && gameState.status === 'live') {
        const currentQ = questions[gameState.current_question_index];
        if (currentQ) {
          const count = await getAnswerCount(currentQ.id);
          setAnswerCount(count);
        }
      }
    };
    
    fetchCount();
    const interval = setInterval(fetchCount, 2000);
    return () => clearInterval(interval);
  }, [gameState?.current_question_index, gameState?.status]);

  if (loading || !gameState) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl animate-float mb-4">👑</div>
          <p className="text-muted-foreground">Loading host controls...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[gameState.current_question_index];
  const totalQuestions = getTotalQuestions();
  const isLastQuestion = gameState.current_question_index >= totalQuestions - 1;
  const isFirstQuestion = gameState.current_question_index === 0;

  const handleStartGame = async () => {
    try {
      await startGame();
      toast.success('Quiz started! 🎄');
    } catch (error) {
      toast.error('Failed to start game');
    }
  };

  const handleNextQuestion = async () => {
    try {
      await nextQuestion(gameState.current_question_index);
      toast.success('Next question!');
    } catch (error) {
      toast.error('Failed to advance question');
    }
  };

  const handlePreviousQuestion = async () => {
    try {
      await previousQuestion(gameState.current_question_index);
      toast.success('Previous question');
    } catch (error) {
      toast.error('Failed to go back');
    }
  };

  const handleEndGame = async () => {
    try {
      await endGame();
      toast.success('Quiz ended! 🏆');
    } catch (error) {
      toast.error('Failed to end game');
    }
  };

  const handleResetScores = async () => {
    if (confirm('Reset all scores to 0?')) {
      try {
        await resetScores();
        toast.success('Scores reset!');
      } catch (error) {
        toast.error('Failed to reset scores');
      }
    }
  };

  const handleHardReset = async () => {
    if (confirm('This will reset EVERYTHING - scores, answers, and return to lobby. Continue?')) {
      try {
        await hardReset();
        toast.success('Game reset completely!');
      } catch (error) {
        toast.error('Failed to reset game');
      }
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <QuizHeader />
      
      <div className="px-4 py-6 max-w-md mx-auto space-y-6">
        {/* Host Banner */}
        <div className="bg-gold/20 border-2 border-gold rounded-xl p-4 text-center">
          <span className="text-2xl">👑</span>
          <h1 className="font-display font-bold text-xl text-gold">Host Controls</h1>
        </div>

        {/* Game Status */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground">Status</span>
            <span className={`font-bold px-3 py-1 rounded-full text-sm ${
              gameState.status === 'lobby' ? 'bg-muted text-muted-foreground' :
              gameState.status === 'live' ? 'bg-correct/20 text-correct' :
              'bg-primary/20 text-primary'
            }`}>
              {gameState.status.toUpperCase()}
            </span>
          </div>
          
          {gameState.status === 'live' && currentQuestion && (
            <>
              <div className="border-t border-border mt-3 pt-3">
                <p className="text-sm text-muted-foreground mb-1">
                  Question {gameState.current_question_index + 1} of {totalQuestions}
                </p>
                <p className="text-xs text-primary mb-2">{currentQuestion.round}</p>
                <p className="font-medium text-foreground text-sm">
                  {currentQuestion.question}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Correct answer: <span className="text-correct font-bold">{currentQuestion.correctOption}</span>
                </p>
              </div>
              
              <div className="flex items-center gap-2 mt-3 p-2 bg-muted rounded-lg">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  <span className="font-bold text-foreground">{answerCount}</span>
                  <span className="text-muted-foreground"> / {players.length} answered</span>
                </span>
              </div>
            </>
          )}
        </div>

        {/* Control Buttons */}
        <div className="space-y-3">
          {gameState.status === 'lobby' && (
            <Button
              onClick={handleStartGame}
              className="w-full h-14 text-lg font-display font-bold bg-correct hover:bg-correct/90"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Quiz
            </Button>
          )}

          {gameState.status === 'live' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={handlePreviousQuestion}
                  disabled={isFirstQuestion}
                  variant="outline"
                  className="h-12"
                >
                  <SkipBack className="w-5 h-5 mr-1" />
                  Previous
                </Button>
                <Button
                  onClick={handleNextQuestion}
                  disabled={isLastQuestion}
                  className="h-12 bg-primary hover:bg-primary/90"
                >
                  Next
                  <SkipForward className="w-5 h-5 ml-1" />
                </Button>
              </div>
              
              <Button
                onClick={handleEndGame}
                variant="outline"
                className="w-full h-12 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Square className="w-4 h-4 mr-2" />
                End Quiz
              </Button>
            </>
          )}

          {gameState.status === 'finished' && (
            <div className="text-center py-4">
              <p className="text-xl mb-2">🎉</p>
              <p className="text-muted-foreground">Quiz complete! View the leaderboard.</p>
            </div>
          )}
        </div>

        {/* Reset Controls */}
        <div className="border-t border-border pt-4 space-y-2">
          <h3 className="font-display font-bold text-sm text-muted-foreground mb-3">
            Reset Options
          </h3>
          <Button
            onClick={handleResetScores}
            variant="outline"
            className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset Scores Only
          </Button>
          <Button
            onClick={handleHardReset}
            variant="outline"
            className="w-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Full Reset (Lobby)
          </Button>
        </div>

        {/* Mini Leaderboard */}
        <div className="border-t border-border pt-4">
          <h3 className="font-display font-bold text-lg mb-3">Current Standings</h3>
          <LeaderboardTable players={players.slice(0, 5)} compact />
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Host;
