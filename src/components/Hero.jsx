import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export const Hero = ({ onOpenQuote, onNavigate }) => {
  return (
    <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center bg-[#111827] overflow-hidden">
      {/* Background Image with Contrast Overlays */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-1000"
        style={{ backgroundImage: `url(${siteData.hero.bgImage})` }}
      >
        {/* Dual tone industrial gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/95 via-[#111827]/80 to-[#111827]/50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-24 sm:py-32 w-full">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Subtitle / Badge with Accent line */}
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-10 h-[3px] bg-brand-orange"></span>
            <span className="font-heading font-bold text-xs sm:text-sm tracking-[0.25em] text-brand-orange uppercase">
              {siteData.hero.badge}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] mb-6">
            Broad Vision <br className="hidden sm:inline" />
            <span className="text-white">Honest Service</span> <br className="hidden sm:inline" />
            <span className="text-brand-orange">Great Value</span>
          </h1>

          {/* Subtext */}
          <p className="text-[#d1d5db] text-base sm:text-lg lg:text-xl font-normal leading-relaxed mb-10 max-w-xl">
            {siteData.hero.subtitle}. Delivering top-tier civil engineering, commercial architecture, and landmark structural builds.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={onOpenQuote}
              className="bg-brand-orange hover:bg-brand-orange-hover text-white font-heading font-bold text-sm tracking-wider uppercase px-8 py-4 transition-all duration-200 shadow-lg hover:shadow-orange-500/20 flex items-center justify-center gap-2 group"
            >
              <span>{siteData.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="border-2 border-white/80 hover:border-white text-white hover:bg-white/10 font-heading font-bold text-sm tracking-wider uppercase px-8 py-3.5 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <span>{siteData.hero.secondaryCta}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
