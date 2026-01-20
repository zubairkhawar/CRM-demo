'use client';

import { useState } from 'react';
import CalendarSidebar from '@/components/layout/CalendarSidebar';
import CalendarHeader from '@/components/layout/CalendarHeader';
import CalendarMobileMenu from '@/components/layout/CalendarMobileMenu';
import CalendarView from '@/components/ui/CalendarView';
import CalendarRightSidebar from '@/components/ui/CalendarRightSidebar';
import EventDetailModal from '@/components/ui/EventDetailModal';
import { calendarEvents } from '@/lib/data';
import { CalendarEvent } from '@/types';

export default function CalendarPage() {
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  return (
    <div className="flex min-h-screen bg-white">
      <CalendarMobileMenu />
      <CalendarSidebar />
      <div className="flex-1 lg:ml-64 flex flex-col">
        <CalendarHeader />
        <div className="flex flex-col lg:flex-row pt-16 flex-1">
          <CalendarView events={calendarEvents} onEventSelect={setSelectedEvent} selectedEvent={selectedEvent} />
          <CalendarRightSidebar />
        </div>
      </div>
      {selectedEvent && (
        <EventDetailModal 
          event={selectedEvent} 
          onClose={() => setSelectedEvent(null)} 
        />
      )}
    </div>
  );
}
