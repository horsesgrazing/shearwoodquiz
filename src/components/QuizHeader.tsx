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
    <header className="sticky top-0 z-50 bg-card/90 backdrop-blur-lg border-b border-border">
      <div className="flex items-center justify-between px-4 py-3 max-w-md mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎄</span>
          <h1 className="font-display font-bold text-lg text-foreground">Shearwoods Quiz</h1>
        </div>
        {currentPlayer && (
          <div className="flex items-center gap-2">
            <span className="text-xl">{playerAvatar}</span>
            <span className="text-sm font-medium text-foreground">{currentPlayer}</span>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="ml-1">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};
