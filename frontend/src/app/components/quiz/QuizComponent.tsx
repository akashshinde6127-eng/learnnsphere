import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quiz } from "../../data/quizzes";
import { Clock, CheckCircle, XCircle, Trophy, Target } from "lucide-react";
import { addQuizResult } from "../../utils/progressTracking";

interface QuizComponentProps {
  quiz: Quiz;
  onComplete: () => void;
  color: string;
}

export function QuizComponent({ quiz, onComplete, color }: QuizComponentProps) {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit * 60);
  const [startTime, setStartTime] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (started && !completed && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((t) => Math.max(0, t - 1));
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && started && !completed) {
      handleFinish();
    }
  }, [started, completed, timeLeft]);

  const handleStart = () => {
    setStarted(true);
    setStartTime(Date.now());
  };

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    let totalScore = 0;
    let totalPoints = 0;

    quiz.questions.forEach((q, i) => {
      totalPoints += q.points;
      if (selectedAnswers[i] === q.correctAnswer) {
        totalScore += q.points;
      }
    });

    const percentage = Math.round((totalScore / totalPoints) * 100);
    const passed = percentage >= quiz.passingScore;

    addQuizResult({
      quizId: quiz.id,
      score: totalScore,
      totalPoints,
      percentage,
      timeTaken,
      completedAt: Date.now(),
      passed,
    });

    setCompleted(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateScore = () => {
    let score = 0;
    let total = 0;
    quiz.questions.forEach((q, i) => {
      total += q.points;
      if (selectedAnswers[i] === q.correctAnswer) {
        score += q.points;
      }
    });
    return { score, total, percentage: Math.round((score / total) * 100) };
  };

  if (!started) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${color}20` }}
          >
            <Target className="w-10 h-10" style={{ color }} />
          </motion.div>

          <h2 className="text-3xl mb-4 text-slate-800">{quiz.title}</h2>
          <p className="text-lg text-slate-600 mb-6">{quiz.description}</p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-sm text-slate-500 mb-1">Questions</div>
              <div className="text-lg" style={{ color }}>
                {quiz.questions.length}
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-sm text-slate-500 mb-1">Time Limit</div>
              <div className="text-lg" style={{ color }}>
                {quiz.timeLimit} min
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-sm text-slate-500 mb-1">Passing Score</div>
              <div className="text-lg" style={{ color }}>
                {quiz.passingScore}%
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            className="px-8 py-4 rounded-lg text-white shadow-lg"
            style={{ backgroundColor: color }}
          >
            Start Quiz
          </motion.button>
        </div>
      </div>
    );
  }

  if (completed) {
    const { score, total, percentage } = calculateScore();
    const passed = percentage >= quiz.passingScore;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl shadow-lg p-8"
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: passed ? 360 : 0 }}
            transition={{ type: "spring", stiffness: 200 }}
            className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
              passed ? 'bg-gradient-to-br from-green-400 to-emerald-500' : 'bg-gradient-to-br from-orange-400 to-red-500'
            }`}
          >
            {passed ? (
              <Trophy className="w-12 h-12 text-white" />
            ) : (
              <Target className="w-12 h-12 text-white" />
            )}
          </motion.div>

          <h2 className="text-3xl mb-4 text-slate-800">
            {passed ? 'Quiz Passed!' : 'Quiz Complete'}
          </h2>

          <div className="bg-slate-50 rounded-lg p-6 mb-6">
            <div className="text-5xl mb-2" style={{ color }}>
              {percentage}%
            </div>
            <div className="text-slate-600">
              {score} / {total} points
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-sm text-slate-500 mb-1">Correct Answers</div>
              <div className="text-xl text-green-600">
                {selectedAnswers.filter((a, i) => a === quiz.questions[i].correctAnswer).length} / {quiz.questions.length}
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-sm text-slate-500 mb-1">Time Taken</div>
              <div className="text-xl" style={{ color }}>
                {formatTime(quiz.timeLimit * 60 - timeLeft)}
              </div>
            </div>
          </div>

          <button
            onClick={onComplete}
            className="px-8 py-4 rounded-lg text-white"
            style={{ backgroundColor: color }}
          >
            Continue Learning
          </button>
        </div>
      </motion.div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const isAnswered = selectedAnswers[currentQuestion] !== undefined;
  const isCorrect = selectedAnswers[currentQuestion] === question.correctAnswer;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6 border-b" style={{ backgroundColor: `${color}10` }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm text-slate-500">
              Question {currentQuestion + 1} of {quiz.questions.length}
            </div>
            <div className="text-xl text-slate-800">{question.points} points</div>
          </div>
          <div className="flex items-center gap-2 text-lg" style={{ color }}>
            <Clock className="w-5 h-5" />
            <span>{formatTime(timeLeft)}</span>
          </div>
        </div>

        <div className="w-full bg-slate-200 rounded-full h-2">
          <motion.div
            className="h-2 rounded-full"
            style={{ backgroundColor: color }}
            initial={{ width: 0 }}
            animate={{
              width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <div className="p-8">
        <h3 className="text-2xl mb-6 text-slate-800">{question.question}</h3>

        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => {
            const selected = selectedAnswers[currentQuestion] === index;
            const correct = index === question.correctAnswer;
            const showResult = showExplanation;

            return (
              <motion.button
                key={index}
                onClick={() => !isAnswered && handleAnswer(index)}
                disabled={isAnswered}
                whileHover={!isAnswered ? { scale: 1.01 } : {}}
                className={`w-full p-4 rounded-lg text-left transition-all ${
                  showResult && correct
                    ? 'bg-green-100 border-2 border-green-500'
                    : showResult && selected && !correct
                    ? 'bg-red-100 border-2 border-red-500'
                    : selected
                    ? 'border-2'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
                style={
                  selected && !showResult
                    ? { borderColor: color }
                    : {}
                }
              >
                <div className="flex items-center justify-between">
                  <span className="text-slate-800">{option}</span>
                  {showResult && correct && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                  {showResult && selected && !correct && (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`p-4 rounded-lg mb-6 ${
                isCorrect ? 'bg-green-50 border-l-4 border-green-500' : 'bg-red-50 border-l-4 border-red-500'
              }`}
            >
              <div className={`mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </div>
              <p className="text-slate-700">{question.explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {showExplanation && (
          <button
            onClick={handleNext}
            className="w-full px-6 py-3 rounded-lg text-white"
            style={{ backgroundColor: color }}
          >
            {currentQuestion < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </button>
        )}
      </div>
    </div>
  );
}
