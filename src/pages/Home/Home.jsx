import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useAnimations';
import AnimatedSky from '../../components/AnimatedSky/AnimatedSky';
import FlightSearch from '../../components/FlightSearch/FlightSearch';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import { AirplaneIcon } from '../../components/AnimatedIcons/AnimatedIcons';
import { fadeIn, slideUp, staggerContainer, staggerItem } from '../../utils/animations';
import './Home.css';

const Home = () => {
  const [destinationsRef, destinationsInView] = useInView({ threshold: 0.2 });
  const [featuresRef, featuresInView] = useInView({ threshold: 0.2 });

  const popularDestinations = [
    { id: 1, city: 'Paris', country: 'France', price: '$599', image: '🗼' },
    { id: 2, city: 'Tokyo', country: 'Japan', price: '$899', image: '🗾' },
    { id: 3, city: 'New York', country: 'USA', price: '$449', image: '🗽' },
    { id: 4, city: 'Dubai', country: 'UAE', price: '$749', image: '🏙️' },
    { id: 5, city: 'London', country: 'UK', price: '$529', image: '🏰' },
    { id: 6, city: 'Sydney', country: 'Australia', price: '$999', image: '🌊' }
  ];

  const features = [
    {
      title: 'Premium Comfort',
      description: 'Experience luxury in every seat with our modern fleet and world-class amenities.',
      icon: '🛋️'
    },
    {
      title: 'Global Network',
      description: 'Connect to over 200 destinations worldwide with seamless connections.',
      icon: '🌍'
    },
    {
      title: 'Best Price Guarantee',
      description: 'Find the best deals with our price match guarantee and flexible booking.',
      icon: '💰'
    },
    {
      title: '24/7 Support',
      description: 'Our dedicated team is always here to assist you, anytime, anywhere.',
      icon: '🎧'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section with Animated Sky */}
      <section className="hero">
        <AnimatedSky />
        <div className="hero__content container">
          <motion.div 
            className="hero__text"
            variants={slideUp}
            initial="hidden"
            animate="visible"
          >
            <h1 className="hero__title">
              Your Journey
              <br />
              <span className="hero__title-highlight">Begins in the Sky</span>
            </h1>
            <p className="hero__subtitle">
              Experience premium air travel with comfort, reliability, and style.
              <br />
              Fly with confidence. Fly with Hizu Airlines.
            </p>
          </motion.div>

          {/* Flight Search Panel */}
          <div className="hero__search">
            <FlightSearch />
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="section destinations" ref={destinationsRef}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={destinationsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section__title">Popular Destinations</h2>
            <p className="section__subtitle">
              Discover amazing places around the world
            </p>
          </motion.div>

          <motion.div 
            className="destinations__grid"
            variants={staggerContainer}
            initial="hidden"
            animate={destinationsInView ? "visible" : "hidden"}
          >
            {popularDestinations.map((destination) => (
              <motion.div key={destination.id} variants={staggerItem}>
                <Card hover className="destination-card">
                  <div className="destination-card__emoji">{destination.image}</div>
                  <h3 className="destination-card__city">{destination.city}</h3>
                  <p className="destination-card__country">{destination.country}</p>
                  <div className="destination-card__footer">
                    <span className="destination-card__price">From {destination.price}</span>
                    <Button variant="ghost" size="sm">
                      View Flights
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features" ref={featuresRef}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section__title">Why Choose Hizu Airlines</h2>
            <p className="section__subtitle">
              Your comfort and satisfaction is our priority
            </p>
          </motion.div>

          <motion.div 
            className="features__grid"
            variants={staggerContainer}
            initial="hidden"
            animate={featuresInView ? "visible" : "hidden"}
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={staggerItem}>
                <Card variant="flat" className="feature-card">
                  <div className="feature-card__icon">{feature.icon}</div>
                  <h3 className="feature-card__title">{feature.title}</h3>
                  <p className="feature-card__description">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta">
        <div className="container">
          <motion.div 
            className="cta__content neu-raised-lg"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="cta__title">Ready for Takeoff?</h2>
            <p className="cta__text">
              Book your next adventure today and experience the sky like never before.
            </p>
            <Button 
              variant="primary" 
              size="lg"
              icon={AirplaneIcon}
              iconPosition="right"
            >
              Book Your Flight
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
