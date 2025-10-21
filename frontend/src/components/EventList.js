import React from 'react';
import EventCard from './EventCard';
import './EventList.css';

function EventList({ events, onBookEvent, onViewBookings }) {
  if (events.length === 0) {
    return (
      <div className="no-events">
        <p>No events available at the moment.</p>
      </div>
    );
  }

  return (
    <div className="event-list">
      {events.map(event => (
        <EventCard
          key={event._id}
          event={event}
          onBook={() => onBookEvent(event)}
          onViewBookings={() => onViewBookings(event)}
        />
      ))}
    </div>
  );
}

export default EventList;
