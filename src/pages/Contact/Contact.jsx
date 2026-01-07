import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../../components/Card/Card';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { UserIcon } from '../../components/AnimatedIcons/AnimatedIcons';
import { pageTransition, staggerContainer, staggerItem } from '../../utils/animations';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: '📞',
      title: 'Phone',
      details: ['+1 (800) 123-4567', 'Mon-Sun: 24/7 Support']
    },
    {
      icon: '✉️',
      title: 'Email',
      details: ['support@hizuairlines.com', 'booking@hizuairlines.com']
    },
    {
      icon: '📍',
      title: 'Headquarters',
      details: ['123 Aviation Boulevard', 'Sky City, SC 12345']
    }
  ];

  const faqs = [
    {
      question: 'How can I change my flight?',
      answer: 'You can change your flight through our "Manage Booking" section or contact our support team.'
    },
    {
      question: 'What is your baggage policy?',
      answer: 'Economy: 1 checked bag (23kg), Business: 2 bags (32kg each), First Class: 3 bags (32kg each).'
    },
    {
      question: 'How early should I arrive at the airport?',
      answer: 'We recommend arriving 2 hours before domestic flights and 3 hours before international flights.'
    },
    {
      question: 'Can I select my seat?',
      answer: 'Yes! You can select your seat during booking or anytime before your flight in Manage Booking.'
    }
  ];

  return (
    <motion.div
      className="contact-page"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="contact-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Contact Us</h1>
            <p className="page-subtitle">
              We're here to help. Reach out anytime, day or night.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container">
        <div className="contact-content">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="contact-form-card">
              <h2 className="card-title">Send us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <Input
                    label="Name"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    icon={UserIcon}
                    required
                  />
                </div>
                <div className="form-group">
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <Input
                    label="Subject"
                    name="subject"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="neu-input__label">Message</label>
                  <textarea
                    name="message"
                    className="neu-input"
                    placeholder="Tell us more about your inquiry..."
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    required
                  />
                </div>
                <Button type="submit" variant="primary" size="lg">
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <div className="contact-sidebar">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {contactInfo.map((info, index) => (
                <motion.div key={index} variants={staggerItem}>
                  <Card variant="flat" className="contact-info-card">
                    <div className="contact-info__icon">{info.icon}</div>
                    <h3 className="contact-info__title">{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="contact-info__detail">{detail}</p>
                    ))}
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* FAQs */}
        <section className="contact-faqs">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <motion.div
            className="faqs-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {faqs.map((faq, index) => (
              <motion.div key={index} variants={staggerItem}>
                <Card variant="flat" className="faq-card">
                  <h3 className="faq-question">{faq.question}</h3>
                  <p className="faq-answer">{faq.answer}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </motion.div>
  );
};

export default Contact;
