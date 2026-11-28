import React from 'react';
import { siteData } from '../data/siteData';

export const ExpertTeam = () => {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="w-8 h-[2px] bg-brand-orange"></span>
            <span className="font-heading font-bold text-xs tracking-[0.2em] text-brand-orange uppercase">
              Leadership & Expertise
            </span>
            <span className="w-8 h-[2px] bg-brand-orange"></span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1a1a1a] tracking-tight">
            {siteData.team.title}
          </h2>
          <p className="mt-4 text-[#555555] text-base leading-relaxed">
            {siteData.team.description}
          </p>
        </div>

        {/* 3 Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteData.team.members.map((member, i) => (
            <div 
              key={i} 
              className="group bg-[#fcfcfc] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Photo with Overlay */}
              <div className="relative overflow-hidden aspect-[4/5]">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Social links hover overlay */}
                <div className="absolute inset-0 bg-[#1a1a1a]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <a href={member.socials.facebook} aria-label="Facebook" className="w-9 h-9 bg-white text-[#1a1a1a] hover:bg-brand-orange hover:text-white flex items-center justify-center transition-colors">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
                  </a>
                  <a href={member.socials.twitter} aria-label="Twitter" className="w-9 h-9 bg-white text-[#1a1a1a] hover:bg-brand-orange hover:text-white flex items-center justify-center transition-colors">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                  </a>
                  <a href={member.socials.youtube} aria-label="YouTube" className="w-9 h-9 bg-white text-[#1a1a1a] hover:bg-brand-orange hover:text-white flex items-center justify-center transition-colors">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </a>
                </div>
              </div>

              {/* Name & Title */}
              <div className="p-6 text-center">
                <h4 className="font-heading font-bold text-xl text-[#1a1a1a] group-hover:text-brand-orange transition-colors">
                  {member.name}
                </h4>
                <div className="text-xs font-heading font-semibold text-gray-500 uppercase tracking-widest mt-1">
                  {member.role}
                </div>
                <p className="text-xs text-gray-500 mt-3 leading-relaxed">
                  {member.bio}
                </p>
              </div>

              <div className="h-1 bg-brand-orange w-0 group-hover:w-full transition-all duration-300 mx-auto" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
