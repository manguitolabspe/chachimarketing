/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { presentationSlides } from './data';
import SlideRenderer from './components/SlideRenderer';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = presentationSlides.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="h-screen bg-gray-50 text-gray-800 p-2 md:p-8 flex flex-col font-sans overflow-hidden">
      <div className="w-full h-full max-w-[1200px] mx-auto flex flex-col border-4 border-lime-300 bg-white shadow-xl shadow-lime-900/5 overflow-hidden relative">
        <main className="flex-grow relative z-10 w-full h-full p-6 md:p-8 flex flex-col overflow-y-auto no-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.15 }}
              className="flex-grow w-full h-full flex flex-col"
            >
              <SlideRenderer slide={presentationSlides[currentIndex]} />
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="mt-auto px-6 py-4 flex justify-between items-center text-[10px] text-gray-500 font-mono border-t border-gray-100 bg-white/90 z-20 shrink-0">
          <div className="flex gap-4 uppercase items-center font-bold">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className="hover:text-lime-600 disabled:opacity-30 disabled:hover:text-gray-400 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-lime-600">
              {String(currentIndex + 1).padStart(2, '0')}
              <span className="text-gray-300 mx-1">/</span>
              <span className="text-gray-400">{String(totalSlides).padStart(2, '0')}</span>
            </span>
            <button
              onClick={nextSlide}
              disabled={currentIndex === totalSlides - 1}
              className="hover:text-lime-600 disabled:opacity-30 disabled:hover:text-gray-400 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="uppercase tracking-widest text-[9px] md:text-[10px] text-lime-600 font-bold">
            MANGUITO LABS © 2026
          </div>
        </footer>
      </div>
    </div>
  );
}
