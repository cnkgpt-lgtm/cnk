
import React from 'react';
import { DocumentMetadata, User } from '../types';
import DocumentRow from './DocumentRow';
import Spinner from './Spinner';

interface DocumentTableProps {
  documents: DocumentMetadata[];
  isLoading: boolean;
  onViewDetails: (doc: DocumentMetadata) => void;
  currentUser: User;
}

const DocumentTable: React.FC<DocumentTableProps> = ({ documents, isLoading, onViewDetails, currentUser }) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-slate-50 rounded-lg">
        <p className="text-slate-500">Tidak ada dokumen yang ditemukan.</p>
        <p className="text-sm text-slate-400 mt-2">Coba ubah kriteria pencarian Anda atau unggah dokumen baru.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
              Judul / Nomor Dokumen
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">
              Kategori
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider hidden lg:table-cell">
              Tanggal Dokumen
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">
              Unit
            </th>
            <th scope="col" className="relative px-6 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {documents.map((doc) => (
            <DocumentRow 
                key={doc.id} 
                document={doc} 
                onViewDetails={onViewDetails}
                currentUser={currentUser}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DocumentTable;
