'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileMenu from '@/components/layout/MobileMenu';
import { BarChart3, TrendingUp, DollarSign, Users, FileText, Calendar, Download, Filter, FileDown } from 'lucide-react';

const reports = [
  { id: '1', title: 'Revenue Report', type: 'Financial', period: 'Q4 2023', value: '$125,000', change: '+12%', icon: DollarSign, color: 'bg-green-500' },
  { id: '2', title: 'Client Growth', type: 'Analytics', period: 'Q4 2023', value: '245', change: '+8%', icon: Users, color: 'bg-blue-500' },
  { id: '3', title: 'Task Completion', type: 'Productivity', period: 'Q4 2023', value: '89%', change: '+5%', icon: TrendingUp, color: 'bg-purple-500' },
  { id: '4', title: 'Document Activity', type: 'Usage', period: 'Q4 2023', value: '1,234', change: '+15%', icon: FileText, color: 'bg-orange-500' },
];

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState('last-month');

  return (
    <div className="flex min-h-screen bg-white">
      <MobileMenu />
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <Header />
        <main className="pt-16 p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Reports & Analytics</h1>
            <p className="text-sm text-gray-500">View insights and analytics for your business.</p>
          </div>

          {/* Report Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {reports.map((report) => {
              const Icon = report.icon;
              return (
                <div key={report.id} className="bg-white rounded-lg shadow-card border border-gray-200 p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${report.color} p-3 rounded-lg`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <span className="text-xs text-gray-500">{report.period}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-1">{report.title}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-gray-900">{report.value}</span>
                    <span className="text-sm font-semibold text-green-600">{report.change}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">{report.type}</p>
                </div>
              );
            })}
          </div>

          {/* Date Range Selector */}
          <div className="bg-white rounded-lg shadow-card border border-gray-200 p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700">Date Range:</label>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1E5EFF]"
                >
                  <option value="last-week">Last Week</option>
                  <option value="last-month">Last Month</option>
                  <option value="last-quarter">Last Quarter</option>
                  <option value="last-year">Last Year</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2 border-2 border-[#1E5EFF] text-[#1E5EFF] rounded-lg hover:bg-[#1E5EFF]/5 transition-colors text-sm font-semibold">
                  <FileDown size={16} />
                  Export PDF
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border-2 border-[#1E5EFF] text-[#1E5EFF] rounded-lg hover:bg-[#1E5EFF]/5 transition-colors text-sm font-semibold">
                  <FileDown size={16} />
                  Export CSV
                </button>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow-card border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Task Completion</h2>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Filter className="text-gray-400" size={18} />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Download className="text-gray-400" size={18} />
                  </button>
                </div>
              </div>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <BarChart3 className="text-gray-400" size={48} />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-card border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Revenue</h2>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Filter className="text-gray-400" size={18} />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Download className="text-gray-400" size={18} />
                  </button>
                </div>
              </div>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <TrendingUp className="text-gray-400" size={48} />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-card border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Activity Count</h2>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Filter className="text-gray-400" size={18} />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Download className="text-gray-400" size={18} />
                  </button>
                </div>
              </div>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <BarChart3 className="text-gray-400" size={48} />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-card border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Billing Summary</h2>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Filter className="text-gray-400" size={18} />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Download className="text-gray-400" size={18} />
                  </button>
                </div>
              </div>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <TrendingUp className="text-gray-400" size={48} />
              </div>
            </div>
          </div>

          {/* Recent Reports */}
          <div className="bg-white rounded-lg shadow-card border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Recent Reports</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {[
                { name: 'Monthly Revenue Report - December 2023', date: '2024-01-01', type: 'PDF' },
                { name: 'Client Acquisition Analysis - Q4 2023', date: '2023-12-28', type: 'PDF' },
                { name: 'Task Performance Report - December 2023', date: '2023-12-25', type: 'PDF' },
              ].map((report, idx) => (
                <div key={idx} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <FileText className="text-red-600" size={20} />
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">{report.name}</h3>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="text-xs text-gray-500">{report.type}</span>
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Calendar size={14} />
                            <span>{report.date}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Download className="text-gray-400" size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
