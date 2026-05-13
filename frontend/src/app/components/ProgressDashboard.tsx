import { motion } from "motion/react";
import { Trophy, Target, FlaskConical, TrendingUp, Award } from "lucide-react";
import { getStats, getUserProgress } from "../utils/progressTracking";
import { Link } from "react-router";

export function ProgressDashboard() {
  const stats = getStats();
  const progress = getUserProgress();

  const achievements = [
    {
      id: 'first-quiz',
      name: 'First Quiz',
      icon: Target,
      unlocked: stats.quizzesTaken >= 1,
      description: 'Complete your first quiz',
    },
    {
      id: 'first-lab',
      name: 'Lab Explorer',
      icon: FlaskConical,
      unlocked: stats.labsCompleted >= 1,
      description: 'Complete your first virtual lab',
    },
    {
      id: 'perfect-score',
      name: 'Perfect Score',
      icon: Award,
      unlocked: progress.quizResults.some(q => q.percentage === 100),
      description: 'Get 100% on a quiz',
    },
    {
      id: 'top-10',
      name: 'Top 10',
      icon: Trophy,
      unlocked: stats.rank <= 10 && stats.rank > 0,
      description: 'Reach top 10 on leaderboard',
    },
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-slate-800">
            Your Progress
          </h2>
          <p className="text-xl text-slate-600">
            Track your learning journey and achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl shadow-lg p-6 text-white"
          >
            <Trophy className="w-8 h-8 mb-3" />
            <div className="text-3xl mb-1">{stats.totalPoints}</div>
            <div className="text-white/90">Total Points</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white"
          >
            <TrendingUp className="w-8 h-8 mb-3" />
            <div className="text-3xl mb-1">
              #{stats.rank > 0 ? stats.rank : '-'}
            </div>
            <div className="text-white/90">Global Rank</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl shadow-lg p-6 text-white"
          >
            <FlaskConical className="w-8 h-8 mb-3" />
            <div className="text-3xl mb-1">{stats.labsCompleted}</div>
            <div className="text-white/90">Labs Completed</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl shadow-lg p-6 text-white"
          >
            <Target className="w-8 h-8 mb-3" />
            <div className="text-3xl mb-1">{stats.quizzesTaken}</div>
            <div className="text-white/90">Quizzes Taken</div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h3 className="text-2xl mb-6 text-slate-800 flex items-center gap-3">
            <Award className="w-6 h-6 text-indigo-600" />
            Achievements
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`text-center p-4 rounded-lg ${
                    achievement.unlocked
                      ? 'bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200'
                      : 'bg-slate-50 opacity-50'
                  }`}
                >
                  <div
                    className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${
                      achievement.unlocked
                        ? 'bg-gradient-to-br from-indigo-500 to-purple-600'
                        : 'bg-slate-300'
                    }`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm font-medium text-slate-800 mb-1">
                    {achievement.name}
                  </div>
                  <div className="text-xs text-slate-600">
                    {achievement.description}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {stats.averageQuizScore > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-lg p-6 text-white text-center"
          >
            <div className="text-5xl mb-2">{stats.averageQuizScore}%</div>
            <div className="text-white/90 mb-4">Average Quiz Score</div>
            {stats.averageQuizScore >= 80 && (
              <div className="text-sm">🎉 Excellent work! Keep it up!</div>
            )}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <Link
            to="/leaderboard"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-shadow"
          >
            <Trophy className="w-5 h-5" />
            View Full Leaderboard
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
