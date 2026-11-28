import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { siteData } from '../data/siteData';

export const ConsultationCta = ({ onOpenQuote }) => {
  return (
    <section className="relative py-20 lg:py-24 bg-[#111827] overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${siteData.ctaBanner.bgImage})` }}
      >
        <div className="absolute inset-0 bg-[#111827]/85" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="inline-flex items-center justify-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-brand-orange" />
          <span className="font-heading font-bold text-xs tracking-[0.2em] text-brand-orange uppercase">
            Start Your Construction Journey
          </span>
        </div>

        <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-6">
          {siteData.ctaBanner.title}
        </h2>

        <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          {siteData.ctaBanner.description} Speak directly with our lead structural engineers and architects for tailored project estimation and timeline planning.
        </p>

        <button
          onClick={onOpenQuote}
          className="bg-brand-orange hover:bg-brand-orange-hover text-white font-heading font-bold text-sm tracking-wider uppercase px-9 py-4 transition-all duration-200 shadow-xl hover:shadow-orange-500/25 inline-flex items-center gap-2 group"
        >
          <span>{siteData.ctaBanner.buttonText}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </section>
  );
};
