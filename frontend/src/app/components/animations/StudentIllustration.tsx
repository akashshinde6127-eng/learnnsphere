import { motion } from "motion/react";

export function StudentIllustration() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.g
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <motion.circle
          cx="200"
          cy="120"
          r="50"
          fill="#fbbf24"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        />

        <motion.path
          d="M180 110 Q185 105 190 110"
          stroke="#000"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
        />
        <motion.path
          d="M210 110 Q215 105 220 110"
          stroke="#000"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
        />

        <motion.path
          d="M190 135 Q200 145 210 135"
          stroke="#000"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.7, duration: 0.3 }}
        />

        <motion.rect
          x="160"
          y="170"
          width="80"
          height="100"
          rx="10"
          fill="#6366f1"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          style={{ transformOrigin: "center top" }}
        />

        <motion.line
          x1="160"
          y1="200"
          x2="120"
          y2="250"
          stroke="#6366f1"
          strokeWidth="12"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
        />
        <motion.line
          x1="240"
          y1="200"
          x2="280"
          y2="250"
          stroke="#6366f1"
          strokeWidth="12"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
        />

        <motion.line
          x1="180"
          y1="270"
          x2="160"
          y2="340"
          stroke="#6366f1"
          strokeWidth="12"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
        />
        <motion.line
          x1="220"
          y1="270"
          x2="240"
          y2="340"
          stroke="#6366f1"
          strokeWidth="12"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
        />
      </motion.g>

      <motion.g
        animate={{
          x: [260, 270, 260],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <motion.rect
          x="260"
          y="180"
          width="60"
          height="80"
          rx="8"
          fill="#fff"
          stroke="#e5e7eb"
          strokeWidth="3"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
        />
        <motion.line
          x1="270"
          y1="200"
          x2="310"
          y2="200"
          stroke="#d1d5db"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.8, duration: 0.3 }}
        />
        <motion.line
          x1="270"
          y1="220"
          x2="310"
          y2="220"
          stroke="#d1d5db"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.9, duration: 0.3 }}
        />
        <motion.line
          x1="270"
          y1="240"
          x2="300"
          y2="240"
          stroke="#d1d5db"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1, duration: 0.3 }}
        />
      </motion.g>

      <motion.g
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 360],
        }}
        transition={{
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
        }}
      >
        <motion.circle
          cx="320"
          cy="100"
          r="15"
          fill="#fbbf24"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.2, type: "spring" }}
        />
        <motion.path
          d="M305 100 L295 100 M320 85 L320 75 M335 100 L345 100 M320 115 L320 125 M308 108 L301 115 M332 108 L339 115 M308 92 L301 85 M332 92 L339 85"
          stroke="#fbbf24"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.3, duration: 0.5 }}
        />
      </motion.g>
    </svg>
  );
}
