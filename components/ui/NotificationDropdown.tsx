'use client';

import { X, Bell, CheckCircle2, FileText, DollarSign, Clock } from 'lucide-react';

interface Notification {
  id: string;
  type: 'task' | 'event' | 'bill';
  message: string;
  timestamp: string;
  unread: boolean;
}

interface NotificationDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

const notifications: Notification[] = [
  { id: '1', type: 'task', message: 'New task assigned: Review client contract', timestamp: '2 minutes ago', unread: true },
  { id: '2', type: 'event', message: 'Meeting starting in 15 minutes: Standup Meeting', timestamp: '1 hour ago', unread: true },
  { id: '3', type: 'bill', message: 'Invoice INV-2024-001 has been paid', timestamp: '3 hours ago', unread: false },
  { id: '4', type: 'task', message: 'Task completed: Prepare quarterly report', timestamp: '1 day ago', unread: false },
];

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'task':
      return <CheckCircle2 className="text-blue-600" size={18} />;
    case 'event':
      return <Clock className="text-purple-600" size={18} />;
    case 'bill':
      return <DollarSign className="text-green-600" size={18} />;
    default:
      return <Bell className="text-gray-600" size={18} />;
  }
};

export default function NotificationDropdown({ isOpen, onClose }: NotificationDropdownProps) {
  if (!isOpen) return null;

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      
      {/* Dropdown Panel */}
      <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-modal border border-gray-200 z-50" style={{ borderRadius: '12px' }}>
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-base font-bold text-gray-900">Notifications</h3>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button className="text-xs font-medium text-[#1E5EFF] hover:text-[#1a52e6] transition-colors">
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={16} className="text-gray-400" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        {notifications.length > 0 ? (
          <div className="max-h-96 overflow-y-auto">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 border-b border-gray-100 hover:bg-blue-50/50 transition-colors cursor-pointer rounded-lg mx-2 my-1 ${
                  notification.unread ? 'bg-blue-50/30' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.timestamp}</p>
                  </div>
                  {notification.unread && (
                    <div className="flex-shrink-0 w-2 h-2 bg-[#1E5EFF] rounded-full mt-2"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <Bell className="mx-auto mb-3 text-gray-300" size={48} />
            <p className="text-sm text-gray-500">You're all caught up 🎉</p>
          </div>
        )}
      </div>
    </>
  );
}
