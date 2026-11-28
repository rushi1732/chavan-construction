import React from 'react';
import { Phone, Mail, MapPin, Clock, ArrowRight, ChevronRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export const Footer = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111827] text-[#9ca3af] pt-20 pb-8 border-t border-[#1f2937]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand Info */}
          <div>
            {/* Logo */}
            <div 
              onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="cursor-pointer flex items-center gap-3 select-none mb-6"
            >
              <div className="w-10 h-10 bg-brand-orange flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="square" strokeLinejoin="miter" d="M3 21h18M5 21V7l7-4 7 4v14M9 10h1m4 0h1M9 14h1m4 0h1M9 18h1m4 0h1" />
                </svg>
              </div>
              <div>
                <div className="font-heading font-black text-2xl tracking-wider text-white leading-none">
                  CHAVAN
                </div>
                <div className="font-heading font-semibold text-[10px] tracking-[0.25em] text-brand-orange uppercase leading-tight mt-0.5">
                  CONSTRUCTION
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              Broad Vision, Honest Service, and Great Value. Setting the benchmark in industrial, commercial, and residential building infrastructure for over 25 years.
            </p>

            {/* Social SVGs */}
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Facebook" className="w-9 h-9 bg-[#1f2937] hover:bg-brand-orange text-white flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>
              <a href="#" aria-label="Twitter" className="w-9 h-9 bg-[#1f2937] hover:bg-brand-orange text-white flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 bg-[#1f2937] hover:bg-brand-orange text-white flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Our Company */}
          <div>
            <h3 className="font-heading font-bold text-lg text-white mb-6 uppercase tracking-wider relative after:content-[''] after:block after:w-8 after:h-[2px] after:bg-brand-orange after:mt-2">
              Our Company
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-brand-orange transition-colors flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Who We Are</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-brand-orange transition-colors flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-orange" />
                  <span>About Company</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-brand-orange transition-colors flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Services We Provide</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('projects')} className="hover:text-brand-orange transition-colors flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-orange" />
                  <span>What We Have Done</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-brand-orange transition-colors flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Careers & Opportunities</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="font-heading font-bold text-lg text-white mb-6 uppercase tracking-wider relative after:content-[''] after:block after:w-8 after:h-[2px] after:bg-brand-orange after:mt-2">
              Our Services
            </h3>
            <ul className="space-y-3 text-sm">
              {siteData.specialization.items.slice(0, 5).map(item => (
                <li key={item.id}>
                  <button onClick={() => onNavigate('services')} className="hover:text-brand-orange transition-colors flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-brand-orange" />
                    <span>{item.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div>
            <h3 className="font-heading font-bold text-lg text-white mb-6 uppercase tracking-wider relative after:content-[''] after:block after:w-8 after:h-[2px] after:bg-brand-orange after:mt-2">
              Contact Details
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-1" />
                <span>{siteData.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-orange shrink-0" />
                <a href={`tel:${siteData.phone}`} className="hover:text-white transition-colors">{siteData.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-orange shrink-0" />
                <a href={`mailto:${siteData.email}`} className="hover:text-white transition-colors">{siteData.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-brand-orange shrink-0" />
                <span>{siteData.workingHours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1f2937] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            Copyright &copy; {currentYear} Chavan Construction. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-gray-300">Site Map</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
