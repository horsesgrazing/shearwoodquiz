import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerContext } from '@/contexts/PlayerContext';
import { useGameState } from '@/hooks/useGameState';
import { useHostControls } from '@/hooks/useHostControls';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { getMainQuestions } from '@/data/questions';

const questions = getMainQuestions();
import { isHost } from '@/data/players';
import { QuizHeader } from '@/components/QuizHeader';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { LeaderboardTable } from '@/components/LeaderboardTable';
import { LobbyPlayersList } from '@/components/LobbyPlayersList';
import { toast } from 'sonner';
import { faceoffControls } from '@/hooks/useFaceoff';
import { faceoffQuestions } from '@/data/faceoff';
import { FaceoffHostPanel } from '@/components/faceoff/FaceoffHostPanel';
import { Play, SkipForward, SkipBack, Square, RotateCcw, Trash2, Users, Monitor, ExternalLink, Swords, Eye } from 'lucide-react';

const Host = () => {
  const navigate = useNavigate();
  const { currentPlayer } = usePlayerContext();
  const { gameState, loading } = useGameState();
  const { players } = useLeaderboard();
  const { startGame, nextQuestion, previousQuestion, endGame, resetScores, hardReset, getAnswerCount, revealQuestion } = useHostControls();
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
      <div className="min-h-screen bg-background bg-holly-pattern flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Loading host controls...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[gameState.current_question_index];
  const totalQuestions = questions.length;
  const isLastQuestion = gameState.current_question_index >= totalQuestions - 1;
  const isFirstQuestion = gameState.current_question_index === 0;

  const handleStartGame = async () => {
    try { await startGame(); toast.success('Quiz started!'); } 
    catch { toast.error('Failed to start game'); }
  };

  const handleNextQuestion = async () => {
    try { await nextQuestion(gameState.current_question_index); toast.success('Next question!'); } 
    catch { toast.error('Failed to advance question'); }
  };

  const handleShowQuestion = async () => {
    try { await revealQuestion(); toast.success('Question shown!'); } 
    catch { toast.error('Failed to show question'); }
  };

  const handlePreviousQuestion = async () => {
    try { await previousQuestion(gameState.current_question_index); toast.success('Previous question'); } 
    catch { toast.error('Failed to go back'); }
  };

  const handleEndGame = async () => {
    try { await endGame(); toast.success('Quiz ended!'); } 
    catch { toast.error('Failed to end game'); }
  };

  const handleStartFaceoff = async () => {
    const top = [...players].sort((a, b) => b.score - a.score).slice(0, 2).map((p) => p.name);
    if (top.length < 2) { toast.error('Need at least two players for a face-off'); return; }
    if (!confirm(`Start the face-off: ${top[0]} vs ${top[1]}?`)) return;
    try { await faceoffControls.start(top); toast.success(`${top[0]} vs ${top[1]} — FIGHT!`); }
    catch { toast.error('Could not start the face-off'); }
  };

  const handleResetScores = async () => {
    if (confirm('Reset all scores to 0?')) {
      try { await resetScores(); toast.success('Scores reset!'); } 
      catch { toast.error('Failed to reset scores'); }
    }
  };

  const handleHardReset = async () => {
    if (confirm('This will reset EVERYTHING. Continue?')) {
      try { await hardReset(); toast.success('Game reset completely!'); } 
      catch { toast.error('Failed to reset game'); }
    }
  };

  return (
    <div className="min-h-screen bg-background bg-holly-pattern pb-28">
      <QuizHeader />
      
      <div className="px-4 py-5 max-w-md mx-auto space-y-5">
        {/* Host Banner */}
        <div className="card-christmas rounded-2xl p-4 text-center glow-gold">
          <h1 className="font-display font-bold text-xl text-gradient-gold">Quizmaster Controls</h1>
        </div>

        {/* TV Display Button */}
        <Button
          onClick={() => window.open('/tv', '_blank')}
          variant="outline"
          className="w-full h-12 rounded-xl border-primary/50 text-primary hover:bg-primary/10"
        >
          <Monitor className="w-4 h-4 mr-2" />
          Open TV Display
          <ExternalLink className="w-3 h-3 ml-2" />
        </Button>

        {/* Game Status */}
        <div className="card-christmas rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Status</span>
            <span className={`font-semibold px-3 py-1 rounded-full text-xs ${
              gameState.status === 'lobby' ? 'bg-muted text-muted-foreground' :
              gameState.status === 'live' ? 'bg-correct/20 text-correct' :
              'bg-primary/20 text-primary'
            }`}>
              {gameState.status.toUpperCase()}
            </span>
          </div>
          
          {gameState.status === 'live' && currentQuestion && (
            <>
              <div className="border-t border-border/50 mt-3 pt-3">
                <p className="text-xs text-muted-foreground mb-1">
                  Question {gameState.current_question_index + 1} of {totalQuestions}
                </p>
                <p className="text-[10px] text-primary mb-2 uppercase tracking-wider">{currentQuestion.round}</p>
                <p className="font-medium text-foreground text-sm leading-snug">
                  {currentQuestion.question}
                </p>
                {currentQuestion.clip && (
                  <p className="text-xs mt-2 font-bold text-foreground">{currentQuestion.clip.startsWith("Show") ? "Show" : "Play"}: {currentQuestion.clip}</p>
                )}
                <p className="text-xs text-muted-foreground mt-2">
                  Answer: <span className="text-correct font-bold">{currentQuestion.correctOption}</span>
                </p>
                
              </div>
              <div className="flex items-center gap-2 mt-3 p-2 bg-muted/30 rounded-lg">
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
            <>
              <div className="card-christmas rounded-xl p-4 mb-3">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="font-semibold text-sm">Players in Lobby ({players.length})</span>
                </div>
                <LobbyPlayersList compact />
              </div>
              <Button onClick={handleStartGame} className="w-full h-14 text-base font-semibold btn-christmas-green rounded-xl">
                <Play className="w-5 h-5 mr-2" /> Start Quiz
              </Button>
            </>
          )}

          {gameState.status === 'live' && (
            <>
              {!gameState.question_revealed && (
                <Button onClick={handleShowQuestion} className="w-full h-14 text-base font-semibold btn-christmas-green rounded-xl mb-3">
                  <Eye className="w-5 h-5 mr-2" /> Show Question {gameState.current_question_index + 1}
                </Button>
              )}
              <div className="grid grid-cols-2 gap-3">
                <Button onClick={handlePreviousQuestion} disabled={isFirstQuestion} variant="outline" className="h-12 rounded-xl border-border/50">
                  <SkipBack className="w-4 h-4 mr-1" /> Prev
                </Button>
                <Button onClick={handleNextQuestion} disabled={isLastQuestion} className="h-12 btn-christmas-red rounded-xl">
                  Next <SkipForward className="w-4 h-4 ml-1" />
                </Button>
              </div>
              {isLastQuestion && (
                <Button onClick={handleStartFaceoff} className="w-full h-14 text-base btn-pop rounded-xl">
                  <Swords className="w-5 h-5 mr-2" /> Start Championship Face-Off
                </Button>
              )}
              <Button onClick={handleEndGame} variant="outline" className="w-full h-12 rounded-xl border-primary/50 text-primary hover:bg-primary/10">
                <Square className="w-4 h-4 mr-2" /> End Quiz
              </Button>
            </>
          )}

          {gameState.status === 'finished' && players.length >= 2 && (
            <Button onClick={handleStartFaceoff} className="w-full h-14 text-base btn-pop rounded-xl">
              <Swords className="w-5 h-5 mr-2" /> Start Championship Face-Off
            </Button>
          )}

          {(gameState.status === 'faceoff' || gameState.status === 'champion') && (
            <FaceoffHostPanel status={gameState.status} finalists={gameState.faceoff_players ?? []} index={gameState.faceoff_index ?? 0} revealed={!!gameState.faceoff_revealed} onReset={handleHardReset} />
          )}

          {gameState.status === 'finished' && (
            <div className="text-center py-4 space-y-4">
              <p className="text-muted-foreground text-sm">Quiz complete!</p>
              <Button onClick={handleHardReset} className="w-full h-14 text-base font-semibold btn-christmas-red rounded-xl">
                <RotateCcw className="w-5 h-5 mr-2" /> Reset Quiz
              </Button>
            </div>
          )}
        </div>

        {/* Reset Controls */}
        <div className="border-t border-border/50 pt-4 space-y-2">
          <h3 className="font-semibold text-xs text-muted-foreground mb-3 uppercase tracking-wider">Reset Options</h3>
          <Button onClick={handleResetScores} variant="outline" className="w-full rounded-xl border-accent/50 text-accent hover:bg-accent/10">
            <RotateCcw className="w-4 h-4 mr-2" /> Reset Scores Only
          </Button>
          <Button onClick={handleHardReset} variant="outline" className="w-full rounded-xl border-destructive/50 text-destructive hover:bg-destructive/10">
            <Trash2 className="w-4 h-4 mr-2" /> Full Reset
          </Button>
        </div>

        {/* Mini Leaderboard */}
        <div className="border-t border-border/50 pt-4">
          <h3 className="font-display font-bold text-base mb-3">Current Standings</h3>
          <LeaderboardTable players={players.slice(0, 5)} compact />
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Host;
