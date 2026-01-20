'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileMenu from '@/components/layout/MobileMenu';
import { Plus, Filter, Search, FileText, Folder, Calendar, User, Download, MoreVertical, Upload, Share2, Trash2, Edit, FolderPlus } from 'lucide-react';

const folders = [
  { id: '1', name: 'Contracts', count: 12 },
  { id: '2', name: 'Proposals', count: 8 },
  { id: '3', name: 'Legal Documents', count: 25 },
  { id: '4', name: 'Templates', count: 5 },
];

const documents = [
  { id: '1', name: 'Contract Agreement.pdf', type: 'PDF', size: '2.5 MB', category: 'Contracts', date: '2024-01-15', author: 'John Doe', folder: 'Contracts' },
  { id: '2', name: 'Project Proposal.docx', type: 'DOCX', size: '1.8 MB', category: 'Proposals', date: '2024-01-14', author: 'Jane Smith', folder: 'Proposals' },
  { id: '3', name: 'Meeting Notes.docx', type: 'DOCX', size: '0.5 MB', category: 'Notes', date: '2024-01-13', author: 'Mike Johnson', folder: null },
  { id: '4', name: 'Invoice Template.xlsx', type: 'XLSX', size: '0.3 MB', category: 'Templates', date: '2024-01-12', author: 'Sarah Williams', folder: 'Templates' },
  { id: '5', name: 'Legal Document.pdf', type: 'PDF', size: '3.2 MB', category: 'Legal', date: '2024-01-10', author: 'John Doe', folder: 'Legal Documents' },
];

const getFileIcon = (type: string) => {
  if (type === 'PDF') return <FileText className="text-red-600" size={20} />;
  if (type === 'DOCX') return <FileText className="text-blue-600" size={20} />;
  if (type === 'XLSX') return <FileText className="text-green-600" size={20} />;
  return <FileText className="text-gray-600" size={20} />;
};

export default function DocumentsPage() {
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<typeof documents[0] | null>(null);

  const filteredDocs = selectedFolder
    ? documents.filter(doc => doc.folder === selectedFolder)
    : documents.filter(doc => !doc.folder);

  return (
    <div className="flex min-h-screen bg-white">
      <MobileMenu />
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <Header />
        <main className="pt-16 p-6">
          <div className="bg-white rounded-lg shadow-card border border-gray-200">
            {/* Header */}
            <div className="p-6 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Documents</h1>
              <p className="text-sm text-gray-500">Manage and organize your documents.</p>
            </div>

            {/* Action Bar */}
            <div className="p-4 border-b border-gray-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors text-sm font-medium text-gray-700">
                  <Filter size={16} />
                  Filter
                </button>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search documents..."
                    className="pl-4 pr-10 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent text-sm w-full sm:w-64"
                  />
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors text-sm font-medium text-gray-700">
                  <FolderPlus size={16} />
                  New Folder
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft">
                  <Upload size={16} />
                  Upload Document
                </button>
              </div>
            </div>

            <div className="flex">
              {/* Folders Sidebar */}
              <div className="w-64 border-r border-gray-200 p-4">
                <div className="mb-4">
                  <button
                    onClick={() => setSelectedFolder(null)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedFolder === null ? 'bg-[#1E5EFF]/10 text-[#1E5EFF]' : 'hover:bg-gray-50'
                    }`}
                  >
                    All Files
                  </button>
                </div>
                <div className="space-y-1">
                  {folders.map((folder) => (
                    <button
                      key={folder.id}
                      onClick={() => setSelectedFolder(folder.name)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                        selectedFolder === folder.name ? 'bg-[#1E5EFF]/10 text-[#1E5EFF]' : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Folder className="text-gray-400" size={18} />
                        <span className="text-sm font-medium">{folder.name}</span>
                      </div>
                      <span className="text-xs text-gray-500">{folder.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Documents List */}
              <div className="flex-1">
                {selectedDoc ? (
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setSelectedDoc(null)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          ← Back
                        </button>
                        <h2 className="text-lg font-bold text-gray-900">{selectedDoc.name}</h2>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <Download className="text-gray-400" size={18} />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <Share2 className="text-gray-400" size={18} />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <Edit className="text-gray-400" size={18} />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <Trash2 className="text-gray-400" size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-8 h-96 flex items-center justify-center">
                      <div className="text-center">
                        {getFileIcon(selectedDoc.type)}
                        <p className="text-sm text-gray-500 mt-2">File Preview</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200">
                    {filteredDocs.map((doc) => (
                      <div
                        key={doc.id}
                        className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => setSelectedDoc(doc)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex-shrink-0">
                              {getFileIcon(doc.type)}
                            </div>
                            <div>
                              <h3 className="text-sm font-semibold text-gray-900">{doc.name}</h3>
                              <div className="flex items-center gap-4 mt-2">
                                <span className="text-xs text-gray-500">{doc.type}</span>
                                <span className="text-xs text-gray-500">{doc.size}</span>
                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                  <Folder size={14} />
                                  <span>{doc.category}</span>
                                </div>
                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                  <Calendar size={14} />
                                  <span>{doc.date}</span>
                                </div>
                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                  <User size={14} />
                                  <span>{doc.author}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedDoc(doc);
                              }}
                              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                              <Download className="text-gray-400" size={18} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                              <MoreVertical className="text-gray-400" size={18} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
