import { TestQuestion } from '../types';

export const TEST_BANK: TestQuestion[] = Array.from({ length: 50 }, (_, i) => ({
  id: `test-${i + 1}`,
  question: `Ingliz tili testi ${i + 1}: Qaysi biri to'g'ri?`,
  options: ["Option A", "Option B", "Option C", "Option D"],
  correctAnswer: "Option A",
}));
