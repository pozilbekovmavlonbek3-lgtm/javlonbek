import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Globe, BookOpen, Tv, MessageSquare, Gamepad2, LayoutDashboard, Lock } from "lucide-react";
import { UserLevel } from "../types";

export const WelcomeScreen = ({ onSelect }: { onSelect: (level: UserLevel) => void }) => {
  return (
    <div className="fixed inset-0 bg-indigo-600 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[40px] p-10 max-w-2xl w-full shadow-2xl text-center"
      >
        <div className="w-20 h-20 bg-indigo-100 rounded-3xl flex items-center justify-center text-indigo-600 mx-auto mb-8">
          <Globe size={40} />
        </div>
        <h1 className="text-4xl font-black text-slate-800 mb-4 tracking-tight">Xush kelibsiz!</h1>
        <p className="text-slate-500 mb-10 text-lg">
          Ingliz tilini o'rganishni boshlashdan oldin, hozirgi darajangizni tanlang. 
          Tizim sizning faolligingizga qarab darajangizni avtomatik moslashtiradi.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(["Junior", "Senior", "Master"] as UserLevel[]).map((level) => (
            <button
              key={level}
              onClick={() => onSelect(level)}
              className="group p-6 rounded-3xl border-2 border-slate-100 hover:border-indigo-600 hover:bg-indigo-50 transition-all text-left"
            >
              <div className="font-black text-xl text-slate-800 group-hover:text-indigo-600 mb-1">{level}</div>
              <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                {level === "Junior" ? "Boshlovchi" : level === "Senior" ? "O'rta" : "Yuqori"}
              </div>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
