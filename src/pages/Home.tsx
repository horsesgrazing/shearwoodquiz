import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Gamepad2 } from 'lucide-react';
import heroBanner from '@/assets/christmas-family-cover.jpeg.asset.json';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Confetti overlay */}
      <div className="absolute inset-0 snowfall pointer-events-none opacity-30" />
      
      {/* Hero image and button */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 relative z-10 gap-6">
        {/* Hero Image */}
        <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/30 animate-scale-in">
          <img 
            src={heroBanner.url} 
            alt="Shearwood Christmas Quiz family" 
            className="w-full h-auto"
          />
        </div>
        
        {/* Button below image */}
        <Button
          onClick={() => navigate('/select-player')}
          className="w-full max-w-md h-14 text-lg font-semibold btn-christmas-red rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-xl"
          size="lg"
        >
          <Gamepad2 className="w-5 h-5 mr-2" />
          Enter Quiz
        </Button>
      </div>
    </div>
  );
};

export default Home;
