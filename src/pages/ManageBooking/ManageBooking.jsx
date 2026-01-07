import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../../components/Card/Card';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { SearchIcon } from '../../components/AnimatedIcons/AnimatedIcons';
import { pageTransition } from '../../utils/animations';
import './ManageBooking.css';

const ManageBooking = () => {
  const [bookingRef, setBookingRef] = useState('');
  const [email, setEmail] = useState('');
  const [bookingFound, setBookingFound] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    
    // Simulate booking retrieval
    setBookingDetails({
      reference: bookingRef || 'HZ-2026-12345',
      passengerName: 'John Doe',
      from: 'New York',
      to: 'Paris',
      date: 'January 15, 2026',
      time: '10:30 AM',
      flightNumber: 'HZ 101',
      class: 'Business',
      seat: '12A',
      status: 'Confirmed'
    });
    setBookingFound(true);
  };

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      alert('Booking cancelled successfully');
      setBookingFound(false);
      setBookingDetails(null);
    }
  };

  return (
    <motion.div
      className="manage-booking"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="page-title">Manage Your Booking</h1>
          <p className="page-subtitle">
            View, modify, or cancel your flight reservation
          </p>
        </motion.div>

        {!bookingFound ? (
          <Card className="search-booking-card">
            <h2 className="card-title">Find Your Booking</h2>
            <form onSubmit={handleSearch}>
              <div className="form-group">
                <Input
                  label="Booking Reference"
                  placeholder="e.g., HZ-2026-12345"
                  value={bookingRef}
                  onChange={(e) => setBookingRef(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-actions">
                <Button 
                  type="submit" 
                  variant="primary" 
                  size="lg"
                  icon={SearchIcon}
                  iconPosition="right"
                >
                  Find Booking
                </Button>
              </div>
            </form>
          </Card>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="booking-details-card">
              <div className="booking-header">
                <h2>Booking Details</h2>
                <span className={`status-badge status-badge--${bookingDetails.status.toLowerCase()}`}>
                  {bookingDetails.status}
                </span>
              </div>

              <div className="booking-info">
                <div className="info-row">
                  <span className="info-label">Booking Reference:</span>
                  <strong>{bookingDetails.reference}</strong>
                </div>
                <div className="info-row">
                  <span className="info-label">Passenger:</span>
                  <strong>{bookingDetails.passengerName}</strong>
                </div>
                <div className="info-row">
                  <span className="info-label">Flight:</span>
                  <strong>{bookingDetails.flightNumber}</strong>
                </div>
                <div className="info-row">
                  <span className="info-label">Route:</span>
                  <strong>{bookingDetails.from} → {bookingDetails.to}</strong>
                </div>
                <div className="info-row">
                  <span className="info-label">Date & Time:</span>
                  <strong>{bookingDetails.date} at {bookingDetails.time}</strong>
                </div>
                <div className="info-row">
                  <span className="info-label">Class:</span>
                  <strong>{bookingDetails.class}</strong>
                </div>
                <div className="info-row">
                  <span className="info-label">Seat:</span>
                  <strong>{bookingDetails.seat}</strong>
                </div>
              </div>

              <div className="booking-actions-grid">
                <Button variant="secondary" onClick={() => alert('Download e-ticket')}>
                  Download E-Ticket
                </Button>
                <Button variant="secondary" onClick={() => alert('Change seat')}>
                  Change Seat
                </Button>
                <Button variant="secondary" onClick={() => alert('Add baggage')}>
                  Add Baggage
                </Button>
                <Button variant="outline" onClick={handleCancel}>
                  Cancel Booking
                </Button>
              </div>

              <div style={{ marginTop: 'var(--space-lg)', textAlign: 'center' }}>
                <Button 
                  variant="ghost" 
                  onClick={() => {
                    setBookingFound(false);
                    setBookingDetails(null);
                    setBookingRef('');
                    setEmail('');
                  }}
                >
                  ← Search Another Booking
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default ManageBooking;
