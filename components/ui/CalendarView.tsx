'use client';

import { useState } from 'react';
import { CalendarEvent } from '@/types';
import { format, startOfWeek, addDays, isSameDay, getHours, getMinutes } from 'date-fns';
import { ChevronLeft, ChevronRight, Plus, ChevronDown } from 'lucide-react';

interface CalendarViewProps {
  events: CalendarEvent[];
  selectedEvent: CalendarEvent | null;
  onEventSelect: (event: CalendarEvent | null) => void;
}

export default function CalendarView({ events, selectedEvent, onEventSelect }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2020, 6, 20));

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const hours = Array.from({ length: 15 }, (_, i) => i + 8); // 8 AM to 10 PM

  const getEventsForDay = (day: Date) => {
    return events.filter(event => isSameDay(event.start, day));
  };

  const getEventPosition = (event: CalendarEvent) => {
    const startHour = getHours(event.start);
    const startMin = getMinutes(event.start);
    const endHour = getHours(event.end);
    const endMin = getMinutes(event.end);
    
    // Calculate position in minutes from 8 AM (480 minutes)
    const startMinutes = (startHour * 60 + startMin) - (8 * 60);
    const endMinutes = (endHour * 60 + endMin) - (8 * 60);
    
    // 60px per hour = 1px per minute
    const top = startMinutes;
    const height = endMinutes - startMinutes;
    
    return { top, height };
  };

  const handleEventClick = (event: CalendarEvent, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedEvent?.id === event.id) {
      onEventSelect(null);
    } else {
      onEventSelect(event);
    }
  };

  const nextWeek = () => {
    setCurrentDate(addDays(currentDate, 7));
  };

  const prevWeek = () => {
    setCurrentDate(addDays(currentDate, -7));
  };

  const goToToday = () => {
    setCurrentDate(new Date(2020, 6, 20));
  };

  const formatDateUppercase = (date: Date) => {
    const day = format(date, 'd');
    const month = format(date, 'MMMM').toUpperCase();
    const year = format(date, 'yyyy');
    return `${day} ${month}, ${year}`;
  };

  return (
    <div className="flex-1 bg-white relative">
      {/* Calendar Controls */}
      <div className="p-5 border-b border-gray-200 bg-white flex flex-wrap items-center justify-between gap-4 shadow-soft">
        <div className="flex items-center gap-3">
          <button
            onClick={goToToday}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold text-gray-700 transition-all duration-200 shadow-soft"
          >
            TODAY
          </button>
          <div className="flex items-center gap-1">
            <button
              onClick={prevWeek}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextWeek}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <div className="px-4 py-2 bg-gray-50 rounded-lg text-sm font-semibold text-gray-700 flex items-center gap-2 border border-gray-200">
            {formatDateUppercase(currentDate)}
            <ChevronDown size={16} className="text-gray-500" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
            AGENDA
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
            DAY
          </button>
          <button className="px-4 py-2 text-sm font-semibold bg-[#1E5EFF] text-white rounded-lg shadow-soft">
            WEEK
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
            MONTH
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-1">
            MORE
            <ChevronDown size={14} />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#1E5EFF] hover:bg-[#1a52e6] text-white rounded-lg transition-all duration-200 text-sm font-semibold shadow-card">
            <Plus size={16} />
            NEW EVENT
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="overflow-x-auto calendar-grid-container">
        <div className="min-w-[1000px] relative">
          {/* Header Row */}
          <div className="grid grid-cols-8 border-b border-gray-200 bg-gray-50">
            <div className="p-4 border-r border-gray-200"></div>
            {weekDays.map((day) => (
              <div key={day.toString()} className="p-4 border-r border-gray-200 last:border-r-0 text-center">
                <div className="text-xs text-gray-500 uppercase mb-1 font-semibold tracking-wide">{format(day, 'EEE')}</div>
                <div className="text-sm font-bold text-gray-900">{format(day, 'd/M/yyyy')}</div>
              </div>
            ))}
          </div>

          {/* All Day Row */}
          <div className="grid grid-cols-8 border-b border-gray-200 bg-white">
            <div className="p-3 border-r border-gray-200 bg-gray-50 text-xs font-semibold text-gray-700">
              All Day
            </div>
            {weekDays.map((day) => (
              <div key={day.toString()} className="p-2 border-r border-gray-200 last:border-r-0 min-h-[40px] bg-white">
                {/* All day events can go here */}
              </div>
            ))}
          </div>

          {/* Time Grid */}
          <div className="relative bg-white">
            {hours.map((hour) => (
              <div key={hour} className="grid grid-cols-8 border-b border-gray-100">
                <div className="p-3 border-r border-gray-200 text-xs text-gray-500 font-medium bg-gray-50">
                  {hour < 12 ? `${hour}:00 am` : hour === 12 ? '12:00 pm' : `${hour - 12}:00 pm`}
                </div>
                {weekDays.map((day) => (
                  <div
                    key={`${day}-${hour}`}
                    className="p-1 border-r border-gray-100 last:border-r-0 min-h-[60px] relative bg-white hover:bg-gray-50/50 transition-colors"
                  >
                    {/* Half hour marker */}
                    <div className="absolute top-1/2 left-0 right-0 border-t border-gray-100"></div>
                  </div>
                ))}
              </div>
            ))}
            
            {/* Events overlay - positioned absolutely within the time grid container */}
            <div className="absolute inset-0 pointer-events-none" style={{ top: '120px' }}>
              {weekDays.map((day) => {
                const dayEvents = getEventsForDay(day);
                return dayEvents.map((event) => {
                  const { top, height } = getEventPosition(event);
                  const dayIndex = weekDays.findIndex(d => isSameDay(d, day));
                  const isSelected = selectedEvent?.id === event.id;
                  
                  return (
                    <div
                      key={event.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEventClick(event, e);
                      }}
                      className={`absolute ${event.color} text-white rounded-lg p-2 cursor-pointer hover:opacity-90 transition-all duration-200 z-10 shadow-card pointer-events-auto ${
                        isSelected ? 'ring-2 ring-[#1E5EFF] ring-offset-2' : 'hover:shadow-lg'
                      }`}
                      style={{
                        left: `calc(${(dayIndex + 1) * (100 / 8)}% + 4px)`,
                        width: `calc(${100 / 8}% - 8px)`,
                        top: `${top}px`,
                        height: `${Math.max(height, 30)}px`,
                        minHeight: '30px'
                      }}
                    >
                      <div className="text-xs font-medium truncate">
                        {height < 40 ? (event.title.length > 10 ? `${event.title.substring(0, 10)}...` : event.title) : event.title}
                      </div>
                      {height >= 40 && (
                        <div className="text-xs opacity-90 mt-1">
                          {format(event.start, 'h:mm a')} - {format(event.end, 'h:mm a')}
                        </div>
                      )}
                    </div>
                  );
                });
              })}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
