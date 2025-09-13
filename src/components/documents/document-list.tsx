import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Document } from '@/lib/types';
import Link from 'next/link';
import { Button } from '../ui/button';
import { FileText, MoreVertical } from 'lucide-react';

interface DocumentListProps {
  documents: Document[];
}

export default function DocumentList({ documents }: DocumentListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Uploaded Documents</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>File Name</TableHead>
              <TableHead className="hidden sm:table-cell">Type</TableHead>
              <TableHead className="hidden md:table-cell">Uploaded</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {documents.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground"/>
                    <Link href={`/documents/${doc.id}`} className="font-medium hover:underline">
                        {doc.fileName}
                    </Link>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">{doc.fileType}</TableCell>
                <TableCell className="hidden md:table-cell">{doc.uploadDate}</TableCell>
                <TableCell>
                  <Badge variant={doc.status === 'processed' ? 'default' : 'secondary'} className={doc.status === 'processed' ? 'bg-green-600/20 text-green-700 border-green-600/20' : ''}>
                    {doc.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                   <Button asChild variant="ghost" size="sm">
                     <Link href={`/documents/${doc.id}`}>View</Link>
                   </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
