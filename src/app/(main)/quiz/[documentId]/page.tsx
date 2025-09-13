import { notFound } from 'next/navigation';
import { mockDocuments } from '@/lib/placeholder-data';
import { generateQuizQuestionsAction } from '@/lib/actions';
import { PageHeader } from '@/components/page-header';
import QuizClient from '@/components/quiz/quiz-client';
import { Card, CardContent } from '@/components/ui/card';

export default async function QuizPage({
  params,
}: {
  params: { documentId: string };
}) {
  const document = mockDocuments.find((d) => d.id === params.documentId);

  if (!document) {
    notFound();
  }

  const { questions } = await generateQuizQuestionsAction({
    documentText: document.content,
    numberOfQuestions: 5,
  });

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <PageHeader
        title={`Quiz: ${document.fileName}`}
        description="Test your knowledge on the contents of your document."
      />
      <Card className="mt-6">
        <CardContent className="p-4 sm:p-6">
            <QuizClient documentId={document.id} questions={questions} />
        </CardContent>
      </Card>
    </div>
  );
}
