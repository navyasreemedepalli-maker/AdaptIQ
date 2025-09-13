export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  initials: string;
};

export type Document = {
  id: string;
  fileName: string;
  fileType: 'PDF' | 'DOCX' | 'TXT';
  uploadDate: string;
  status: 'processed' | 'pending';
  content: string; // for AI processing
};

export type Question = {
  question: string;
  options: string[];
  correctAnswerIndex: number;
};

export type Quiz = {
  id: string;
  documentId: string;
  questions: Question[];
  createdAt: string;
};

export type QuizResult = {
  id: string;
  quizId: string;
  documentId: string;
  userId: string;
  score: number;
  timeTaken: number; // in seconds
  answers: number[]; // user's selected answer indices
  totalQuestions: number;
  date: string;
};

export type Badge = {
  id: string;
  name: string;
  Icon: React.ElementType;
  description: string;
  color: string;
};

export type LeaderboardEntry = {
  rank: number;
  user: Pick<User, 'name' | 'avatarUrl'>;
  score: number;
  quizzesTaken: number;
};
