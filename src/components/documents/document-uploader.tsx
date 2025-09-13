'use client';

import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud } from 'lucide-react';

export default function DocumentUploader() {
  const { toast } = useToast();

  const handleUpload = () => {
    toast({
      title: 'File "Uploaded"',
      description: 'In a real app, this would upload your file to Firebase Storage.',
    });
  };

  return (
    <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-card p-8 text-center">
      <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
      <p className="mt-4 text-sm text-muted-foreground">
        Drag and drop your files here, or click to browse.
      </p>
      <p className="text-xs text-muted-foreground/80">
        Supports PDF, DOCX, and TXT
      </p>
      <Button onClick={handleUpload} className="mt-4">
        Select Files
      </Button>
    </div>
  );
}
