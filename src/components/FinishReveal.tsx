import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { cn } from '@/lib/utils';
import { getPredefinedAvatarForName, isImageAvatar } from '@/data/players';
import type React from 'react';

interface P { id: string; name: string; score: number; avatar?: string | null }

const isImg = (a?: string | null) => !!a && isImageAvatar(a);

const consolationFacts = [
  { fact: 'In tennis, a score of zero is called “love”.', punchline: 'So technically, you’re just spreading the love.' },
  { fact: 'The last-place rider in the Tour de France is known as the “lanterne rouge”.', punchline: 'Not last. A very exclusive French title.' },
  { fact: 'In golf, the lowest score wins.', punchline: 'You’ve clearly been playing the wrong sport.' },
  { fact: 'A “wooden spoon” is a nickname for finishing last in a competition.', punchline: 'Finally, a prize you can stir the gravy with.' },
  { fact: 'In cricket, getting out without scoring is called a “duck”.', punchline: 'At least your score came with wildlife.' },
  { fact: 'Olympic silver medals are awarded to the runners-up.', punchline: 'Even the Olympics have a very fancy “nearly”.' },
  { fact: 'In chess, a stalemate is a draw — even if one player has far fewer pieces.', punchline: 'Next time, insist this was all part of your strategy.' },
  { fact: 'In snooker, a foul gives points to your opponent.', punchline: 'See? Sometimes losing is just being generous.' },
  { fact: 'In knockout tournaments, one defeat can end your run.', punchline: 'You got 60 questions. That’s excellent value for money.' },
  { fact: 'In Monopoly, bankruptcy takes a player out of the game.', punchline: 'You still have your house. We’re calling that a win.' },
  { fact: 'In baseball, three strikes mean you’re out.', punchline: 'Thankfully, Geoff was much more patient.' },
];

const REVEAL_INTERVAL = 5500;

// Reveals the final standings one by one from last place up, then crowns the two finalists.
export function FinishReveal({ players, onFinale }: { players: P[]; onFinale?: () => void }) {
  const sorted = [...players].sort((a, b) => b.score - a.score);
  const n = sorted.length;
  // shown = how many places revealed, counting up from the bottom
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<'intro' | 'counting' | 'drumroll' | 'final'>('intro');

  useEffect(() => {
    const t: ReturnType<typeof setTimeout>[] = [];
    t.push(setTimeout(() => setPhase('counting'), 2500));
    const bottom = Math.max(n - 2, 0);
    for (let i = 1; i <= bottom; i++) t.push(setTimeout(() => setShown(i), 2500 + (i - 1) * REVEAL_INTERVAL));
    const afterBottom = 2500 + bottom * REVEAL_INTERVAL;
    t.push(setTimeout(() => setPhase('drumroll'), afterBottom));
    t.push(setTimeout(() => {
      setShown(n);
      setPhase('final');
      onFinale?.();
      const end = Date.now() + 3000;
      const frame = () => {
        confetti({ particleCount: 8, angle: 60, spread: 60, origin: { x: 0, y: 0.7 } });
        confetti({ particleCount: 8, angle: 120, spread: 60, origin: { x: 1, y: 0.7 } });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    }, afterBottom + 3500));
    return () => t.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  const finalists = sorted.slice(0, 2);
  const consolationPlayer = phase === 'counting' && shown > 0 ? sorted[n - shown] : undefined;
  const consolation = consolationFacts[(shown - 1) % consolationFacts.length];

  const Avatar = ({ p, size }: { p: P; size: string }) => {
    const a = getPredefinedAvatarForName(p.name) ?? p.avatar;
    return a && isImg(a) ? (
      <img src={a} alt={p.name} className={cn(size, 'rounded-full object-cover border-4 border-foreground')} />
    ) : (
      <div className={cn(size, 'rounded-full border-4 border-foreground bg-accent flex items-center justify-center font-display font-extrabold')}>
        {p.name.slice(0, 1).toUpperCase()}
      </div>
    );
  };

  return (
    <div className="h-[100dvh] overflow-hidden bg-background flex flex-col items-center p-4 md:p-6 gap-3">
      <h1 className="font-display font-extrabold text-3xl md:text-5xl text-center shrink-0 uppercase">
        {phase === 'intro' && 'The Final Standings...'}
        {phase === 'counting' && 'Here we go!'}
        {phase === 'drumroll' && <span className="inline-block animate-pulse">And into the Final...</span>}
        {phase === 'final' && <span className="text-primary">Championship Finalists!</span>}
      </h1>

      {consolationPlayer && consolation && (
        <section key={consolationPlayer.id} aria-live="polite" aria-label={`${consolationPlayer.name}'s consolation prize`} className="w-full max-w-3xl shrink-0 text-center animate-scale-in border-y-4 border-foreground bg-accent px-4 py-3">
          <p className="font-bold text-xs uppercase text-accent-foreground">Consolation prize · {n - shown + 1}th place</p>
          <h2 className="font-display font-extrabold text-2xl md:text-3xl text-accent-foreground break-words">{consolationPlayer.name}, this one’s for you!</h2>
          <p className="text-sm md:text-lg text-accent-foreground mt-1">{consolation.fact}</p>
          <p className="font-bold text-sm md:text-lg text-primary mt-1">{consolation.punchline}</p>
        </section>
      )}

      {phase === 'final' && (
        <div className="flex items-center justify-center gap-10 shrink-0 animate-scale-in">
          {finalists.map((p, i) => (
            <div key={p.id} className="flex flex-col items-center gap-2">
              <Avatar p={p} size="w-32 h-32" />
              <span className="font-display font-extrabold text-4xl">{p.name}</span>
              <span className="text-2xl font-bold text-primary">{p.score} pts</span>
              {i === 0 && finalists.length > 1 && <span className="sr-only">vs</span>}
            </div>
          )).reduce<React.ReactNode[]>((acc, el, i) => (i ? [...acc, <span key="vs" className="font-display font-extrabold text-6xl text-primary">VS</span>, el] : [el]), [])}
        </div>
      )}

      <div className="flex-1 min-h-0 w-full max-w-3xl flex flex-col justify-center gap-1.5">
        {sorted.map((p, idx) => {
          const fromBottom = n - idx; // last place = 1
          const visible = fromBottom <= shown;
          const isFinalist = idx < 2;
          return (
            <div
              key={p.id}
              className={cn(
                'flex items-center gap-3 px-4 rounded-xl border-4 border-foreground flex-1 min-h-0 max-h-14 transition-all duration-700',
                visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12',
                isFinalist ? 'bg-accent shadow-[4px_4px_0_hsl(var(--foreground))]' : 'bg-card',
              )}
            >
              <span className="font-display font-extrabold text-2xl w-10 text-center">{idx + 1}</span>
              <Avatar p={p} size="w-9 h-9 !border-2" />
              <span className="flex-1 font-bold text-xl truncate">{p.name}</span>
              {isFinalist && visible && <span className="text-sm font-extrabold uppercase text-primary">Into the Final</span>}
              <span className="font-display font-extrabold text-2xl">{p.score}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
