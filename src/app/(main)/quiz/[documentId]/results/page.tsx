import { Suspense } from 'react';
import { PageHeader } from '@/components/page-header';
import QuizResultsClient from '@/components/quiz/quiz-results-client';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

function ResultsSkeleton() {
    return (
        <Card>
            <CardContent className="p-6 space-y-6">
                <div className="flex flex-col items-center gap-2">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <Skeleton className="h-6 w-32" />
                </div>
                <div className="space-y-4">
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
            </CardContent>
        </Card>
    );
}

export default function QuizResultsPage() {

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <PageHeader
        title="Quiz Results"
        description="Check your score and review your answers."
      />
      <div className="mt-6">
        <Suspense fallback={<ResultsSkeleton />}>
            <QuizResultsClient />
        </Suspense>
      </div>
    </div>
  );
}
