"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Trophy, Star, Lock, Unlock } from "lucide-react";

export interface Level {
  id: string;
  name: string;
  title: string;
  description: string;
  locked: boolean;
  completed: boolean;
  icon: React.ReactNode;
}

interface GameHUDProps {
  currentLevel: Level;
  progress: number;
  totalLevels: number;
  onNextLevel: () => void;
  isGameStarted: boolean;
  levels: Level[];
}

export function GameHUD({
  currentLevel,
  progress,
  totalLevels,
  onNextLevel,
  isGameStarted,
  levels,
}: GameHUDProps) {
  return (
    <AnimatePresence>
      {isGameStarted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed top-0 left-0 right-0 z-40 pointer-events-none"
        >
          {/* Top HUD Bar */}
          <div className="pointer-events-auto bg-gradient-to-r from-slate-900/80 via-blue-900/80 to-slate-900/80 backdrop-blur-md border-b border-blue-500/30 px-6 py-4">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              {/* Level Info */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="flex items-center gap-4"
              >
                <div className="bg-blue-600/20 border border-blue-500 rounded-lg px-4 py-2">
                  <div className="text-xs text-blue-300 font-mono">
                    LEVEL {progress}
                  </div>
                  <div className="text-lg font-bold text-blue-100">
                    {currentLevel.name}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="hidden sm:block w-48">
                  <div className="text-xs text-gray-400 mb-1">PROGRESS</div>
                  <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden border border-blue-500/30">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(progress / totalLevels) * 100}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Score */}
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="flex items-center gap-2 text-yellow-400"
              >
                <Trophy size={20} />
                <span className="font-bold">{progress * 100} PTS</span>
              </motion.div>
            </div>
          </div>

          {/* Level Indicators */}
          <div className="pointer-events-auto bg-gradient-to-b from-slate-900/40 to-transparent px-6 py-6">
            <div className="max-w-6xl mx-auto">
              <div className="flex gap-2 overflow-x-auto pb-4">
                {levels.map((level, idx) => (
                  <motion.div
                    key={level.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`flex-shrink-0 px-3 py-1.5 rounded border text-xs font-mono whitespace-nowrap ${
                      progress === idx + 1
                        ? "bg-blue-600 border-blue-400 text-blue-50"
                        : level.completed
                          ? "bg-green-600/20 border-green-500 text-green-300"
                          : "bg-slate-700/40 border-slate-600 text-gray-400"
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      {level.locked ? (
                        <Lock size={12} />
                      ) : level.completed ? (
                        <Star size={12} className="fill-current" />
                      ) : (
                        <Unlock size={12} />
                      )}
                      LV{idx + 1}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Level Complete Banner */}
      {isGameStarted && currentLevel.completed && progress < totalLevels && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="fixed bottom-8 right-8 z-40 pointer-events-auto"
        >
          <div className="bg-gradient-to-br from-green-600 to-green-900 border-2 border-green-400 rounded-lg p-6 shadow-2xl max-w-sm">
            <div className="flex items-center gap-3 mb-3">
              <Trophy size={24} className="text-yellow-300" />
              <span className="text-xl font-bold text-white">
                Level Complete!
              </span>
            </div>
            <p className="text-gray-200 mb-4">+100 Points Earned</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNextLevel}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded flex items-center justify-center gap-2 transition-colors"
            >
              Continue <ChevronRight size={18} />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
