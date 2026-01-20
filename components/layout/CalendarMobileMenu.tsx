'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, LayoutDashboard, Calendar as CalendarIcon, FileText, Folder, Users, Clock, CreditCard, Globe, FileStack, BarChart3, Settings, ChevronRight } from 'lucide-react';

const navigationItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: CalendarIcon, label: 'Calendar', path: '/calendar' },
  { icon: FileText, label: 'Tasks', path: '/tasks' },
  { icon: Folder, label: 'Matters', path: '/matters' },
  { icon: Users, label: 'Contacts', path: '/contacts' },
  { icon: Clock, label: 'Activities', path: '/activities' },
  { icon: CreditCard, label: 'Bills', path: '/bills' },
  { icon: Globe, label: 'Accounts', path: '/accounts' },
  { icon: FileStack, label: 'Documents', path: '/documents' },
  { icon: BarChart3, label: 'Reports', path: '/reports' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function CalendarMobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg border border-gray-200"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 z-50 lg:hidden flex flex-col shadow-modal">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#1E5EFF] rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-soft">
                  C
                </div>
                <span className="text-xl font-bold text-gray-900">CRM</span>
              </div>
            </div>
            <nav className="flex-1 overflow-y-auto py-4">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;
                
                return (
                  <Link
                    key={item.label}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between gap-3 px-6 py-3 mx-2 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-[#1E5EFF] text-white shadow-soft'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={20} className={isActive ? 'text-white' : 'text-gray-600'} />
                      <span className={`font-medium text-sm ${isActive ? 'text-white' : 'text-gray-700'}`}>
                        {item.label}
                      </span>
                    </div>
                    <ChevronRight 
                      size={16} 
                      className={isActive ? 'text-white/70' : 'text-gray-400'} 
                    />
                  </Link>
                );
              })}
            </nav>
          </div>
        </>
      )}
    </>
  );
}
