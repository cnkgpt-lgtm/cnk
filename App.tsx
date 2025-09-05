
import React, { useState, useEffect, useCallback } from 'react';
import { DocumentMetadata, Role, User, DocumentVersion, FilterCriteria } from './types';
import { fetchDocuments, fetchVersions, uploadDocument } from './services/apiService';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import DocumentTable from './components/DocumentTable';
import UploadModal from './components/UploadModal';
import DetailModal from './components/DetailModal';
import { USERS, CATEGORIES, UNITS } from './constants';

const App: React.FC = () => {
  const [documents, setDocuments] = useState<DocumentMetadata[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [currentUser, setCurrentUser] = useState<User>(USERS[2]); // Default to Viewer
  const [isUploadModalOpen, setUploadModalOpen] = useState<boolean>(false);
  const [isDetailModalOpen, setDetailModalOpen] = useState<boolean>(false);
  const [selectedDocument, setSelectedDocument] = useState<DocumentMetadata | null>(null);
  const [documentVersions, setDocumentVersions] = useState<DocumentVersion[]>([]);
  const [isDetailLoading, setIsDetailLoading] = useState<boolean>(false);

  const loadDocuments = useCallback(async (filters: FilterCriteria = {}) => {
    setIsLoading(true);
    try {
      const docs = await fetchDocuments(filters);
      setDocuments(docs);
    } catch (error) {
      console.error("Failed to fetch documents:", error);
      // Here you would normally show an error toast to the user
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUserChange = (email: string) => {
    const user = USERS.find(u => u.email === email) || USERS[2];
    setCurrentUser(user);
  };

  const handleViewDetails = async (doc: DocumentMetadata) => {
    setSelectedDocument(doc);
    setDetailModalOpen(true);
    setIsDetailLoading(true);
    try {
        const versions = await fetchVersions(doc.id);
        setDocumentVersions(versions);
    } catch (error) {
        console.error("Failed to fetch versions:", error);
        setDocumentVersions([]);
    } finally {
        setIsDetailLoading(false);
    }
  };

  const handleUpload = async (formData: FormData, ocrText?: string) => {
    setIsLoading(true);
    setUploadModalOpen(false);
    try {
      await uploadDocument(formData, ocrText);
      await loadDocuments(); // Refresh the list
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const canUpload = currentUser.role === Role.Admin || currentUser.role === Role.Editor;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header users={USERS} currentUser={currentUser} onUserChange={handleUserChange} />
      <main className="container mx-auto p-4 md:p-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-slate-700">Arsip Digital</h1>
            {canUpload && (
              <button
                onClick={() => setUploadModalOpen(true)}
                className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300 flex items-center shadow"
              >
                <PlusIcon />
                Unggah Dokumen
              </button>
            )}
          </div>
          <FilterBar onFilter={loadDocuments} categories={CATEGORIES} units={UNITS} />
          <DocumentTable
            documents={documents}
            isLoading={isLoading}
            onViewDetails={handleViewDetails}
            currentUser={currentUser}
          />
        </div>
      </main>

      {isUploadModalOpen && (
        <UploadModal
          isOpen={isUploadModalOpen}
          onClose={() => setUploadModalOpen(false)}
          onUpload={handleUpload}
        />
      )}

      {isDetailModalOpen && selectedDocument && (
        <DetailModal
          isOpen={isDetailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          document={selectedDocument}
          versions={documentVersions}
          isLoading={isDetailLoading}
          currentUser={currentUser}
        />
      )}
    </div>
  );
};

const PlusIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
  </svg>
);


export default App;
