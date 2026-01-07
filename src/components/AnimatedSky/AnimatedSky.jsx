import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useAnimations';
import './AnimatedSky.css';

/**
 * Animated Sky Background Component
 * Features parallax clouds and flying planes using GSAP
 */
const AnimatedSky = () => {
  const skyRef = useRef(null);
  const cloudsRef = useRef([]);
  const planesRef = useRef([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Animate cloud layers with different speeds (parallax effect)
    cloudsRef.current.forEach((cloud, index) => {
      if (cloud) {
        const speed = 60 + (index * 20); // Different speeds for depth
        gsap.to(cloud, {
          x: '100vw',
          duration: speed,
          repeat: -1,
          ease: 'none',
          modifiers: {
            x: gsap.utils.unitize(x => parseFloat(x) % window.innerWidth)
          }
        });
      }
    });

    // Animate planes flying across the sky
    planesRef.current.forEach((plane, index) => {
      if (plane) {
        const duration = 30 + (index * 10);
        const delay = index * 5;
        
        gsap.fromTo(plane,
          { 
            x: -200,
            y: 50 + (index * 100),
            opacity: 0
          },
          {
            x: window.innerWidth + 200,
            y: 0 + (index * 100),
            opacity: 1,
            duration: duration,
            delay: delay,
            repeat: -1,
            ease: 'none',
            repeatDelay: 10
          }
        );
      }
    });

    return () => {
      gsap.killTweensOf(cloudsRef.current);
      gsap.killTweensOf(planesRef.current);
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={skyRef} className="animated-sky">
      {/* Gradient Background */}
      <div className="animated-sky__gradient" />

      {/* Cloud Layers (3 layers for depth) */}
      <div className="animated-sky__clouds">
        {[1, 2, 3].map((layer) => (
          <div
            key={`cloud-layer-${layer}`}
            ref={el => cloudsRef.current[layer - 1] = el}
            className={`cloud-layer cloud-layer--${layer}`}
          >
            {[...Array(5)].map((_, i) => (
              <div
                key={`cloud-${layer}-${i}`}
                className="cloud"
                style={{
                  left: `${i * 25}%`,
                  animationDelay: `${i * 2}s`
                }}
              >
                <svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M 10 50 Q 10 30, 30 30 Q 30 10, 50 10 Q 70 10, 70 30 Q 90 20, 110 30 Q 130 30, 130 40 Q 150 35, 170 40 Q 190 45, 180 55 Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Flying Planes */}
      <div className="animated-sky__planes">
        {[1, 2].map((planeNum) => (
          <div
            key={`plane-${planeNum}`}
            ref={el => planesRef.current[planeNum - 1] = el}
            className="plane"
          >
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
                fill="currentColor"
                opacity="0.6"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedSky;
