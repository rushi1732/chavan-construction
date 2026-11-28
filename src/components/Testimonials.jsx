import React from 'react';
import { Star, Quote } from 'lucide-react';
import { siteData } from '../data/siteData';

export const Testimonials = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#f4f8fd]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="w-8 h-[2px] bg-brand-orange"></span>
            <span className="font-heading font-bold text-xs tracking-[0.2em] text-brand-orange uppercase">
              Client Feedback
            </span>
            <span className="w-8 h-[2px] bg-brand-orange"></span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1a1a1a] tracking-tight">
            {siteData.testimonials.title}
          </h2>
          <p className="mt-4 text-[#555555] text-base leading-relaxed">
            {siteData.testimonials.description}
          </p>
        </div>

        {/* 3 Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteData.testimonials.items.map((t) => (
            <div 
              key={t.id} 
              className="bg-white p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              {/* Quote mark decoration */}
              <div className="absolute top-6 right-6 text-orange-200">
                <Quote className="w-8 h-8 rotate-180" />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 text-amber-500 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-[#555555] text-sm sm:text-base leading-relaxed italic mb-8 relative z-10">
                "{t.quote}"
              </p>

              {/* Client Info with Avatar */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-brand-orange shrink-0"
                />
                <div>
                  <h4 className="font-heading font-bold text-base text-[#1a1a1a]">
                    {t.name}
                  </h4>
                  <div className="text-xs text-brand-orange font-semibold uppercase tracking-wider mt-0.5">
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
