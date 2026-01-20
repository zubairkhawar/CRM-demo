'use client';

import { CalendarEvent } from '@/types';
import { format } from 'date-fns';
import { X, Clock, MapPin, FileText, Users } from 'lucide-react';

interface EventDetailModalProps {
  event: CalendarEvent;
  onClose: () => void;
}

export default function EventDetailModal({ event, onClose }: EventDetailModalProps) {
  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div 
          className="bg-white rounded-xl shadow-modal w-full max-w-md pointer-events-auto animate-in fade-in zoom-in duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className={`${event.color} text-white p-5 rounded-t-xl flex items-center justify-between`}>
            <h3 className="font-bold text-lg">{event.title}</h3>
            <button 
              onClick={onClose}
              className="hover:bg-white/20 rounded-lg p-1.5 transition-colors"
            >
              <X size={20} className="text-white" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Clock className="text-gray-400 mt-0.5 flex-shrink-0" size={20} />
              <div className="text-sm text-gray-700">
                <p className="font-semibold text-gray-900">{format(event.start, 'EEEE, MMM d, yyyy')}</p>
                <p className="text-gray-600">{format(event.start, 'h:mm a')} - {format(event.end, 'h:mm a')}</p>
              </div>
            </div>

            {event.location && (
              <div className="flex items-start gap-3">
                <MapPin className="text-gray-400 mt-0.5 flex-shrink-0" size={20} />
                <p className="text-sm text-gray-700">{event.location}</p>
              </div>
            )}

            {event.routine && (
              <div className="flex items-start gap-3">
                <FileText className="text-gray-400 mt-0.5 flex-shrink-0" size={20} />
                <p className="text-sm text-gray-700 font-medium">{event.routine}</p>
              </div>
            )}

            {event.attendees && event.attendees.length > 0 && (
              <div className="flex items-start gap-3">
                <Users className="text-gray-400 mt-0.5 flex-shrink-0" size={20} />
                <div>
                  {event.attendees.map((attendee, idx) => (
                    <p key={idx} className="text-sm text-gray-700">{attendee}</p>
                  ))}
                </div>
              </div>
            )}

            {event.description && (
              <div className="flex items-start gap-3">
                <FileText className="text-gray-400 mt-0.5 flex-shrink-0" size={20} />
                <p className="text-sm text-gray-700">{event.description}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button className="flex-1 px-4 py-2.5 border-2 border-[#1E5EFF] text-[#1E5EFF] rounded-lg hover:bg-[#1E5EFF]/5 transition-colors font-semibold text-sm">
                EDIT
              </button>
              <button className="flex-1 px-4 py-2.5 bg-[#1E5EFF] text-white rounded-lg hover:bg-[#1a52e6] transition-colors font-semibold text-sm shadow-soft">
                ADD TIME
              </button>
              <button className="flex-1 px-4 py-2.5 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-sm">
                DELETE
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
