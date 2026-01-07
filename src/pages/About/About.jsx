import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useAnimations';
import Card from '../../components/Card/Card';
import { pageTransition, staggerContainer, staggerItem } from '../../utils/animations';
import './About.css';

const About = () => {
  const [valuesRef, valuesInView] = useInView({ threshold: 0.2 });
  const [timelineRef, timelineInView] = useInView({ threshold: 0.2 });

  const values = [
    {
      icon: '🎯',
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our service, from booking to landing.'
    },
    {
      icon: '💙',
      title: 'Customer First',
      description: 'Your comfort, safety, and satisfaction are at the heart of everything we do.'
    },
    {
      icon: '🌍',
      title: 'Sustainability',
      description: 'Committed to reducing our environmental impact through modern, efficient aircraft.'
    },
    {
      icon: '🤝',
      title: 'Integrity',
      description: 'We operate with transparency, honesty, and respect in all our relationships.'
    }
  ];

  const timeline = [
    { year: '2010', event: 'Hizu Airlines founded with a vision for premium air travel' },
    { year: '2012', event: 'Expanded to 50 destinations across 3 continents' },
    { year: '2015', event: 'Received "Best Regional Airline" award' },
    { year: '2018', event: 'Launched modern fleet with state-of-the-art amenities' },
    { year: '2020', event: 'Implemented enhanced safety protocols and digital services' },
    { year: '2026', event: 'Serving 200+ destinations with 10 million passengers annually' }
  ];

  return (
    <motion.div
      className="about-page"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Hero */}
      <div className="about-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">About Hizu Airlines</h1>
            <p className="page-subtitle">
              Your trusted partner in the skies since 2010
            </p>
          </motion.div>
        </div>
      </div>

      {/* Story Section */}
      <section className="section about-story">
        <div className="container">
          <Card className="story-card">
            <h2 className="section-title">Our Story</h2>
            <div className="story-content">
              <p>
                Hizu Airlines was born from a simple belief: air travel should be comfortable, 
                reliable, and accessible to everyone. Founded in 2010 by a team of aviation 
                enthusiasts, we set out to redefine what it means to fly.
              </p>
              <p>
                Today, we operate a modern fleet of aircraft, connecting over 200 destinations 
                worldwide. Our commitment to excellence has earned us numerous awards and, more 
                importantly, the trust of millions of passengers who choose to fly with us every year.
              </p>
              <p>
                At Hizu Airlines, we believe that every journey is more than just a flight—it's 
                an experience. From the moment you book until you reach your destination, we're 
                dedicated to making your travel smooth, comfortable, and memorable.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Values Section */}
      <section className="section about-values" ref={valuesRef}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">
              The principles that guide us every day
            </p>
          </motion.div>

          <motion.div
            className="values-grid"
            variants={staggerContainer}
            initial="hidden"
            animate={valuesInView ? "visible" : "hidden"}
          >
            {values.map((value, index) => (
              <motion.div key={index} variants={staggerItem}>
                <Card variant="flat" className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section about-timeline" ref={timelineRef}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Our Journey</h2>
            <p className="section-subtitle">
              Milestones that shaped Hizu Airlines
            </p>
          </motion.div>

          <motion.div
            className="timeline"
            variants={staggerContainer}
            initial="hidden"
            animate={timelineInView ? "visible" : "hidden"}
          >
            {timeline.map((item, index) => (
              <motion.div 
                key={index} 
                className="timeline-item"
                variants={staggerItem}
              >
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-event">{item.event}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;
