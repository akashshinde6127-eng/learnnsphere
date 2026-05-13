import { useParams, Link, Navigate } from "react-router";
import { motion } from "motion/react";
import { subjects } from "../data/subjects";
import { ArrowLeft, PlayCircle, BookOpen } from "lucide-react";

export function SubjectPage() {
  const { subjectId } = useParams();
  const subject = subjects.find((s) => s.id === subjectId);

  if (!subject) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen">
      <section
        className={`bg-gradient-to-br ${subject.gradient} text-white py-16 px-4`}
      >
        <div className="max-w-7xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-6"
          >
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-5xl">
              {subject.icon}
            </div>
            <div>
              <h1 className="text-4xl md:text-6xl mb-2">{subject.name}</h1>
              <p className="text-xl text-white/90">
                {subject.topics.length} comprehensive topics to explore
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl mb-8 text-slate-800">Topics</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subject.topics.map((topic, index) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/subject/${subject.id}/topic/${topic.id}`}
                  className="group block h-full bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${subject.gradient} opacity-20 group-hover:opacity-30 transition-opacity`}
                    />

                    <motion.div
                      className="absolute inset-0"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.1, 0.3, 0.1] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      {[...Array(8)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 rounded-full"
                          style={{
                            backgroundColor: subject.color,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                          }}
                          animate={{
                            y: [0, -30, 0],
                            opacity: [0, 0.6, 0],
                          }}
                          transition={{
                            duration: 2 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                          }}
                        />
                      ))}
                    </motion.div>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <PlayCircle
                          className="w-16 h-16 text-white opacity-80"
                          style={{ color: subject.color }}
                        />
                      </motion.div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start gap-3 mb-3">
                      <BookOpen
                        className="w-5 h-5 mt-1 flex-shrink-0"
                        style={{ color: subject.color }}
                      />
                      <h3 className="text-xl text-slate-800">{topic.title}</h3>
                    </div>

                    <p className="text-slate-600 mb-4 line-clamp-2">
                      {topic.description}
                    </p>

                    <div className="flex items-center gap-2">
                      <span
                        className="text-sm"
                        style={{ color: subject.color }}
                      >
                        Start Learning
                      </span>
                      <PlayCircle
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                        style={{ color: subject.color }}
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
