'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileMenu from '@/components/layout/MobileMenu';
import { Plus, Filter, Search, Building2, Mail, Phone, MapPin, MoreVertical, X, Edit, Users, Folder, DollarSign, FileText } from 'lucide-react';

const accounts = [
  { id: '1', name: 'Tech Corporation', industry: 'Technology', email: 'contact@techcorp.com', phone: '+1 (555) 111-2222', location: 'San Francisco, CA', employees: '500-1000', website: 'www.techcorp.com' },
  { id: '2', name: 'Design Studio Inc', industry: 'Creative Services', email: 'hello@designstudio.com', phone: '+1 (555) 222-3333', location: 'New York, NY', employees: '50-100', website: 'www.designstudio.com' },
  { id: '3', name: 'Finance Group LLC', industry: 'Financial Services', email: 'info@financegroup.com', phone: '+1 (555) 333-4444', location: 'Chicago, IL', employees: '200-500', website: 'www.financegroup.com' },
  { id: '4', name: 'Legal Partners LLP', industry: 'Legal Services', email: 'contact@legalpartners.com', phone: '+1 (555) 444-5555', location: 'Boston, MA', employees: '100-200', website: 'www.legalpartners.com' },
  { id: '5', name: 'Marketing Agency Co', industry: 'Marketing', email: 'hello@marketingagency.com', phone: '+1 (555) 555-6666', location: 'Los Angeles, CA', employees: '50-100', website: 'www.marketingagency.com' },
];

const accountContacts = [
  { name: 'John Anderson', email: 'john@example.com', phone: '+1 (555) 123-4567', role: 'CEO' },
  { name: 'Sarah Mitchell', email: 'sarah@example.com', phone: '+1 (555) 234-5678', role: 'CFO' },
];

export default function AccountsPage() {
  const [selectedAccount, setSelectedAccount] = useState<typeof accounts[0] | null>(null);

  return (
    <div className="flex min-h-screen bg-white">
      <MobileMenu />
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <Header />
        <main className="pt-16 p-6">
          {!selectedAccount ? (
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Accounts</h1>
                <p className="text-sm text-gray-500">Manage your client accounts and organizations.</p>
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
                      placeholder="Search accounts..."
                      className="pl-4 pr-10 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent text-sm w-full sm:w-64"
                    />
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft">
                  <Plus size={16} />
                  New Account
                </button>
              </div>

              {/* Accounts Grid */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {accounts.map((account) => (
                  <div
                    key={account.id}
                    className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all duration-200 cursor-pointer"
                    onClick={() => setSelectedAccount(account)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#1E5EFF]/10 rounded-lg flex items-center justify-center">
                          <Building2 className="text-[#1E5EFF]" size={24} />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-gray-900">{account.name}</h3>
                          <p className="text-xs text-gray-500 mt-1">{account.industry}</p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAccount(account);
                        }}
                        className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <MoreVertical className="text-gray-400" size={18} />
                      </button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Mail size={14} />
                        <span className="truncate">{account.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Phone size={14} />
                        <span>{account.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <MapPin size={14} />
                        <span>{account.location}</span>
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <span className="text-xs text-gray-500">Employees: <span className="font-medium text-gray-700">{account.employees}</span></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedAccount(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                  <h1 className="text-2xl font-bold text-gray-900">{selectedAccount.name}</h1>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft">
                  <Edit size={16} />
                  Edit Account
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
                          <span className="text-sm text-gray-600">Industry</span>
                          <span className="text-sm font-semibold text-gray-900">{selectedAccount.industry}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Location</span>
                          <span className="text-sm font-semibold text-gray-900">{selectedAccount.location}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Employees</span>
                          <span className="text-sm font-semibold text-gray-900">{selectedAccount.employees}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Website</span>
                          <span className="text-sm font-semibold text-[#1E5EFF]">{selectedAccount.website}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Email</span>
                          <span className="text-sm font-semibold text-gray-900">{selectedAccount.email}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Phone</span>
                          <span className="text-sm font-semibold text-gray-900">{selectedAccount.phone}</span>
                        </div>
                      </div>
                    </div>

                    {/* Contacts */}
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 mb-4">Contacts</h2>
                      <div className="border border-gray-200 rounded-lg divide-y divide-gray-200">
                        {accountContacts.map((contact, idx) => (
                          <div key={idx} className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#1E5EFF] rounded-full flex items-center justify-center text-white font-semibold">
                                  {contact.name.charAt(0)}
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-gray-900">{contact.name}</div>
                                  <div className="text-xs text-gray-500">{contact.role}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-xs text-gray-600">{contact.email}</div>
                                <div className="text-xs text-gray-600">{contact.phone}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                        <div className="p-4 text-center">
                          <button className="text-sm text-[#1E5EFF] hover:underline">+ Add Contact</button>
                        </div>
                      </div>
                    </div>

                    {/* Matters */}
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 mb-4">Matters</h2>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-center py-8 text-gray-500">
                          <div className="text-center">
                            <Folder className="mx-auto mb-2 text-gray-400" size={32} />
                            <p className="text-sm">No matters associated</p>
                          </div>
                        </div>
                      </div>
                    </div>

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
