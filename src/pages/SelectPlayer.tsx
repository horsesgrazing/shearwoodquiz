import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerContext } from '@/contexts/PlayerContext';
import { usePlayer } from '@/hooks/usePlayer';
import { predefinedPlayers, isHost } from '@/data/players';
import { PlayerCard } from '@/components/PlayerCard';
import { BottomNav } from '@/components/BottomNav';
import { HostPasswordDialog } from '@/components/HostPasswordDialog';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const SelectPlayer = () => {
  const navigate = useNavigate();
  const { setCurrentPlayer } = usePlayerContext();
  const { joinGame } = usePlayer(null);
  const [showHostPassword, setShowHostPassword] = useState(false);
  const [pendingHostSelection, setPendingHostSelection] = useState<{ name: string; avatar: string } | null>(null);

  const handleSelectPlayer = async (name: string, avatar: string) => {
    if (isHost(name)) {
      setPendingHostSelection({ name, avatar });
      setShowHostPassword(true);
      return;
    }
    
    try {
      await proceedWithLogin(name, avatar, false);
    } catch {
      toast.error('Failed to join game. Please try again.');
    }
  };

  const proceedWithLogin = async (name: string, avatar: string, isHostUser: boolean, hostPassword?: string) => {
    await joinGame(name, avatar, hostPassword);
    setCurrentPlayer(name, avatar);

    if (isHostUser) {
      navigate('/host');
    } else {
      navigate('/game');
    }
  };

  const handleHostPasswordSuccess = async (password: string) => {
    if (pendingHostSelection) {
      await proceedWithLogin(pendingHostSelection.name, pendingHostSelection.avatar, true, password);
      setPendingHostSelection(null);
    }
  };

  return (
    <div className="min-h-screen bg-background bg-holly-pattern pb-28 relative overflow-hidden">
      {/* Confetti particles */}
      <div className="absolute inset-0 snowfall pointer-events-none opacity-20" />
      
      {/* Header */}
      <div className="sticky top-0 z-50 bg-card/95 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center gap-3 px-4 py-4 max-w-md mx-auto">
          <Button variant="ghost" size="icon" onClick={() => navigate('/')} className="rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-display font-bold text-xl text-foreground">Who's Playing?</h1>
            <p className="text-xs text-muted-foreground">Select your name to join</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 max-w-md mx-auto relative z-10">
        <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground text-center mb-5">Choose your player</p>

        <div className="grid grid-cols-2 gap-3">
          {predefinedPlayers.map((player) => (
            <PlayerCard
              key={player.name}
              name={player.name}
              avatar={player.avatar}
              onClick={() => handleSelectPlayer(player.name, player.avatar)}
              isHost={isHost(player.name)}
            />
          ))}
        </div>
      </div>

      <HostPasswordDialog
        open={showHostPassword}
        onOpenChange={setShowHostPassword}
        onSuccess={handleHostPasswordSuccess}
      />

      <BottomNav />
    </div>
  );
};

export default SelectPlayer;
