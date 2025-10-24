"use client";

import { motion } from "framer-motion";

// Pre-defined star positions to avoid hydration issues
const starPositions = [
  { left: 10, top: 20, delay: 0 },
  { left: 25, top: 40, delay: 0.3 },
  { left: 40, top: 15, delay: 0.6 },
  { left: 55, top: 60, delay: 0.9 },
  { left: 70, top: 30, delay: 1.2 },
  { left: 85, top: 50, delay: 1.5 },
  { left: 15, top: 70, delay: 0.2 },
  { left: 30, top: 85, delay: 0.5 },
  { left: 50, top: 25, delay: 0.8 },
  { left: 65, top: 80, delay: 1.1 },
  { left: 80, top: 10, delay: 1.4 },
  { left: 20, top: 55, delay: 0.4 },
  { left: 35, top: 35, delay: 0.7 },
  { left: 60, top: 65, delay: 1.0 },
  { left: 75, top: 45, delay: 1.3 },
  { left: 90, top: 75, delay: 1.6 },
  { left: 5, top: 50, delay: 0.1 },
  { left: 45, top: 90, delay: 0.4 },
  { left: 95, top: 35, delay: 1.7 },
  { left: 12, top: 8, delay: 0.9 },
];

export default function AnimatedStars() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {starPositions.map((star, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-yellow-300 rounded-full"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: star.delay,
          }}
        />
      ))}
    </div>
  );
}
