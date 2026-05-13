import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lab } from "../../data/labs";
import { Play, CheckCircle, Trophy, Clock, ArrowRight } from "lucide-react";
import { addLabResult } from "../../utils/progressTracking";
import { NewtonsSecondLawSim } from "./simulators/NewtonsSecondLawSim";
import { PendulumSim } from "./simulators/PendulumSim";
import { AtomBuilderSim } from "./simulators/AtomBuilderSim";
import { CellExplorerSim } from "./simulators/CellExplorerSim";
import { SortingVisualizerSim } from "./simulators/SortingVisualizerSim";

interface VirtualLabProps {
  lab: Lab;
  onComplete: () => void;
  color: string;
}

export function VirtualLab({ lab, onComplete, color }: VirtualLabProps) {
  const [started, setStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    if (started && !completed) {
      const interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [started, completed, startTime]);

  const handleStart = () => {
    setStarted(true);
    setStartTime(Date.now());
  };

  const handleNextStep = () => {
    if (currentStep < lab.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    setCompleted(true);
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);

    addLabResult({
      labId: lab.id,
      completedAt: Date.now(),
      timeTaken,
      stepsCompleted: lab.steps.length,
      totalSteps: lab.steps.length,
    });

    setTimeout(() => {
      onComplete();
    }, 3000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getSimulator = () => {
    switch (lab.id) {
      case 'newtons-second-law-lab':
        return <NewtonsSecondLawSim onComplete={handleNextStep} color={color} />;
      case 'pendulum-energy-lab':
        return <PendulumSim onComplete={handleNextStep} color={color} />;
      case 'atomic-model-lab':
        return <AtomBuilderSim onComplete={handleNextStep} color={color} />;
      case 'cell-structure-lab':
        return <CellExplorerSim onComplete={handleNextStep} color={color} />;
      case 'sorting-algorithm-lab':
        return <SortingVisualizerSim onComplete={handleNextStep} color={color} />;
      default:
        return (
          <div className="h-full flex items-center justify-center">
            <button
              onClick={handleNextStep}
              className="px-6 py-3 rounded-lg text-white"
              style={{ backgroundColor: color }}
            >
              Continue to Next Step
            </button>
          </div>
        );
    }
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
            <Play className="w-10 h-10" style={{ color }} />
          </motion.div>

          <h2 className="text-3xl mb-4 text-slate-800">{lab.title}</h2>
          <p className="text-lg text-slate-600 mb-6">{lab.description}</p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-sm text-slate-500 mb-1">Difficulty</div>
              <div className="text-lg capitalize" style={{ color }}>
                {lab.difficulty}
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-sm text-slate-500 mb-1">Est. Time</div>
              <div className="text-lg" style={{ color }}>
                {lab.estimatedTime} min
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="text-sm text-slate-500 mb-1">Steps</div>
              <div className="text-lg" style={{ color }}>
                {lab.steps.length}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 mb-8 text-left">
            <h3 className="text-lg mb-2 text-slate-800">Objective</h3>
            <p className="text-slate-700">{lab.objective}</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            className="px-8 py-4 rounded-lg text-white shadow-lg flex items-center gap-2 mx-auto"
            style={{ backgroundColor: color }}
          >
            <Play className="w-5 h-5" />
            Start Lab
          </motion.button>
        </div>
      </div>
    );
  }

  if (completed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl shadow-lg p-8"
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center"
          >
            <Trophy className="w-12 h-12 text-white" />
          </motion.div>

          <h2 className="text-3xl mb-4 text-slate-800">Lab Completed!</h2>
          <p className="text-lg text-slate-600 mb-6">
            Great work! You've successfully completed {lab.title}
          </p>

          <div className="bg-slate-50 rounded-lg p-6 mb-6 inline-block">
            <div className="text-sm text-slate-500 mb-2">Time Taken</div>
            <div className="text-3xl" style={{ color }}>
              {formatTime(elapsedTime)}
            </div>
          </div>

          <p className="text-slate-600">
            Your progress has been saved and added to the leaderboard!
          </p>
        </div>
      </motion.div>
    );
  }

  const step = lab.steps[currentStep];

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6 border-b" style={{ backgroundColor: `${color}10` }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl text-slate-800">
              Step {currentStep + 1} of {lab.steps.length}
            </h3>
            <p className="text-slate-600">{step.title}</p>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Clock className="w-5 h-5" />
            <span>{formatTime(elapsedTime)}</span>
          </div>
        </div>

        <div className="w-full bg-slate-200 rounded-full h-2">
          <motion.div
            className="h-2 rounded-full"
            style={{ backgroundColor: color }}
            initial={{ width: 0 }}
            animate={{
              width: `${((currentStep + 1) / lab.steps.length) * 100}%`,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-blue-50 border-l-4 border-blue-500 p-4">
          <p className="text-slate-700">{step.instruction}</p>
        </div>

        <div className="min-h-[400px]">{getSimulator()}</div>
      </div>
    </div>
  );
}
