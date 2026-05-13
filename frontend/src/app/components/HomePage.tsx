import { Link } from "react-router";
import { motion } from "motion/react";
import { subjects } from "../data/subjects";
import { Sparkles, ArrowRight } from "lucide-react";
import { StudentIllustration } from "./animations/StudentIllustration";
import { AITutorIllustration } from "./animations/AITutorIllustration";
import { FloatingElements } from "./animations/FloatingElements";
import { AnimatedSubjectIcon } from "./animations/AnimatedSubjectIcon";
import { ProgressDashboard } from "./ProgressDashboard";

export function HomePage() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-20 px-4">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <FloatingElements />

        <div className="absolute left-10 top-20 w-64 h-64 opacity-40 hidden lg:block">
          <StudentIllustration />
        </div>

        <div className="absolute right-10 bottom-10 w-64 h-64 opacity-40 hidden lg:block">
          <AITutorIllustration />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6"
            >
              <Sparkles className="w-5 h-5" />
              <span>AI-Powered Learning Platform</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl mb-6 tracking-tight">
              Learn Smarter.
              <br />
              <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                Explore Deeper.
              </span>
              <br />
              Ask Anything.
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
              Your personal AI tutor is ready to help you master any subject.
              Interactive lessons, engaging videos, and instant answers.
            </p>

            <motion.a
              href="#subjects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 rounded-full shadow-xl hover:shadow-2xl transition-shadow"
            >
              Start Learning
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { icon: "🎓", label: "Expert Content" },
              { icon: "🤖", label: "AI Assistant" },
              { icon: "📊", label: "Track Progress" },
              { icon: "🌟", label: "Interactive" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center cursor-pointer"
              >
                <motion.div
                  className="text-4xl mb-2"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                >
                  {item.icon}
                </motion.div>
                <div className="text-sm">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="subjects" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl mb-4 text-slate-800">
              Explore Subjects
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Choose from a wide range of subjects and start your learning
              journey today
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/subject/${subject.id}`}
                  className="group block relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${subject.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
                  />
                  <div className="relative p-8">
                    <div className="w-16 h-16 mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform">
                      <AnimatedSubjectIcon
                        subjectId={subject.id}
                        gradient={subject.gradient}
                      />
                    </div>
                    <h3 className="text-xl mb-2 text-slate-800">
                      {subject.name}
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">
                      {subject.topics.length} topics available
                    </p>
                    <div className="flex items-center text-indigo-600 group-hover:gap-2 transition-all">
                      <span className="text-sm">Explore</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProgressDashboard />

      <section className="py-20 px-4 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl mb-6 text-slate-800">
              Need Help? Ask Our AI Tutor
            </h2>
            <p className="text-xl text-slate-600 mb-8">
              Get instant answers, explanations, and personalized guidance from
              our intelligent AI assistant.
            </p>
            <a
              href="#chatbot"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
            >
              Chat with AI Tutor
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
