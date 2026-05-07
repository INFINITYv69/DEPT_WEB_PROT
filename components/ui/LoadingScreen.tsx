"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const bootLines = [
  "INITIALIZING BOOT SEQUENCE...",
  "CHECKING SYSTEM INTEGRITY... OK",
  "LOADING CYBER_ENGINE_v4.0.2... OK",
  "ESTABLISHING SECURE CONNECTION... OK",
  "BYPASSING FIREWALL... SUCCESS",
  "DECRYPTING DEPARTMENT_DATA... OK",
  "WELCOME TO GMU_CYBER_STUDIO.",
  "READY FOR DEPLOYMENT."
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);

  useEffect(() => {
    if (currentLine < bootLines.length) {
      const timer = setTimeout(() => {
        setLines(prev => [...prev, bootLines[currentLine]]);
        setCurrentLine(prev => prev + 1);
      }, 300 + Math.random() * 500);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(onComplete, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentLine, onComplete]);

  return (
    <motion.div 
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] bg-cyber-black flex flex-col items-start justify-center p-12 md:p-24 font-mono text-sm md:text-lg text-neon-cyan overflow-hidden"
    >
      <div className="space-y-2">
        {lines.map((line, i) => (
          <div key={i} className="flex gap-4">
            <span className="opacity-50">[{new Date().toLocaleTimeString()}]</span>
            <span className={i === lines.length - 1 ? "animate-pulse" : ""}>{line}</span>
          </div>
        ))}
      </div>
      
      {/* Background Glitch Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] animate-glitch-bg" />
      
      <style jsx>{`
        @keyframes glitch-bg {
          0% { transform: translate(0); }
          20% { transform: translate(-5px, 5px); }
          40% { transform: translate(-5px, -5px); }
          60% { transform: translate(5px, 5px); }
          80% { transform: translate(5px, -5px); }
          100% { transform: translate(0); }
        }
        .animate-glitch-bg {
          animation: glitch-bg 0.1s infinite;
        }
      `}</style>
    </motion.div>
  );
}
