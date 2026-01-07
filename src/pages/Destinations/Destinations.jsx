import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useAnimations';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import { pageTransition, staggerContainer, staggerItem } from '../../utils/animations';
import './Destinations.css';

const Destinations = () => {
  const [gridRef, gridInView] = useInView({ threshold: 0.1 });

  const destinations = [
    {
      id: 1,
      city: 'Paris',
      country: 'France',
      description: 'The city of lights and romance, home to iconic landmarks like the Eiffel Tower.',
      image: '🗼',
      price: 599,
      highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame']
    },
    {
      id: 2,
      city: 'Tokyo',
      country: 'Japan',
      description: 'A perfect blend of traditional culture and cutting-edge technology.',
      image: '🗾',
      price: 899,
      highlights: ['Shibuya Crossing', 'Mount Fuji', 'Senso-ji Temple']
    },
    {
      id: 3,
      city: 'New York',
      country: 'USA',
      description: 'The city that never sleeps, filled with culture, art, and endless possibilities.',
      image: '🗽',
      price: 449,
      highlights: ['Statue of Liberty', 'Times Square', 'Central Park']
    },
    {
      id: 4,
      city: 'Dubai',
      country: 'UAE',
      description: 'A modern marvel with stunning architecture and luxury experiences.',
      image: '🏙️',
      price: 749,
      highlights: ['Burj Khalifa', 'Palm Jumeirah', 'Dubai Mall']
    },
    {
      id: 5,
      city: 'London',
      country: 'UK',
      description: 'Historic and vibrant, where tradition meets contemporary culture.',
      image: '🏰',
      price: 529,
      highlights: ['Big Ben', 'Buckingham Palace', 'Tower Bridge']
    },
    {
      id: 6,
      city: 'Sydney',
      country: 'Australia',
      description: 'Beautiful beaches, iconic opera house, and stunning harbor views.',
      image: '🌊',
      price: 999,
      highlights: ['Opera House', 'Harbour Bridge', 'Bondi Beach']
    },
    {
      id: 7,
      city: 'Rome',
      country: 'Italy',
      description: 'Ancient history, magnificent architecture, and world-class cuisine.',
      image: '🏛️',
      price: 629,
      highlights: ['Colosseum', 'Vatican City', 'Trevi Fountain']
    },
    {
      id: 8,
      city: 'Barcelona',
      country: 'Spain',
      description: 'Art, architecture, and Mediterranean charm in perfect harmony.',
      image: '🎨',
      price: 579,
      highlights: ['Sagrada Familia', 'Park Güell', 'Gothic Quarter']
    },
    {
      id: 9,
      city: 'Singapore',
      country: 'Singapore',
      description: 'A futuristic city-state with lush gardens and diverse culture.',
      image: '🌆',
      price: 849,
      highlights: ['Marina Bay', 'Gardens by the Bay', 'Sentosa']
    }
  ];

  return (
    <motion.div
      className="destinations-page"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="destinations-header">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Explore Destinations</h1>
            <p className="page-subtitle">
              Discover amazing places around the world and start your next adventure
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container">
        <motion.div
          ref={gridRef}
          className="destinations-grid"
          variants={staggerContainer}
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
        >
          {destinations.map((destination) => (
            <motion.div key={destination.id} variants={staggerItem}>
              <Card hover className="destination-detail-card">
                <div className="destination-detail__emoji">{destination.image}</div>
                
                <div className="destination-detail__content">
                  <h3 className="destination-detail__city">{destination.city}</h3>
                  <p className="destination-detail__country">{destination.country}</p>
                  <p className="destination-detail__description">
                    {destination.description}
                  </p>

                  <div className="destination-detail__highlights">
                    <h4>Highlights:</h4>
                    <ul>
                      {destination.highlights.map((highlight, idx) => (
                        <li key={idx}>• {highlight}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="destination-detail__footer">
                    <div className="destination-detail__price">
                      From <strong>${destination.price}</strong>
                    </div>
                    <Button variant="primary">
                      Book Now
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Destinations;
