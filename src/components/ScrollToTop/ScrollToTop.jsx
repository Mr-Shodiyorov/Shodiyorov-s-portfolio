import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ScrollToTop.css';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // 500px dan ko'p tushsa ko'rinadi (ekranning yarmidan ko'pi)
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="scroll-to-top"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.8, y: 50, rotate: 180 }} // Pastdan, kichikroq va teskari aylangan holatda kiradi
          animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }} // Joyiga keladi
          exit={{ opacity: 0, scale: 0.8, y: 50, rotate: 180 }} // Chiqib ketganda ham aylanish
          transition={{ duration: 0.5, ease: "easeInOut" }}
          whileHover={{ 
            scale: 1.1, 
            boxShadow: "0 0 30px rgba(255, 255, 255, 0.4)", // Nur effekti kuchayadi
            y: -5 // Biroz tepaga ko'tarilish
          }}
          whileTap={{ scale: 0.9 }}
        >
          <svg 
            viewBox="0 0 24 24" 
            width="30" // Kichik o'q o'rniga kattaroq
            height="30" 
            stroke="currentColor" 
            strokeWidth="2.5" // O'qni qalinroq qilish
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}