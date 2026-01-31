"use client";

import { motion } from "framer-motion";
import { Lock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LevelContentProps {
  title: string;
  description: string;
  content: React.ReactNode;
  isUnlocked: boolean;
  onCompleted: () => void;
  levelNumber: number;
}

export function LevelContent({
  title,
  description,
  content,
  isUnlocked,
  onCompleted,
  levelNumber,
}: LevelContentProps) {
  if (!isUnlocked) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center px-4"
      >
        <div className="text-center">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-6 text-6xl text-cyan-500"
          >
            <Lock size={80} />
          </motion.div>
          <h2 className="text-3xl font-bold text-white mb-3">
            Level {levelNumber} Locked
          </h2>
          <p className="text-gray-400">
            Complete the previous level to unlock this content
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      key={`level-${levelNumber}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex items-center justify-center px-4 pt-40 pb-20"
    >
      <div className="max-w-4xl w-full">
        {/* Level Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="text-blue-400 font-mono text-sm mb-2">
            ▶ LEVEL {levelNumber}
          </div>
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            {title}
          </h2>
          <p className="text-xl text-gray-400">{description}</p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          {content}
        </motion.div>

        {/* Complete Button */}
        {isUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center"
          >
            <Button
              onClick={onCompleted}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold text-lg px-8 py-6 rounded-lg flex items-center gap-3 shadow-2xl hover:shadow-blue-500/50 transition-all"
            >
              <span>COMPLETE LEVEL</span>
              <ChevronRight size={24} />
            </Button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
