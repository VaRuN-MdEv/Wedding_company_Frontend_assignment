"use client";

import { motion } from "framer-motion";

export default function CatPawDecoration() {
  return (
    <div className="absolute -bottom-8 left-8 hidden md:block">
      {/* Speech Bubble */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        className="relative mb-2"
      >
        <div className="bg-white rounded-2xl px-4 py-2 shadow-md border border-gray-200">
          <p className="text-sm font-medium text-gray-700">Best of Luck!</p>
        </div>
        {/* Speech bubble tail */}
        <div className="absolute -bottom-2 left-6 w-4 h-4 bg-white border-r border-b border-gray-200 transform rotate-45"></div>
      </motion.div>

      {/* Cat Paw */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 150 }}
        className="relative"
      >
        <svg
          width="80"
          height="80"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Main paw pad */}
          <ellipse
            cx="50"
            cy="65"
            rx="25"
            ry="20"
            fill="white"
            stroke="#E5E7EB"
            strokeWidth="2"
          />
          {/* Toe pads */}
          <ellipse
            cx="35"
            cy="40"
            rx="12"
            ry="10"
            fill="#FBCFE8"
            stroke="#E5E7EB"
            strokeWidth="1.5"
          />
          <ellipse
            cx="50"
            cy="35"
            rx="12"
            ry="10"
            fill="#FBCFE8"
            stroke="#E5E7EB"
            strokeWidth="1.5"
          />
          <ellipse
            cx="65"
            cy="40"
            rx="12"
            ry="10"
            fill="#FBCFE8"
            stroke="#E5E7EB"
            strokeWidth="1.5"
          />
          <ellipse
            cx="50"
            cy="50"
            rx="10"
            ry="8"
            fill="#FBCFE8"
            stroke="#E5E7EB"
            strokeWidth="1.5"
          />
        </svg>
      </motion.div>
    </div>
  );
}

