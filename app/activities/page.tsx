import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileMenu from '@/components/layout/MobileMenu';
import { Plus, Filter, Search, Clock, User, Phone, Mail, FileText, MoreVertical } from 'lucide-react';

const activities = [
  { id: '1', type: 'call', title: 'Phone call with John Doe', date: '2024-01-15 10:30 AM', user: 'Sarah Williams', description: 'Discussed project requirements and timeline' },
  { id: '2', type: 'email', title: 'Email sent to client', date: '2024-01-15 2:15 PM', user: 'Mike Johnson', description: 'Sent contract proposal for review' },
  { id: '3', type: 'meeting', title: 'Team meeting', date: '2024-01-14 3:00 PM', user: 'Jane Smith', description: 'Quarterly review and planning session' },
  { id: '4', type: 'note', title: 'Added note to matter', date: '2024-01-14 11:00 AM', user: 'John Doe', description: 'Updated case notes with new information' },
  { id: '5', type: 'call', title: 'Follow-up call', date: '2024-01-13 4:30 PM', user: 'Sarah Williams', description: 'Followed up on pending items' },
];

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'call':
      return <Phone className="text-blue-600" size={20} />;
    case 'email':
      return <Mail className="text-green-600" size={20} />;
    case 'meeting':
      return <Clock className="text-purple-600" size={20} />;
    case 'note':
      return <FileText className="text-orange-600" size={20} />;
    default:
      return <Clock className="text-gray-600" size={20} />;
  }
};

export default function ActivitiesPage() {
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
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Activities</h1>
              <p className="text-sm text-gray-500">Track all your activities and interactions.</p>
            </div>

            {/* Action Bar */}
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">User</label>
                  <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1E5EFF]">
                    <option value="all">All Users</option>
                    <option value="sarah">Sarah Williams</option>
                    <option value="mike">Mike Johnson</option>
                    <option value="jane">Jane Smith</option>
                    <option value="john">John Doe</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Type</label>
                  <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1E5EFF]">
                    <option value="all">All Types</option>
                    <option value="call">Call</option>
                    <option value="email">Email</option>
                    <option value="meeting">Meeting</option>
                    <option value="note">Note</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Date Range</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1E5EFF]"
                  />
                </div>
                <div className="flex items-end">
                  <button className="w-full px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft flex items-center justify-center gap-2">
                    <Plus size={16} />
                    New Activity
                  </button>
                </div>
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search activities..."
                  className="w-full pl-10 pr-4 py-2 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent text-sm"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              </div>
            </div>

            {/* Activities Timeline */}
            <div className="divide-y divide-gray-200">
              {activities.map((activity) => (
                <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900">{activity.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Clock size={14} />
                              <span>{activity.date}</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <User size={14} />
                              <span>{activity.user}</span>
                            </div>
                          </div>
                        </div>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <MoreVertical className="text-gray-400" size={18} />
                        </button>
                      </div>
                    </div>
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
