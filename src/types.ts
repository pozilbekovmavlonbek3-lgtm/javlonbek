export interface Vocabulary {
  word: string;
  translation: string;
}

export interface TestQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

export type UserLevel = "Junior" | "Senior" | "Master";

export interface User {
  id: string;
  name: string;
  points: number;
  level: UserLevel;
  avatar?: string;
  testScores: { date: string; score: number }[];
  lastEvaluationDate?: string;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  level: UserLevel;
  order: number;
  vocabulary: { word: string; translation: string }[];
  videoUrl?: string;
}

export interface Chat {
  id: string;
  name: string;
  type: "group" | "private";
  lastMessage?: string;
  avatar?: string;
  recipientId?: string;
}

export interface Video {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  vocabulary: { word: string; translation: string }[];
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  room: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  url: string;
  thumbnail: string;
  lyrics: string;
}

export interface Battle {
  id: string;
  players: string[];
  words: string[];
  scores: Record<string, number>;
  status: "waiting" | "active" | "finished";
}
