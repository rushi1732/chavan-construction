import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { TopBarSlider } from './TopBarSlider';

export const Header = ({ currentPage, setCurrentPage, onOpenQuote }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (id) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full z-50 sticky top-0 shadow-sm bg-white">
      {/* Top Bar with Slide Animation (Carousel & Continuous Marquee) */}
      <TopBarSlider />

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="cursor-pointer flex items-center gap-3 select-none"
        >
          {/* Construction Icon Mark */}
          <div className="w-10 h-10 bg-brand-orange flex items-center justify-center rounded-none shadow-sm">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="square" strokeLinejoin="miter" d="M3 21h18M5 21V7l7-4 7 4v14M9 10h1m4 0h1M9 14h1m4 0h1M9 18h1m4 0h1" />
            </svg>
          </div>
          <div>
            <div className="font-heading font-black text-2xl tracking-wider text-[#1a1a1a] leading-none">
              CHAVAN
            </div>
            <div className="font-heading font-semibold text-[10px] tracking-[0.25em] text-brand-orange uppercase leading-tight mt-0.5">
              CONSTRUCTION
            </div>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`font-heading text-[15px] font-bold tracking-wide uppercase transition-colors relative py-1 ${
                currentPage === link.id
                  ? 'text-brand-orange after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-brand-orange'
                  : 'text-[#1a1a1a] hover:text-brand-orange'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={onOpenQuote}
            className="bg-brand-orange hover:bg-brand-orange-hover text-white font-heading font-bold text-sm tracking-wider uppercase px-6 py-3.5 transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
          >
            <span>Get Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#1a1a1a] hover:text-brand-orange focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left font-heading text-base font-bold uppercase tracking-wider py-2.5 px-3 border-b border-gray-50 transition-colors ${
                  currentPage === link.id
                    ? 'text-brand-orange bg-orange-50'
                    : 'text-[#1a1a1a] hover:text-brand-orange'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="mt-3 w-full bg-brand-orange text-white font-heading font-bold text-sm tracking-wider uppercase py-3.5 px-4 text-center shadow-md flex items-center justify-center gap-2"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
