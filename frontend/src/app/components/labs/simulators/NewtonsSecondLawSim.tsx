import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle } from "lucide-react";

interface NewtonsSecondLawSimProps {
  onComplete: () => void;
  color: string;
}

export function NewtonsSecondLawSim({ onComplete, color }: NewtonsSecondLawSimProps) {
  const [mass, setMass] = useState(5);
  const [force, setForce] = useState(20);
  const [isAnimating, setIsAnimating] = useState(false);
  const [position, setPosition] = useState(0);

  const acceleration = force / mass;

  const handleApplyForce = () => {
    setIsAnimating(true);
    setPosition(0);

    setTimeout(() => {
      setIsAnimating(false);
      setPosition(0);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block mb-2 text-slate-700">
            Mass: {mass} kg
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={mass}
            onChange={(e) => setMass(Number(e.target.value))}
            className="w-full"
            style={{ accentColor: color }}
          />
        </div>

        <div>
          <label className="block mb-2 text-slate-700">
            Force: {force} N
          </label>
          <input
            type="range"
            min="5"
            max="50"
            step="5"
            value={force}
            onChange={(e) => setForce(Number(e.target.value))}
            className="w-full"
            style={{ accentColor: color }}
          />
        </div>
      </div>

      <div className="bg-slate-100 rounded-lg p-8 h-64 relative overflow-hidden">
        <div className="absolute bottom-4 left-0 right-0 h-1 bg-slate-300" />

        <motion.div
          className="absolute bottom-8 w-20 h-20 rounded-lg flex items-center justify-center text-white shadow-lg"
          style={{
            backgroundColor: color,
            left: isAnimating ? undefined : "20px",
          }}
          animate={{
            x: isAnimating ? [0, acceleration * 30] : 0,
          }}
          transition={{
            duration: 2,
            ease: "easeOut",
          }}
        >
          {mass} kg
        </motion.div>

        {isAnimating && (
          <motion.div
            className="absolute bottom-20 left-24 flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <ArrowRight className="w-8 h-8" style={{ color }} />
            <span className="ml-2" style={{ color }}>
              F = {force} N
            </span>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-50 rounded-lg p-4 text-center">
          <div className="text-sm text-slate-500 mb-1">Mass</div>
          <div className="text-xl" style={{ color }}>
            {mass} kg
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 text-center">
          <div className="text-sm text-slate-500 mb-1">Force</div>
          <div className="text-xl" style={{ color }}>
            {force} N
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 text-center">
          <div className="text-sm text-slate-500 mb-1">Acceleration</div>
          <div className="text-xl" style={{ color }}>
            {acceleration.toFixed(1)} m/s²
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={handleApplyForce}
          disabled={isAnimating}
          className="flex-1 px-6 py-3 rounded-lg text-white disabled:opacity-50"
          style={{ backgroundColor: color }}
        >
          Apply Force
        </button>
        <button
          onClick={onComplete}
          className="px-6 py-3 rounded-lg border-2 flex items-center gap-2"
          style={{ borderColor: color, color }}
        >
          <CheckCircle className="w-5 h-5" />
          Complete Step
        </button>
      </div>
    </div>
  );
}
