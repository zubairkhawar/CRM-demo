'use client';

import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import MobileMenu from '@/components/layout/MobileMenu';
import { User, Bell, Lock, Globe, CreditCard, Database, Save, Users, Shield, Calendar as CalendarIcon } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen bg-white">
      <MobileMenu />
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <Header />
        <main className="pt-16 p-6">
          <div className="max-w-4xl">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Settings</h1>
              <p className="text-sm text-gray-500">Manage your account settings and preferences.</p>
            </div>

            {/* Settings Sections */}
            <div className="space-y-6">
              {/* Profile Settings */}
              <div className="bg-white rounded-lg shadow-card border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <User className="text-[#1E5EFF]" size={20} />
                    <h2 className="text-lg font-bold text-gray-900">Profile Settings</h2>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue="Amanda Myer"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="amanda.myer@example.com"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      defaultValue="+1 (555) 123-4567"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent"
                    />
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft">
                    <Save size={16} />
                    Save Changes
                  </button>
                </div>
              </div>

              {/* Notification Settings */}
              <div className="bg-white rounded-lg shadow-card border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <Bell className="text-[#1E5EFF]" size={20} />
                    <h2 className="text-lg font-bold text-gray-900">Notification Settings</h2>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Email Notifications</h3>
                      <p className="text-xs text-gray-500">Receive email notifications for important updates</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded border-gray-300 text-[#1E5EFF] focus:ring-[#1E5EFF]" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Push Notifications</h3>
                      <p className="text-xs text-gray-500">Receive push notifications on your device</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded border-gray-300 text-[#1E5EFF] focus:ring-[#1E5EFF]" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">SMS Notifications</h3>
                      <p className="text-xs text-gray-500">Receive SMS notifications for urgent matters</p>
                    </div>
                    <input type="checkbox" className="rounded border-gray-300 text-[#1E5EFF] focus:ring-[#1E5EFF]" />
                  </div>
                </div>
              </div>

              {/* Security Settings */}
              <div className="bg-white rounded-lg shadow-card border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <Lock className="text-[#1E5EFF]" size={20} />
                    <h2 className="text-lg font-bold text-gray-900">Security Settings</h2>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent"
                    />
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold shadow-soft">
                    <Save size={16} />
                    Update Password
                  </button>
                </div>
              </div>

              {/* Preferences */}
              <div className="bg-white rounded-lg shadow-card border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <Globe className="text-[#1E5EFF]" size={20} />
                    <h2 className="text-lg font-bold text-gray-900">Preferences</h2>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                    <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent">
                      <option>English</option>
                      <option>Spanish</option>
                      <option>French</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time Zone</label>
                    <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent">
                      <option>UTC-5 (Eastern Time)</option>
                      <option>UTC-8 (Pacific Time)</option>
                      <option>UTC+0 (GMT)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
                    <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E5EFF] focus:border-transparent">
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Team Management */}
              <div className="bg-white rounded-lg shadow-card border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <Users className="text-[#1E5EFF]" size={20} />
                    <h2 className="text-lg font-bold text-gray-900">Team Management</h2>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">John Doe</h3>
                      <p className="text-xs text-gray-500">john.doe@example.com</p>
                    </div>
                    <select className="px-3 py-1 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1E5EFF]">
                      <option>Admin</option>
                      <option>Manager</option>
                      <option>Member</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Jane Smith</h3>
                      <p className="text-xs text-gray-500">jane.smith@example.com</p>
                    </div>
                    <select className="px-3 py-1 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1E5EFF]">
                      <option>Manager</option>
                      <option>Admin</option>
                      <option>Member</option>
                    </select>
                  </div>
                  <button className="w-full px-4 py-2 border-2 border-[#1E5EFF] text-[#1E5EFF] rounded-lg hover:bg-[#1E5EFF]/5 transition-colors font-semibold text-sm">
                    + Invite Team Member
                  </button>
                </div>
              </div>

              {/* Permissions & Roles */}
              <div className="bg-white rounded-lg shadow-card border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <Shield className="text-[#1E5EFF]" size={20} />
                    <h2 className="text-lg font-bold text-gray-900">Permissions & Roles</h2>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">Admin Role</h3>
                        <p className="text-xs text-gray-500">Full access to all features</p>
                      </div>
                      <button className="px-4 py-2 text-sm text-[#1E5EFF] hover:bg-[#1E5EFF]/5 rounded-lg transition-colors">
                        Edit
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">Manager Role</h3>
                        <p className="text-xs text-gray-500">Access to most features</p>
                      </div>
                      <button className="px-4 py-2 text-sm text-[#1E5EFF] hover:bg-[#1E5EFF]/5 rounded-lg transition-colors">
                        Edit
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">Member Role</h3>
                        <p className="text-xs text-gray-500">Limited access</p>
                      </div>
                      <button className="px-4 py-2 text-sm text-[#1E5EFF] hover:bg-[#1E5EFF]/5 rounded-lg transition-colors">
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Calendar Sync */}
              <div className="bg-white rounded-lg shadow-card border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <CalendarIcon className="text-[#1E5EFF]" size={20} />
                    <h2 className="text-lg font-bold text-gray-900">Calendar Sync</h2>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Google Calendar</h3>
                      <p className="text-xs text-gray-500">Sync your events with Google Calendar</p>
                    </div>
                    <button className="px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold">
                      Connect
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Outlook Calendar</h3>
                      <p className="text-xs text-gray-500">Sync your events with Outlook</p>
                    </div>
                    <button className="px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-colors text-sm font-semibold">
                      Connect
                    </button>
                  </div>
                </div>
              </div>

              {/* Billing & Subscription */}
              <div className="bg-white rounded-lg shadow-card border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <CreditCard className="text-[#1E5EFF]" size={20} />
                    <h2 className="text-lg font-bold text-gray-900">Billing & Subscription</h2>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-gray-900">Current Plan</h3>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Active</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 mb-1">Professional</p>
                    <p className="text-sm text-gray-500">$99/month</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Next Billing Date</span>
                      <span className="font-semibold text-gray-900">February 1, 2024</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Payment Method</span>
                      <span className="font-semibold text-gray-900">•••• •••• •••• 4242</span>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4 border-t border-gray-200">
                    <button className="flex-1 px-4 py-2 border-2 border-[#1E5EFF] text-[#1E5EFF] rounded-lg hover:bg-[#1E5EFF]/5 transition-colors font-semibold text-sm">
                      Change Plan
                    </button>
                    <button className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-sm">
                      Update Payment
                    </button>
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
