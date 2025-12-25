import { useLeaderboard } from '@/hooks/useLeaderboard';
import { QuizHeader } from '@/components/QuizHeader';
import { BottomNav } from '@/components/BottomNav';
import { LeaderboardTable } from '@/components/LeaderboardTable';

const Leaderboard = () => {
  const { players, loading } = useLeaderboard();

  return (
    <div className="min-h-screen bg-background sparkle-bg pb-24">
      <QuizHeader />
      
      <div className="px-4 py-6 max-w-md mx-auto">
        <div className="text-center mb-6">
          <h1 className="font-display font-bold text-2xl text-foreground mb-2">
            🏆 Leaderboard
          </h1>
          <p className="text-muted-foreground text-sm">
            Live scores from the quiz
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-4xl animate-float mb-4">🎄</div>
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
