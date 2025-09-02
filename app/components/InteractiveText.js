'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const InteractiveText = ({ text, className = "" }) => {
  const letters = text.split("");
  const [hovered, setHovered] = useState(false);

  return (
    <div 
      className={`interactive-text ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          animate={hovered ? {
            y: [0, -20, 0],
            rotate: [0, Math.random() * 20 - 10, 0],
            color: ["#d2e5fa", "#298cb5", "#d2e5fa"],
          } : {}}
          transition={{
            duration: 0.5,
            delay: index * 0.02,
          }}
          className="inline-block"
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </div>
  );
};

export default InteractiveText;