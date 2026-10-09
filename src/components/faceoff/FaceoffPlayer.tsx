import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';
import { cn } from '@/lib/utils';
import { faceoffQuestions, allFaceoffQuestions } from '@/data/faceoff';
import { useFaceoff } from '@/hooks/useFaceoff';
import { FaceoffAvatar } from './FaceoffAvatar';
import { Button } from '@/components/ui/button';

interface Props {
  me: string | null;
  status: 'faceoff' | 'champion';
  finalists: string[];
  index: number;
  revealed: boolean;
}

export const FaceoffPlayer = ({ me, status, finalists, index, revealed }: Props) => {
  const { scores, answerFor, submit, winner } = useFaceoff(finalists, status === 'champion' ? 99 : index, revealed);
  const [picked, setPicked] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const q = allFaceoffQuestions[index];
  const inSuddenDeath = index >= faceoffQuestions.length;
  const isFinalist = !!me && finalists.includes(me);
  const mine = me ? answerFor(me, q.id) : undefined;

  useEffect(() => setPicked(null), [index]);

  const lockIn = async () => {
    if (!me || !picked) return;
    setSending(true);
    try {
      const ok = await submit(me, q.id, picked);
      if (ok) confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    } catch {
      toast.error('Could not lock in — try again');
    } finally {
      setSending(false);
    }
  };

  const Scoreboard = (
    <div className="flex items-center justify-between bg-primary text-primary-foreground rounded-3xl border-4 border-foreground shadow-pop p-4">
      {scores.map((s, i) => (
        <div key={s.name} className={cn('flex items-center gap-2', i === 1 && 'flex-row-reverse')}>
          <FaceoffAvatar name={s.name} className="w-12 h-12 border-2" />
          <div className={cn(i === 1 && 'text-right')}>
            <p className="font-display text-lg leading-none">{s.name}</p>
            <p className="font-display text-3xl text-accent leading-none">{s.score}</p>
          </div>
        </div>
      ))}
      <span className="absolute left-1/2 -translate-x-1/2 font-display text-2xl -rotate-6 pointer-events-none hidden" />
    </div>
  );

  if (status === 'champion') {
    const iWon = winner === me;
    return (
      <div className="px-4 py-8 max-w-md mx-auto text-center space-y-6">
        <p className="font-display text-xl text-primary">THE CHAMPION IS…</p>
        {winner ? (
          <>
            <FaceoffAvatar name={winner} className="w-36 h-36 mx-auto animate-pop" />
            <h1 className="font-display text-6xl leading-none">{winner}</h1>
            {iWon && <p className="font-display text-2xl text-primary">THAT'S YOU! LEGEND.</p>}
          </>
        ) : (
          <h1 className="font-display text-5xl">IT'S A DRAW!</h1>
        )}
        {Scoreboard}
      </div>
    );
  }

  return (
    <div className="px-4 py-5 max-w-md mx-auto space-y-5">
      <div className="text-center">
        <p className="font-display text-sm tracking-wide text-primary">{inSuddenDeath ? 'SUDDEN DEATH' : 'CHAMPIONSHIP FACE-OFF'}</p>
        <p className="font-display text-3xl leading-none">{inSuddenDeath ? 'Closest answer wins!' : `Q${index + 1} of ${faceoffQuestions.length}`}</p>
      </div>
      {Scoreboard}
      <h2 className="font-display text-3xl leading-tight">{q.question}</h2>

      {isFinalist ? (
        <>
          <div className="space-y-3">
            {(Object.entries(q.options) as [string, string][]).map(([key, text]) => {
              const chosen = (mine?.selected_option ?? picked) === key;
              const correct = revealed && key === q.correctOption;
              return (
                <button
                  key={key}
                  disabled={!!mine || revealed}
                  onClick={() => setPicked(key)}
                  className={cn(
                    'w-full flex items-center gap-4 p-4 rounded-2xl border-4 border-foreground text-left font-bold text-lg transition-transform active:translate-y-0.5',
                    correct ? 'bg-correct text-on-solid' : chosen ? 'bg-accent text-foreground shadow-pop' : 'bg-card shadow-pop-sm'
                  )}
                >
                  <span className="font-display text-2xl w-8">{key}</span>{text}
                </button>
              );
            })}
          </div>
          {!mine && !revealed ? (
            <Button disabled={!picked || sending} onClick={lockIn} className="btn-pop w-full h-16 text-xl">
              {sending ? 'Locking in…' : 'Lock it in!'}
            </Button>
          ) : (
            <p className="text-center font-display text-xl">
              {revealed ? (mine?.is_correct ? 'NAILED IT!' : 'OOF — NOT THIS TIME') : 'LOCKED IN — WAIT FOR THE REVEAL'}
            </p>
          )}
        </>
      ) : (
        <div className="rounded-3xl border-4 border-dashed border-foreground/40 p-6 text-center">
          <p className="font-display text-2xl">Grab a drink.</p>
          <p className="text-muted-foreground font-semibold mt-1">Only the finalists answer now — watch the TV!</p>
        </div>
      )}
    </div>
  );
};
