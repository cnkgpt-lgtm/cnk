
import React from 'react';
import { DocumentMetadata, User, Role } from '../types';
import Tag from './Tag';

interface DocumentRowProps {
  document: DocumentMetadata;
  onViewDetails: (doc: DocumentMetadata) => void;
  currentUser: User;
}

const DocumentRow: React.FC<DocumentRowProps> = ({ document, onViewDetails, currentUser }) => {
    const canEdit = currentUser.role === Role.Admin || currentUser.role === Role.Editor;
    
    return (
        <tr className="hover:bg-slate-50 transition-colors duration-200">
        <td className="px-6 py-4 whitespace-nowrap">
            <div className="flex flex-col">
                <div className="text-sm font-medium text-slate-900 max-w-sm truncate">{document.judul}</div>
                <div className="text-sm text-slate-500">{document.nomor_dokumen}</div>
                <div className="mt-1 flex flex-wrap gap-1 md:hidden">
                    <Tag text={document.kategori} color="blue" />
                    <Tag text={document.unit} color="green" />
                </div>
            </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
            <Tag text={document.kategori} color="blue" />
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 hidden lg:table-cell">
            {new Date(document.tanggal_dokumen).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
        </td>
        <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
            <Tag text={document.unit} color="green" />
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
            <div className="flex justify-end items-center space-x-2">
                <button 
                    onClick={() => onViewDetails(document)} 
                    className="text-blue-600 hover:text-blue-900 font-semibold"
                >
                    Detail
                </button>
                 {canEdit && (
                    <button 
                        onClick={() => {/* Implement Edit functionality */}}
                        className="text-amber-600 hover:text-amber-900 font-semibold"
                    >
                        Edit
                    </button>
                 )}
            </div>
        </td>
        </tr>
    );
};

export default DocumentRow;
