import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Menu, X, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';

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
      {/* Top Bar */}
      <div className="bg-[#1a1a1a] text-[#b0b0b0] text-xs py-2.5 px-4 sm:px-6 lg:px-12 border-b border-[#2d2d2d]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          {/* Left contact info */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6">
            <div className="flex items-center gap-1.5 hover:text-white transition-colors">
              <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span>{siteData.address}</span>
            </div>
            <div className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <a href={`tel:${siteData.phone}`}>{siteData.phoneDisplay}</a>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <a href={`mailto:${siteData.email}`}>{siteData.email}</a>
            </div>
          </div>

          {/* Right Hours & Socials */}
          <div className="flex items-center gap-5">
            <div className="hidden sm:flex items-center gap-1.5 text-gray-400">
              <Clock className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span>{siteData.workingHours}</span>
            </div>
            {/* Social SVGs */}
            <div className="flex items-center gap-3 border-l border-[#333333] pl-4">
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
