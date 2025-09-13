'use server';

/**
 * @fileOverview A study topic recommendation AI agent.
 *
 * - recommendStudyTopics - A function that recommends study topics based on quiz performance.
 * - RecommendStudyTopicsInput - The input type for the recommendStudyTopics function.
 * - RecommendStudyTopicsOutput - The return type for the recommendStudyTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendStudyTopicsInputSchema = z.object({
  quizPerformance: z
    .string()
    .describe(
      'A summary of the user\'s quiz performance, including topics missed and overall accuracy.'
    ),
  studyDocuments: z
    .string()
    .describe(
      'The content of the user\'s study documents, to identify relevant topics.'
    ),
});
export type RecommendStudyTopicsInput = z.infer<typeof RecommendStudyTopicsInputSchema>;

const RecommendStudyTopicsOutputSchema = z.object({
  recommendedTopics: z
    .string()
    .describe(
      'A list of topics recommended for the user to study, based on their quiz performance and study documents.'
    ),
  reasoning: z
    .string()
    .describe(
      'The AI\'s reasoning for recommending these topics, explaining how they relate to the user\'s quiz performance and study documents.'
    ),
});
export type RecommendStudyTopicsOutput = z.infer<typeof RecommendStudyTopicsOutputSchema>;

export async function recommendStudyTopics(input: RecommendStudyTopicsInput): Promise<RecommendStudyTopicsOutput> {
  return recommendStudyTopicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendStudyTopicsPrompt',
  input: {schema: RecommendStudyTopicsInputSchema},
  output: {schema: RecommendStudyTopicsOutputSchema},
  prompt: `You are an AI study assistant that analyzes a user\'s quiz performance and study documents to recommend topics for them to study.

  Consider the user\'s quiz performance and identify areas where they are struggling. Then, review the user\'s study documents to find relevant topics that can help them improve.

  Recommend specific topics for the user to study, and explain your reasoning for recommending these topics.

  Quiz Performance: {{{quizPerformance}}}
  Study Documents: {{{studyDocuments}}}
  `,
});

const recommendStudyTopicsFlow = ai.defineFlow(
  {
    name: 'recommendStudyTopicsFlow',
    inputSchema: RecommendStudyTopicsInputSchema,
    outputSchema: RecommendStudyTopicsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
