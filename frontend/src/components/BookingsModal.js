import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X, Users, Mail, Calendar, Building, BookOpen, GraduationCap, Phone } from 'lucide-react';
import './BookingsModal.css';

const API_URL = 'http://localhost:5000/api';

function BookingsModal({ event, onClose }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_URL}/events/${event._id}/bookings`);
        setBookings(response.data.bookings);
        setError(null);
      } catch (err) {
        setError('Failed to load bookings');
        console.error('Error fetching bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchBookings();
  }, [event._id]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="bookings-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>

        <h2 className="bookings-modal-title">
          <Users size={28} />
          Registered Users
        </h2>
        <h3 className="bookings-event-title">{event.title}</h3>

        <div className="bookings-stats">
          <div className="stat-item">
            <span className="stat-label">Total Registrations:</span>
            <span className="stat-value">{bookings.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Available Seats:</span>
            <span className="stat-value">{event.availableSeats}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Capacity:</span>
            <span className="stat-value">{event.capacity}</span>
          </div>
        </div>

        {loading && (
          <div className="bookings-loading">
            <div className="spinner"></div>
            <p>Loading bookings...</p>
          </div>
        )}

        {error && (
          <div className="bookings-error">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && bookings.length === 0 && (
          <div className="no-bookings">
            <Users size={48} />
            <p>No registrations yet</p>
            <span>Be the first to register for this event!</span>
          </div>
        )}

        {!loading && !error && bookings.length > 0 && (
          <div className="bookings-list">
            {bookings.map((booking, index) => (
              <div key={booking._id || index} className="booking-card">
                <div className="booking-number">#{index + 1}</div>
                <div className="booking-info">
                  <div className="booking-detail">
                    <Users size={18} />
                    <span className="booking-name">{booking.name}</span>
                  </div>
                  <div className="booking-detail">
                    <Mail size={18} />
                    <span className="booking-email">{booking.email}</span>
                  </div>
                  <div className="booking-detail">
                    <Building size={18} />
                    <span>{booking.institution}</span>
                  </div>
                  <div className="booking-detail-row">
                    <div className="booking-detail">
                      <BookOpen size={18} />
                      <span>{booking.department}</span>
                    </div>
                    <div className="booking-detail">
                      <GraduationCap size={18} />
                      <span>{booking.year}</span>
                    </div>
                  </div>
                  <div className="booking-detail">
                    <Phone size={18} />
                    <span>{booking.phoneNumber}</span>
                  </div>
                  <div className="booking-detail">
                    <Calendar size={18} />
                    <span className="booking-date">
                      {new Date(booking.bookedAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingsModal;
