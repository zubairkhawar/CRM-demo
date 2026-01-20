'use client';

import { useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileMenu from '@/components/layout/MobileMenu';
import SummaryCard from '@/components/ui/SummaryCard';
import { summaryCards, calendarEvents } from '@/lib/data';
import { format } from 'date-fns';
import { Calendar, Clock, User, CheckCircle2, Circle, Phone, Mail, FileText, BarChart3, TrendingUp, ArrowRight } from 'lucide-react';

const recentActivities = [
  { id: '1', type: 'call', title: 'Phone call with John Doe', time: '2 hours ago', user: 'Sarah Williams' },
  { id: '2', type: 'email', title: 'Email sent to client', time: '4 hours ago', user: 'Mike Johnson' },
  { id: '3', type: 'task', title: 'Task completed: Review contract', time: '6 hours ago', user: 'Jane Smith' },
  { id: '4', type: 'meeting', title: 'Team meeting scheduled', time: '1 day ago', user: 'John Doe' },
  { id: '5', type: 'document', title: 'Document uploaded', time: '2 days ago', user: 'Sarah Williams' },
];

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'call':
      return <Phone className="text-blue-600" size={18} />;
    case 'email':
      return <Mail className="text-green-600" size={18} />;
    case 'task':
      return <CheckCircle2 className="text-purple-600" size={18} />;
    case 'meeting':
      return <Calendar className="text-orange-600" size={18} />;
    case 'document':
      return <FileText className="text-red-600" size={18} />;
    default:
      return <Circle className="text-gray-600" size={18} />;
  }
};

export default function Home() {
  const upcomingEvents = calendarEvents
    .filter(event => event.start >= new Date())
    .sort((a, b) => a.start.getTime() - b.start.getTime())
    .slice(0, 5);

  return (
    <div className="flex min-h-screen bg-white">
      <MobileMenu />
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <Header />
        <main className="pt-16 p-6 bg-white">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {summaryCards.map((card) => (
              <Link
                key={card.title}
                href={
                  card.title === 'Total Tasks' ? '/tasks' :
                  card.title === 'Upcoming Events' ? '/calendar' :
                  card.title === 'Open Matters' ? '/matters' :
                  '/bills'
                }
                className="block"
              >
                <SummaryCard
                  title={card.title}
                  value={card.value}
                  change={card.change}
                  icon={card.icon}
                  iconBg={card.iconBg}
                />
              </Link>
            ))}
          </div>

          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Upcoming Calendar Events */}
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">Upcoming Events</h2>
                <Link href="/calendar" className="text-sm text-[#1E5EFF] hover:underline flex items-center gap-1">
                  View All
                  <ArrowRight size={14} />
                </Link>
              </div>
              <div className="p-6">
                {upcomingEvents.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className={`w-1 h-full ${event.color} rounded`}></div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-gray-900">{event.title}</h3>
                          <div className="flex items-center gap-3 mt-1">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Clock size={12} />
                              <span>{format(event.start, 'MMM d, h:mm a')}</span>
                            </div>
                            {event.location && (
                              <div className="text-xs text-gray-500">{event.location}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="mx-auto mb-2 text-gray-400" size={32} />
                    <p className="text-sm">No upcoming events</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">Recent Activities</h2>
                <Link href="/activities" className="text-sm text-[#1E5EFF] hover:underline flex items-center gap-1">
                  View All
                  <ArrowRight size={14} />
                </Link>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-gray-900">{activity.title}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <User size={12} />
                            <span>{activity.user}</span>
                          </div>
                          <div className="text-xs text-gray-500">{activity.time}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Tasks by Status */}
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-bold text-gray-900">Tasks by Status</h2>
              </div>
              <div className="p-6">
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="mx-auto mb-2 text-gray-400" size={48} />
                    <p className="text-sm text-gray-500">Chart visualization</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">45</div>
                    <div className="text-xs text-gray-500 mt-1">Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">32</div>
                    <div className="text-xs text-gray-500 mt-1">In Progress</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">65</div>
                    <div className="text-xs text-gray-500 mt-1">Pending</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Revenue Summary */}
            <div className="bg-white rounded-lg shadow-card border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-bold text-gray-900">Revenue Summary</h2>
              </div>
              <div className="p-6">
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <TrendingUp className="mx-auto mb-2 text-gray-400" size={48} />
                    <p className="text-sm text-gray-500">Chart visualization</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">$125,000</div>
                    <div className="text-xs text-gray-500 mt-1">Total Revenue</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-green-600">+12%</div>
                    <div className="text-xs text-gray-500 mt-1">vs last month</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
