
import { DocumentMetadata, User, Role, Category, Unit, ConfidentialityLevel, DocumentVersion } from './types';

export const USERS: User[] = [
  { email: 'admin@example.com', role: Role.Admin },
  { email: 'editor@example.com', role: Role.Editor },
  { email: 'viewer@example.com', role: Role.Viewer },
];

export const CATEGORIES: Category[] = Object.values(Category);
export const UNITS: Unit[] = Object.values(Unit);
export const CONFIDENTIALITY_LEVELS: ConfidentialityLevel[] = Object.values(ConfidentialityLevel);


export const MOCK_DOCUMENTS: DocumentMetadata[] = [
  {
    id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
    judul: 'Surat Keputusan Rektor tentang Kalender Akademik 2024/2025',
    nomor_dokumen: 'SK/REKTOR/2024/001',
    kategori: Category.SK,
    unit: Unit.Rektorat,
    tanggal_dokumen: '2024-01-15',
    tanggal_unggah: '2024-01-16T10:00:00Z',
    tag: ['akademik', 'kalender', '2024'],
    tingkat_kerahasiaan: ConfidentialityLevel.Publik,
    penandatangan: 'Prof. Dr. Budiman',
    pemeriksa: 'Dr. Siti Aminah',
    masa_retensi: 5,
    catatan: 'SK final yang telah disetujui senat universitas.',
    drive_file_id: '1aBcDeFgHiJkLmNoPqRsTuVwXyZ',
    drive_file_url: 'https://docs.google.com/document/d/1aBcDeFgHiJkLmNoPqRsTuVwXyZ/edit',
    versi: 2,
    checksum: 'a1b2c3d4e5f6...',
    ocr_text: 'Surat Keputusan Rektor Universitas... Menetapkan Kalender Akademik tahun ajaran 2024/2025...'
  },
  {
    id: 'b2c3d4e5-f6a7-8901-2345-67890abcdef1',
    judul: 'Kontrak Pengadaan ATK Q3 2024',
    nomor_dokumen: 'KTR/UMUM/2024/045',
    kategori: Category.Kontrak,
    unit: Unit.Umum,
    tanggal_dokumen: '2024-07-01',
    tanggal_unggah: '2024-07-02T14:30:00Z',
    tag: ['pengadaan', 'atk', 'kontrak'],
    tingkat_kerahasiaan: ConfidentialityLevel.Internal,
    penandatangan: 'Ahmad Subagja',
    pemeriksa: 'Kepala Bagian Umum',
    masa_retensi: 7,
    catatan: 'Kontrak dengan PT Sejahtera Abadi.',
    drive_file_id: '2bCdEfGhIjKlMnOpQrStUvWxYz',
    drive_file_url: 'https://docs.google.com/document/d/2bCdEfGhIjKlMnOpQrStUvWxYz/edit',
    versi: 1,
    checksum: 'b2c3d4e5f6a7...',
  },
  {
    id: 'c3d4e5f6-a7b8-9012-3456-7890abcdef2',
    judul: 'Notulen Rapat Koordinasi Fakultas TI',
    nomor_dokumen: 'NOT/FTI/2024/012',
    kategori: Category.Notulen,
    unit: Unit.FakultasTI,
    tanggal_dokumen: '2024-06-20',
    tanggal_unggah: '2024-06-21T09:00:00Z',
    tag: ['rapat', 'koordinasi', 'fti'],
    tingkat_kerahasiaan: ConfidentialityLevel.Internal,
    penandatangan: 'Sekretaris Dekan',
    pemeriksa: 'Dekan FTI',
    masa_retensi: 3,
    catatan: 'Membahas persiapan akreditasi program studi.',
    drive_file_id: '3cDeFgHiJkLmNoPqRsTuVwXyZ1',
    drive_file_url: 'https://docs.google.com/document/d/3cDeFgHiJkLmNoPqRsTuVwXyZ1/edit',
    versi: 1,
    checksum: 'c3d4e5f6a7b8...',
  },
   {
    id: 'd4e5f6a7-b8c9-0123-4567-890abcdef3',
    judul: 'Surat Masuk dari Kemenristekdikti',
    nomor_dokumen: '123/A1/LL/2024',
    kategori: Category.SuratMasuk,
    unit: Unit.Rektorat,
    tanggal_dokumen: '2024-05-10',
    tanggal_unggah: '2024-05-11T11:20:00Z',
    tag: ['kemenristekdikti', 'undangan'],
    tingkat_kerahasiaan: ConfidentialityLevel.Rahasia,
    penandatangan: 'Sekretaris Jenderal',
    pemeriksa: 'Rektor',
    masa_retensi: 10,
    catatan: 'Perihal undangan rapat pimpinan PTN.',
    drive_file_id: '4dEfGhIjKlMnOpQrStUvWxYz2',
    drive_file_url: 'https://docs.google.com/document/d/4dEfGhIjKlMnOpQrStUvWxYz2/edit',
    versi: 1,
    checksum: 'd4e5f6a7b8c9...',
  }
];


export const MOCK_VERSIONS: { [key: string]: DocumentVersion[] } = {
    'a1b2c3d4-e5f6-7890-1234-567890abcdef': [
        { version: 2, timestamp: '2024-01-16T10:00:00Z', editorEmail: 'editor@example.com', fileId: '1aBcDeFgHiJkLmNoPqRsTuVwXyZ' },
        { version: 1, timestamp: '2024-01-14T15:00:00Z', editorEmail: 'admin@example.com', fileId: '1oldVersionFileId' },
    ],
    'b2c3d4e5-f6a7-8901-2345-67890abcdef1': [
        { version: 1, timestamp: '2024-07-02T14:30:00Z', editorEmail: 'editor@example.com', fileId: '2bCdEfGhIjKlMnOpQrStUvWxYz' },
    ],
    'c3d4e5f6-a7b8-9012-3456-7890abcdef2': [
        { version: 1, timestamp: '2024-06-21T09:00:00Z', editorEmail: 'admin@example.com', fileId: '3cDeFgHiJkLmNoPqRsTuVwXyZ1' },
    ],
     'd4e5f6a7-b8c9-0123-4567-890abcdef3': [
        { version: 1, timestamp: '2024-05-11T11:20:00Z', editorEmail: 'editor@example.com', fileId: '4dEfGhIjKlMnOpQrStUvWxYz2' },
    ],
};
