import { config } from 'dotenv';
config();

import '@/ai/flows/recommend-study-topics.ts';
import '@/ai/flows/summarize-document.ts';
import '@/ai/flows/generate-quiz-questions.ts';