import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Minus, CheckCircle } from "lucide-react";

interface AtomBuilderSimProps {
  onComplete: () => void;
  color: string;
}

const elements = [
  { protons: 1, name: "Hydrogen", symbol: "H" },
  { protons: 2, name: "Helium", symbol: "He" },
  { protons: 6, name: "Carbon", symbol: "C" },
  { protons: 7, name: "Nitrogen", symbol: "N" },
  { protons: 8, name: "Oxygen", symbol: "O" },
];

export function AtomBuilderSim({ onComplete, color }: AtomBuilderSimProps) {
  const [protons, setProtons] = useState(1);
  const [neutrons, setNeutrons] = useState(0);
  const [electrons, setElectrons] = useState(1);

  const element = elements.find((e) => e.protons === protons);
  const atomicNumber = protons;
  const massNumber = protons + neutrons;
  const charge = protons - electrons;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-700">Protons: {protons}</span>
            <div className="flex gap-1">
              <button
                onClick={() => setProtons(Math.max(1, protons - 1))}
                className="w-8 h-8 rounded bg-red-100 hover:bg-red-200 flex items-center justify-center"
              >
                <Minus className="w-4 h-4 text-red-600" />
              </button>
              <button
                onClick={() => setProtons(Math.min(8, protons + 1))}
                className="w-8 h-8 rounded bg-green-100 hover:bg-green-200 flex items-center justify-center"
              >
                <Plus className="w-4 h-4 text-green-600" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-700">Neutrons: {neutrons}</span>
            <div className="flex gap-1">
              <button
                onClick={() => setNeutrons(Math.max(0, neutrons - 1))}
                className="w-8 h-8 rounded bg-red-100 hover:bg-red-200 flex items-center justify-center"
              >
                <Minus className="w-4 h-4 text-red-600" />
              </button>
              <button
                onClick={() => setNeutrons(Math.min(10, neutrons + 1))}
                className="w-8 h-8 rounded bg-green-100 hover:bg-green-200 flex items-center justify-center"
              >
                <Plus className="w-4 h-4 text-green-600" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-700">Electrons: {electrons}</span>
            <div className="flex gap-1">
              <button
                onClick={() => setElectrons(Math.max(0, electrons - 1))}
                className="w-8 h-8 rounded bg-red-100 hover:bg-red-200 flex items-center justify-center"
              >
                <Minus className="w-4 h-4 text-red-600" />
              </button>
              <button
                onClick={() => setElectrons(Math.min(10, electrons + 1))}
                className="w-8 h-8 rounded bg-green-100 hover:bg-green-200 flex items-center justify-center"
              >
                <Plus className="w-4 h-4 text-green-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-100 rounded-lg p-8 h-64 flex items-center justify-center">
        <svg viewBox="0 0 300 300" className="w-full max-w-xs">
          <motion.circle
            cx="150"
            cy="150"
            r="30"
            fill="#dc2626"
            opacity="0.3"
          />
          {[...Array(protons)].map((_, i) => (
            <motion.circle
              key={`p-${i}`}
              cx={150 + Math.cos((i / protons) * Math.PI * 2) * 15}
              cy={150 + Math.sin((i / protons) * Math.PI * 2) * 15}
              r="8"
              fill="#dc2626"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.05 }}
            />
          ))}
          {[...Array(neutrons)].map((_, i) => (
            <motion.circle
              key={`n-${i}`}
              cx={150 + Math.cos((i / (neutrons || 1)) * Math.PI * 2 + 0.5) * 15}
              cy={150 + Math.sin((i / (neutrons || 1)) * Math.PI * 2 + 0.5) * 15}
              r="8"
              fill="#94a3b8"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.05 + 0.2 }}
            />
          ))}
          {[...Array(electrons)].map((_, i) => {
            const angle = (i / electrons) * Math.PI * 2;
            return (
              <motion.circle
                key={`e-${i}`}
                cx={150 + Math.cos(angle) * 80}
                cy={150 + Math.sin(angle) * 80}
                r="6"
                fill="#3b82f6"
                animate={{
                  cx: 150 + Math.cos(angle + (Date.now() / 1000)) * 80,
                  cy: 150 + Math.sin(angle + (Date.now() / 1000)) * 80,
                }}
              />
            );
          })}
          <circle
            cx="150"
            cy="150"
            r="80"
            fill="none"
            stroke={color}
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-50 rounded-lg p-4">
          <div className="text-sm text-slate-500 mb-1">Element</div>
          <div className="text-xl" style={{ color }}>
            {element ? `${element.name} (${element.symbol})` : "Unknown"}
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-4">
          <div className="text-sm text-slate-500 mb-1">Atomic Number</div>
          <div className="text-xl" style={{ color }}>
            {atomicNumber}
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-4">
          <div className="text-sm text-slate-500 mb-1">Mass Number</div>
          <div className="text-xl" style={{ color }}>
            {massNumber}
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-4">
          <div className="text-sm text-slate-500 mb-1">Charge</div>
          <div className="text-xl" style={{ color }}>
            {charge > 0 ? `+${charge}` : charge}
          </div>
        </div>
      </div>

      <button
        onClick={onComplete}
        className="w-full px-6 py-3 rounded-lg text-white flex items-center justify-center gap-2"
        style={{ backgroundColor: color }}
      >
        <CheckCircle className="w-5 h-5" />
        Complete Step
      </button>
    </div>
  );
}
