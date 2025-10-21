import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import EventList from '../components/EventList';
import BookingModal from '../components/BookingModal';
import BookingsModal from '../components/BookingsModal';
import './Home.css';

const API_URL = 'http://localhost:5000/api';

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showBookingsModal, setShowBookingsModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/events`);
      setEvents(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load events. Please try again.');
      console.error('Error fetching events:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookEvent = (event) => {
    setSelectedEvent(event);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedEvent(null);
  };

  const handleBookingSuccess = () => {
    fetchEvents(); // Refresh events to update availability
    handleCloseModal();
  };

  const handleViewBookings = (event) => {
    setSelectedEvent(event);
    setShowBookingsModal(true);
  };

  const handleCloseBookingsModal = () => {
    setShowBookingsModal(false);
    setSelectedEvent(null);
  };

  return (
    <div className="Home">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">🎉 Event Booking System</h1>
          <p className="app-subtitle">Discover and register for amazing events</p>
          <button 
            className="view-registrations-btn"
            onClick={() => navigate('/registrations')}
          >
            <ClipboardList size={20} />
            <span>View All Registrations</span>
          </button>
        </div>
      </header>

      <main className="container main-content">
        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading events...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchEvents} className="retry-button">
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <EventList 
            events={events} 
            onBookEvent={handleBookEvent}
            onViewBookings={handleViewBookings}
          />
        )}
      </main>

      {showModal && selectedEvent && (
        <BookingModal
          event={selectedEvent}
          onClose={handleCloseModal}
          onSuccess={handleBookingSuccess}
        />
      )}

      {showBookingsModal && selectedEvent && (
        <BookingsModal
          event={selectedEvent}
          onClose={handleCloseBookingsModal}
        />
      )}
    </div>
  );
}

export default Home;
