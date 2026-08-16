
import React, { useState } from 'react';
import { X, Clock, Calendar, Users, GamepadIcon, Trash2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Event {
  id: string;
  title: string;
  description: string | null;
  game: string;
  division: string | null;
  event_date: string;
  event_time: string;
  is_recurring: boolean | null;
  recurrence_day: number | null;
}

interface EventDetailsModalProps {
  event: Event | null;
  onClose: () => void;
  onEdit?: (event: Event) => void;
  onDelete?: () => void;
  canEdit?: boolean;
}

const EventDetailsModal: React.FC<EventDetailsModalProps> = ({
  event,
  onClose,
  onEdit,
  onDelete,
  canEdit = false
}) => {
  const [deleting, setDeleting] = useState(false);
  
  if (!event) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getDayName = (dayNumber: number) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[dayNumber];
  };

  const handleDelete = async () => {
    if (!event) return;
    
    setDeleting(true);
    try {
      // Extract the original event ID - for recurring events, remove the date suffix
      let eventId = event.id;
      if (event.id.includes('-') && event.is_recurring) {
        // For recurring events with synthetic IDs like "uuid-2025-07-15"
        eventId = event.id.split('-').slice(0, -3).join('-'); // Remove last 3 parts (year-month-day)
      }
      
      console.log('Attempting to delete event:', {
        originalEventId: event.id,
        extractedEventId: eventId,
        isRecurring: event.is_recurring,
        eventTitle: event.title
      });
      
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId);

      if (error) {
        console.error('Supabase delete error:', error);
        throw error;
      }
      
      console.log('Event deleted successfully');
      
      const eventType = event.is_recurring ? 'recurring event' : 'event';
      toast.success(`${eventType.charAt(0).toUpperCase() + eventType.slice(1)} deleted successfully!`);
      
      // Call onDelete to refresh the calendar
      if (onDelete) {
        onDelete();
      }
      onClose();
    } catch (error: any) {
      console.error('Error deleting event:', error);
      console.error('Delete error details:', {
        message: error?.message,
        code: error?.code,
        details: error?.details,
        hint: error?.hint,
        eventId: event.id,
        isRecurring: event.is_recurring
      });
      
      let errorMessage = 'Failed to delete event';
      if (error?.message) {
        errorMessage += `: ${error.message}`;
      }
      
      toast.error(errorMessage);
    } finally {
      setDeleting(false);
    }
  };

  const gameColors = {
    'Apex Legends': 'bg-brand-clay',
    'Valorant': 'bg-brand-ember',
    'Call of Duty': 'bg-green-600',
    'Siege X': 'bg-blue-600',
    'Call of Duty Mobile': 'bg-purple-600'
  };

  return (
    <div className="fixed inset-0 bg-brand-soil/80 flex items-center justify-center z-50 p-4">
      <div className="ntg-surface-card p-6 w-full max-w-lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="brand-display text-2xl font-bold text-brand-ash">{event.title}</h2>
          <button
            onClick={onClose}
            className="text-brand-loam hover:text-brand-ash"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4">
          {/* Game and Division */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <GamepadIcon className="text-brand-loam mr-2" size={20} />
              <span className="text-brand-ash font-medium">{event.game}</span>
              <div 
                className={`w-3 h-3 rounded-full ml-2 ${gameColors[event.game as keyof typeof gameColors] || 'bg-brand-dust'}`}
              />
            </div>
            {event.division && (
              <div className="flex items-center">
                <Users className="text-brand-loam mr-2" size={20} />
                <span className="text-brand-ash font-medium">{event.division}</span>
              </div>
            )}
          </div>

          {/* Date and Time */}
          <div className="bg-brand-stratum rounded-lg p-4 space-y-3 border border-brand-line">
            {event.is_recurring ? (
              <div className="flex items-center">
                <Calendar className="text-brand-dust mr-2" size={20} />
                <div>
                  <span className="brand-signal text-brand-ash">
                    Every {event.recurrence_day !== null ? getDayName(event.recurrence_day) : 'Week'}
                  </span>
                  <div className="brand-signal text-brand-dust text-[10px] mt-0.5">Recurring weekly event</div>
                </div>
              </div>
            ) : (
              <div className="flex items-center">
                <Calendar className="text-brand-dust mr-2" size={20} />
                <div>
                  <span className="brand-signal text-brand-ash">{formatDate(event.event_date)}</span>
                  <div className="brand-signal text-brand-dust text-[10px] mt-0.5">One-time event</div>
                </div>
              </div>
            )}

            <div className="flex items-center">
              <Clock className="text-brand-dust mr-2" size={20} />
              <span className="brand-signal text-brand-ash">{formatTime(event.event_time)}</span>
            </div>
          </div>

          {/* Description */}
          {event.description && (
            <div className="bg-brand-stratum rounded-lg p-4 border border-brand-line">
              <h4 className="text-brand-ash font-medium mb-2">Description</h4>
              <p className="text-brand-loam text-sm leading-relaxed">{event.description}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 ntg-btn-ghost py-3 px-4"
            >
              Close
            </button>
            {canEdit && onEdit && (
              <button
                onClick={() => onEdit(event)}
                className="flex-1 ntg-btn-ghost py-3 px-4 border-brand-ember/50 text-brand-ember"
              >
                Edit Event
              </button>
            )}
            {canEdit && (
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex items-center justify-center ntg-btn-primary py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
              >
                <Trash2 size={16} className="mr-2" />
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsModal;
