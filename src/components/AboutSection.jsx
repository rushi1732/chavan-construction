import React from 'react';
import { PhoneCall, CheckCircle2, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export const AboutSection = ({ onNavigate }) => {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Experience Badge */}
          <div className="relative">
            <div className="relative overflow-hidden shadow-2xl aspect-[640/720] bg-gray-100">
              <img 
                src={siteData.about.image} 
                alt="Construction workers inspecting site" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 block"
              />
            </div>

            {/* Experience Accent Callout floating badge */}
            <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-8 bg-brand-orange text-white p-6 sm:p-8 shadow-2xl max-w-[240px] z-20">
              <div className="font-heading font-black text-4xl sm:text-5xl leading-none">
                25+
              </div>
              <div className="font-heading font-bold text-xs uppercase tracking-widest mt-2 leading-snug">
                Years of Construction Excellence
              </div>
            </div>
          </div>

          {/* Right Column: About Content */}
          <div className="lg:pl-6">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-brand-orange"></span>
              <span className="font-heading font-bold text-xs tracking-[0.2em] text-brand-orange uppercase">
                {siteData.about.badge}
              </span>
            </div>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1a1a1a] tracking-tight leading-tight mb-6">
              {siteData.about.title}
            </h2>

            <div className="space-y-4 text-[#555555] leading-relaxed mb-8">
              {siteData.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Feature bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-10">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1a1a1a]">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                <span>Certified Civil Engineers</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1a1a1a]">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                <span>On-Time Project Delivery</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1a1a1a]">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                <span>Transparent Cost Estimations</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1a1a1a]">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                <span>OSHA Certified Safety Standards</span>
              </div>
            </div>

            {/* Callout box and button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <div className="text-xs uppercase font-heading font-bold text-gray-500 tracking-wider">
                    {siteData.about.calloutText}
                  </div>
                  <a 
                    href={`tel:${siteData.phone}`} 
                    className="font-heading font-black text-xl text-[#1a1a1a] hover:text-brand-orange transition-colors"
                  >
                    {siteData.about.calloutPhone}
                  </a>
                </div>
              </div>

              <button
                onClick={() => onNavigate('about')}
                className="bg-[#1a1a1a] hover:bg-brand-orange text-white font-heading font-bold text-xs tracking-widest uppercase px-6 py-4 transition-all duration-200 flex items-center justify-center gap-2 self-start sm:self-auto"
              >
                <span>{siteData.about.buttonText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
