"use client";

import { motion } from "framer-motion";

interface ResultsScreenProps {
  score: number;
  onStartAgain: () => void;
}

export default function ResultsScreen({
  score,
  onStartAgain,
}: ResultsScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-100">
      <motion.main
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-8"
        role="main"
        aria-label="Quiz results"
      >
        {/* Keep Learning Message */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block bg-white rounded-lg px-6 py-3 border border-gray-200 shadow-sm"
        >
          <p className="text-gray-700 font-medium">Keep Learning!</p>
        </motion.div>

        {/* Score Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <p className="text-2xl md:text-3xl font-serif text-teal-800">
            Your Final score is
          </p>

          {/* Score Display */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              delay: 0.6,
              type: "spring",
              stiffness: 200,
              damping: 15,
            }}
            className="flex items-baseline justify-center gap-2"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="text-7xl md:text-8xl font-serif font-bold text-teal-800">
              {score}
            </span>
            <span className="text-4xl md:text-5xl font-serif text-teal-800">
              %
            </span>
          </motion.div>
        </motion.div>

        {/* Start Again Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartAgain}
            className="bg-blue-200 hover:bg-blue-300 text-gray-800 font-medium px-8 py-3 rounded-xl border border-blue-300 shadow-sm transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Start quiz again"
          >
            Start Again
          </motion.button>
        </motion.div>
      </motion.main>
    </div>
  );
}

