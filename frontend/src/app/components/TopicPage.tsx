import { useState } from "react";
import { useParams, Link, Navigate } from "react-router";
import { motion } from "motion/react";
import { subjects } from "../data/subjects";
import { ArrowLeft, CheckCircle, Lightbulb, PlayCircle, FlaskConical, Target } from "lucide-react";
import { TopicChatbot } from "./TopicChatbot";
import { TopicVisualization } from "./animations/TopicVisualization";
import { VirtualLab } from "./labs/VirtualLab";
import { QuizComponent } from "./quiz/QuizComponent";
import { virtualLabs } from "../data/labs";
import { quizzes } from "../data/quizzes";

export function TopicPage() {
  const { subjectId, topicId } = useParams();
  const subject = subjects.find((s) => s.id === subjectId);
  const topic = subject?.topics.find((t) => t.id === topicId);
  const [activeTab, setActiveTab] = useState<'lesson' | 'lab' | 'quiz'>('lesson');

  const topicLabs = virtualLabs.filter(
    (lab) => lab.topicId === topicId && lab.subjectId === subjectId
  );
  const topicQuizzes = quizzes.filter(
    (quiz) => quiz.topicId === topicId && quiz.subjectId === subjectId
  );

  if (!subject || !topic) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen pb-20">
      <section
        className={`bg-gradient-to-br ${subject.gradient} text-white py-12 px-4`}
      >
        <div className="max-w-7xl mx-auto">
          <Link
            to={`/subject/${subject.id}`}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to {subject.name}
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl">
                {subject.icon}
              </div>
              <span className="text-white/80">{subject.name}</span>
            </div>
            <h1 className="text-3xl md:text-5xl mb-3">{topic.title}</h1>
            <p className="text-xl text-white/90 max-w-3xl">{topic.description}</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8 bg-white rounded-xl shadow-lg p-2 flex gap-2">
          <button
            onClick={() => setActiveTab('lesson')}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-all ${
              activeTab === 'lesson'
                ? 'text-white shadow-md'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
            style={
              activeTab === 'lesson'
                ? { backgroundColor: subject.color }
                : {}
            }
          >
            <PlayCircle className="w-5 h-5" />
            <span>Lesson</span>
          </button>
          {topicLabs.length > 0 && (
            <button
              onClick={() => setActiveTab('lab')}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-all ${
                activeTab === 'lab'
                  ? 'text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
              style={
                activeTab === 'lab'
                  ? { backgroundColor: subject.color }
                  : {}
              }
            >
              <FlaskConical className="w-5 h-5" />
              <span>Virtual Lab</span>
            </button>
          )}
          {topicQuizzes.length > 0 && (
            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-all ${
                activeTab === 'quiz'
                  ? 'text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
              style={
                activeTab === 'quiz'
                  ? { backgroundColor: subject.color }
                  : {}
              }
            >
              <Target className="w-5 h-5" />
              <span>Test Your Knowledge</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {activeTab === 'lesson' && (
              <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="aspect-video bg-slate-900">
                <iframe
                  src={topic.videoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={topic.title}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <h2 className="text-2xl mb-6 text-slate-800 flex items-center gap-3">
                <Lightbulb className="w-6 h-6" style={{ color: subject.color }} />
                Key Learning Points
              </h2>
              <ul className="space-y-4">
                {topic.keyPoints.map((point, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: subject.color }}
                    />
                    <span className="text-slate-700">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <h2 className="text-2xl mb-6 text-slate-800 flex items-center gap-3">
                <span style={{ color: subject.color }}>✨</span>
                Interactive Visualization
              </h2>
              <div className="h-64">
                <TopicVisualization topicId={topic.id} color={subject.color} />
              </div>
            </motion.div>

            {topic.formulas && topic.formulas.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl shadow-lg p-8"
              >
                <h2 className="text-2xl mb-6 text-slate-800">Important Formulas</h2>
                <div className="space-y-4">
                  {topic.formulas.map((formula, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-lg p-4 text-center text-lg"
                      style={{ fontFamily: "serif" }}
                    >
                      {formula}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
              </>
            )}

            {activeTab === 'lab' && topicLabs.length > 0 && (
              <VirtualLab
                lab={topicLabs[0]}
                onComplete={() => setActiveTab('lesson')}
                color={subject.color}
              />
            )}

            {activeTab === 'quiz' && topicQuizzes.length > 0 && (
              <QuizComponent
                quiz={topicQuizzes[0]}
                onComplete={() => setActiveTab('lesson')}
                color={subject.color}
              />
            )}
          </div>

          <div className="lg:col-span-1">
            <TopicChatbot subject={subject.name} topic={topic.title} color={subject.color} />
          </div>
        </div>
      </div>
    </div>
  );
}
