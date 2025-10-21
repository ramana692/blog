import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Mail, Building, BookOpen, GraduationCap, Phone, Calendar, MapPin, Clock, ArrowLeft, Download, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './RegistrationInfo.css';

const API_URL = 'http://localhost:5000/api';

function RegistrationInfo() {
  const [registrations, setRegistrations] = useState([]);
  const [filteredRegistrations, setFilteredRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({ totalRegistrations: 0, totalEvents: 0 });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    fetchRegistrations();
  }, []);

  useEffect(() => {
    let filtered = [...registrations];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(reg =>
        reg.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.eventTitle.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (filterBy !== 'all') {
      filtered = filtered.filter(reg => reg.year === filterBy);
    }

    setFilteredRegistrations(filtered);
  }, [searchTerm, filterBy, registrations]);

  const fetchRegistrations = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/registrations`);
      setRegistrations(response.data.registrations);
      setFilteredRegistrations(response.data.registrations);
      setStats({
        totalRegistrations: response.data.totalRegistrations,
        totalEvents: response.data.totalEvents
      });
      setError(null);
    } catch (err) {
      setError('Failed to load registrations');
      console.error('Error fetching registrations:', err);
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Institution', 'Department', 'Year', 'Phone', 'Event', 'Event Date', 'Registration Date'];
    const csvData = filteredRegistrations.map(reg => [
      reg.userName,
      reg.userEmail,
      reg.institution,
      reg.department,
      reg.year,
      reg.phoneNumber,
      reg.eventTitle,
      reg.eventDate,
      new Date(reg.bookedAt).toLocaleString()
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `registrations_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="registration-info-page">
      <header className="reg-header">
        <div className="container">
          <button className="back-button" onClick={() => navigate('/')}>
            <ArrowLeft size={20} />
            <span>Back to Events</span>
          </button>
          <h1 className="reg-title">📋 Registration Information</h1>
          <p className="reg-subtitle">View and manage all event registrations</p>
        </div>
      </header>

      <main className="container reg-content">
        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <Users size={32} />
            </div>
            <div className="stat-info">
              <h3>{stats.totalRegistrations}</h3>
              <p>Total Registrations</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <Calendar size={32} />
            </div>
            <div className="stat-info">
              <h3>{stats.totalEvents}</h3>
              <p>Total Events</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <Building size={32} />
            </div>
            <div className="stat-info">
              <h3>{new Set(registrations.map(r => r.institution)).size}</h3>
              <p>Institutions</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <BookOpen size={32} />
            </div>
            <div className="stat-info">
              <h3>{new Set(registrations.map(r => r.department)).size}</h3>
              <p>Departments</p>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="controls-bar">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search by name, email, institution, department, or event..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <select value={filterBy} onChange={(e) => setFilterBy(e.target.value)}>
              <option value="all">All Years</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
              <option value="Graduate">Graduate</option>
              <option value="Post Graduate">Post Graduate</option>
            </select>
            <button className="export-button" onClick={exportToCSV}>
              <Download size={18} />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading registrations...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchRegistrations} className="retry-button">
              Retry
            </button>
          </div>
        )}

        {/* No Results */}
        {!loading && !error && filteredRegistrations.length === 0 && (
          <div className="no-results">
            <Users size={64} />
            <h3>No registrations found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}

        {/* Registrations List */}
        {!loading && !error && filteredRegistrations.length > 0 && (
          <>
            <div className="results-count">
              Showing {filteredRegistrations.length} of {stats.totalRegistrations} registrations
            </div>
            <div className="registrations-list">
              {filteredRegistrations.map((reg, index) => (
                <div key={reg.registrationId || index} className="registration-card">
                  <div className="reg-card-header">
                    <div className="reg-number">#{index + 1}</div>
                    <div className="reg-event-badge">{reg.eventTitle}</div>
                  </div>
                  
                  <div className="reg-card-body">
                    <div className="reg-section">
                      <h4>Personal Information</h4>
                      <div className="reg-details">
                        <div className="reg-detail">
                          <Users size={18} />
                          <span className="reg-label">Name:</span>
                          <span className="reg-value">{reg.userName}</span>
                        </div>
                        <div className="reg-detail">
                          <Mail size={18} />
                          <span className="reg-label">Email:</span>
                          <span className="reg-value">{reg.userEmail}</span>
                        </div>
                        <div className="reg-detail">
                          <Phone size={18} />
                          <span className="reg-label">Phone:</span>
                          <span className="reg-value">{reg.phoneNumber}</span>
                        </div>
                      </div>
                    </div>

                    <div className="reg-section">
                      <h4>Academic Information</h4>
                      <div className="reg-details">
                        <div className="reg-detail">
                          <Building size={18} />
                          <span className="reg-label">Institution:</span>
                          <span className="reg-value">{reg.institution}</span>
                        </div>
                        <div className="reg-detail">
                          <BookOpen size={18} />
                          <span className="reg-label">Department:</span>
                          <span className="reg-value">{reg.department}</span>
                        </div>
                        <div className="reg-detail">
                          <GraduationCap size={18} />
                          <span className="reg-label">Year:</span>
                          <span className="reg-value">{reg.year}</span>
                        </div>
                      </div>
                    </div>

                    <div className="reg-section">
                      <h4>Event Details</h4>
                      <div className="reg-details">
                        <div className="reg-detail">
                          <Calendar size={18} />
                          <span className="reg-label">Date:</span>
                          <span className="reg-value">{reg.eventDate}</span>
                        </div>
                        <div className="reg-detail">
                          <Clock size={18} />
                          <span className="reg-label">Time:</span>
                          <span className="reg-value">{reg.eventTime}</span>
                        </div>
                        <div className="reg-detail">
                          <MapPin size={18} />
                          <span className="reg-label">Location:</span>
                          <span className="reg-value">{reg.eventLocation}</span>
                        </div>
                      </div>
                    </div>

                    <div className="reg-footer">
                      <Calendar size={16} />
                      <span>Registered on {new Date(reg.bookedAt).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default RegistrationInfo;
