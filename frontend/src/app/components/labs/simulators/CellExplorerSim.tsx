import { useState } from "react";
import { CheckCircle } from "lucide-react";

interface CellExplorerSimProps {
  onComplete: () => void;
  color: string;
}

const organelles = [
  { id: 'nucleus', name: 'Nucleus', function: 'Contains DNA and controls cell activities', x: 150, y: 150, r: 40 },
  { id: 'mitochondria', name: 'Mitochondria', function: 'Powerhouse - produces ATP energy', x: 220, y: 120, r: 25 },
  { id: 'ribosome', name: 'Ribosome', function: 'Protein synthesis', x: 100, y: 100, r: 15 },
  { id: 'er', name: 'Endoplasmic Reticulum', function: 'Protein and lipid production', x: 180, y: 200, r: 20 },
];

export function CellExplorerSim({ onComplete, color }: CellExplorerSimProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [explored, setExplored] = useState<Set<string>>(new Set());

  const handleClick = (id: string) => {
    setSelected(id);
    setExplored(new Set([...explored, id]));
  };

  const selectedOrganelle = organelles.find(o => o.id === selected);
  const allExplored = explored.size === organelles.length;

  return (
    <div className="space-y-6">
      <div className="bg-slate-100 rounded-lg p-8 h-80 relative">
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <ellipse
            cx="150"
            cy="150"
            rx="140"
            ry="110"
            fill="none"
            stroke={color}
            strokeWidth="3"
            opacity="0.3"
          />

          {organelles.map((org) => (
            <g
              key={org.id}
              onClick={() => handleClick(org.id)}
              className="cursor-pointer"
              style={{ opacity: explored.has(org.id) ? 1 : 0.6 }}
            >
              <circle
                cx={org.x}
                cy={org.y}
                r={org.r}
                fill={selected === org.id ? color : '#94a3b8'}
                className="transition-all hover:opacity-80"
              />
              <text
                x={org.x}
                y={org.y + 5}
                textAnchor="middle"
                fill="white"
                fontSize="10"
              >
                {explored.has(org.id) ? '✓' : '?'}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {selectedOrganelle && (
        <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
          <h4 className="text-lg mb-2" style={{ color }}>
            {selectedOrganelle.name}
          </h4>
          <p className="text-slate-700">{selectedOrganelle.function}</p>
        </div>
      )}

      <div className="text-center text-sm text-slate-600">
        Explored: {explored.size} / {organelles.length} organelles
      </div>

      <button
        onClick={onComplete}
        disabled={!allExplored}
        className="w-full px-6 py-3 rounded-lg text-white flex items-center justify-center gap-2 disabled:opacity-50"
        style={{ backgroundColor: color }}
      >
        <CheckCircle className="w-5 h-5" />
        {allExplored ? 'Complete Step' : 'Explore all organelles first'}
      </button>
    </div>
  );
}
