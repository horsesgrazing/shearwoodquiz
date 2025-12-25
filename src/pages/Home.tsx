import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Gamepad2 } from 'lucide-react';
import heroBanner from '@/assets/hero-banner.png';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Snowfall overlay */}
      <div className="absolute inset-0 snowfall pointer-events-none opacity-30" />
      
      {/* Full screen hero with button below */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 relative z-10">
        {/* Hero Image */}
        <div className="w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/30 animate-scale-in">
          <img 
            src={heroBanner} 
            alt="The Shearwood Christmas Quiz" 
            className="w-full h-auto"
          />
        </div>
        
        {/* Button below the image */}
        <div className="w-full max-w-sm mt-6 px-2">
          <Button
            onClick={() => navigate('/select-player')}
            className="w-full h-14 text-lg font-semibold btn-christmas-red rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-xl"
            size="lg"
          >
            <Gamepad2 className="w-5 h-5 mr-2" />
            Join Quiz Night
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Home;
