'use client';

import { X, User, Settings, HelpCircle, LogOut, ChevronDown } from 'lucide-react';

interface UserDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UserDropdown({ isOpen, onClose }: UserDropdownProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      
      {/* Dropdown Panel */}
      <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-modal border border-gray-200 z-50" style={{ borderRadius: '12px' }}>
        {/* Top Section */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-[#1E5EFF] rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-soft">
              AM
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 truncate">Amanda Myer</h3>
              <p className="text-xs text-gray-500 truncate">amanda.myer@example.com</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="py-2">
          <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 rounded-lg transition-colors text-left">
            <User size={18} className="text-gray-500" />
            <span>Profile</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 rounded-lg transition-colors text-left">
            <Settings size={18} className="text-gray-500" />
            <span>Account Settings</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 rounded-lg transition-colors text-left">
            <Settings size={18} className="text-gray-500" />
            <span>Preferences</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 rounded-lg transition-colors text-left">
            <HelpCircle size={18} className="text-gray-500" />
            <span>Help Center</span>
          </button>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-1"></div>

        {/* Logout */}
        <div className="py-2">
          <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors text-left">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}
