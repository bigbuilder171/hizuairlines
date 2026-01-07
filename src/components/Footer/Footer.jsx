import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Footer.css';

/**
 * Footer Component with slow gradient movement
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: 'About Us', path: '/about' },
      { label: 'Destinations', path: '/destinations' },
      { label: 'Press', path: '#' },
      { label: 'Careers', path: '#' }
    ],
    support: [
      { label: 'Contact Us', path: '/contact' },
      { label: 'Manage Booking', path: '/manage' },
      { label: 'FAQs', path: '/contact' },
      { label: 'Help Center', path: '#' }
    ],
    legal: [
      { label: 'Privacy Policy', path: '#' },
      { label: 'Terms of Service', path: '#' },
      { label: 'Cookie Policy', path: '#' },
      { label: 'Accessibility', path: '#' }
    ]
  };

  return (
    <footer className="footer">
      <div className="footer__gradient"></div>
      
      <div className="footer__content container">
        <div className="footer__grid">
          {/* Brand Section */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">✈</span>
              <span className="footer__logo-text">Hizu Airlines</span>
            </div>
            <p className="footer__tagline">
              Calm skies. Confident motion.<br />
              Premium airline experience.
            </p>
            <div className="footer__social">
              <motion.a 
                href="#" 
                className="social-link"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>𝕏</span>
              </motion.a>
              <motion.a 
                href="#" 
                className="social-link"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>📘</span>
              </motion.a>
              <motion.a 
                href="#" 
                className="social-link"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>📷</span>
              </motion.a>
              <motion.a 
                href="#" 
                className="social-link"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>🔗</span>
              </motion.a>
            </div>
          </div>

          {/* Company Links */}
          <div className="footer__links">
            <h3 className="footer__links-title">Company</h3>
            <ul>
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="footer__links">
            <h3 className="footer__links-title">Support</h3>
            <ul>
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="footer__links">
            <h3 className="footer__links-title">Legal</h3>
            <ul>
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} Hizu Airlines. All rights reserved.
          </p>
          <p className="footer__made-with">
            Made with ❤️ for travelers worldwide
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
