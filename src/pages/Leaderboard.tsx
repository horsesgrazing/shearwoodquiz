import { useLeaderboard } from '@/hooks/useLeaderboard';
import { QuizHeader } from '@/components/QuizHeader';
import { BottomNav } from '@/components/BottomNav';
import { LeaderboardTable } from '@/components/LeaderboardTable';

const Leaderboard = () => {
  const { players, loading } = useLeaderboard();

  return (
    <div className="min-h-screen bg-background bg-holly-pattern pb-28 relative overflow-hidden">
      {/* Snowfall */}
      <div className="absolute inset-0 snowfall pointer-events-none opacity-20" />
      
      <QuizHeader />
      
      <div className="px-4 py-6 max-w-md mx-auto relative z-10">
        <div className="text-center mb-6">
          <div className="flex justify-center gap-2 mb-3">
            <span className="text-2xl animate-float" style={{ animationDelay: '0s' }}>🥇</span>
            <span className="text-3xl animate-float" style={{ animationDelay: '0.2s' }}>🏆</span>
            <span className="text-2xl animate-float" style={{ animationDelay: '0.4s' }}>🥈</span>
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground mb-1">
            Leaderboard
          </h1>
          <p className="text-muted-foreground text-sm">
            Live scores from the quiz
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-5xl animate-float mb-4">🎂</div>
            <p className="text-muted-foreground">Loading scores...</p>
          </div>
        ) : (
          <LeaderboardTable players={players} />
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Leaderboard;
