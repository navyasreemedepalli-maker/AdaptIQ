import { recommendStudyTopicsAction } from '@/lib/actions';
import { mockQuizResults, mockDocuments } from '@/lib/placeholder-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

export async function RecommendationsCard() {
  const quizPerformanceSummary = `User has taken ${mockQuizResults.length} quizzes. 
  Results: 
  - Quiz on "${mockDocuments.find(d => d.id === 'doc1')?.fileName}": ${mockQuizResults[0].score}/${mockQuizResults[0].totalQuestions} correct.
  - Quiz on "${mockDocuments.find(d => d.id === 'doc2')?.fileName}": ${mockQuizResults[1].score}/${mockQuizResults[1].totalQuestions} correct.
  The user seems to be struggling with Machine Learning concepts.`;
  
  const studyDocumentsContent = mockDocuments
    .filter(d => d.status === 'processed')
    .map(d => `Document "${d.fileName}":\n${d.content}`)
    .join('\n\n');

  const recommendations = await recommendStudyTopicsAction({
    quizPerformance: quizPerformanceSummary,
    studyDocuments: studyDocumentsContent,
  });

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-accent" />
          AI Recommendations
        </CardTitle>
        <CardDescription>
          Personalized tips to guide your next study session.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold text-foreground">Recommended Topics</h3>
          <p className="text-sm text-muted-foreground">
            {recommendations.recommendedTopics}
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Reasoning</h3>
          <p className="text-sm text-muted-foreground">
            {recommendations.reasoning}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
