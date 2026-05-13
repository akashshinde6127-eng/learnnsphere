import { motion } from "motion/react";

export function FloatingElements() {
  const shapes = [
    { icon: "📐", size: "text-4xl", duration: 15, delay: 0, x: "10%", y: "20%" },
    { icon: "🔬", size: "text-5xl", duration: 20, delay: 2, x: "80%", y: "15%" },
    { icon: "🧪", size: "text-3xl", duration: 18, delay: 4, x: "15%", y: "60%" },
    { icon: "📊", size: "text-4xl", duration: 22, delay: 1, x: "85%", y: "70%" },
    { icon: "🎨", size: "text-5xl", duration: 17, delay: 3, x: "50%", y: "80%" },
    { icon: "⚡", size: "text-3xl", duration: 16, delay: 5, x: "70%", y: "40%" },
    { icon: "✨", size: "text-4xl", duration: 19, delay: 2.5, x: "25%", y: "85%" },
    { icon: "🌟", size: "text-3xl", duration: 21, delay: 4.5, x: "90%", y: "50%" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className={`absolute ${shape.size} opacity-20`}
          style={{
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: "easeInOut",
          }}
        >
          {shape.icon}
        </motion.div>
      ))}

      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-2 h-2 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
