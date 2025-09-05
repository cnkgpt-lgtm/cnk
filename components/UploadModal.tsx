
import React, { useState, FormEvent, useRef } from 'react';
import { extractTextFromImage } from '../services/geminiService';
import { CATEGORIES, UNITS, CONFIDENTIALITY_LEVELS } from '../constants';
import Spinner from './Spinner';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (formData: FormData, ocrText?: string) => void;
}

const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onUpload }) => {
  const [isOcrLoading, setIsOcrLoading] = useState(false);
  const [ocrError, setOcrError] = useState<string | null>(null);
  const [ocrText, setOcrText] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onUpload(formData, ocrText);
  };

  const handleOcr = async () => {
    if (fileInputRef.current?.files && fileInputRef.current.files.length > 0) {
      const file = fileInputRef.current.files[0];
      if (!file.type.startsWith('image/')) {
        setOcrError("Fitur AI OCR hanya mendukung file gambar (PNG, JPG, dll).");
        return;
      }
      setIsOcrLoading(true);
      setOcrError(null);
      setOcrText('');
      try {
        const text = await extractTextFromImage(file);
        setOcrText(text);
      } catch (error) {
        setOcrError(error instanceof Error ? error.message : "Terjadi kesalahan saat OCR.");
      } finally {
        setIsOcrLoading(false);
      }
    } else {
        setOcrError("Pilih file gambar terlebih dahulu.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-slate-800">Unggah Dokumen Baru</h2>
        </div>
        <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto">
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div>
              <label htmlFor="judul" className="block text-sm font-medium text-slate-700">Judul Dokumen <span className="text-red-500">*</span></label>
              <input type="text" name="judul" id="judul" required className="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label htmlFor="nomor_dokumen" className="block text-sm font-medium text-slate-700">Nomor Dokumen</label>
              <input type="text" name="nomor_dokumen" id="nomor_dokumen" className="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label htmlFor="kategori" className="block text-sm font-medium text-slate-700">Kategori <span className="text-red-500">*</span></label>
              <select name="kategori" id="kategori" required className="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="unit" className="block text-sm font-medium text-slate-700">Unit <span className="text-red-500">*</span></label>
              <select name="unit" id="unit" required className="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
             <div>
              <label htmlFor="tanggal_dokumen" className="block text-sm font-medium text-slate-700">Tanggal Dokumen <span className="text-red-500">*</span></label>
              <input type="date" name="tanggal_dokumen" id="tanggal_dokumen" required className="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
            </div>
             <div>
              <label htmlFor="tingkat_kerahasiaan" className="block text-sm font-medium text-slate-700">Tingkat Kerahasiaan</label>
              <select name="tingkat_kerahasiaan" id="tingkat_kerahasiaan" className="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                {CONFIDENTIALITY_LEVELS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            {/* Right Column */}
            <div>
              <label htmlFor="penandatangan" className="block text-sm font-medium text-slate-700">Penandatangan</label>
              <input type="text" name="penandatangan" id="penandatangan" className="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label htmlFor="pemeriksa" className="block text-sm font-medium text-slate-700">Pemeriksa / Approver</label>
              <input type="text" name="pemeriksa" id="pemeriksa" className="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
            </div>
             <div>
              <label htmlFor="masa_retensi" className="block text-sm font-medium text-slate-700">Masa Retensi (tahun)</label>
              <input type="number" name="masa_retensi" id="masa_retensi" defaultValue="5" className="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label htmlFor="tag" className="block text-sm font-medium text-slate-700">Tag (pisahkan dengan koma)</label>
              <input type="text" name="tag" id="tag" className="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" placeholder="akademik, sk, 2024" />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="catatan" className="block text-sm font-medium text-slate-700">Catatan</label>
              <textarea name="catatan" id="catatan" rows={2} className="mt-1 block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"></textarea>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="file" className="block text-sm font-medium text-slate-700">File Dokumen <span className="text-red-500">*</span></label>
              <div className="mt-1 flex items-center space-x-4">
                  <input type="file" name="file" id="file" ref={fileInputRef} required className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                  <button type="button" onClick={handleOcr} disabled={isOcrLoading} className="px-3 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-md shadow hover:bg-indigo-700 disabled:bg-indigo-300 flex items-center">
                    {isOcrLoading ? <Spinner size="sm" /> : <SparklesIcon />}
                    <span className="ml-2 hidden sm:inline">AI OCR</span>
                  </button>
              </div>
              {ocrError && <p className="text-sm text-red-600 mt-2">{ocrError}</p>}
              {ocrText && <div className="mt-2 p-2 bg-slate-100 rounded-md text-sm text-slate-600 max-h-24 overflow-y-auto"><strong>Hasil OCR:</strong> {ocrText}</div>}
            </div>
          </div>
          <div className="p-6 bg-slate-50 border-t flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 transition">Batal</button>
            <button type="submit" className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md shadow hover:bg-blue-700 transition">Unggah</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const SparklesIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2_17.408 7.5a1 1 0 01.586 1.709l-2.434 2.373.574 3.39a1 1 0 01-1.451 1.054L12 13.9l-3.083 1.621a1 1 0 01-1.451-1.054l.574-3.39L5.602 9.209a1 1 0 01.586-1.709l3.262-.3L11.033 2.744A1 1 0 0112 2z" clipRule="evenodd" />
    </svg>
);


export default UploadModal;
