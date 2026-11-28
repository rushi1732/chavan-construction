import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import { ExpertTeam } from '../components/ExpertTeam';
import { StatsCounter } from '../components/StatsCounter';

export const AboutPage = ({ onOpenQuote, onNavigate }) => {
  return (
    <div>
      {/* Page Hero Banner */}
      <section className="relative py-24 sm:py-28 bg-[#111827] text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{ backgroundImage: `url(${siteData.hero.bgImage})` }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-brand-orange"></span>
            <span className="font-heading font-bold text-xs tracking-widest text-brand-orange uppercase">
              Who We Are
            </span>
            <span className="w-6 h-[2px] bg-brand-orange"></span>
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            {siteData.aboutPage.title}
          </h1>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto text-base">
            {siteData.aboutPage.subtitle}
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Story Image */}
            <div className="relative shadow-2xl overflow-hidden group">
              <img 
                src={siteData.aboutPage.storyImage} 
                alt="Our Construction Story" 
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <span className="font-heading font-bold text-xs uppercase text-brand-orange tracking-widest">
                  Foundations of Integrity
                </span>
                <div className="font-heading font-black text-xl">
                  Building with Vision Since 2001
                </div>
              </div>
            </div>

            {/* Story Content */}
            <div>
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="w-8 h-[2px] bg-brand-orange"></span>
                <span className="font-heading font-bold text-xs tracking-[0.2em] text-brand-orange uppercase">
                  Our Background
                </span>
              </div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1a1a1a] tracking-tight mb-6">
                {siteData.aboutPage.storyTitle}
              </h2>
              <div className="space-y-4 text-[#555555] leading-relaxed mb-8">
                {siteData.aboutPage.storyText.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div className="p-4 bg-orange-50 border-l-4 border-brand-orange">
                  <div className="font-heading font-bold text-base text-[#1a1a1a]">Our Mission</div>
                  <div className="text-xs text-gray-600 mt-1">To construct structurally exceptional buildings that empower communities and create lasting value.</div>
                </div>
                <div className="p-4 bg-gray-50 border-l-4 border-[#1a1a1a]">
                  <div className="font-heading font-bold text-base text-[#1a1a1a]">Our Vision</div>
                  <div className="text-xs text-gray-600 mt-1">To be the most respected engineering and construction partner known for safety and quality.</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* What We Offer / 3 Pillars */}
      <section className="py-20 bg-[#f4f8fd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-[2px] bg-brand-orange"></span>
              <span className="font-heading font-bold text-xs tracking-[0.2em] text-brand-orange uppercase">
                Core Strengths
              </span>
              <span className="w-8 h-[2px] bg-brand-orange"></span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1a1a1a]">
              What We Offer
            </h2>
            <p className="mt-3 text-gray-600 text-sm">
              Our 3 pillars guarantee project excellence from first soil test to key handover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteData.aboutPage.pillars.map((pillar, i) => (
              <div key={i} className="bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="aspect-[16/10] overflow-hidden">
                  <img 
                    src={pillar.image} 
                    alt={pillar.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="font-heading font-black text-sm text-brand-orange mb-1">
                    0{i+1}. STAGE
                  </div>
                  <h3 className="font-heading font-bold text-xl text-[#1a1a1a] mb-3 group-hover:text-brand-orange transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Team */}
      <ExpertTeam />

      {/* Best Service Banner */}
      <section className="py-16 bg-brand-orange text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-white">
              We Provide the Best Service in Industry
            </h2>
            <p className="text-orange-100 text-sm mt-1">
              Have an upcoming construction or renovation blueprint? Let's discuss it today.
            </p>
          </div>
          <button
            onClick={onOpenQuote}
            className="bg-[#1a1a1a] hover:bg-black text-white font-heading font-bold text-xs uppercase tracking-wider px-8 py-4 transition-colors shrink-0 flex items-center gap-2"
          >
            <span>Request A Free Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <StatsCounter />
    </div>
  );
};
