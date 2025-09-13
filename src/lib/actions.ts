
'use server';

import {
  generateQuizQuestions as generateQuizQuestionsFlow,
  GenerateQuizQuestionsInput,
} from '@/ai/flows/generate-quiz-questions';
import {
  recommendStudyTopics as recommendStudyTopicsFlow,
  RecommendStudyTopicsInput,
} from '@/ai/flows/recommend-study-topics';
import {
  summarizeDocument as summarizeDocumentFlow,
  SummarizeDocumentInput,
} from '@/ai/flows/summarize-document';

export async function summarizeDocumentAction(input: SummarizeDocumentInput) {
  return await summarizeDocumentFlow(input);
}

export async function generateQuizQuestionsAction(
  input: GenerateQuizQuestionsInput
) {
  return await generateQuizQuestionsFlow(input);
}

export async function recommendStudyTopicsAction(
  input: RecommendStudyTopicsInput
) {
  return await recommendStudyTopicsFlow(input);
}
