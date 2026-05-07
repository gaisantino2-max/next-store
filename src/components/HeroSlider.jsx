"use client";
import React, { useState, useEffect } from 'react';

const HeroSlider = ({ slides }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!slides || slides.length <= 1) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000); // 3 seconds per slide

    return () => clearInterval(timer);
  }, [slides]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className="relative w-full h-32 sm:h-56 rounded-lg overflow-hidden shadow-md mb-6 group">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out transform ${
            index === currentSlide 
              ? 'opacity-100 translate-x-0' 
              : 'opacity-0 translate-x-full'
          }`}
          style={{ backgroundColor: slide.bgColor }}
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-linear-to-br from-black/20 to-transparent"></div>
          
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-2xl sm:text-5xl font-black text-white mb-2 drop-shadow-lg tracking-tight animate-in slide-in-from-bottom-4 duration-500">
              {slide.title}
            </h2>
            <p className="text-white/90 text-sm sm:text-lg font-medium animate-in slide-in-from-bottom-2 duration-700 delay-100">
              {slide.subtitle}
            </p>
          </div>
        </div>
      ))}

      {/* Dots Indicator */}
      {slides.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-6' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HeroSlider;
