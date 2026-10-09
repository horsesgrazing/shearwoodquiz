import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { cn } from '@/lib/utils';
import { faceoffQuestions, allFaceoffQuestions } from '@/data/faceoff';
import { useFaceoff, faceoffControls } from '@/hooks/useFaceoff';
import { FaceoffAvatar } from './FaceoffAvatar';
import { Button } from '@/components/ui/button';

interface Props {
  status: 'faceoff' | 'champion';
  finalists: string[];
  index: number;
  revealed: boolean;
}

export const FaceoffTV = ({ status, finalists, index, revealed }: Props) => {
  const { scores, answerFor, winner } = useFaceoff(finalists, status === 'champion' ? 99 : index, revealed);
  const q = allFaceoffQuestions[index];
  const inSuddenDeath = index >= faceoffQuestions.length;
  const isLast = index >= allFaceoffQuestions.length - 1;
  const tied = scores.length === 2 && scores[0].score === scores[1].score;
  const fired = useRef(false);

  useEffect(() => {
    if (status === 'champion' && winner && !fired.current) {
      fired.current = true;
      const end = Date.now() + 4000;
      const tick = () => {
        confetti({ particleCount: 8, angle: 60, spread: 70, origin: { x: 0 } });
        confetti({ particleCount: 8, angle: 120, spread: 70, origin: { x: 1 } });
        if (Date.now() < end) requestAnimationFrame(tick);
      };
      tick();
    }
  }, [status, winner]);

  if (status === 'champion') {
    return (
      <div className="min-h-screen bg-primary text-primary-foreground flex flex-col items-center justify-center p-10 text-center">
        <p className="font-display text-3xl tracking-wide text-accent mb-4">THE CHAMPION</p>
        {winner ? (
          <>
            <FaceoffAvatar name={winner} className="w-56 h-56 mb-8 animate-pop" />
            <h1 className="font-display text-[9rem] leading-none mb-6">{winner}</h1>
          </>
        ) : (
          <h1 className="font-display text-8xl leading-none mb-6">IT'S A DRAW!</h1>
        )}
        <div className="flex gap-6 mt-4">
          {scores.map((s) => (
            <div key={s.name} className="bg-background text-foreground border-4 border-foreground shadow-pop rounded-2xl px-8 py-4">
              <p className="font-display text-2xl">{s.name}</p>
              <p className="font-display text-6xl">{s.score}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* VS banner */}
      <div className="bg-primary text-primary-foreground px-10 py-6 border-b-4 border-foreground">
        <p className="text-center font-display text-2xl tracking-wide text-accent">
          {inSuddenDeath ? 'SUDDEN DEATH · CLOSEST ANSWER WINS' : `CHAMPIONSHIP FACE-OFF · QUESTION ${index + 1} OF ${faceoffQuestions.length}`}
        </p>
        <div className="flex items-center justify-center gap-10 mt-4">
          {scores.map((s, i) => (
            <div key={s.name} className={cn('flex items-center gap-5', i === 1 && 'flex-row-reverse')}>
              <FaceoffAvatar name={s.name} className="w-28 h-28" />
              <div className={cn(i === 1 && 'text-right')}>
                <p className="font-display text-5xl leading-none">{s.name}</p>
                <p className="text-lg font-bold mt-1 opacity-90">
                  {answerFor(s.name, q.id) ? 'LOCKED IN' : 'THINKING…'}
                </p>
              </div>
              <span className="font-display text-8xl text-accent tabular-nums">{s.score}</span>
              {i === 0 && <span className="font-display text-6xl mx-4 -rotate-6">VS</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-10 py-10">
        <h2 className="font-display text-6xl md:text-7xl text-center leading-[1.05] max-w-5xl mb-12">{q.question}</h2>
        <div className="grid grid-cols-3 gap-6 w-full max-w-5xl">
          {(Object.entries(q.options) as [string, string][]).map(([key, text]) => {
            const correct = revealed && key === q.correctOption;
            const picks = finalists.filter((n) => revealed && answerFor(n, q.id)?.selected_option === key);
            return (
              <div key={key} className={cn(
                'rounded-3xl border-4 border-foreground p-6 shadow-pop transition-all',
                correct ? 'bg-correct text-on-solid scale-105' : revealed ? 'bg-card opacity-60' : 'bg-card'
              )}>
                <span className="font-display text-4xl mr-3">{key}</span>
                <span className="text-3xl font-bold">{text}</span>
                {picks.length > 0 && (
                  <p className="mt-3 text-lg font-bold">{picks.join(' & ')}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center gap-4 pb-8">
        {!revealed ? (
          <Button size="lg" className="btn-pop h-16 px-10 text-xl" onClick={() => faceoffControls.reveal()}>Reveal Answer</Button>
        ) : isLast ? (
          <Button size="lg" className="btn-pop h-16 px-10 text-xl" onClick={() => faceoffControls.crown()}>Crown the Champion</Button>
        ) : revealed && tied && !inSuddenDeath ? (
          <Button size="lg" className="btn-pop h-16 px-10 text-xl" onClick={() => faceoffControls.goTo(index + 1)}>Sudden Death!</Button>
        ) : (
          <Button size="lg" className="btn-pop h-16 px-10 text-xl" onClick={() => faceoffControls.goTo(index + 1)}>Next Face-Off Question</Button>
        )}
      </div>
    </div>
  );
};
