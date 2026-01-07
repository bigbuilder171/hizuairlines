import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import BookFlight from './pages/BookFlight/BookFlight';
import Destinations from './pages/Destinations/Destinations';
import ManageBooking from './pages/ManageBooking/ManageBooking';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import './styles/globals.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book" element={<BookFlight />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/manage" element={<ManageBooking />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
