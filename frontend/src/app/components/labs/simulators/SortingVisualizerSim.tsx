import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Shuffle, Play, CheckCircle } from "lucide-react";

interface SortingVisualizerSimProps {
  onComplete: () => void;
  color: string;
}

export function SortingVisualizerSim({ onComplete, color }: SortingVisualizerSimProps) {
  const [array, setArray] = useState<number[]>([]);
  const [sorting, setSorting] = useState(false);
  const [sorted, setSorted] = useState(false);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);

  const generateArray = () => {
    const newArray = Array.from({ length: 10 }, () => Math.floor(Math.random() * 80) + 20);
    setArray(newArray);
    setSorted(false);
    setComparisons(0);
    setSwaps(0);
  };

  useEffect(() => {
    generateArray();
  }, []);

  const bubbleSort = async () => {
    setSorting(true);
    const arr = [...array];
    let comps = 0;
    let swapCount = 0;

    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        comps++;
        setComparisons(comps);

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swapCount++;
          setSwaps(swapCount);
          setArray([...arr]);
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }
    }

    setSorting(false);
    setSorted(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <button
          onClick={generateArray}
          disabled={sorting}
          className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 disabled:opacity-50 flex items-center gap-2"
        >
          <Shuffle className="w-4 h-4" />
          Generate New Array
        </button>
        <button
          onClick={bubbleSort}
          disabled={sorting || sorted}
          className="px-4 py-2 rounded-lg text-white disabled:opacity-50 flex items-center gap-2"
          style={{ backgroundColor: color }}
        >
          <Play className="w-4 h-4" />
          Start Bubble Sort
        </button>
      </div>

      <div className="bg-slate-100 rounded-lg p-8 h-64 flex items-end justify-around gap-1">
        {array.map((value, index) => (
          <motion.div
            key={index}
            className="flex-1 rounded-t transition-all"
            style={{
              backgroundColor: color,
              height: `${value}%`,
              opacity: sorted ? 0.8 : 1,
            }}
            layout
            transition={{ duration: 0.1 }}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-50 rounded-lg p-4 text-center">
          <div className="text-sm text-slate-500 mb-1">Comparisons</div>
          <div className="text-2xl" style={{ color }}>
            {comparisons}
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 text-center">
          <div className="text-sm text-slate-500 mb-1">Swaps</div>
          <div className="text-2xl" style={{ color }}>
            {swaps}
          </div>
        </div>
      </div>

      {sorted && (
        <div className="bg-green-50 border-l-4 border-green-500 p-4">
          <p className="text-green-700">
            ✓ Array sorted! Bubble sort completed with {comparisons} comparisons and {swaps} swaps.
          </p>
        </div>
      )}

      <button
        onClick={onComplete}
        disabled={!sorted}
        className="w-full px-6 py-3 rounded-lg text-white flex items-center justify-center gap-2 disabled:opacity-50"
        style={{ backgroundColor: color }}
      >
        <CheckCircle className="w-5 h-5" />
        {sorted ? 'Complete Step' : 'Complete sorting first'}
      </button>
    </div>
  );
}
