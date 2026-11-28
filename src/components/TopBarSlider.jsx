import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { siteData } from '../data/siteData';

export const TopBarSlider = () => {
  // Mode: 'carousel' (slide transition) or 'marquee' (continuous ticker)
  const [mode, setMode] = useState('carousel');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const contactItems = [
    {
      id: 'address',
      label: 'Office Location',
      text: siteData.address,
      icon: MapPin,
      link: null
    },
    {
      id: 'phone',
      label: 'Direct Consultation',
      text: siteData.phoneDisplay,
      icon: Phone,
      link: `tel:${siteData.phone}`
    },
    {
      id: 'email',
      label: 'Email Inquiries',
      text: siteData.email,
      icon: Mail,
      link: `mailto:${siteData.email}`
    },
    {
      id: 'hours',
      label: 'Working Hours',
      text: siteData.workingHours,
      icon: Clock,
      link: null
    }
  ];

  // Auto-slide effect for carousel mode (cycles every 3.2s)
  useEffect(() => {
    if (mode !== 'carousel' || isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % contactItems.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [mode, isPaused, contactItems.length]);

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + contactItems.length) % contactItems.length);
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % contactItems.length);
  };

  // Touch Swipe handlers for mobile
  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    setIsPaused(false);
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (diff > 40) {
      handleNext();
    } else if (diff < -40) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div className="bg-[#1a1a1a] text-[#b0b0b0] text-xs border-b border-[#2d2d2d] relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-12 flex items-center justify-between py-1.5 sm:py-2.5 gap-1.5 sm:gap-4">
        
        {/* Main Sliding Viewport */}
        <div 
          className="flex-1 overflow-hidden relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {mode === 'carousel' ? (
            /* Carousel Item-by-Item Slide Animation */
            <div className="relative flex items-center justify-between w-full min-h-[28px]">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="text-gray-400 hover:text-brand-orange p-1 transition-colors shrink-0 z-10 active:scale-90"
                aria-label="Previous contact item"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              {/* Slider Track with Smooth Horizontal Slide Animation */}
              <div className="overflow-hidden flex-1 mx-1">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                  {contactItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div 
                        key={item.id} 
                        className="w-full flex-shrink-0 flex items-center justify-center gap-1.5 sm:gap-2 px-1 text-center"
                      >
                        <Icon className="w-3.5 h-3.5 text-brand-orange shrink-0 animate-pulse" />
                        {item.link ? (
                          <a 
                            href={item.link} 
                            className="text-gray-200 hover:text-brand-orange font-medium transition-colors text-[11px] sm:text-xs truncate max-w-[220px] xs:max-w-[280px] sm:max-w-none"
                          >
                            <span className="text-gray-400 font-normal hidden sm:inline mr-1.5">
                              {item.label}:
                            </span>
                            {item.text}
                          </a>
                        ) : (
                          <span className="text-gray-200 font-medium text-[11px] sm:text-xs truncate max-w-[220px] xs:max-w-[280px] sm:max-w-none">
                            <span className="text-gray-400 font-normal hidden sm:inline mr-1.5">
                              {item.label}:
                            </span>
                            {item.text}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="text-gray-400 hover:text-brand-orange p-1 transition-colors shrink-0 z-10 active:scale-90"
                aria-label="Next contact item"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              {/* Dot Indicators (Desktop) */}
              <div className="hidden sm:flex items-center gap-1.5 ml-3 pl-3 border-l border-[#333333]">
                {contactItems.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      currentIndex === i ? 'w-4 bg-brand-orange' : 'w-1.5 bg-gray-600 hover:bg-gray-400'
                    }`}
                    aria-label={`Slide to item ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          ) : (
            /* Continuous Infinite Marquee Ribbon Animation */
            <div className="flex overflow-hidden py-0.5">
              <div className="animate-continuous-marquee flex items-center gap-8 text-[11px] sm:text-xs whitespace-nowrap">
                {[...contactItems, ...contactItems].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-2 text-gray-200 shrink-0">
                      <Icon className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                      {item.link ? (
                        <a href={item.link} className="hover:text-brand-orange transition-colors">
                          {item.text}
                        </a>
                      ) : (
                        <span>{item.text}</span>
                      )}
                      <span className="text-gray-600 ml-4">•</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Side Controls */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Mode Switcher Pill */}
          <button
            onClick={() => setMode(mode === 'carousel' ? 'marquee' : 'carousel')}
            title={mode === 'carousel' ? "Continuous Marquee Ticker मोड सुरू करा" : "Slide Carousel मोड सुरू करा"}
            className="flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded text-[10px] font-heading font-semibold uppercase tracking-wider bg-[#242424] hover:bg-brand-orange hover:text-white text-gray-300 transition-colors border border-[#333333]"
          >
            <SlidersHorizontal className="w-2.5 h-2.5 text-brand-orange group-hover:text-white" />
            <span className="hidden sm:inline">
              {mode === 'carousel' ? 'Slide' : 'Ticker'}
            </span>
          </button>

          {/* Social Icons (Desktop & Tablet) */}
          <div className="hidden md:flex items-center gap-3 border-l border-[#333333] pl-3">
            <a href="#" aria-label="Facebook" className="hover:text-brand-orange transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-brand-orange transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-brand-orange transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
