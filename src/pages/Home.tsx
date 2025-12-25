import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Gamepad2, Trophy } from 'lucide-react';
import { BottomNav } from '@/components/BottomNav';
import heroBanner from '@/assets/hero-banner.png';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Snowfall overlay */}
      <div className="absolute inset-0 snowfall pointer-events-none opacity-30" />
      
      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-28 pt-6 relative z-10">
        {/* Hero Image */}
        <div className="w-full max-w-sm mb-8 rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/30 animate-scale-in">
          <img 
            src={heroBanner} 
            alt="The Shearwood Christmas Quiz" 
            className="w-full h-auto"
          />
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
        <div className="flex gap-6 mt-8 text-3xl">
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
