import React from 'react';
import { Compass, Trees, Building2, MapPin, Armchair, LayoutGrid } from 'lucide-react';
import { siteData } from '../data/siteData';

export const Specialization = ({ onNavigate }) => {
  const iconMap = {
    Compass: Compass,
    Trees: Trees,
    Building2: Building2,
    MapPin: MapPin,
    Armchair: Armchair,
    LayoutGrid: LayoutGrid
  };

  return (
    <section className="py-20 lg:py-28 bg-[#f4f8fd]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="w-8 h-[2px] bg-brand-orange"></span>
            <span className="font-heading font-bold text-xs tracking-[0.2em] text-brand-orange uppercase">
              {siteData.specialization.subtitle}
            </span>
            <span className="w-8 h-[2px] bg-brand-orange"></span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1a1a1a] tracking-tight">
            {siteData.specialization.title}
          </h2>
          <p className="mt-4 text-[#555555] text-base leading-relaxed">
            {siteData.specialization.description}
          </p>
        </div>

        {/* Content Layout: 6 items grid + feature image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: 6 Specialization cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {siteData.specialization.items.map((item) => {
              const IconComp = iconMap[item.icon] || Building2;
              return (
                <div 
                  key={item.id} 
                  className="bg-white p-6 sm:p-7 shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300 group hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 bg-orange-50 border border-orange-100 flex items-center justify-center text-brand-orange mb-5 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-[#1a1a1a] mb-2.5 group-hover:text-brand-orange transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[#666666] text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Featured Specialization Image */}
          <div className="lg:col-span-5 flex">
            <div className="relative shadow-xl overflow-hidden group w-full min-h-[460px] h-full flex flex-col justify-end">
              <img 
                src={siteData.specialization.image} 
                alt="Specialization architecture and exterior construction" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="relative z-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 text-white">
                <span className="font-heading font-bold text-xs uppercase tracking-widest text-brand-orange mb-2 block">
                  Specialized Engineering
                </span>
                <div className="font-heading font-black text-2xl leading-tight">
                  State-Of-The-Art Construction Technology
                </div>
                <p className="text-gray-300 text-xs mt-2 leading-relaxed">
                  Precision surveying, BIM 3D coordination, and advanced materials engineering.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
