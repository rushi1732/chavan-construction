import React from 'react';
import { Users, HardHat, Wrench, Trophy, Star } from 'lucide-react';
import { siteData } from '../data/siteData';

export const StatsCounter = () => {
  const iconMap = {
    Users: Users,
    HardHat: HardHat,
    Wrench: Wrench,
    Trophy: Trophy
  };

  return (
    <section className="bg-[#1a1a1a] text-white py-16 border-t border-b border-[#2d2d2d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-gray-800">
          {siteData.stats.map((stat, i) => {
            const IconComp = iconMap[stat.icon] || HardHat;
            return (
              <div key={i} className={`flex items-center gap-4 ${i > 0 ? 'pt-6 lg:pt-0 lg:pl-8' : ''}`}>
                <div className="w-14 h-14 bg-[#242424] border border-[#333333] flex items-center justify-center text-brand-orange shrink-0">
                  <IconComp className="w-7 h-7" />
                </div>
                <div>
                  <div className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-gray-400 font-heading font-semibold mt-1">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Google Reviews Badge */}
        <div className="mt-12 pt-8 border-t border-[#2d2d2d] flex flex-wrap items-center justify-center gap-4 text-sm text-gray-300">
          <div className="flex items-center gap-1 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <span className="font-semibold text-white">4.9 / 5.0 Star Rating</span>
          <span className="hidden sm:inline text-gray-600">|</span>
          <span>Verified Client Feedback across 1,400+ Completed Projects</span>
        </div>
      </div>
    </section>
  );
};
