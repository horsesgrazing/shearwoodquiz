import { useState, useEffect, useCallback, useRef } from 'react';
import { useGameState } from '@/hooks/useGameState';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { useTimerSound } from '@/hooks/useTimerSound';
import { useHostControls } from '@/hooks/useHostControls';
import { getMainQuestions, getTieBreakerQuestions, Question } from '@/data/questions';
import { isHost, isImageAvatar, getPredefinedAvatarForName } from '@/data/players';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { SkipForward, Eye, PlayCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const mainQuestions = getMainQuestions();
const tieBreakerQuestions = getTieBreakerQuestions();

const getTimerDuration = (question: Question | undefined) => {
  return 15; // Fixed 15 second timer for all questions
};

const TVDisplay = () => {
  const { gameState, loading } = useGameState();
  const { nextQuestion, endGame } = useHostControls();
  const { players } = useLeaderboard();
  const { playTick, playTimeUp, playVictory } = useTimerSound();
  const [showAnswer, setShowAnswer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [timerActive, setTimerActive] = useState(false);
  const [timerStarted, setTimerStarted] = useState(false);
  const [imageLoadFailed, setImageLoadFailed] = useState(false);
  const [showRules, setShowRules] = useState(true);
  const [showBreak, setShowBreak] = useState(false);
  const lastTickRef = useRef(15);
  const lastBreakShownRef = useRef(-1);

  // Winner reveal state
  const [revealPhase, setRevealPhase] = useState<'suspense' | 'winner' | null>(null);
  const hasPlayedVictoryRef = useRef(false);

  // Get current question to determine timer duration
  const questionForTimer = gameState?.status === 'live' || gameState?.status === 'bonus'
    ? (gameState.status === 'bonus' 
        ? tieBreakerQuestions[gameState.current_question_index - mainQuestions.length]
        : mainQuestions[gameState.current_question_index])
    : undefined;
  const timerDuration = getTimerDuration(questionForTimer);

  // Reset state when question changes - but DON'T auto-start timer
  useEffect(() => {
    setShowAnswer(false);
    setTimeLeft(timerDuration);
    setTimerActive(false);
    setTimerStarted(false);
    setImageLoadFailed(false);
    lastTickRef.current = timerDuration;
    // Only show rules before the very first question
    if (gameState?.current_question_index === 0) {
      setShowRules(true);
    }
    // Show break screen after every 10th question (after 10, 20, 30, 40, 50)
    // This triggers when moving TO questions 11, 21, 31, etc. (index 10, 20, 30)
    const questionNum = gameState?.current_question_index ?? 0;
    if (questionNum > 0 && questionNum % 10 === 0 && lastBreakShownRef.current !== questionNum) {
      setShowBreak(true);
      lastBreakShownRef.current = questionNum;
    }
  }, [gameState?.current_question_index, timerDuration]);

  // Timer countdown with sounds
  useEffect(() => {
    if (!timerActive || timeLeft <= 0 || gameState?.status !== 'live') return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;
        
        // Play tick sounds for last 5 seconds
        if (newTime <= 5 && newTime > 0 && newTime !== lastTickRef.current) {
          lastTickRef.current = newTime;
          playTick(newTime <= 3);
        }
        
        if (newTime <= 0) {
          setTimerActive(false);
          playTimeUp();
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerActive, timeLeft, gameState?.status]);

  const handleReveal = useCallback(() => {
    setShowAnswer(true);
    setTimerActive(false);
  }, []);

  const handleStartTimer = useCallback(() => {
    setShowRules(false);
    setShowBreak(false);
    setTimerStarted(true);
    setTimerActive(true);
  }, []);

  const handleDismissBreak = useCallback(() => {
    setShowBreak(false);
  }, []);

  const handleNextQuestion = useCallback(async () => {
    if (!gameState) return;
    const allQuestions = gameState.status === 'bonus' ? tieBreakerQuestions : mainQuestions;
    if (gameState.current_question_index >= allQuestions.length - 1) {
      await endGame();
    } else {
      await nextQuestion(gameState.current_question_index);
    }
  }, [gameState, nextQuestion, endGame]);

  // Winner reveal animation effect (hooks must be declared before any early returns)
  useEffect(() => {
    if (gameState?.status === 'finished' && !hasPlayedVictoryRef.current) {
      hasPlayedVictoryRef.current = true;
      setRevealPhase('suspense');

      // After suspense, reveal the winner
      const revealTimer = setTimeout(() => {
        setRevealPhase('winner');
        playVictory();

        // Fire confetti
        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
          confetti({
            particleCount: 7,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.7 },
            colors: ['#FFD700', '#FFA500', '#22c55e', '#ef4444', '#ffffff'],
          });
          confetti({
            particleCount: 7,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.7 },
            colors: ['#FFD700', '#FFA500', '#22c55e', '#ef4444', '#ffffff'],
          });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        };
        frame();
      }, 2500);

      return () => clearTimeout(revealTimer);
    }
  }, [gameState?.status, playVictory]);

  // Reset reveal phase when game restarts
  useEffect(() => {
    if (gameState?.status !== 'finished') {
      setRevealPhase(null);
      hasPlayedVictoryRef.current = false;
    }
  }, [gameState?.status]);

  if (loading || !gameState) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl animate-float mb-6">🎄</div>
          <h1 className="font-display text-4xl text-gradient-gold">Loading...</h1>
        </div>
      </div>
    );
  }

  // Lobby screen
  if (gameState.status === 'lobby') {
    return (
      <div className="min-h-screen bg-background bg-holly-pattern flex flex-col items-center justify-center p-8">
        <div className="text-center mb-12">
          <h1 className="font-display text-6xl md:text-8xl text-gradient-gold mb-4">
            The Shearwoods
          </h1>
          <h2 className="font-display text-4xl md:text-6xl text-foreground mb-8">
            Christmas Quiz
          </h2>
          <div className="flex justify-center gap-4 text-6xl animate-float">
            <span>🎄</span>
            <span>🎅</span>
            <span>🎁</span>
          </div>
        </div>

        {(() => {
          const visiblePlayers = players.filter(p => !isHost(p.name));
          return (
            <div className="card-christmas rounded-3xl p-8 max-w-4xl w-full glow-gold">
              <h3 className="font-display text-3xl text-center mb-6 text-foreground">
                Players in Lobby ({visiblePlayers.length})
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {visiblePlayers.map((player) => {
                  const avatar = getPredefinedAvatarForName(player.name) ?? player.avatar;
                  const initials = player.name.trim().slice(0, 1).toUpperCase() || '?';

                  return (
                    <div
                      key={player.id}
                      className="flex flex-col items-center gap-2 p-4 bg-muted/30 rounded-xl"
                    >
                      {avatar && isImageAvatar(avatar) ? (
                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/30 shadow-lg">
                          <img src={avatar} alt={player.name} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-primary/15 text-primary border-2 border-primary/20 flex items-center justify-center font-display font-bold text-lg">
                          {initials}
                        </div>
                      )}
                      <span className="font-semibold text-foreground">{player.name}</span>
                    </div>
                  );
                })}
                {visiblePlayers.length === 0 && (
                  <div className="col-span-full text-center text-muted-foreground py-8">
                    Waiting for players to join...
                  </div>
                )}
              </div>
            </div>
          );
        })()}
      </div>
    );
  }

  // Filter out host from player rankings
  const eligiblePlayers = players.filter(p => !isHost(p.name));
  
  // Detect ties among top players
  const detectTie = () => {
    if (eligiblePlayers.length < 2) return false;
    const sortedPlayers = [...eligiblePlayers].sort((a, b) => b.score - a.score);
    return sortedPlayers.length >= 2 && sortedPlayers[0].score === sortedPlayers[1].score;
  };


  // Finished screen
  if (gameState.status === 'finished') {
    const sortedPlayers = [...eligiblePlayers].sort((a, b) => b.score - a.score);
    const winner = sortedPlayers[0];
    const hasTie = detectTie();

    // Suspense phase
    if (revealPhase === 'suspense') {
      return (
        <div className="min-h-screen bg-background bg-holly-pattern flex flex-col items-center justify-center p-8">
          <div className="text-center">
            <div className="text-8xl animate-pulse mb-8">🥁</div>
            <h1 className="font-display text-5xl md:text-7xl text-gradient-gold animate-pulse">
              And the winner is...
            </h1>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-background bg-holly-pattern flex flex-col items-center justify-center p-8">
        <div className="text-center mb-12">
          <div className="text-8xl mb-6 animate-bounce">🏆</div>
          <h1 className="font-display text-6xl md:text-8xl text-gradient-gold mb-4">
            Quiz Complete!
          </h1>
        </div>

        {winner && (
          <div className="card-christmas rounded-3xl p-8 mb-8 glow-gold text-center animate-scale-in">
            <p className="text-2xl text-muted-foreground mb-2">
              {hasTie ? '🎉 Joint Winners! 🎉' : '🎉 Winner 🎉'}
            </p>
            {hasTie ? (
              <div className="flex justify-center gap-8 mb-4">
                {sortedPlayers.filter(p => p.score === winner.score).map(p => {
                  const avatar = getPredefinedAvatarForName(p.name) ?? p.avatar;
                  const initials = p.name.trim().slice(0, 1).toUpperCase() || '?';

                  return (
                    <div key={p.id} className="text-center">
                      {avatar && isImageAvatar(avatar) ? (
                        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/30 shadow-xl mx-auto mb-2">
                          <img src={avatar} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-24 h-24 rounded-full bg-primary/15 text-primary border-4 border-primary/20 flex items-center justify-center font-display font-bold text-2xl mx-auto mb-2">
                          {initials}
                        </div>
                      )}
                      <h2 className="font-display text-4xl text-foreground">{p.name}</h2>
                    </div>
                  );
                })}
              </div>
            ) : (
              <>
                {(() => {
                  const winnerAvatar = getPredefinedAvatarForName(winner.name) ?? winner.avatar;
                  const winnerInitials = winner.name.trim().slice(0, 1).toUpperCase() || '?';

                  return winnerAvatar && isImageAvatar(winnerAvatar) ? (
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/30 shadow-xl mx-auto mb-4">
                      <img src={winnerAvatar} alt={winner.name} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-primary/15 text-primary border-4 border-primary/20 flex items-center justify-center font-display font-bold text-4xl mx-auto mb-4">
                      {winnerInitials}
                    </div>
                  );
                })()}
                <h2 className="font-display text-5xl text-foreground mb-2">{winner.name}</h2>
              </>
            )}
            <p className="text-4xl text-primary font-bold">{winner.score} points</p>
          </div>
        )}

        <div className="card-christmas rounded-2xl p-6 max-w-2xl w-full">
          <h3 className="font-display text-2xl text-center mb-4">Final Standings</h3>
          <div className="space-y-3">
            {sortedPlayers.map((player, index) => {
              const avatar = getPredefinedAvatarForName(player.name) ?? player.avatar;
              const initials = player.name.trim().slice(0, 1).toUpperCase() || '?';

              return (
                <div
                  key={player.id}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl transition-all",
                    index === 0 && "bg-primary/20 scale-105",
                    index === 1 && "bg-accent/20",
                    index === 2 && "bg-correct/20",
                    index > 2 && "bg-muted/30"
                  )}
                >
                  <span className="text-3xl w-12 text-center">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}`}
                  </span>
                  {avatar && isImageAvatar(avatar) ? (
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/30 shadow-md">
                      <img src={avatar} alt={player.name} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-primary/15 text-primary border-2 border-primary/20 flex items-center justify-center font-display font-bold text-base">
                      {initials}
                    </div>
                  )}
                  <span className="flex-1 font-semibold text-xl">{player.name}</span>
                  <span className="text-2xl font-bold text-primary">{player.score}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Live question screen
  const isBonus = gameState.status === 'bonus';
  const allQuestions = isBonus ? tieBreakerQuestions : mainQuestions;
  const currentQuestion: Question | undefined = allQuestions[gameState.current_question_index];

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-2xl text-muted-foreground">No question found</p>
      </div>
    );
  }

  const isPictureRound = currentQuestion.round === "Picture Round" || currentQuestion.round === "Celebrities" || currentQuestion.round === "Logos & Brands";
  const isMusicRound = currentQuestion.type === "music";
  const isDoublePoints = (gameState.current_question_index + 1) % 10 === 0; // Every 10th question

  const toPublicAssetUrl = (path: string) => {
    if (/^https?:\/\//i.test(path)) return path;
    const base = (import.meta as any).env?.BASE_URL || '/';
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
    return `${normalizedBase}${normalizedPath}`;
  };

  return (
    <div className="min-h-screen bg-background bg-holly-pattern flex flex-col">
      {/* Double Points Flash Badge */}
      {isDoublePoints && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none">
          <div className="animate-pulse">
            <div className="bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 text-black font-display text-4xl md:text-6xl font-bold px-12 py-6 rounded-2xl shadow-2xl border-4 border-yellow-300 animate-bounce">
              ⭐ DOUBLE POINTS! ⭐
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-card/90 backdrop-blur-xl border-b border-border/50 p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <span className="text-4xl">🎄</span>
            <div>
              <p className="text-primary font-semibold uppercase tracking-wider text-lg">
                {currentQuestion.round}
              </p>
              <p className="text-muted-foreground text-sm">
                Question {gameState.current_question_index + 1} of {allQuestions.length}
              </p>
            </div>
          </div>

          {/* Double Points Badge in Header */}
          {isDoublePoints && (
            <div className="bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 text-black font-display text-xl font-bold px-6 py-2 rounded-full animate-pulse shadow-lg border-2 border-yellow-300">
              ⭐ 2x POINTS ⭐
            </div>
          )}

          {/* Timer */}
          <div className={cn(
            "flex items-center gap-3 px-6 py-3 rounded-full font-display text-3xl font-bold transition-all",
            timeLeft <= 3 && timerActive ? "bg-incorrect/30 text-incorrect animate-pulse" :
            timeLeft <= 5 && timerActive ? "bg-accent/30 text-accent" :
            timerActive ? "bg-correct/30 text-correct" :
            "bg-muted/30 text-muted-foreground"
          )}>
            <span className="text-2xl">⏱️</span>
            <span>{timeLeft}s</span>
          </div>

          <div className="font-display text-2xl text-gradient-gold">
            The Shearwoods Christmas Quiz
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Picture Round - Show Image */}
        {isPictureRound && currentQuestion.image && (
          <div className="mb-8 w-full max-w-2xl">
            <div className="aspect-video bg-muted/20 rounded-2xl overflow-hidden border-2 border-border/50 flex items-center justify-center">
              {!imageLoadFailed ? (
                <img
                  src={toPublicAssetUrl(currentQuestion.image)}
                  alt={`Picture question ${currentQuestion.id}`}
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                  onError={() => {
                    console.error('Image failed to load:', currentQuestion.image);
                    setImageLoadFailed(true);
                  }}
                />
              ) : (
                <div className="text-muted-foreground text-xl">Image failed to load</div>
              )}
            </div>
          </div>
        )}

        {/* Rules Board - shows before first question starts */}
        {showRules && gameState.current_question_index === 0 && (
          <div className="mb-8 w-full max-w-3xl animate-scale-in">
            <div className="card-christmas rounded-3xl p-8 glow-gold">
              <h2 className="font-display text-4xl md:text-5xl text-gradient-gold text-center mb-8">
                📋 Quiz Rules 📋
              </h2>
              <div className="space-y-6 text-xl md:text-2xl text-foreground">
                <div className="flex items-start gap-4 p-4 bg-muted/20 rounded-xl">
                  <span className="text-3xl">⏱️</span>
                  <p>You have <span className="font-bold text-primary">15 seconds</span> - if you don't answer in time, tough!</p>
                </div>
                <div className="flex items-start gap-4 p-4 bg-muted/20 rounded-xl">
                  <span className="text-3xl">📝</span>
                  <p><span className="font-bold text-primary">60 questions</span>, break after 10 if required</p>
                </div>
                <div className="flex items-start gap-4 p-4 bg-muted/20 rounded-xl">
                  <span className="text-3xl">🤐</span>
                  <p><span className="font-bold text-incorrect">No moaning!</span></p>
                </div>
                <div className="flex items-start gap-4 p-4 bg-muted/20 rounded-xl">
                  <span className="text-3xl">🎉</span>
                  <p><span className="font-bold text-correct">Have fun!</span></p>
                </div>
              </div>
              <div className="mt-8 text-center">
                <Button
                  onClick={handleStartTimer}
                  className="h-16 px-12 text-2xl font-bold bg-primary hover:bg-primary/80 text-primary-foreground rounded-2xl flex items-center gap-4 mx-auto"
                >
                  <PlayCircle className="w-8 h-8" />
                  Start Quiz!
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Break Screen - shows after every 10 questions */}
        {showBreak && (
          <div className="mb-8 w-full max-w-3xl animate-scale-in">
            <div className="card-christmas rounded-3xl p-8 glow-gold">
              <div className="text-center">
                <div className="text-8xl mb-6 animate-bounce">☕</div>
                <h2 className="font-display text-5xl md:text-6xl text-gradient-gold mb-4">
                  Break anyone?
                </h2>
                <p className="text-2xl text-muted-foreground mb-8">
                  {gameState.current_question_index} questions down, {mainQuestions.length - gameState.current_question_index} to go!
                </p>
                <div className="flex justify-center gap-4">
                  <Button
                    onClick={handleDismissBreak}
                    className="h-16 px-12 text-2xl font-bold bg-primary hover:bg-primary/80 text-primary-foreground rounded-2xl flex items-center gap-4"
                  >
                    <PlayCircle className="w-8 h-8" />
                    Continue Quiz
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Start Timer Button - for questions after the first */}
        {!showRules && !showBreak && !timerStarted && (
          <div className="mb-8">
            <Button
              onClick={handleStartTimer}
              className="h-16 px-12 text-2xl font-bold bg-primary hover:bg-primary/80 text-primary-foreground rounded-2xl flex items-center gap-4"
            >
              <PlayCircle className="w-8 h-8" />
              Start Timer
            </Button>
          </div>
        )}

        {/* Host Control Buttons */}
        <div className="mb-8 flex gap-4 justify-center">
          {!showAnswer && timerStarted && (
            <Button
              onClick={handleReveal}
              className="h-14 px-8 text-lg font-bold bg-accent hover:bg-accent/80 text-accent-foreground rounded-xl flex items-center gap-3"
            >
              <Eye className="w-6 h-6" />
              Reveal Answer
            </Button>
          )}
          {showAnswer && (
            <Button
              onClick={handleNextQuestion}
              className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/80 text-primary-foreground rounded-xl flex items-center gap-3"
            >
              <SkipForward className="w-6 h-6" />
              Next Question
            </Button>
          )}
        </div>

        {/* Question */}
        <div className="text-center max-w-5xl">
          <h2 className="font-display text-4xl md:text-6xl text-foreground leading-tight mb-12">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {currentQuestion.options && typeof currentQuestion.options === 'object' ? (
              Object.entries(currentQuestion.options).map(([letter, text]) => {
                if (!text) return null;
                const isCorrect = letter === currentQuestion.correctOption;
                
                return (
                  <div
                    key={letter}
                    className={cn(
                      "p-6 rounded-2xl border-2 transition-all duration-300",
                      showAnswer && isCorrect
                        ? "bg-correct/20 border-correct glow-green"
                        : "bg-card border-border/50"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={cn(
                          "w-14 h-14 rounded-full flex items-center justify-center font-bold text-2xl",
                          showAnswer && isCorrect
                            ? "bg-correct text-correct-foreground"
                            : "bg-primary/20 text-primary"
                        )}
                      >
                        {letter}
                      </span>
                      <span className="text-2xl font-medium text-foreground">{text}</span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-3 text-center text-muted-foreground p-6">
                Options not available
              </div>
            )}
          </div>

          {/* Music round hint */}
          {isMusicRound && (
            <div className="mt-8 text-muted-foreground">
              <p className="text-lg">Artist: <span className="font-bold text-foreground">{showAnswer ? currentQuestion.artist : '???'}</span></p>
              <p className="text-lg">Year: <span className="font-bold text-foreground">{showAnswer ? currentQuestion.year : '????'}</span></p>
            </div>
          )}
        </div>
      </div>

      {/* Footer with mini leaderboard */}
      <div className="bg-card/90 backdrop-blur-xl border-t border-border/50 p-4">
        <div className="flex items-center justify-center gap-8 max-w-5xl mx-auto">
          {players.slice(0, 5).map((player) => {
            const avatar = getPredefinedAvatarForName(player.name) ?? player.avatar;
            const initials = player.name.trim().slice(0, 1).toUpperCase() || '?';

            return (
              <div key={player.id} className="flex items-center gap-3">
                {avatar && isImageAvatar(avatar) ? (
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/30 shadow-md">
                    <img src={avatar} alt={player.name} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-primary/15 text-primary border-2 border-primary/20 flex items-center justify-center font-display font-bold text-sm">
                    {initials}
                  </div>
                )}
                <span className="text-primary font-display font-bold text-2xl tabular-nums">
                  {player.score}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Keyboard hint for host */}
      <div className="fixed bottom-4 right-4 text-xs text-muted-foreground/50">
        <kbd className="px-2 py-1 bg-muted rounded">Space</kbd> reveal | Use buttons above to control quiz
      </div>

      {/* Keyboard listener for revealing answer */}
      <KeyboardListener onReveal={handleReveal} onNext={handleNextQuestion} onStart={handleStartTimer} timerStarted={timerStarted} showAnswer={showAnswer} />
    </div>
  );
};

// Keyboard listener component
const KeyboardListener = ({ 
  onReveal, 
  onNext, 
  onStart, 
  timerStarted, 
  showAnswer 
}: { 
  onReveal: () => void; 
  onNext: () => void; 
  onStart: () => void; 
  timerStarted: boolean; 
  showAnswer: boolean; 
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        if (!timerStarted) {
          onStart();
        } else if (!showAnswer) {
          onReveal();
        }
      }
      if ((e.code === 'ArrowRight' || e.key === 'ArrowRight') && showAnswer) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onReveal, onNext, onStart, timerStarted, showAnswer]);

  return null;
};

export default TVDisplay;
