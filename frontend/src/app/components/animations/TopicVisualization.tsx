import { motion } from "motion/react";

interface TopicVisualizationProps {
  topicId: string;
  color: string;
}

export function TopicVisualization({ topicId, color }: TopicVisualizationProps) {
  const visualizations: Record<string, JSX.Element> = {
    algebra: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        <defs>
          <linearGradient id={`grad-${topicId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <motion.path
          d="M20 180 Q80 50 150 100 T280 80"
          stroke={color}
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />

        <motion.circle
          cx="150"
          cy="100"
          r="6"
          fill={color}
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.5, 1] }}
          transition={{ delay: 1, duration: 0.5 }}
        />

        <motion.text
          x="150"
          y="85"
          textAnchor="middle"
          fill={color}
          fontSize="14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          y = f(x)
        </motion.text>
      </svg>
    ),

    calculus: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        <motion.path
          d="M20 180 L20 20 M20 180 L280 180"
          stroke={color}
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1 }}
        />

        <motion.path
          d="M20 150 Q100 50 180 150 T340 150"
          stroke={color}
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.5, duration: 2 }}
        />

        <motion.path
          d="M20 150 Q100 50 180 150 L180 180 L20 180 Z"
          fill={color}
          opacity="0.2"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 2, duration: 1 }}
          style={{ transformOrigin: "center bottom" }}
        />
      </svg>
    ),

    "newtons-laws": (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        <motion.circle
          cx="80"
          cy="100"
          r="30"
          fill={color}
          opacity="0.3"
          animate={{
            cx: [80, 220, 80],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.line
          x1="110"
          y1="100"
          x2="190"
          y2="100"
          stroke={color}
          strokeWidth="3"
          markerEnd="url(#arrowhead)"
          animate={{
            x1: [110, 250, 110],
            x2: [190, 270, 190],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.text
          x="150"
          y="90"
          textAnchor="middle"
          fill={color}
          fontSize="16"
          animate={{
            x: [150, 260, 150],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          F = ma
        </motion.text>

        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
          >
            <polygon points="0 0, 10 3, 0 6" fill={color} />
          </marker>
        </defs>
      </svg>
    ),

    energy: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        <motion.circle
          cx="150"
          cy="50"
          r="20"
          fill={color}
          opacity="0.5"
          animate={{
            cy: [50, 150, 50],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.path
          d="M50 180 Q150 50 250 180"
          stroke={color}
          strokeWidth="2"
          fill="none"
          strokeDasharray="5,5"
        />

        <motion.text
          x="20"
          y="60"
          fill={color}
          fontSize="14"
          animate={{
            opacity: [1, 0.3, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        >
          PE
        </motion.text>

        <motion.text
          x="20"
          y="170"
          fill={color}
          fontSize="14"
          animate={{
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        >
          KE
        </motion.text>
      </svg>
    ),

    "atomic-structure": (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        <motion.circle
          cx="150"
          cy="100"
          r="15"
          fill={color}
        />

        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const x = 150 + Math.cos((angle * Math.PI) / 180) * 60;
          const y = 100 + Math.sin((angle * Math.PI) / 180) * 35;
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="8"
              fill={color}
              opacity="0.6"
              animate={{
                cx: 150 + Math.cos(((angle + (i % 2 ? 360 : -360)) * Math.PI) / 180) * 60,
                cy: 100 + Math.sin(((angle + (i % 2 ? 360 : -360)) * Math.PI) / 180) * 35,
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          );
        })}

        <motion.ellipse
          cx="150"
          cy="100"
          rx="60"
          ry="35"
          stroke={color}
          strokeWidth="2"
          fill="none"
          opacity="0.3"
          animate={{ rotate: 360 }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ transformOrigin: "150px 100px" }}
        />
      </svg>
    ),

    cells: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        <motion.ellipse
          cx="150"
          cy="100"
          rx="80"
          ry="60"
          stroke={color}
          strokeWidth="3"
          fill={`${color}10`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
        />

        <motion.ellipse
          cx="120"
          cy="90"
          rx="20"
          ry="25"
          fill={color}
          opacity="0.4"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <motion.circle
          cx="170"
          cy="100"
          r="12"
          fill={color}
          opacity="0.3"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />

        <motion.circle
          cx="140"
          cy="120"
          r="8"
          fill={color}
          opacity="0.3"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </svg>
    ),

    algorithms: (
      <svg viewBox="0 0 300 200" className="w-full h-full">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.rect
            key={i}
            x={40 + i * 50}
            y={160 - (i + 1) * 25}
            width="35"
            height={(i + 1) * 25}
            fill={color}
            opacity="0.6"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: i * 0.2, duration: 0.5 }}
            style={{ transformOrigin: "center bottom" }}
          />
        ))}
      </svg>
    ),
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-6">
      {visualizations[topicId] || (
        <div className="flex items-center justify-center h-full text-slate-400 text-sm">
          Interactive visualization
        </div>
      )}
    </div>
  );
}
