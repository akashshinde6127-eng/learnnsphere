import { motion } from "motion/react";
import { Trophy, Medal, Award, TrendingUp, Zap, Target } from "lucide-react";
import { getLeaderboard, getUsername } from "../utils/progressTracking";

export function Leaderboard() {
  const leaderboard = getLeaderboard();
  const currentUsername = getUsername();

  const getMedalColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "from-yellow-400 to-yellow-600";
      case 2:
        return "from-slate-300 to-slate-500";
      case 3:
        return "from-orange-400 to-orange-600";
      default:
        return "from-indigo-400 to-purple-600";
    }
  };

  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-white" />;
      case 2:
        return <Medal className="w-6 h-6 text-white" />;
      case 3:
        return <Award className="w-6 h-6 text-white" />;
      default:
        return <span className="text-white">{rank}</span>;
    }
  };

  return (
    <div className="min-h-screen py-20 px-4 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl mb-4 text-slate-800 flex items-center justify-center gap-4">
            <Trophy className="w-12 h-12 text-yellow-500" />
            Leaderboard
          </h1>
          <p className="text-xl text-slate-600">
            Top students competing in labs and quizzes
          </p>
        </motion.div>

        {leaderboard.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-lg p-12 text-center"
          >
            <TrendingUp className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-2xl mb-2 text-slate-800">Be the First!</h3>
            <p className="text-slate-600">
              Complete labs and quizzes to appear on the leaderboard
            </p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {leaderboard.slice(0, 3).length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {leaderboard.slice(0, 3).map((entry, index) => (
                  <motion.div
                    key={entry.username}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-gradient-to-br ${getMedalColor(
                      index + 1
                    )} rounded-xl shadow-lg p-6 text-white ${
                      index === 0 ? 'md:col-span-3' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                        {getMedalIcon(index + 1)}
                      </div>
                      <div className="flex-1">
                        <div className="text-2xl mb-1">{entry.username}</div>
                        <div className="text-white/80">
                          {entry.totalPoints.toLocaleString()} points
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-white/80 mb-1">
                          {entry.labsCompleted} labs
                        </div>
                        <div className="text-sm text-white/80">
                          {entry.quizzesCompleted} quizzes
                        </div>
                      </div>
                    </div>

                    {entry.fastestLabTime > 0 && (
                      <div className="mt-4 pt-4 border-t border-white/20 flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        <span className="text-sm">
                          Fastest lab: {Math.floor(entry.fastestLabTime / 60)}:
                          {(entry.fastestLabTime % 60).toString().padStart(2, '0')}
                        </span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b bg-slate-50">
                <h3 className="text-xl text-slate-800">All Rankings</h3>
              </div>
              <div className="divide-y">
                {leaderboard.map((entry, index) => (
                  <motion.div
                    key={entry.username}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.02 }}
                    className={`p-4 hover:bg-slate-50 transition-colors ${
                      entry.username === currentUsername ? 'bg-indigo-50' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          index < 3
                            ? `bg-gradient-to-br ${getMedalColor(index + 1)}`
                            : 'bg-slate-200'
                        }`}
                      >
                        {index < 3 ? (
                          getMedalIcon(index + 1)
                        ) : (
                          <span className="text-slate-600">{index + 1}</span>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <div className="text-lg text-slate-800">
                            {entry.username}
                          </div>
                          {entry.username === currentUsername && (
                            <span className="px-2 py-1 bg-indigo-100 text-indigo-600 text-xs rounded">
                              You
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-slate-500">
                          {entry.labsCompleted} labs • {entry.quizzesCompleted}{' '}
                          quizzes
                          {entry.averageScore > 0 &&
                            ` • ${Math.round(entry.averageScore)}% avg`}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-2xl text-indigo-600">
                          {entry.totalPoints.toLocaleString()}
                        </div>
                        <div className="text-sm text-slate-500">points</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white text-center"
            >
              <Target className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-2xl mb-2">Keep Learning!</h3>
              <p className="text-white/90">
                Complete more labs and quizzes to climb the leaderboard
              </p>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
