
export enum Role {
  Admin = 'Admin',
  Editor = 'Editor',
  Viewer = 'Viewer',
}

export enum Category {
  SuratMasuk = 'Surat Masuk',
  SuratKeluar = 'Surat Keluar',
  SK = 'SK',
  Notulen = 'Notulen',
  Kontrak = 'Kontrak',
  Lainnya = 'Lainnya',
}

export enum Unit {
  Rektorat = 'Rektorat',
  FakultasTI = 'Fakultas TI',
  Keuangan = 'Keuangan',
  Umum = 'Umum',
}

export enum ConfidentialityLevel {
  Publik = 'Publik',
  Internal = 'Internal',
  Rahasia = 'Rahasia',
}

export interface User {
  email: string;
  role: Role;
}

export interface DocumentMetadata {
  id: string;
  judul: string;
  nomor_dokumen: string;
  kategori: Category;
  unit: Unit;
  tanggal_dokumen: string; // YYYY-MM-DD
  tanggal_unggah: string; // ISO 8601
  tag: string[];
  tingkat_kerahasiaan: ConfidentialityLevel;
  penandatangan: string;
  pemeriksa: string;
  masa_retensi: number; // in years
  catatan: string;
  drive_file_id: string;
  drive_file_url: string;
  versi: number;
  checksum: string;
  ocr_text?: string;
}

export interface DocumentVersion {
    version: number;
    timestamp: string; // ISO 8601
    editorEmail: string;
    fileId: string;
}

export interface FilterCriteria {
    q?: string;
    kategori?: Category | '';
    unit?: Unit | '';
    startDate?: string;
    endDate?: string;
}
