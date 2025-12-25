import { usePlayerContext } from '@/contexts/PlayerContext';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const QuizHeader = () => {
  const { currentPlayer, playerAvatar, clearPlayer } = usePlayerContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearPlayer();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-xl border-b border-border/50">
      <div className="flex items-center justify-between px-4 py-3 max-w-md mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎄</span>
          <div>
            <h1 className="font-display font-bold text-base text-foreground leading-tight">Shearwoods</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Christmas Quiz</p>
          </div>
        </div>
        {currentPlayer && (
          <div className="flex items-center gap-2 bg-muted/50 rounded-full pl-3 pr-1 py-1">
            <span className="text-lg">{playerAvatar}</span>
            <span className="text-sm font-medium text-foreground">{currentPlayer}</span>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="h-8 w-8 rounded-full hover:bg-primary/20">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};
