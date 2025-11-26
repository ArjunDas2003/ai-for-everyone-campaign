import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const BOOT_SEQUENCE = [
  "TinkerHub BIOS v2.4.2 RELEASE",
  "Copyright (C) 2025 AI For Everyone",
  "------------------------------------------------",
  "CPU: Gemini 2.0 Pro @ 4.20GHz",
  "Memory Test: 64GB OK",
  "Detecting Primary Master ... React_DOM",
  "Detecting Primary Slave  ... Tailwind_CSS",
  "------------------------------------------------",
  "Initializing Core Protocols...",
  "Loading Graphic Interface...",
  "Access Key: GRANTED",
  "Booting TinkerHub_OS..."
];

export default function BootScreen({ onComplete }) {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    let delay = 0;
    BOOT_SEQUENCE.forEach((line, index) => {
      delay += Math.floor(Math.random() * 200) + 50;
      setTimeout(() => {
        setLines(prev => [...prev, line]);
        if (index === BOOT_SEQUENCE.length - 1) {
          setTimeout(onComplete, 1000);
        }
      }, delay);
    });
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-black text-green-500 font-mono p-8 md:p-16 overflow-hidden cursor-none h-screen w-screen">
      <div className="max-w-3xl mx-auto relative z-10">
        {lines.map((line, i) => (
          <div key={i} className="mb-1 text-sm md:text-base">{line}</div>
        ))}
        <motion.div 
          animate={{ opacity: [0, 1, 0] }} 
          transition={{ repeat: Infinity, duration: 0.8 }} 
          className="inline-block w-3 h-5 bg-green-500 ml-1 align-middle"
        />
      </div>
      {/* CRT Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,6px_100%] opacity-20" />
    </div>
  );
}