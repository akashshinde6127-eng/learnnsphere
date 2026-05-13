import { motion } from "motion/react";

export function AITutorIllustration() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.g
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <motion.rect
          x="150"
          y="100"
          width="100"
          height="120"
          rx="20"
          fill="url(#gradient1)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        />

        <motion.circle
          cx="180"
          cy="140"
          r="12"
          fill="#fff"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4 }}
        />
        <motion.circle
          cx="220"
          cy="140"
          r="12"
          fill="#fff"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4 }}
        />

        <motion.circle
          cx="180"
          cy="140"
          r="6"
          fill="#6366f1"
          animate={{
            x: [0, 3, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.circle
          cx="220"
          cy="140"
          r="6"
          fill="#6366f1"
          animate={{
            x: [0, 3, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.path
          d="M170 170 Q200 185 230 170"
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        />

        <motion.rect
          x="190"
          y="80"
          width="20"
          height="25"
          rx="10"
          fill="url(#gradient1)"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.3 }}
          style={{ transformOrigin: "center bottom" }}
        />

        <motion.circle
          cx="200"
          cy="75"
          r="8"
          fill="#fbbf24"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.g>

      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {[...Array(3)].map((_, i) => (
          <motion.circle
            key={i}
            cx={280 + i * 25}
            cy={150}
            r="8"
            fill="#a78bfa"
            animate={{
              y: [0, -15, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.g>

      <motion.g
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ transformOrigin: "200px 280px" }}
      >
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const x = 200 + Math.cos((angle * Math.PI) / 180) * 60;
          const y = 280 + Math.sin((angle * Math.PI) / 180) * 60;
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="6"
              fill="#8b5cf6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1 + i * 0.1, type: "spring" }}
            />
          );
        })}
      </motion.g>

      <motion.path
        d="M100 300 Q150 280 200 300 Q250 320 300 300"
        stroke="#c4b5fd"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      />

      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
  );
}
