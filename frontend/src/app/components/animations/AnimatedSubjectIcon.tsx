import { motion } from "motion/react";

interface AnimatedSubjectIconProps {
  subjectId: string;
  gradient: string;
}

export function AnimatedSubjectIcon({ subjectId, gradient }: AnimatedSubjectIconProps) {
  const animations: Record<string, JSX.Element> = {
    math: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <motion.path
          d="M30 30 L70 70 M70 30 L30 70"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
        />
        <motion.circle
          cx="50"
          cy="50"
          r="25"
          stroke="white"
          strokeWidth="4"
          fill="none"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ duration: 1, delay: 0.5, repeat: Infinity, repeatDelay: 2 }}
        />
      </svg>
    ),
    physics: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "50px 50px" }}
        >
          <circle cx="50" cy="50" r="8" fill="white" />
          <motion.ellipse
            cx="50"
            cy="50"
            rx="35"
            ry="15"
            stroke="white"
            strokeWidth="3"
            fill="none"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.circle
            cx="85"
            cy="50"
            r="5"
            fill="white"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.g>
      </svg>
    ),
    chemistry: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <motion.circle
          cx="35"
          cy="40"
          r="12"
          stroke="white"
          strokeWidth="3"
          fill="none"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.circle
          cx="65"
          cy="40"
          r="12"
          stroke="white"
          strokeWidth="3"
          fill="none"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
        <motion.circle
          cx="50"
          cy="65"
          r="12"
          stroke="white"
          strokeWidth="3"
          fill="none"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        />
        <motion.line
          x1="35"
          y1="40"
          x2="65"
          y2="40"
          stroke="white"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        />
        <motion.line
          x1="44"
          y1="52"
          x2="42"
          y2="58"
          stroke="white"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        />
      </svg>
    ),
    biology: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <motion.path
          d="M50 20 Q60 35 50 50 Q40 35 50 20 M50 50 Q60 65 50 80 Q40 65 50 50"
          stroke="white"
          strokeWidth="4"
          fill="none"
          animate={{
            d: [
              "M50 20 Q60 35 50 50 Q40 35 50 20 M50 50 Q60 65 50 80 Q40 65 50 50",
              "M50 20 Q65 35 50 50 Q35 35 50 20 M50 50 Q65 65 50 80 Q35 65 50 50",
              "M50 20 Q60 35 50 50 Q40 35 50 20 M50 50 Q60 65 50 80 Q40 65 50 50",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.line
          x1="50"
          y1="20"
          x2="50"
          y2="80"
          stroke="white"
          strokeWidth="3"
          animate={{ scaleY: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ transformOrigin: "50px 50px" }}
        />
      </svg>
    ),
    "computer-science": (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <motion.rect
          x="25"
          y="30"
          width="50"
          height="40"
          rx="3"
          stroke="white"
          strokeWidth="3"
          fill="none"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.line
          x1="35"
          y1="45"
          x2="45"
          y2="55"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.5 }}
        />
        <motion.line
          x1="55"
          y1="45"
          x2="65"
          y2="45"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.3, repeatDelay: 0.5 }}
        />
        <motion.line
          x1="55"
          y1="55"
          x2="65"
          y2="55"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.6, repeatDelay: 0.5 }}
        />
      </svg>
    ),
    history: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <motion.circle
          cx="50"
          cy="50"
          r="30"
          stroke="white"
          strokeWidth="3"
          fill="none"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "50px 50px" }}
        />
        <motion.line
          x1="50"
          y1="50"
          x2="50"
          y2="30"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "50px 50px" }}
        />
        <motion.line
          x1="50"
          y1="50"
          x2="65"
          y2="50"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "50px 50px" }}
        />
      </svg>
    ),
    english: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <motion.rect
          x="30"
          y="25"
          width="40"
          height="50"
          rx="2"
          stroke="white"
          strokeWidth="3"
          fill="none"
          animate={{ y: [25, 22, 25] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.line
          x1="38"
          y1="40"
          x2="62"
          y2="40"
          stroke="white"
          strokeWidth="2"
          animate={{ scaleX: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ transformOrigin: "50px 40px" }}
        />
        <motion.line
          x1="38"
          y1="50"
          x2="62"
          y2="50"
          stroke="white"
          strokeWidth="2"
          animate={{ scaleX: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          style={{ transformOrigin: "50px 50px" }}
        />
        <motion.line
          x1="38"
          y1="60"
          x2="55"
          y2="60"
          stroke="white"
          strokeWidth="2"
          animate={{ scaleX: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
          style={{ transformOrigin: "46px 60px" }}
        />
      </svg>
    ),
  };

  return (
    <div className={`w-full h-full bg-gradient-to-br ${gradient} rounded-2xl p-4`}>
      {animations[subjectId] || <div className="text-white text-4xl">?</div>}
    </div>
  );
}
