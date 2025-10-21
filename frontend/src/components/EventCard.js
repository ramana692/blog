import React from 'react';
import { Calendar, Clock, MapPin, Users, Eye } from 'lucide-react';
import './EventCard.css';

function EventCard({ event, onBook, onViewBookings }) {
  const { title, description, date, time, location, image, availableSeats, isFullyBooked, bookedUsers } = event;
  const registeredCount = bookedUsers ? bookedUsers.length : 0;

  return (
    <div className="event-card">
      <div className="event-image-container">
        <img src={image} alt={title} className="event-image" />
        {isFullyBooked && (
          <div className="fully-booked-badge">Fully Booked</div>
        )}
      </div>
      
      <div className="event-content">
        <h3 className="event-title">{title}</h3>
        <p className="event-description">{description}</p>
        
        <div className="event-details">
          <div className="event-detail">
            <Calendar size={18} />
            <span>{date}</span>
          </div>
          
          <div className="event-detail">
            <Clock size={18} />
            <span>{time}</span>
          </div>
          
          <div className="event-detail">
            <MapPin size={18} />
            <span>{location}</span>
          </div>
          
          <div className="event-detail">
            <Users size={18} />
            <span>{availableSeats} seats available</span>
          </div>
        </div>
        
        <div className="event-actions">
          <button
            className={`book-button ${isFullyBooked ? 'disabled' : ''}`}
            onClick={onBook}
            disabled={isFullyBooked}
          >
            {isFullyBooked ? 'Fully Booked' : 'Register Now'}
          </button>
          
          {registeredCount > 0 && (
            <button
              className="view-bookings-button"
              onClick={onViewBookings}
              title="View registered users"
            >
              <Eye size={18} />
              <span>View {registeredCount} {registeredCount === 1 ? 'Registration' : 'Registrations'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventCard;
