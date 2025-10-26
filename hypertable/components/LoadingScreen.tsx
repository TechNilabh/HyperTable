"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('INITIALIZING GRID');

  useEffect(() => {
    const texts = [
      'INITIALIZING GRID',
      'LOADING SYSTEMS',
      'CONNECTING TO MAINFRAME',
      'SYNCING REPOSITORIES',
      'PREPARING LEADERBOARD',
      'ENTERING THE GRID'
    ];

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => onLoadingComplete(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const textInterval = setInterval(() => {
      setLoadingText(texts[Math.floor(Math.random() * texts.length)]);
    }, 800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [onLoadingComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-tron-black"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-background opacity-30" />
      
      {/* Scan line effect */}
      <div className="scan-line" />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center space-y-8">
        {/* TRON Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: "spring" }}
          className="relative"
        >
          <div className="w-40 h-40 relative">
            {/* Outer ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-4 border-tron-blue"
              style={{
                boxShadow: '0 0 20px #00d9ff, inset 0 0 20px #00d9ff'
              }}
            />
            
            {/* Inner ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 rounded-full border-2 border-tron-orange"
              style={{
                boxShadow: '0 0 15px #ff6b00, inset 0 0 15px #ff6b00'
              }}
            />

            {/* Center circle */}
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-tron-blue to-tron-orange flex items-center justify-center">
              <span className="text-4xl font-bold text-white glow-text">T</span>
            </div>

            {/* Orbiting particles */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ rotate: 360 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.5
                }}
                className="absolute inset-0"
              >
                <div 
                  className="absolute top-0 left-1/2 w-2 h-2 rounded-full bg-tron-blue"
                  style={{
                    boxShadow: '0 0 10px #00d9ff',
                    transform: 'translateX(-50%)'
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-5xl md:text-6xl font-bold text-tron-blue glow-text font-tron"
        >
          HACKATHON GRID
        </motion.h1>

        {/* Loading text */}
        <motion.p
          key={loadingText}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xl font-mono text-tron-blue/80"
        >
          {loadingText}
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            ...
          </motion.span>
        </motion.p>

        {/* Progress bar */}
        <div className="w-96 max-w-[90vw]">
          <div className="relative h-4 bg-tron-darkGray rounded-full overflow-hidden neon-border">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-tron-blue via-tron-orange to-tron-blue"
              style={{
                boxShadow: '0 0 20px #00d9ff'
              }}
            />
            
            {/* Animated shimmer */}
            <motion.div
              animate={{ x: ['0%', '200%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              style={{ width: '50%' }}
            />
          </div>

          {/* Progress percentage */}
          <div className="flex justify-between mt-2 text-sm font-mono text-tron-blue/60">
            <span>LOADING</span>
            <span>{progress}%</span>
          </div>
        </div>

        {/* System status indicators */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          {['CORE', 'SYNC', 'GRID'].map((system, i) => (
            <motion.div
              key={system}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="flex flex-col items-center space-y-2"
            >
              <div className="flex items-center space-x-2">
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: progress > 30 + (i * 20) ? 1 : 0.3
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className={`w-3 h-3 rounded-full ${
                    progress > 30 + (i * 20) ? 'bg-tron-blue' : 'bg-tron-gray'
                  }`}
                  style={{
                    boxShadow: progress > 30 + (i * 20) ? '0 0 10px #00d9ff' : 'none'
                  }}
                />
                <span className="text-xs font-mono text-tron-blue/60">{system}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-tron-blue opacity-50" />
      <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-tron-orange opacity-50" />
      <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-tron-orange opacity-50" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-tron-blue opacity-50" />
    </motion.div>
  );
}