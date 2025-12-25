import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Gamepad2, Trophy } from 'lucide-react';
import { BottomNav } from '@/components/BottomNav';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background bg-holly-pattern flex flex-col relative overflow-hidden">
      {/* Snowfall overlay */}
      <div className="absolute inset-0 snowfall pointer-events-none opacity-30" />
      
      {/* Decorative trees */}
      <div className="absolute top-20 left-4 text-4xl opacity-20 animate-float" style={{ animationDelay: '0s' }}>🎄</div>
      <div className="absolute top-32 right-6 text-3xl opacity-15 animate-float" style={{ animationDelay: '1s' }}>🎄</div>
      <div className="absolute bottom-40 left-8 text-2xl opacity-10 animate-float" style={{ animationDelay: '2s' }}>🎄</div>
      
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-28 pt-12 relative z-10">
        {/* Holly decoration */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-2xl">🍒</span>
          <span className="text-3xl">🌿</span>
          <span className="text-2xl">🍒</span>
        </div>
        
        {/* Title Section */}
        <div className="text-center mb-10">
          <div className="text-7xl mb-6 animate-float filter drop-shadow-lg">🎄</div>
          <h1 className="font-display font-bold text-3xl text-foreground mb-1 tracking-wide">
            The Shearwoods
          </h1>
          <h2 className="font-display font-bold text-4xl text-gradient-gold tracking-tight">
            Christmas Quiz
          </h2>
          <div className="flex justify-center gap-3 mt-4">
            <span className="text-xl animate-twinkle" style={{ animationDelay: '0s' }}>✨</span>
            <span className="text-lg animate-twinkle" style={{ animationDelay: '0.3s' }}>⭐</span>
            <span className="text-xl animate-twinkle" style={{ animationDelay: '0.6s' }}>✨</span>
          </div>
          <p className="text-muted-foreground mt-4 text-base font-medium">
            Get ready for some festive fun!
          </p>
        </div>

        {/* Buttons */}
        <div className="w-full max-w-xs space-y-4">
          <Button
            onClick={() => navigate('/select-player')}
            className="w-full h-16 text-lg font-semibold btn-christmas-red rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            size="lg"
          >
            <Gamepad2 className="w-5 h-5 mr-2" />
            Join Quiz Night
          </Button>
          
          <Button
            onClick={() => navigate('/leaderboard')}
            variant="outline"
            className="w-full h-14 text-base font-semibold rounded-2xl border-2 border-accent/50 text-accent hover:bg-accent/10 hover:border-accent transition-all duration-300"
            size="lg"
          >
            <Trophy className="w-5 h-5 mr-2" />
            View Leaderboard
          </Button>
        </div>

        {/* Decorative ornaments */}
        <div className="flex gap-6 mt-12 text-3xl">
          <span className="animate-float filter drop-shadow-md" style={{ animationDelay: '0s' }}>🎁</span>
          <span className="animate-float filter drop-shadow-md" style={{ animationDelay: '0.5s' }}>🔔</span>
          <span className="animate-float filter drop-shadow-md" style={{ animationDelay: '1s' }}>🦌</span>
          <span className="animate-float filter drop-shadow-md" style={{ animationDelay: '1.5s' }}>❄️</span>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Home;
