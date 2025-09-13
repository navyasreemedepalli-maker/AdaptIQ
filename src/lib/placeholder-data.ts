import type { User, Document, QuizResult, Badge, LeaderboardEntry } from '@/lib/types';
import { Bot, BrainCircuit, Calendar, FileText, Target, Zap } from 'lucide-react';

export const mockUser: User = {
  id: 'user1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: '/avatars/01.png',
  initials: 'AD',
};

export const mockDocuments: Document[] = [
  {
    id: 'doc1',
    fileName: 'Quantum_Physics_Basics.pdf',
    fileType: 'PDF',
    uploadDate: '2024-07-28',
    status: 'processed',
    content: 'Quantum physics is the study of matter and energy at the most fundamental level. Key concepts include wave-particle duality, quantization of energy, and the uncertainty principle. Erwin Schrödinger and Werner Heisenberg were pioneers in this field.',
  },
  {
    id: 'doc2',
    fileName: 'Machine_Learning_Intro.docx',
    fileType: 'DOCX',
    uploadDate: '2024-07-27',
    status: 'processed',
    content: 'Machine learning, a subset of AI, involves algorithms that learn from data. Supervised learning uses labeled data, while unsupervised learning finds patterns in unlabeled data. Reinforcement learning is about agents taking actions in an environment to maximize rewards.',
  },
  {
    id: 'doc3',
    fileName: 'History_of_Rome.txt',
    fileType: 'TXT',
    uploadDate: '2024-07-25',
    status: 'pending',
    content: 'The history of Rome spans from its founding in 753 BC to the fall of the Western Roman Empire in 476 AD. The Roman Republic was established in 509 BC. Julius Caesar, Augustus, and Constantine are among its most famous figures.',
  },
];

export const mockQuizResults: QuizResult[] = [
    {
        id: 'result1',
        quizId: 'quiz1',
        documentId: 'doc1',
        userId: 'user1',
        score: 4,
        totalQuestions: 5,
        timeTaken: 300,
        answers: [0, 1, 2, 0, 3],
        date: '2024-07-29',
    },
    {
        id: 'result2',
        quizId: 'quiz2',
        documentId: 'doc2',
        userId: 'user1',
        score: 3,
        totalQuestions: 5,
        timeTaken: 250,
        answers: [1, 0, 0, 1, 2],
        date: '2024-07-28',
    }
];

export const mockTopicPerformance = [
  { topic: "Quantum Mechanics", accuracy: 80 },
  { topic: "Supervised Learning", accuracy: 60 },
  { topic: "Roman History", accuracy: 95 },
  { topic: "Reinforcement Learning", accuracy: 75 },
  { topic: "Uncertainty Principle", accuracy: 85 },
];


export const mockBadges: Badge[] = [
  { id: 'badge1', name: 'Quick Learner', Icon: Zap, description: 'Complete a quiz in under 5 minutes.', color: 'text-yellow-400' },
  { id: 'badge2', name: 'Topic Master', Icon: BrainCircuit, description: 'Score 100% on a quiz.', color: 'text-green-400' },
  { id: 'badge3', name: 'Consistent', Icon: Calendar, description: 'Study for 7 days in a row.', color: 'text-blue-400' },
  { id: 'badge4', name: 'Perfect Score', Icon: Target, description: 'Get all questions right.', color: 'text-red-400' },
  { id: 'badge5', name: 'Doc Explorer', Icon: FileText, description: 'Upload 5 documents.', color: 'text-indigo-400' },
  { id: 'badge6', name: 'AI Challenger', Icon: Bot, description: 'Take 10 AI-generated quizzes.', color: 'text-purple-400' },
];

export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, user: { name: 'Jordan Lee', avatarUrl: '/avatars/02.png' }, score: 9850, quizzesTaken: 25 },
  { rank: 2, user: { name: 'Alex Doe', avatarUrl: '/avatars/01.png' }, score: 9200, quizzesTaken: 22 },
  { rank: 3, user: { name: 'Sam Taylor', avatarUrl: '/avatars/03.png' }, score: 8900, quizzesTaken: 20 },
  { rank: 4, user: { name: 'Casey Smith', avatarUrl: '/avatars/04.png' }, score: 8500, quizzesTaken: 18 },
  { rank: 5, user: { name: 'Morgan Brown', avatarUrl: '/avatars/05.png' }, score: 8100, quizzesTaken: 19 },
];
