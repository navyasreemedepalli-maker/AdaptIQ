import { notFound } from 'next/navigation';
import { mockDocuments } from '@/lib/placeholder-data';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { summarizeDocumentAction } from '@/lib/actions';
import { FileText, Bot } from 'lucide-react';

async function SummaryCard({ documentContent }: { documentContent: string }) {
    const { summary } = await summarizeDocumentAction({ documentText: documentContent });
  
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Bot className="h-5 w-5 text-primary"/> AI-Generated Summary</CardTitle>
          <CardDescription>A concise overview of your document.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-foreground/80 leading-relaxed">{summary}</p>
        </CardContent>
      </Card>
    );
  }

export default function DocumentDetailPage({ params }: { params: { id: string } }) {
  const document = mockDocuments.find((d) => d.id === params.id);

  if (!document) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <PageHeader title={document.fileName} description={`Uploaded on ${document.uploadDate}`} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            {document.status === 'processed' ? (
                <SummaryCard documentContent={document.content} />
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>Processing...</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>This document is still being processed by our AI. Please check back later.</p>
                    </CardContent>
                </Card>
            )}
        </div>
        <div className="lg:col-span-1 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Actions</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                     <Button asChild disabled={document.status !== 'processed'}>
                        <Link href={`/quiz/${document.id}`}>Generate Quiz</Link>
                     </Button>
                     <Button variant="outline">View Original Document</Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
