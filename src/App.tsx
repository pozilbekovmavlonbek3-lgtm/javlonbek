import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, Tv, MessageSquare, Gamepad2, LayoutDashboard, Globe, Menu, X, Search, MoreVertical, Paperclip, Send, Users, Trophy, TrendingUp, CheckCircle, BookA 
} from "lucide-react";
import { io, Socket } from "socket.io-client";
import { cn } from "./lib/utils";
import { UserLevel, User } from "./types";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { CourseSection } from "./components/CourseSection";
import { EduTubeSection } from "./components/EduTubeSection";
import { MessengerSection } from "./components/MessengerSection";
import { GamesSection } from "./components/GamesSection";
import { AdminSection } from "./components/AdminSection";
import { TestSection } from "./components/TestSection";
import { DictionarySection } from "./components/DictionarySection";

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200",
      active ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "text-slate-600 hover:bg-slate-100"
    )}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </button>
);

// --- Sections end ---

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState("course");
  const [user, setUser] = useState<User | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [videoUrl, setVideoUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);
    
    // Load user from localStorage if exists
    const savedUser = localStorage.getItem("pro_english_user");
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      evaluateWeeklyPerformance(parsedUser);
    }

    return () => {
      newSocket.close();
    };
  }, []);

  const evaluateWeeklyPerformance = (currentUser: User) => {
    const now = new Date();
    const lastEval = currentUser.lastEvaluationDate ? new Date(currentUser.lastEvaluationDate) : null;
    
    // Check if a week has passed (7 days = 604800000 ms)
    // For demo purposes, we'll check if at least 1 minute has passed or if they have 5+ test scores
    const shouldEvaluate = !lastEval || (now.getTime() - lastEval.getTime() > 60000) || currentUser.testScores.length >= 5;

    if (shouldEvaluate && currentUser.testScores.length > 0) {
      const avgScore = currentUser.testScores.reduce((acc, s) => acc + s.score, 0) / currentUser.testScores.length;
      let newLevel = currentUser.level;

      if (avgScore > 90) {
        if (currentUser.level === "Junior") newLevel = "Senior";
        else if (currentUser.level === "Senior") newLevel = "Master";
      } else if (avgScore < 60) {
        if (currentUser.level === "Master") newLevel = "Senior";
        else if (currentUser.level === "Senior") newLevel = "Junior";
      }

      if (newLevel !== currentUser.level) {
        const updatedUser = {
          ...currentUser,
          level: newLevel,
          lastEvaluationDate: now.toISOString(),
          testScores: [] // Reset scores for next period
        };
        setUser(updatedUser);
        localStorage.setItem("pro_english_user", JSON.stringify(updatedUser));
        alert(`Sizning haftalik natijangiz tahlil qilindi! Yangi darajangiz: ${newLevel}`);
      }
    }
  };

  const handleLevelSelect = (level: UserLevel) => {
    const newUser: User = {
      id: "user_" + Date.now(),
      name: "Foydalanuvchi",
      points: 0,
      level: level,
      testScores: [],
      lastEvaluationDate: new Date().toISOString()
    };
    setUser(newUser);
    localStorage.setItem("pro_english_user", JSON.stringify(newUser));
  };

  const handleLessonComplete = (lessonId: string, score: number) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      points: user.points + 100,
      testScores: [...user.testScores, { date: new Date().toISOString(), score }]
    };
    
    setUser(updatedUser);
    localStorage.setItem("pro_english_user", JSON.stringify(updatedUser));
    evaluateWeeklyPerformance(updatedUser);
  };

  if (!user) {
    return <WelcomeScreen onSelect={handleLevelSelect} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside 
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="w-72 bg-white border-r border-slate-200 flex flex-col fixed inset-y-0 z-50 lg:relative"
          >
            <div className="p-8">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                  <Globe size={24} />
                </div>
                <h1 className="text-xl font-black tracking-tighter text-indigo-600">PRO ENGLISH</h1>
              </div>

              <div className="mb-8 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Daraja</div>
                <div className="font-black text-indigo-700 text-lg">{user.level}</div>
                <div className="mt-2 h-1.5 w-full bg-indigo-200 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600" style={{ width: user.level === "Junior" ? "33%" : user.level === "Senior" ? "66%" : "100%" }} />
                </div>
              </div>

              <nav className="space-y-2">
                <SidebarItem 
                  icon={BookOpen} 
                  label="Kurslar" 
                  active={activeTab === "course"} 
                  onClick={() => setActiveTab("course")} 
                />
                <SidebarItem 
                  icon={Tv} 
                  label="Edu-Tube" 
                  active={activeTab === "video"} 
                  onClick={() => setActiveTab("video")} 
                />
                <SidebarItem 
                  icon={MessageSquare} 
                  label="Messenger" 
                  active={activeTab === "chat"} 
                  onClick={() => setActiveTab("chat")} 
                />
                <SidebarItem 
                  icon={Gamepad2} 
                  label="O'yinlar" 
                  active={activeTab === "games"} 
                  onClick={() => setActiveTab("games")} 
                />
                <SidebarItem 
                  icon={LayoutDashboard} 
                  label="Admin Panel" 
                  active={activeTab === "admin"} 
                  onClick={() => setActiveTab("admin")} 
                />
                <SidebarItem 
                  icon={CheckCircle} 
                  label="Testlar" 
                  active={activeTab === "tests"} 
                  onClick={() => setActiveTab("tests")} 
                />
                <SidebarItem 
                  icon={BookA} 
                  label="Lug'at" 
                  active={activeTab === "dictionary"} 
                  onClick={() => setActiveTab("dictionary")} 
                />
              </nav>
            </div>

            <div className="mt-auto p-8 border-t border-slate-100">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                  U
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-sm truncate">Foydalanuvchi_123</p>
                  <p className="text-xs text-slate-400">Premium A'zo</p>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-slate-100 rounded-lg lg:hidden"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-bold border border-amber-100">
              <Trophy size={14} /> 1,240 pts
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200" />
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "course" && (
                <CourseSection 
                  userLevel={user.level} 
                  onComplete={handleLessonComplete} 
                  onWatchVideo={(url) => {
                    setVideoUrl(url);
                    setActiveTab("video");
                  }} 
                />
              )}
              {activeTab === "video" && <EduTubeSection initialUrl={videoUrl} />}
              {activeTab === "chat" && <MessengerSection socket={socket} userName="Foydalanuvchi_123" />}
              {activeTab === "games" && <GamesSection socket={socket} />}
              {activeTab === "admin" && <AdminSection />}
              {activeTab === "tests" && <TestSection />}
              {activeTab === "dictionary" && <DictionarySection />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
