import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle } from "lucide-react";

interface PendulumSimProps {
  onComplete: () => void;
  color: string;
}

export function PendulumSim({ onComplete, color }: PendulumSimProps) {
  const [isSwinging, setIsSwinging] = useState(false);
  const [angle, setAngle] = useState(45);

  const maxPE = 100;
  const currentPE = isSwinging ? 0 : maxPE * (angle / 90);
  const currentKE = isSwinging ? maxPE : 0;

  return (
    <div className="space-y-6">
      <div>
        <label className="block mb-2 text-slate-700">
          Starting Angle: {angle}°
        </label>
        <input
          type="range"
          min="15"
          max="75"
          value={angle}
          onChange={(e) => {
            setAngle(Number(e.target.value));
            setIsSwinging(false);
          }}
          className="w-full"
          style={{ accentColor: color }}
          disabled={isSwinging}
        />
      </div>

      <div className="bg-slate-100 rounded-lg p-8 h-64 relative overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 400 300" className="w-full h-full">
          <line x1="200" y1="0" x2="200" y2="20" stroke="#94a3b8" strokeWidth="8" />
          <motion.line
            x1="200"
            y1="20"
            x2="200"
            y2="200"
            stroke={color}
            strokeWidth="2"
            animate={
              isSwinging
                ? {
                    rotate: [-angle, angle, -angle],
                  }
                : { rotate: -angle }
            }
            transition={
              isSwinging
                ? {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : {}
            }
            style={{ transformOrigin: "200px 20px" }}
          />
          <motion.circle
            cx="200"
            cy="200"
            r="20"
            fill={color}
            animate={
              isSwinging
                ? {
                    rotate: [-angle, angle, -angle],
                  }
                : { rotate: -angle }
            }
            transition={
              isSwinging
                ? {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : {}
            }
            style={{ transformOrigin: "200px 20px" }}
          />
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-red-50 rounded-lg p-4 text-center border-2 border-red-200">
          <div className="text-sm text-red-600 mb-1">Potential Energy</div>
          <div className="text-2xl text-red-600">{Math.round(currentPE)}%</div>
        </div>
        <div className="bg-blue-50 rounded-lg p-4 text-center border-2 border-blue-200">
          <div className="text-sm text-blue-600 mb-1">Kinetic Energy</div>
          <div className="text-2xl text-blue-600">{Math.round(currentKE)}%</div>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => setIsSwinging(!isSwinging)}
          className="flex-1 px-6 py-3 rounded-lg text-white"
          style={{ backgroundColor: color }}
        >
          {isSwinging ? "Stop" : "Release Pendulum"}
        </button>
        <button
          onClick={onComplete}
          className="px-6 py-3 rounded-lg border-2 flex items-center gap-2"
          style={{ borderColor: color, color }}
        >
          <CheckCircle className="w-5 h-5" />
          Complete
        </button>
      </div>
    </div>
  );
}
