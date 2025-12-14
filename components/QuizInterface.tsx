"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { Question } from "@/app/page";
import CatPawDecoration from "./CatPawDecoration";

interface QuizInterfaceProps {
  questions: Question[];
  currentQuestionIndex: number;
  selectedAnswer: number;
  onAnswerSelect: (answerIndex: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  onSubmit: () => void;
  totalQuestions: number;
}

export default function QuizInterface({
  questions,
  currentQuestionIndex,
  selectedAnswer,
  onAnswerSelect,
  onNext,
  onPrevious,
  onSubmit,
  totalQuestions,
}: QuizInterfaceProps) {
  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Arrow keys for navigation
      if (e.key === "ArrowLeft" && currentQuestionIndex > 0) {
        onPrevious();
      } else if (e.key === "ArrowRight" && selectedAnswer !== -1) {
        if (isLastQuestion) {
          onSubmit();
        } else {
          onNext();
        }
      }
      // Number keys for answer selection
      if (e.key >= "1" && e.key <= "3") {
        const answerIndex = parseInt(e.key) - 1;
        if (answerIndex < currentQuestion.options.length) {
          onAnswerSelect(answerIndex);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestionIndex, selectedAnswer, isLastQuestion]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-100 via-blue-50 to-purple-100">
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-2xl bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8 md:p-12"
        role="main"
        aria-label="Quiz interface"
      >
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-5xl font-serif text-center mb-4 text-teal-800"
          id="quiz-title"
        >
          Test Your Knowledge
        </motion.h1>

        {/* Instructions */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-gray-500 text-sm md:text-base mb-6"
        >
          Answer all questions to see your results
        </motion.p>

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center gap-2 mb-8"
          role="progressbar"
          aria-valuenow={currentQuestionIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-label={`Question ${currentQuestionIndex + 1} of ${totalQuestions}`}
        >
          {Array.from({ length: totalQuestions }).map((_, index) => (
            <div
              key={index}
              className={`h-1 w-12 rounded-full transition-all duration-300 ${
                index <= currentQuestionIndex
                  ? "bg-gray-800"
                  : "bg-gray-300"
              }`}
            />
          ))}
        </motion.div>

        {/* Question */}
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
          role="region"
          aria-labelledby="question-text"
        >
          <div className="bg-blue-100 rounded-2xl p-6 md:p-8 mb-6">
            <h2
              id="question-text"
              className="text-xl md:text-2xl font-medium text-center text-gray-800"
            >
              {currentQuestion.id}. {currentQuestion.question}
            </h2>
          </div>

          {/* Answer Options */}
          <div
            className="space-y-4"
            role="radiogroup"
            aria-labelledby="question-text"
          >
            {currentQuestion.options.map((option, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onAnswerSelect(index)}
                className={`w-full rounded-xl p-4 md:p-5 text-center text-base md:text-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  selectedAnswer === index
                    ? "bg-blue-200 text-gray-800 shadow-md"
                    : "bg-white text-gray-700 hover:bg-blue-50 shadow-sm"
                }`}
                role="radio"
                aria-checked={selectedAnswer === index}
                aria-label={`Option ${index + 1}: ${option}`}
                tabIndex={0}
              >
                {option}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Navigation Buttons */}
        <div className="flex justify-end gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onPrevious}
            disabled={currentQuestionIndex === 0}
            className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              currentQuestionIndex === 0
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
            aria-label="Previous question"
          >
            ←
          </motion.button>
          {isLastQuestion ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSubmit}
              disabled={selectedAnswer === -1}
              className={`px-6 py-2 rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                selectedAnswer === -1
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-blue-200 text-gray-800 hover:bg-blue-300"
              }`}
              aria-label="Submit quiz"
            >
              Submit
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onNext}
              disabled={selectedAnswer === -1}
              className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                selectedAnswer === -1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
              aria-label="Next question"
            >
              →
            </motion.button>
          )}
        </div>

        {/* Cat Paw Decoration */}
        <CatPawDecoration />
      </motion.main>
    </div>
  );
}

