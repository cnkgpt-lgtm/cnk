
import React from 'react';
import { DocumentMetadata, DocumentVersion, User, Role } from '../types';
import Spinner from './Spinner';
import Tag from './Tag';

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: DocumentMetadata;
  versions: DocumentVersion[];
  isLoading: boolean;
  currentUser: User;
}

const DetailModal: React.FC<DetailModalProps> = ({ isOpen, onClose, document, versions, isLoading, currentUser }) => {
  if (!isOpen) return null;
  const canUploadRevision = currentUser.role === Role.Admin || currentUser.role === Role.Editor;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800 truncate pr-4">{document.judul}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">&times;</button>
        </div>

        <div className="flex-grow overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Main Info */}
            <div className="md:col-span-2 space-y-4">
              <DetailItem label="Nomor Dokumen" value={document.nomor_dokumen} />
              <div className="grid grid-cols-2 gap-4">
                <DetailItem label="Kategori" value={<Tag text={document.kategori} color="blue" />} />
                <DetailItem label="Unit" value={<Tag text={document.unit} color="green" />} />
                <DetailItem label="Tanggal Dokumen" value={new Date(document.tanggal_dokumen).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })} />
                <DetailItem label="Tanggal Unggah" value={new Date(document.tanggal_unggah).toLocaleString('id-ID')} />
                 <DetailItem label="Tingkat Kerahasiaan" value={<Tag text={document.tingkat_kerahasiaan} color={document.tingkat_kerahasiaan === 'Rahasia' ? 'red' : 'yellow'} />} />
                 <DetailItem label="Versi" value={document.versi.toString()} />
              </div>
              <DetailItem label="Penandatangan" value={document.penandatangan} />
              <DetailItem label="Pemeriksa" value={document.pemeriksa} />
              <DetailItem label="Tags" value={document.tag.map(t => <Tag key={t} text={t} color="gray" />)} />
              <DetailItem label="Catatan" value={document.catatan || '-'} isBlock={true} />
              {document.ocr_text && <DetailItem label="Teks dari OCR" value={<pre className="whitespace-pre-wrap font-sans text-sm bg-slate-100 p-3 rounded-md max-h-40 overflow-y-auto">{document.ocr_text}</pre>} isBlock={true} />}
            </div>

            {/* Version History & Actions */}
            <div className="md:col-span-1 space-y-6">
                 <div className="space-y-2">
                    <a href={document.drive_file_url} target="_blank" rel="noopener noreferrer" className="w-full text-center block bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition shadow">
                      Buka di Drive
                    </a>
                    {canUploadRevision && <button className="w-full text-center block bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-slate-700 transition shadow">Unggah Revisi</button>}
                 </div>

                 <div>
                    <h3 className="font-semibold text-slate-700 mb-2">Riwayat Versi</h3>
                    {isLoading ? <Spinner /> : (
                        <ul className="space-y-3">
                            {versions.length > 0 ? versions.map(v => (
                               <li key={v.version} className="text-sm border-l-2 pl-3 border-slate-200">
                                   <p className="font-medium text-slate-800">Versi {v.version}</p>
                                   <p className="text-slate-500">oleh {v.editorEmail}</p>
                                   <p className="text-slate-500">{new Date(v.timestamp).toLocaleString('id-ID')}</p>
                               </li>
                            )) : <p className="text-sm text-slate-500">Tidak ada riwayat versi.</p>}
                        </ul>
                    )}
                 </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t flex justify-end">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-white border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 transition">Tutup</button>
        </div>
      </div>
    </div>
  );
};

interface DetailItemProps {
  label: string;
  value: React.ReactNode;
  isBlock?: boolean;
}

const DetailItem: React.FC<DetailItemProps> = ({ label, value, isBlock = false }) => (
  <div>
    <p className="text-sm font-medium text-slate-500">{label}</p>
    <div className={`text-slate-800 ${isBlock ? 'mt-1' : 'flex flex-wrap gap-1 items-center'}`}>
      {value}
    </div>
  </div>
);

export default DetailModal;
