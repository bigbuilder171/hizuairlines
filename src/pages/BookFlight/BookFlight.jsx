import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import { AirplaneIcon, CalendarIcon, SeatIcon } from '../../components/AnimatedIcons/AnimatedIcons';
import { pageTransition, staggerContainer, staggerItem } from '../../utils/animations';
import './BookFlight.css';

const BookFlight = () => {
  const location = useLocation();
  const searchData = location.state || {};
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedClass, setSelectedClass] = useState('economy');

  const flights = [
    {
      id: 1,
      from: searchData.from || 'New York',
      to: searchData.to || 'Paris',
      departTime: '10:30 AM',
      arriveTime: '11:45 PM',
      duration: '7h 15m',
      price: { economy: 599, business: 1299, first: 2499 },
      airline: 'Hizu Airlines',
      flightNumber: 'HZ 101'
    },
    {
      id: 2,
      from: searchData.from || 'New York',
      to: searchData.to || 'Paris',
      departTime: '2:15 PM',
      arriveTime: '3:30 AM',
      duration: '7h 15m',
      price: { economy: 649, business: 1399, first: 2599 },
      airline: 'Hizu Airlines',
      flightNumber: 'HZ 203'
    },
    {
      id: 3,
      from: searchData.from || 'New York',
      to: searchData.to || 'Paris',
      departTime: '8:00 PM',
      arriveTime: '9:15 AM',
      duration: '7h 15m',
      price: { economy: 579, business: 1249, first: 2399 },
      airline: 'Hizu Airlines',
      flightNumber: 'HZ 305'
    }
  ];

  const seatClasses = [
    {
      id: 'economy',
      name: 'Economy',
      features: ['Standard seat', 'Meal included', 'Personal entertainment'],
      icon: '💺'
    },
    {
      id: 'business',
      name: 'Business',
      features: ['Lie-flat seat', 'Premium meals', 'Priority boarding', 'Lounge access'],
      icon: '🛋️'
    },
    {
      id: 'first',
      name: 'First Class',
      features: ['Private suite', 'Fine dining', 'Luxury amenities', 'Dedicated service'],
      icon: '👑'
    }
  ];

  const handleSelectFlight = (flight) => {
    setSelectedFlight(flight);
    setCurrentStep(2);
  };

  const handleConfirmBooking = () => {
    alert(`Booking confirmed!\nFlight: ${selectedFlight.flightNumber}\nClass: ${selectedClass}`);
  };

  return (
    <motion.div
      className="book-flight"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="container">
        {/* Progress Steps */}
        <div className="booking-steps">
          <div className={`booking-step ${currentStep >= 1 ? 'booking-step--active' : ''}`}>
            <div className="booking-step__number">1</div>
            <span className="booking-step__label">Select Flight</span>
          </div>
          <div className="booking-step__line"></div>
          <div className={`booking-step ${currentStep >= 2 ? 'booking-step--active' : ''}`}>
            <div className="booking-step__number">2</div>
            <span className="booking-step__label">Choose Class</span>
          </div>
          <div className="booking-step__line"></div>
          <div className={`booking-step ${currentStep >= 3 ? 'booking-step--active' : ''}`}>
            <div className="booking-step__number">3</div>
            <span className="booking-step__label">Confirm</span>
          </div>
        </div>

        {/* Step 1: Select Flight */}
        {currentStep === 1 && (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <h1 className="page-title">Available Flights</h1>
            <p className="page-subtitle">
              {searchData.from || 'New York'} → {searchData.to || 'Paris'}
            </p>

            <div className="flights-list">
              {flights.map((flight) => (
                <motion.div key={flight.id} variants={staggerItem}>
                  <Card hover className="flight-card">
                    <div className="flight-card__header">
                      <div className="flight-card__airline">
                        <AirplaneIcon />
                        <span>{flight.airline}</span>
                        <span className="flight-number">{flight.flightNumber}</span>
                      </div>
                    </div>

                    <div className="flight-card__route">
                      <div className="route-point">
                        <div className="route-time">{flight.departTime}</div>
                        <div className="route-city">{flight.from}</div>
                      </div>
                      <div className="route-line">
                        <div className="route-duration">{flight.duration}</div>
                        <div className="route-arrow">→</div>
                      </div>
                      <div className="route-point">
                        <div className="route-time">{flight.arriveTime}</div>
                        <div className="route-city">{flight.to}</div>
                      </div>
                    </div>

                    <div className="flight-card__footer">
                      <div className="flight-prices">
                        <span>From <strong>${flight.price.economy}</strong></span>
                      </div>
                      <Button 
                        variant="primary" 
                        onClick={() => handleSelectFlight(flight)}
                      >
                        Select Flight
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Choose Class */}
        {currentStep === 2 && selectedFlight && (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <h1 className="page-title">Choose Your Class</h1>
            <p className="page-subtitle">
              Flight {selectedFlight.flightNumber} • {selectedFlight.departTime}
            </p>

            <div className="seat-classes">
              {seatClasses.map((seatClass) => (
                <motion.div key={seatClass.id} variants={staggerItem}>
                  <Card
                    hover
                    className={`seat-class-card ${selectedClass === seatClass.id ? 'seat-class-card--selected' : ''}`}
                    onClick={() => setSelectedClass(seatClass.id)}
                  >
                    <div className="seat-class__icon">{seatClass.icon}</div>
                    <h3 className="seat-class__name">{seatClass.name}</h3>
                    <div className="seat-class__price">
                      ${selectedFlight.price[seatClass.id]}
                    </div>
                    <ul className="seat-class__features">
                      {seatClass.features.map((feature, idx) => (
                        <li key={idx}>✓ {feature}</li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="booking-actions">
              <Button variant="secondary" onClick={() => setCurrentStep(1)}>
                Back
              </Button>
              <Button variant="primary" onClick={() => setCurrentStep(3)}>
                Continue
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Confirm Booking */}
        {currentStep === 3 && selectedFlight && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="page-title">Confirm Your Booking</h1>

            <Card className="booking-summary">
              <h2>Booking Summary</h2>
              <div className="summary-details">
                <div className="summary-row">
                  <span>Flight:</span>
                  <strong>{selectedFlight.flightNumber}</strong>
                </div>
                <div className="summary-row">
                  <span>Route:</span>
                  <strong>{selectedFlight.from} → {selectedFlight.to}</strong>
                </div>
                <div className="summary-row">
                  <span>Departure:</span>
                  <strong>{selectedFlight.departTime}</strong>
                </div>
                <div className="summary-row">
                  <span>Class:</span>
                  <strong>{seatClasses.find(c => c.id === selectedClass)?.name}</strong>
                </div>
                <div className="summary-row summary-total">
                  <span>Total:</span>
                  <strong>${selectedFlight.price[selectedClass]}</strong>
                </div>
              </div>

              <div className="booking-actions">
                <Button variant="secondary" onClick={() => setCurrentStep(2)}>
                  Back
                </Button>
                <Button variant="primary" size="lg" onClick={handleConfirmBooking}>
                  Confirm & Pay
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default BookFlight;
