import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export function AnnouncementTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const announcements = [
    "🚀 CELEBRATING OUR REBRAND: Use code NEWLOOK for 20% off your first order!",
    "🚚 Free shipping on orders over $50"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [announcements.length]);

  return (
    <div className="bg-primary text-primary-foreground text-xs md:text-sm font-medium py-2 px-4 text-center relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 flex items-center justify-center w-full h-full"
        >
          {announcements[currentIndex]}
        </motion.div>
      </AnimatePresence>
      {/* Invisible placeholder to maintain height */}
      <div className="opacity-0 pointer-events-none">
        {announcements[0]}
      </div>
    </div>
  );
}
