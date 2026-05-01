import React, { useState } from "react";
import { motion } from "motion/react";
import { Lock, Play } from "lucide-react";
import Markdown from "react-markdown";
import { cn } from "../lib/utils";
import { Lesson, UserLevel } from "../types";
import { LESSONS } from "../constants";
import { AlphabetWidget } from "./AlphabetWidget";

export const CourseSection = ({ userLevel, onComplete, onWatchVideo }: { userLevel: UserLevel, onComplete: (lessonId: string, score: number) => void, onWatchVideo: (url: string) => void }) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Ingliz tili: 0 dan Pro</h2>
        <div className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-semibold">
          Sizning darajangiz: {userLevel}
        </div>
      </div>

      {!selectedLesson ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {LESSONS.map((lesson) => {
            const levels: UserLevel[] = ["Junior", "Senior", "Master"];
            const isLocked = levels.indexOf(lesson.level) > levels.indexOf(userLevel);
            return (
              <motion.div
                key={lesson.id}
                whileHover={!isLocked ? { scale: 1.02 } : {}}
                className={cn(
                  "p-6 rounded-2xl border-2 transition-all cursor-pointer relative overflow-hidden",
                  isLocked 
                    ? "bg-slate-50 border-slate-200 opacity-75 grayscale" 
                    : "bg-white border-indigo-100 hover:border-indigo-300 shadow-sm"
                )}
                onClick={() => !isLocked && setSelectedLesson(lesson)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    isLocked ? "bg-slate-200" : "bg-indigo-100 text-indigo-600"
                  )}>
                    {isLocked ? <Lock size={20} /> : <span className="font-bold">{lesson.order}</span>}
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{lesson.level}</span>
                </div>
                <h3 className="font-bold text-lg mb-2 text-slate-800">{lesson.title}</h3>
                <p className="text-sm text-slate-500 line-clamp-2">
                  {lesson.content.replace(/[#*]/g, "").slice(0, 100)}...
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">{lesson.vocabulary.length} lug'atlar</span>
                  {lesson.videoUrl && !isLocked && (
                    <div className="flex items-center gap-1 text-indigo-600 text-xs font-bold">
                      <Play size={12} /> Video bor
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm"
        >
          <div className="flex justify-between items-center mb-6">
            <button 
              onClick={() => setSelectedLesson(null)}
              className="text-sm font-medium text-indigo-600 hover:underline flex items-center gap-1"
            >
              ← Orqaga qaytish
            </button>
            {selectedLesson.videoUrl && (
              <button 
                onClick={() => onWatchVideo(selectedLesson.videoUrl!)}
                className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-indigo-100 transition-colors"
              >
                <Play size={16} /> Video darsni ko'rish
              </button>
            )}
          </div>
          <div className="prose prose-indigo max-w-none mb-8">
            <Markdown>{selectedLesson.content}</Markdown>
            {selectedLesson.id === '1' && <AlphabetWidget />}
          </div>
          
          <div className="border-t pt-8">
            <h4 className="font-bold text-lg mb-4">Dars lug'atlari:</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {selectedLesson.vocabulary.map((v, i) => (
                <div key={i} className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="font-bold text-indigo-600">{v.word}</div>
                  <div className="text-sm text-slate-500">{v.translation}</div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => {
              const score = Math.floor(Math.random() * 21) + 80;
              onComplete(selectedLesson.id, score);
              setSelectedLesson(null);
            }}
            className="mt-8 w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            Darsni yakunlash va Test topshirish
          </button>
        </motion.div>
      )}
    </div>
  );
};
