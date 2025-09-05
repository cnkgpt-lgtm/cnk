
import { DocumentMetadata, FilterCriteria, DocumentVersion, Category } from '../types';
import { MOCK_DOCUMENTS, MOCK_VERSIONS } from '../constants';

// Simulate a database
let documentsDB: DocumentMetadata[] = [...MOCK_DOCUMENTS];

const SIMULATED_DELAY = 500; // in milliseconds

/**
 * Fetches and filters documents from the mock database.
 * @param filters - The criteria to filter documents by.
 * @returns A promise that resolves to an array of DocumentMetadata.
 */
export const fetchDocuments = (filters: FilterCriteria): Promise<DocumentMetadata[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredDocs = documentsDB;

      if (filters.q) {
        const query = filters.q.toLowerCase();
        filteredDocs = filteredDocs.filter(
          (doc) =>
            doc.judul.toLowerCase().includes(query) ||
            doc.nomor_dokumen.toLowerCase().includes(query) ||
            doc.tag.some(t => t.toLowerCase().includes(query)) ||
            (doc.ocr_text && doc.ocr_text.toLowerCase().includes(query))
        );
      }

      if (filters.kategori) {
        filteredDocs = filteredDocs.filter((doc) => doc.kategori === filters.kategori);
      }

      if (filters.unit) {
        filteredDocs = filteredDocs.filter((doc) => doc.unit === filters.unit);
      }
      
      if (filters.startDate) {
        filteredDocs = filteredDocs.filter(doc => new Date(doc.tanggal_dokumen) >= new Date(filters.startDate!));
      }

      if (filters.endDate) {
        filteredDocs = filteredDocs.filter(doc => new Date(doc.tanggal_dokumen) <= new Date(filters.endDate!));
      }

      resolve([...filteredDocs].sort((a,b) => new Date(b.tanggal_unggah).getTime() - new Date(a.tanggal_unggah).getTime()));
    }, SIMULATED_DELAY);
  });
};

/**
 * Simulates uploading a new document.
 * @param formData - The form data containing metadata and the file.
 * @param ocrText - Optional OCR text extracted by Gemini.
 * @returns A promise that resolves to the newly created document metadata.
 */
export const uploadDocument = (formData: FormData, ocrText?: string): Promise<DocumentMetadata> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const newDoc: DocumentMetadata = {
                id: crypto.randomUUID(),
                judul: formData.get('judul') as string,
                nomor_dokumen: formData.get('nomor_dokumen') as string,
                kategori: formData.get('kategori') as Category,
                unit: formData.get('unit') as any, // Cast from string
                tanggal_dokumen: formData.get('tanggal_dokumen') as string,
                tanggal_unggah: new Date().toISOString(),
                tag: (formData.get('tag') as string).split(',').map(t => t.trim()).filter(Boolean),
                tingkat_kerahasiaan: formData.get('tingkat_kerahasiaan') as any,
                penandatangan: formData.get('penandatangan') as string,
                pemeriksa: formData.get('pemeriksa') as string,
                masa_retensi: parseInt(formData.get('masa_retensi') as string, 10),
                catatan: formData.get('catatan') as string,
                drive_file_id: `mock_drive_id_${Date.now()}`,
                drive_file_url: `https://mock.drive.url/file/id_${Date.now()}`,
                versi: 1,
                checksum: `mock_checksum_${Date.now()}`,
                ocr_text: ocrText
            };
            documentsDB.unshift(newDoc);
            resolve(newDoc);
        }, SIMULATED_DELAY + 500);
    });
};

/**
 * Fetches the version history for a specific document.
 * @param documentId - The ID of the document.
 * @returns A promise that resolves to an array of DocumentVersion.
 */
export const fetchVersions = (documentId: string): Promise<DocumentVersion[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(MOCK_VERSIONS[documentId] || []);
        }, SIMULATED_DELAY - 200);
    });
};
