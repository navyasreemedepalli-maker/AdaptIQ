'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Question } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface QuizClientProps {
  documentId: string;
  questions: Question[];
}

export default function QuizClient({ documentId, questions }: QuizClientProps) {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleNext = () => {
    if (selectedOption === null) return;
    
    const newAnswers = [...userAnswers, selectedOption];
    setUserAnswers(newAnswers);
    setSelectedOption(null);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Submit and go to results
      const resultsQuery = new URLSearchParams({
        answers: JSON.stringify(newAnswers),
        questions: JSON.stringify(questions.map(q => q.correctAnswerIndex))
      }).toString();
      router.push(`/quiz/${documentId}/results?${resultsQuery}`);
    }
  };

  return (
    <div className="space-y-6">
        <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {questions.length}</p>
            <Progress value={progress} />
        </div>
      
        <Card>
            <CardHeader>
                <CardTitle className="text-xl font-medium leading-relaxed">{currentQuestion.question}</CardTitle>
            </CardHeader>
        </Card>

        <RadioGroup
            value={selectedOption?.toString()}
            onValueChange={(value) => setSelectedOption(Number(value))}
            className="space-y-4"
        >
            {currentQuestion.options.map((option, index) => (
            <Label
                key={index}
                htmlFor={`option-${index}`}
                className={`flex items-center gap-4 rounded-lg border p-4 cursor-pointer transition-colors hover:bg-accent/50 ${selectedOption === index ? 'bg-accent border-primary' : 'bg-card'}`}
            >
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <span className="text-base">{option}</span>
            </Label>
            ))}
        </RadioGroup>

        <div className="flex justify-end">
            <Button onClick={handleNext} disabled={selectedOption === null}>
            {currentQuestionIndex < questions.length - 1 ? 'Next' : 'Submit'}
            </Button>
        </div>
    </div>
  );
}
