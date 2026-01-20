'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from 'lucide-react';
import { format, startOfMonth, addMonths, subMonths, getDaysInMonth, startOfWeek, addDays, isSameMonth, isSameDay } from 'date-fns';

export default function CalendarRightSidebar() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2020, 6));
  const [myCalendarsExpanded, setMyCalendarsExpanded] = useState(true);
  const [otherCalendarsExpanded, setOtherCalendarsExpanded] = useState(true);

  const monthStart = startOfMonth(currentMonth);
  const monthDays = getDaysInMonth(currentMonth);
  const firstDayOfWeek = startOfWeek(monthStart, { weekStartsOn: 0 });
  const daysInMonth = Array.from({ length: monthDays }, (_, i) => addDays(monthStart, i));
  const emptyDays = Array.from({ length: firstDayOfWeek.getDay() }, (_, i) => i);

  const nextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const prevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const today = new Date(2020, 6, 16);

  return (
    <aside className="w-full lg:w-80 bg-white border-l border-gray-200 p-5 lg:p-6 overflow-y-auto hidden lg:block shadow-soft">
      {/* Mini Calendar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={prevMonth} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
            <ChevronLeft size={18} />
          </button>
          <h3 className="font-bold text-gray-900 text-base">{format(currentMonth, 'MMMM, yyyy')}</h3>
          <button onClick={nextMonth} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
            <ChevronRight size={18} />
          </button>
        </div>
        
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
            <div key={day} className="text-xs text-gray-500 text-center font-semibold py-1.5">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-1">
          {emptyDays.map((_, idx) => (
            <div key={`empty-${idx}`} className="aspect-square"></div>
          ))}
          {daysInMonth.map((day) => {
            const isToday = isSameDay(day, today);
            return (
              <button
                key={day.toString()}
                className={`aspect-square text-sm rounded-lg transition-all duration-200 font-medium ${
                  isToday
                    ? 'bg-[#1E5EFF] text-white shadow-soft'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {format(day, 'd')}
              </button>
            );
          })}
        </div>
      </div>

      {/* My Calendars */}
      <div className="mb-6">
        <button
          onClick={() => setMyCalendarsExpanded(!myCalendarsExpanded)}
          className="w-full flex items-center justify-between mb-3 hover:opacity-80 transition-opacity"
        >
          <h3 className="font-bold text-gray-900 text-sm">My Calendars</h3>
          {myCalendarsExpanded ? <ChevronUp size={18} className="text-gray-500" /> : <ChevronDown size={18} className="text-gray-500" />}
        </button>
        {myCalendarsExpanded && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between p-2.5 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500 cursor-pointer" defaultChecked />
                <span className="text-sm font-medium text-gray-700">Marvin McKinney</span>
              </div>
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            </div>
            <div className="flex items-center justify-between p-2.5 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500 cursor-pointer" />
                <span className="text-sm font-medium text-gray-700">Devon Lane</span>
              </div>
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            </div>
            <div className="flex items-center justify-between p-2.5 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-purple-500 focus:ring-purple-500 cursor-pointer" defaultChecked />
                <span className="text-sm font-medium text-gray-700">Darlene Robertson</span>
              </div>
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            </div>
          </div>
        )}
      </div>

      {/* Other Calendars */}
      <div>
        <button
          onClick={() => setOtherCalendarsExpanded(!otherCalendarsExpanded)}
          className="w-full flex items-center justify-between mb-3 hover:opacity-80 transition-opacity"
        >
          <h3 className="font-bold text-gray-900 text-sm">Other Calendars</h3>
          {otherCalendarsExpanded ? <ChevronUp size={18} className="text-gray-500" /> : <ChevronDown size={18} className="text-gray-500" />}
        </button>
        {otherCalendarsExpanded && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between p-2.5 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500 cursor-pointer" />
                <span className="text-sm font-medium text-gray-700">Marvin McKinney</span>
              </div>
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            </div>
            <div className="flex items-center justify-between p-2.5 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500 cursor-pointer" />
                <span className="text-sm font-medium text-gray-700">Devon Lane</span>
              </div>
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
