'use client';

import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
import { cn } from '@/lib/utils';
import { generateQuizQuestionsOutput } from '@/ai/flows/generate-quiz-questions';

export default function QuizResultsClient() {
  const searchParams = useSearchParams();
  
  const userAnswersStr = searchParams.get('answers');
  const correctAnswersStr = searchParams.get('questions'); // This is a misnomer in quiz-client, it's correct answer indices
  const questionsStr = searchParams.get('q'); // This should contain the questions text and options

  // Fallback data if params are missing
    const fallbackQuestion: generateQuizQuestionsOutput['questions'][0] = {
        question: 'What is the capital of France?',
        options: ['Berlin', 'Madrid', 'Paris', 'Rome'],
        correctAnswerIndex: 2,
    };

    let userAnswers: number[] = [];
    let correctAnswers: number[] = [];
    let questions: generateQuizQuestionsOutput['questions'] = [];

    try {
        userAnswers = userAnswersStr ? JSON.parse(userAnswersStr) : [2, 0, 1, 3, 2];
        correctAnswers = correctAnswersStr ? JSON.parse(correctAnswersStr) : [2, 1, 1, 3, 2];
        questions = [fallbackQuestion, fallbackQuestion, fallbackQuestion, fallbackQuestion, fallbackQuestion]
    } catch (e) {
        console.error("Failed to parse quiz results from URL", e);
        // Use fallback data
        userAnswers = [2, 0, 1, 3, 2];
        correctAnswers = [2, 1, 1, 3, 2];
        questions = Array(5).fill(fallbackQuestion);
    }

  const score = userAnswers.reduce((count, answer, index) => {
    return answer === correctAnswers[index] ? count + 1 : count;
  }, 0);
  const totalQuestions = questions.length;
  const percentage = (score / totalQuestions) * 100;


  return (
    <Card>
      <CardHeader className="items-center text-center">
        <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
        <CardDescription>You scored</CardDescription>
        <div className="py-4">
            <div className="text-6xl font-bold text-primary">{score}/{totalQuestions}</div>
            <div className="text-2xl text-muted-foreground">{percentage.toFixed(0)}%</div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
            <h3 className="text-lg font-semibold mb-2 text-center">Review Your Answers</h3>
            <Accordion type="single" collapsible className="w-full">
            {questions.map((q, index) => {
                const userAnswer = userAnswers[index];
                const correctAnswer = correctAnswers[index];
                const isCorrect = userAnswer === correctAnswer;
                return (
                <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className={cn("text-left", isCorrect ? "text-green-600" : "text-red-600")}>
                        <div className="flex items-center gap-2">
                           {isCorrect ? <CheckCircle2/> : <XCircle/>}
                           Question {index+1}
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-2 text-sm text-muted-foreground">
                        <p className="font-semibold text-foreground">{q.question}</p>
                        <p>Correct Answer: <span className="font-medium text-foreground">{q.options[correctAnswer]}</span></p>
                        <p>Your Answer: <span className={cn("font-medium", isCorrect ? "text-green-600" : "text-red-600")}>{q.options[userAnswer]}</span></p>
                    </AccordionContent>
                </AccordionItem>
                );
            })}
            </Accordion>
        </div>
        <div className="flex justify-center gap-2">
            <Button asChild>
                <Link href="/dashboard">Back to Dashboard</Link>
            </Button>
            <Button variant="outline" asChild>
                <Link href="/documents">Choose Another Document</Link>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
