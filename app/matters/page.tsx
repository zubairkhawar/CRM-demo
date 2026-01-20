'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileMenu from '@/components/layout/MobileMenu';
import { Plus, Filter, Search, Folder, FileText, Calendar, User, MoreVertical, X, Edit, Trash2, DollarSign, Clock } from 'lucide-react';

const matters = [
  { id: '1', title: 'Contract Review - ABC Corp', status: 'active', client: 'ABC Corporation', date: '2024-01-15', type: 'Legal', assignedStaff: 'John Doe', openDate: '2024-01-10' },
  { id: '2', title: 'Property Acquisition - XYZ Ltd', status: 'pending', client: 'XYZ Limited', date: '2024-01-20', type: 'Real Estate', assignedStaff: 'Jane Smith', openDate: '2024-01-12' },
  { id: '3', title: 'Patent Filing - Tech Innovations', status: 'active', client: 'Tech Innovations Inc', date: '2024-01-18', type: 'Intellectual Property', assignedStaff: 'Mike Johnson', openDate: '2024-01-08' },
  { id: '4', title: 'Merger Agreement - Global Corp', status: 'closed', client: 'Global Corporation', date: '2024-01-10', type: 'Corporate', assignedStaff: 'Sarah Williams', openDate: '2023-12-20' },
  { id: '5', title: 'Trademark Registration - Brand Co', status: 'active', client: 'Brand Company', date: '2024-01-22', type: 'Intellectual Property', assignedStaff: 'John Doe', openDate: '2024-01-15' },
];

export default function MattersPage() {
  const [selectedMatter, setSelectedMatter] = useState<typeof matters[0] | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'detail'>('table');

  return (
    <div className="flex min-h-screen bg-white">
      <MobileMenu />
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <Header />
        <main className="pt-16 p-6">
          {viewMode === 'table' ? (
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Matters</h1>
                <p className="text-sm text-gray-500">Manage all your legal and business matters.</p>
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
                      placeholder="Search matters..."
                      className="pl-4 pr-10 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent text-sm w-full sm:w-64"
                    />
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft">
                  <Plus size={16} />
                  New Matter
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Matter Name</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Assigned Staff</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Open Date</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {matters.map((matter) => (
                      <tr
                        key={matter.id}
                        className="hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => {
                          setSelectedMatter(matter);
                          setViewMode('detail');
                        }}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <Folder className="text-[#1E5EFF]" size={20} />
                            <div className="text-sm font-semibold text-gray-900">{matter.title}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{matter.client}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-[#1E5EFF] rounded-full flex items-center justify-center text-white text-xs font-semibold">
                              {matter.assignedStaff.charAt(0)}
                            </div>
                            <span className="text-sm text-gray-900">{matter.assignedStaff}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            matter.status === 'active' ? 'bg-green-100 text-green-700' :
                            matter.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {matter.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-600">{matter.openDate}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-600">{matter.type}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedMatter(matter);
                              setViewMode('detail');
                            }}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <MoreVertical className="text-gray-400" size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : selectedMatter ? (
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setViewMode('table')}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                  <h1 className="text-2xl font-bold text-gray-900">{selectedMatter.title}</h1>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft">
                  <Edit size={16} />
                  Edit Matter
                </button>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Main Content */}
                  <div className="lg:col-span-3 space-y-6">
                    {/* Overview */}
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 mb-4">Overview</h2>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Client</span>
                          <span className="text-sm font-semibold text-gray-900">{selectedMatter.client}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Status</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            selectedMatter.status === 'active' ? 'bg-green-100 text-green-700' :
                            selectedMatter.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {selectedMatter.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Type</span>
                          <span className="text-sm font-semibold text-gray-900">{selectedMatter.type}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Open Date</span>
                          <span className="text-sm font-semibold text-gray-900">{selectedMatter.openDate}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Assigned Staff</span>
                          <span className="text-sm font-semibold text-gray-900">{selectedMatter.assignedStaff}</span>
                        </div>
                      </div>
                    </div>

                    {/* Documents */}
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 mb-4">Documents</h2>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-center py-8 text-gray-500">
                          <div className="text-center">
                            <FileText className="mx-auto mb-2 text-gray-400" size={32} />
                            <p className="text-sm">No documents attached</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Activities */}
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 mb-4">Activities</h2>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-center py-8 text-gray-500">
                          <div className="text-center">
                            <Clock className="mx-auto mb-2 text-gray-400" size={32} />
                            <p className="text-sm">No activities recorded</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                    {/* Billing */}
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 mb-4">Billing</h2>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Total Billed</span>
                          <span className="text-sm font-semibold text-gray-900">$0.00</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Outstanding</span>
                          <span className="text-sm font-semibold text-gray-900">$0.00</span>
                        </div>
                        <button className="w-full mt-4 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft flex items-center justify-center gap-2">
                          <DollarSign size={16} />
                          Create Invoice
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
