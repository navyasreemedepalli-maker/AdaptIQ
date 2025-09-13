import { PageHeader } from '@/components/page-header';
import DocumentUploader from '@/components/documents/document-uploader';
import DocumentList from '@/components/documents/document-list';
import { mockDocuments } from '@/lib/placeholder-data';

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Documents"
        description="Upload and manage your study materials. AI will process them for you."
      />
      <DocumentUploader />
      <DocumentList documents={mockDocuments} />
    </div>
  );
}
