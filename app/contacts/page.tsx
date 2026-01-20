'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileMenu from '@/components/layout/MobileMenu';
import { Plus, Filter, Search, Mail, Phone, MapPin, MoreVertical, Grid3x3, List, X, Edit, Trash2, User, Building2, Tag } from 'lucide-react';

const contacts = [
  { id: '1', name: 'John Anderson', email: 'john.anderson@example.com', phone: '+1 (555) 123-4567', company: 'Tech Corp', location: 'New York, USA', tags: ['Client', 'VIP'] },
  { id: '2', name: 'Sarah Mitchell', email: 'sarah.mitchell@example.com', phone: '+1 (555) 234-5678', company: 'Design Studio', location: 'Los Angeles, USA', tags: ['Partner'] },
  { id: '3', name: 'Michael Chen', email: 'michael.chen@example.com', phone: '+1 (555) 345-6789', company: 'Finance Group', location: 'San Francisco, USA', tags: ['Client'] },
  { id: '4', name: 'Emily Rodriguez', email: 'emily.rodriguez@example.com', phone: '+1 (555) 456-7890', company: 'Legal Partners', location: 'Chicago, USA', tags: ['Vendor'] },
  { id: '5', name: 'David Thompson', email: 'david.thompson@example.com', phone: '+1 (555) 567-8901', company: 'Marketing Agency', location: 'Boston, USA', tags: ['Client', 'Lead'] },
];

export default function ContactsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [selectedContact, setSelectedContact] = useState<typeof contacts[0] | null>(null);

  return (
    <div className="flex min-h-screen bg-white">
      <MobileMenu />
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <Header />
        <main className="pt-16 p-6">
          {!selectedContact ? (
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Contacts</h1>
                <p className="text-sm text-gray-500">Manage your contact database.</p>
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
                      placeholder="Search contacts..."
                      className="pl-4 pr-10 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent text-sm w-full sm:w-64"
                    />
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 bg-gray-50 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded transition-colors ${viewMode === 'grid' ? 'bg-white shadow-soft text-[#1E5EFF]' : 'text-gray-600'}`}
                    >
                      <Grid3x3 size={16} />
                    </button>
                    <button
                      onClick={() => setViewMode('table')}
                      className={`p-2 rounded transition-colors ${viewMode === 'table' ? 'bg-white shadow-soft text-[#1E5EFF]' : 'text-gray-600'}`}
                    >
                      <List size={16} />
                    </button>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft">
                    <Plus size={16} />
                    New Contact
                  </button>
                </div>
              </div>

              {/* Content */}
              {viewMode === 'grid' ? (
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {contacts.map((contact) => (
                    <div
                      key={contact.id}
                      className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all duration-200 cursor-pointer"
                      onClick={() => setSelectedContact(contact)}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#1E5EFF] rounded-full flex items-center justify-center text-white font-semibold text-lg">
                            {contact.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-base font-semibold text-gray-900">{contact.name}</h3>
                            <p className="text-xs text-gray-500 mt-1">{contact.company}</p>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedContact(contact);
                          }}
                          className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <MoreVertical className="text-gray-400" size={18} />
                        </button>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <Mail size={14} />
                          <span className="truncate">{contact.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <Phone size={14} />
                          <span>{contact.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <MapPin size={14} />
                          <span>{contact.location}</span>
                        </div>
                        {contact.tags.length > 0 && (
                          <div className="flex items-center gap-1 mt-3 flex-wrap">
                            {contact.tags.map((tag, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Contact</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Phone</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Company</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Location</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Tags</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {contacts.map((contact) => (
                        <tr
                          key={contact.id}
                          className="hover:bg-gray-50 transition-colors cursor-pointer"
                          onClick={() => setSelectedContact(contact)}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-[#1E5EFF] rounded-full flex items-center justify-center text-white font-semibold">
                                {contact.name.charAt(0)}
                              </div>
                              <span className="font-semibold text-gray-900">{contact.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{contact.email}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{contact.phone}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{contact.company}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{contact.location}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-1">
                              {contact.tags.slice(0, 2).map((tag, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedContact(contact);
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
              )}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedContact(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                  <h1 className="text-2xl font-bold text-gray-900">{selectedContact.name}</h1>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft">
                  <Edit size={16} />
                  Edit Contact
                </button>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Info */}
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h2>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <div className="flex items-center gap-3">
                          <Mail className="text-gray-400" size={18} />
                          <span className="text-sm text-gray-900">{selectedContact.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="text-gray-400" size={18} />
                          <span className="text-sm text-gray-900">{selectedContact.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Building2 className="text-gray-400" size={18} />
                          <span className="text-sm text-gray-900">{selectedContact.company}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <MapPin className="text-gray-400" size={18} />
                          <span className="text-sm text-gray-900">{selectedContact.location}</span>
                        </div>
                        {selectedContact.tags.length > 0 && (
                          <div className="flex items-center gap-2 pt-2 border-t border-gray-200">
                            <Tag className="text-gray-400" size={18} />
                            <div className="flex items-center gap-1 flex-wrap">
                              {selectedContact.tags.map((tag, idx) => (
                                <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Related Matters */}
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 mb-4">Related Matters</h2>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-center py-8 text-gray-500">
                          <div className="text-center">
                            <Folder className="mx-auto mb-2 text-gray-400" size={32} />
                            <p className="text-sm">No related matters</p>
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

                    {/* Notes */}
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 mb-4">Notes</h2>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <textarea
                          placeholder="Add notes about this contact..."
                          className="w-full h-32 p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] resize-none"
                        />
                        <button className="mt-3 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold">
                          Save Note
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
