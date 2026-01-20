'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileMenu from '@/components/layout/MobileMenu';
import { Plus, Filter, Search, DollarSign, Calendar, User, CheckCircle2, XCircle, Clock, MoreVertical, X, Download, FileText } from 'lucide-react';

const bills = [
  { id: '1', invoice: 'INV-2024-001', client: 'ABC Corporation', amount: '$5,250.00', status: 'paid', dueDate: '2024-01-15', date: '2024-01-01', lineItems: [
    { description: 'Legal Consultation', quantity: 10, rate: '$250.00', amount: '$2,500.00' },
    { description: 'Document Review', quantity: 5, rate: '$300.00', amount: '$1,500.00' },
    { description: 'Contract Drafting', quantity: 5, rate: '$250.00', amount: '$1,250.00' },
  ], paymentHistory: [
    { date: '2024-01-10', amount: '$5,250.00', method: 'Bank Transfer', status: 'completed' }
  ]},
  { id: '2', invoice: 'INV-2024-002', client: 'XYZ Limited', amount: '$8,750.00', status: 'pending', dueDate: '2024-01-20', date: '2024-01-05', lineItems: [
    { description: 'Property Analysis', quantity: 15, rate: '$400.00', amount: '$6,000.00' },
    { description: 'Due Diligence', quantity: 5, rate: '$550.00', amount: '$2,750.00' },
  ], paymentHistory: []},
  { id: '3', invoice: 'INV-2024-003', client: 'Tech Innovations Inc', amount: '$3,200.00', status: 'paid', dueDate: '2024-01-18', date: '2024-01-08', lineItems: [
    { description: 'Patent Research', quantity: 8, rate: '$400.00', amount: '$3,200.00' },
  ], paymentHistory: [
    { date: '2024-01-12', amount: '$3,200.00', method: 'Credit Card', status: 'completed' }
  ]},
  { id: '4', invoice: 'INV-2024-004', client: 'Global Corporation', amount: '$12,500.00', status: 'overdue', dueDate: '2024-01-10', date: '2024-01-02', lineItems: [
    { description: 'Merger Consultation', quantity: 20, rate: '$500.00', amount: '$10,000.00' },
    { description: 'Legal Documentation', quantity: 5, rate: '$500.00', amount: '$2,500.00' },
  ], paymentHistory: []},
  { id: '5', invoice: 'INV-2024-005', client: 'Brand Company', amount: '$6,800.00', status: 'pending', dueDate: '2024-01-25', date: '2024-01-12', lineItems: [
    { description: 'Trademark Search', quantity: 10, rate: '$300.00', amount: '$3,000.00' },
    { description: 'Registration Filing', quantity: 5, rate: '$760.00', amount: '$3,800.00' },
  ], paymentHistory: []},
];

export default function BillsPage() {
  const [selectedBill, setSelectedBill] = useState<typeof bills[0] | null>(null);

  return (
    <div className="flex min-h-screen bg-white">
      <MobileMenu />
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <Header />
        <main className="pt-16 p-6">
          {!selectedBill ? (
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Bills & Invoices</h1>
                <p className="text-sm text-gray-500">Manage your billing and invoicing.</p>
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
                      placeholder="Search bills..."
                      className="pl-4 pr-10 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent text-sm w-full sm:w-64"
                    />
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft">
                  <Plus size={16} />
                  New Invoice
                </button>
              </div>

              {/* Bills Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Invoice</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Due Date</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {bills.map((bill) => (
                      <tr
                        key={bill.id}
                        className="hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => setSelectedBill(bill)}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-gray-900">{bill.invoice}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{bill.client}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-gray-900">{bill.amount}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                            bill.status === 'paid' ? 'bg-green-100 text-green-700' :
                            bill.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {bill.status === 'paid' ? <CheckCircle2 size={12} /> :
                             bill.status === 'overdue' ? <XCircle size={12} /> :
                             <Clock size={12} />}
                            {bill.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-600">{bill.dueDate}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-600">{bill.date}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedBill(bill);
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
          ) : (
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedBill(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                  <h1 className="text-2xl font-bold text-gray-900">{selectedBill.invoice}</h1>
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 border-2 border-[#1E5EFF] text-[#1E5EFF] rounded-lg hover:bg-[#1E5EFF]/5 transition-colors text-sm font-semibold">
                    <Download size={16} />
                    Download PDF
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  <div className="lg:col-span-2">
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h2 className="text-lg font-bold text-gray-900">{selectedBill.client}</h2>
                          <p className="text-sm text-gray-500">Invoice Date: {selectedBill.date}</p>
                          <p className="text-sm text-gray-500">Due Date: {selectedBill.dueDate}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-900">{selectedBill.amount}</div>
                          <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                            selectedBill.status === 'paid' ? 'bg-green-100 text-green-700' :
                            selectedBill.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {selectedBill.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Line Items */}
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 mb-4">Line Items</h2>
                      <div className="border border-gray-200 rounded-lg overflow-hidden">
                        <table className="w-full">
                          <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Description</th>
                              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Quantity</th>
                              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Rate</th>
                              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Amount</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {selectedBill.lineItems.map((item, idx) => (
                              <tr key={idx}>
                                <td className="px-4 py-3 text-sm text-gray-900">{item.description}</td>
                                <td className="px-4 py-3 text-sm text-gray-600">{item.quantity}</td>
                                <td className="px-4 py-3 text-sm text-gray-600">{item.rate}</td>
                                <td className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">{item.amount}</td>
                              </tr>
                            ))}
                            <tr className="bg-gray-50">
                              <td colSpan={3} className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">Total</td>
                              <td className="px-4 py-3 text-sm font-bold text-gray-900 text-right">{selectedBill.amount}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Payment History */}
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Payment History</h2>
                    {selectedBill.paymentHistory.length > 0 ? (
                      <div className="space-y-3">
                        {selectedBill.paymentHistory.map((payment, idx) => (
                          <div key={idx} className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-semibold text-gray-900">{payment.amount}</span>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                payment.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                              }`}>
                                {payment.status}
                              </span>
                            </div>
                            <div className="text-xs text-gray-500">
                              <div>Date: {payment.date}</div>
                              <div>Method: {payment.method}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-gray-50 rounded-lg p-8 text-center">
                        <FileText className="mx-auto mb-2 text-gray-400" size={32} />
                        <p className="text-sm text-gray-500">No payments recorded</p>
                      </div>
                    )}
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
