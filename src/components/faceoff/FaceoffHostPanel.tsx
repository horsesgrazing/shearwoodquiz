import { faceoffQuestions, allFaceoffQuestions } from '@/data/faceoff';
import { useFaceoff, faceoffControls } from '@/hooks/useFaceoff';
import { FaceoffAvatar } from './FaceoffAvatar';
import { Button } from '@/components/ui/button';
import { Eye, SkipBack, SkipForward, Crown, RotateCcw, Zap } from 'lucide-react';

interface Props {
  status: 'faceoff' | 'champion';
  finalists: string[];
  index: number;
  revealed: boolean;
  onReset: () => void;
}

export const FaceoffHostPanel = ({ status, finalists, index, revealed, onReset }: Props) => {
  const { scores, answerFor, winner } = useFaceoff(finalists, status === 'champion' ? 99 : index, revealed);
  const q = allFaceoffQuestions[index];
  const inSuddenDeath = index >= faceoffQuestions.length;
  const isLast = index >= allFaceoffQuestions.length - 1;
  const tied = scores.length === 2 && scores[0].score === scores[1].score;

  return (
    <div className="space-y-4">
      <div className="bg-primary text-primary-foreground rounded-3xl border-4 border-foreground shadow-pop p-4">
        <p className="font-display text-sm text-accent text-center mb-3">
          {status === 'champion'
            ? 'CHAMPION CROWNED'
            : inSuddenDeath
              ? 'SUDDEN DEATH · CLOSEST ANSWER WINS'
              : `FACE-OFF · Q${index + 1} OF ${faceoffQuestions.length}`}
        </p>
        <div className="flex items-center justify-around">
          {scores.map((s) => (
            <div key={s.name} className="flex flex-col items-center gap-1">
              <FaceoffAvatar name={s.name} className="w-14 h-14 border-2" />
              <p className="font-display text-lg leading-none">{s.name}</p>
              <p className="font-display text-4xl text-accent leading-none">{s.score}</p>
              {status === 'faceoff' && (
                <p className="text-[11px] font-bold opacity-80">
                  {answerFor(s.name, q.id) ? 'Locked in' : 'Waiting…'}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {status === 'faceoff' ? (
        <>
          <div className="card-christmas rounded-2xl p-4">
            <p className="font-display text-lg leading-snug">{q.question}</p>
            <p className="text-sm mt-2 text-muted-foreground">
              Answer: <span className="font-bold text-correct">{q.correctOption} — {q.options[q.correctOption]}</span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" disabled={index === 0} onClick={() => faceoffControls.goTo(index - 1)} className="h-12 rounded-xl">
              <SkipBack className="w-4 h-4 mr-1" /> Prev
            </Button>
            {!revealed ? (
              <Button onClick={() => faceoffControls.reveal()} className="h-12 btn-pop rounded-xl">
                <Eye className="w-4 h-4 mr-1" /> Reveal
              </Button>
            ) : isLast ? (
              <Button onClick={() => faceoffControls.crown()} className="h-12 btn-pop rounded-xl">
                <Crown className="w-4 h-4 mr-1" /> Crown
              </Button>
            ) : revealed && tied ? (
              <Button onClick={() => faceoffControls.goTo(index + 1)} className="h-12 btn-pop rounded-xl">
                <Zap className="w-4 h-4 mr-1" /> Sudden Death
              </Button>
            ) : (
              <Button onClick={() => faceoffControls.goTo(index + 1)} className="h-12 btn-pop rounded-xl">
                Next <SkipForward className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
        </>
      ) : (
        <div className="text-center space-y-3">
          <p className="font-display text-3xl">{winner ? `${winner} wins!` : "It's a draw!"}</p>
          <Button onClick={onReset} className="w-full h-14 btn-pop rounded-xl">
            <RotateCcw className="w-5 h-5 mr-2" /> Reset Quiz
          </Button>
        </div>
      )}
    </div>
  );
};
