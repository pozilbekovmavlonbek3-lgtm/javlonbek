import React from "react";
import { Volume2 } from "lucide-react";

export const AlphabetWidget = () => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const speak = (letter: string) => {
    const utterance = new SpeechSynthesisUtterance(letter);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-2 my-6">
      {letters.map((letter) => (
        <button
          key={letter}
          onClick={() => speak(letter)}
          className="bg-white border border-indigo-200 hover:bg-indigo-50 p-3 rounded-xl flex items-center justify-between transition-colors shadow-sm"
        >
          <span className="font-bold text-lg text-indigo-700">{letter}</span>
          <Volume2 size={14} className="text-indigo-400" />
        </button>
      ))}
    </div>
  );
};
