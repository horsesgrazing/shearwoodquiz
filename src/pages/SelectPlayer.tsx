import { useNavigate } from 'react-router-dom';
import { usePlayerContext } from '@/contexts/PlayerContext';
import { usePlayer } from '@/hooks/usePlayer';
import { predefinedPlayers, isHost } from '@/data/players';
import { PlayerCard } from '@/components/PlayerCard';
import { BottomNav } from '@/components/BottomNav';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const SelectPlayer = () => {
  const navigate = useNavigate();
  const { setCurrentPlayer } = usePlayerContext();
  const { joinGame } = usePlayer(null);

  const handleSelectPlayer = async (name: string, avatar: string) => {
    try {
      await joinGame(name, avatar);
      setCurrentPlayer(name, avatar);
      
      if (isHost(name)) {
        navigate('/host');
      } else {
        navigate('/game');
      }
    } catch (error) {
      toast.error('Failed to join game. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-background sparkle-bg pb-24">
      <div className="sticky top-0 z-50 bg-card/90 backdrop-blur-lg border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3 max-w-md mx-auto">
          <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-display font-bold text-xl text-foreground">Who's Playing?</h1>
        </div>
      </div>

      <div className="px-4 py-6 max-w-md mx-auto">
        <p className="text-center text-muted-foreground mb-6">
          Select your name to join the quiz
        </p>

        <div className="grid grid-cols-2 gap-4">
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

      <BottomNav />
    </div>
  );
};

export default SelectPlayer;
