import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { TEST_BANK } from "../data/tests";
import { TestQuestion } from "../types";
import { CheckCircle2, XCircle } from "lucide-react";

export const TestSection = () => {
  const [shuffledQuestions, setShuffledQuestions] = useState<TestQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  useEffect(() => {
    const shuffled = [...TEST_BANK].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
  }, []);

  const question = shuffledQuestions[currentQuestionIndex];

  const handleOptionSelect = (option: string) => {
    if (selectedOption || !question) return;
    
    setSelectedOption(option);
    if (option === question.correctAnswer) {
      setScore(prev => prev + 1);
      setFeedback("correct");
    } else {
      setFeedback("wrong");
    }

    setTimeout(() => {
      if (currentQuestionIndex < shuffledQuestions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedOption(null);
        setFeedback(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  if (!shuffledQuestions.length) return null;

  if (showResult) {
    return (
      <div className="bg-white p-10 rounded-3xl text-center border border-slate-100 shadow-sm">
        <h2 className="text-3xl font-black mb-4">Test yakunlandi!</h2>
        <p className="text-6xl font-black text-indigo-600 mb-6 font-mono">{score} / {shuffledQuestions.length}</p>
        <button className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold" onClick={() => window.location.reload()}>Qayta topshirish</button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Test Banki ({currentQuestionIndex + 1}/{shuffledQuestions.length})</h2>
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <h3 className="text-xl font-bold mb-6">{question.question}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {question.options.map((option) => (
            <button
              key={option}
              onClick={() => handleOptionSelect(option)}
              disabled={!!selectedOption}
              className={cn(
                "p-4 rounded-xl border-2 font-bold transition-all",
                selectedOption === option 
                    ? (feedback === "correct" ? "bg-green-100 border-green-500 text-green-700" : "bg-red-100 border-red-500 text-red-700")
                    : "bg-slate-50 border-slate-100 hover:border-indigo-300"
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// Helper for class merging
function cn(...classes: string[]) {
    return classes.filter(Boolean).join(" ");
}
