import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../Button/Button';
import Input from '../Input/Input';
import { LocationIcon, CalendarIcon, UserIcon, SearchIcon } from '../AnimatedIcons/AnimatedIcons';
import { slideUp, staggerContainer, staggerItem } from '../../utils/animations';
import './FlightSearch.css';

/**
 * Flight Search Module Component
 * Neumorphic search panel with form inputs
 */
const FlightSearch = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    departDate: '',
    returnDate: '',
    passengers: '1',
    tripType: 'roundtrip'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Navigate to book page with search data
    navigate('/book', { state: searchData });
  };

  return (
    <motion.div 
      className="flight-search neu-raised-lg"
      variants={slideUp}
      initial="hidden"
      animate="visible"
    >
      <div className="flight-search__header">
        <h2 className="flight-search__title">Find Your Flight</h2>
        
        {/* Trip Type Toggle */}
        <div className="flight-search__trip-type">
          <button
            className={`trip-type-btn ${searchData.tripType === 'roundtrip' ? 'trip-type-btn--active' : ''}`}
            onClick={() => setSearchData(prev => ({ ...prev, tripType: 'roundtrip' }))}
          >
            Round Trip
          </button>
          <button
            className={`trip-type-btn ${searchData.tripType === 'oneway' ? 'trip-type-btn--active' : ''}`}
            onClick={() => setSearchData(prev => ({ ...prev, tripType: 'oneway' }))}
          >
            One Way
          </button>
        </div>
      </div>

      <form onSubmit={handleSearch}>
        <motion.div 
          className="flight-search__form"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* From & To */}
          <motion.div className="flight-search__row" variants={staggerItem}>
            <Input
              label="From"
              name="from"
              placeholder="Departure city"
              value={searchData.from}
              onChange={handleChange}
              icon={LocationIcon}
              required
            />
            <Input
              label="To"
              name="to"
              placeholder="Arrival city"
              value={searchData.to}
              onChange={handleChange}
              icon={LocationIcon}
              required
            />
          </motion.div>

          {/* Dates */}
          <motion.div className="flight-search__row" variants={staggerItem}>
            <Input
              label="Departure Date"
              name="departDate"
              type="date"
              value={searchData.departDate}
              onChange={handleChange}
              icon={CalendarIcon}
              required
            />
            {searchData.tripType === 'roundtrip' && (
              <Input
                label="Return Date"
                name="returnDate"
                type="date"
                value={searchData.returnDate}
                onChange={handleChange}
                icon={CalendarIcon}
                required
              />
            )}
          </motion.div>

          {/* Passengers */}
          <motion.div className="flight-search__row" variants={staggerItem}>
            <div className="flight-search__passengers">
              <label className="neu-input__label">Passengers</label>
              <select
                name="passengers"
                value={searchData.passengers}
                onChange={handleChange}
                className="neu-input"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                ))}
              </select>
            </div>
          </motion.div>

          {/* Search Button */}
          <motion.div className="flight-search__submit" variants={staggerItem}>
            <Button 
              type="submit" 
              variant="primary" 
              size="lg"
              icon={SearchIcon}
              iconPosition="right"
            >
              Search Flights
            </Button>
          </motion.div>
        </motion.div>
      </form>
    </motion.div>
  );
};

export default FlightSearch;
