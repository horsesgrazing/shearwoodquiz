import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Gamepad2, Trophy } from 'lucide-react';
import { BottomNav } from '@/components/BottomNav';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background sparkle-bg flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
        {/* Title Section */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4 animate-float">🎄</div>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-2 text-shadow-glow">
            The Shearwoods
          </h1>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-primary">
            Christmas Quiz
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Get ready for some festive fun! 🎅
          </p>
        </div>

        {/* Buttons */}
        <div className="w-full max-w-xs space-y-4">
          <Button
            onClick={() => navigate('/select-player')}
            className="w-full h-16 text-xl font-display font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30"
            size="lg"
          >
            <Gamepad2 className="w-6 h-6 mr-2" />
            Join Quiz Night
          </Button>
          
          <Button
            onClick={() => navigate('/leaderboard')}
            variant="outline"
            className="w-full h-14 text-lg font-display font-semibold border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
            size="lg"
          >
            <Trophy className="w-5 h-5 mr-2" />
            View Leaderboard
          </Button>
        </div>

        {/* Decorative elements */}
        <div className="flex gap-4 mt-12 text-4xl">
          <span className="animate-float" style={{ animationDelay: '0s' }}>🎁</span>
          <span className="animate-float" style={{ animationDelay: '0.5s' }}>⭐</span>
          <span className="animate-float" style={{ animationDelay: '1s' }}>🦌</span>
          <span className="animate-float" style={{ animationDelay: '1.5s' }}>❄️</span>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Home;
