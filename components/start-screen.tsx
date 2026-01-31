"use client";

import { motion } from "framer-motion";
import { PlayCircle, Zap } from "lucide-react";

interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 z-50 flex items-center justify-center overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-blue-600/10 via-transparent to-cyan-600/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 0.9, 1],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-cyan-600/10 via-transparent to-blue-600/10 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="relative z-10 text-center max-w-2xl px-4"
      >
        {/* Game Title */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-600 bg-clip-text text-transparent">
            PORTFOLIO
            <br />
            QUEST
          </h1>
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl text-cyan-400 font-bold tracking-widest"
          >
            ▶ LEVEL 1: MEET THE DEVELOPER
          </motion.div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg text-gray-300 mb-8 leading-relaxed max-w-xl mx-auto"
        >
          Welcome to an interactive journey through Abhishek Dayal's portfolio!
          <br />
          <span className="text-cyan-400 font-bold">
            Complete each level to unlock the next chapter
          </span>
          <br />
          Explore skills, projects, and achievements as you progress.
        </motion.p>

        {/* Game Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-3 gap-4 mb-12 max-w-md mx-auto"
        >
          {[
            { label: "LEVELS", value: "5" },
            { label: "CHALLENGES", value: "3" },
            { label: "REWARDS", value: "∞" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-800/50 border border-blue-500/30 rounded-lg p-3"
            >
              <div className="text-xs text-blue-300 font-mono">
                {stat.label}
              </div>
              <div className="text-2xl font-bold text-cyan-400">
                {stat.value}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Start Button */}
        <motion.button
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 30px rgba(59, 130, 246, 0.8)",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg rounded-lg shadow-2xl overflow-hidden group"
        >
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex items-center justify-center gap-3"
          >
            <PlayCircle size={28} />
            <span>START GAME</span>
            <Zap size={24} className="text-yellow-300" />
          </motion.div>
        </motion.button>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-sm text-gray-400 font-mono"
        >
          <p className="mb-2">
            💡 TIP: Move your mouse to interact with the 3D model
          </p>
          <p>
            ⚡ Complete levels to unlock more information about my portfolio
          </p>
        </motion.div>
      </motion.div>

      {/* Decorative elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-10 left-10 text-cyan-500/20 opacity-50"
      >
        <div className="text-6xl">⬡</div>
      </motion.div>
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-10 right-10 text-blue-500/20 opacity-50"
      >
        <div className="text-6xl">◆</div>
      </motion.div>
    </motion.div>
  );
}
