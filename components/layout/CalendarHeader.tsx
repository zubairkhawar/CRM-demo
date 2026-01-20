'use client';

import { useState } from 'react';
import { Search, Clock, Plus, Bell, ChevronDown, Play } from 'lucide-react';
import NotificationDropdown from '@/components/ui/NotificationDropdown';
import UserDropdown from '@/components/ui/UserDropdown';

export default function CalendarHeader() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-gray-200 text-gray-900 flex items-center justify-between px-4 lg:px-6 fixed top-0 left-0 lg:left-64 right-0 z-40 shadow-card">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="pl-10 pr-4 py-2 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent text-sm w-64 transition-all"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors border border-gray-200">
          <span className="text-sm font-medium text-gray-700">Recent</span>
          <ChevronDown size={16} className="text-gray-500" />
        </div>
      </div>

      {/* Middle Section */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg border border-gray-200">
          <Play size={14} fill="currentColor" className="text-gray-600" />
          <span className="text-sm font-medium text-gray-700">00:00:00</span>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Clock size={20} className="text-gray-600" />
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] text-white rounded-lg hover:bg-[#1a52e6] transition-colors font-semibold text-sm shadow-soft">
          <Plus size={16} />
          CREATE NEW
        </button>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 relative">
        <div className="relative">
          <button 
            onClick={() => {
              setNotificationsOpen(!notificationsOpen);
              setUserMenuOpen(false);
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative"
          >
            <Bell size={20} className="text-gray-600" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-soft">
              3
            </span>
          </button>
          <NotificationDropdown 
            isOpen={notificationsOpen} 
            onClose={() => setNotificationsOpen(false)} 
          />
        </div>
        <div className="relative">
          <div 
            onClick={() => {
              setUserMenuOpen(!userMenuOpen);
              setNotificationsOpen(false);
            }}
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors"
          >
            <div className="w-8 h-8 bg-[#1E5EFF] rounded-full flex items-center justify-center text-white text-sm font-semibold shadow-soft">
              AM
            </div>
            <ChevronDown size={16} className="text-gray-500" />
          </div>
          <UserDropdown 
            isOpen={userMenuOpen} 
            onClose={() => setUserMenuOpen(false)} 
          />
        </div>
      </div>
    </header>
  );
}
