import React, { useState } from 'react';
import { ArrowRight, Eye, Building } from 'lucide-react';
import { siteData } from '../data/siteData';

export const RecentProjects = ({ onSelectProject, onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All"
    ? siteData.projects.items
    : siteData.projects.items.filter(p => p.category === activeCategory);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-[2px] bg-brand-orange"></span>
              <span className="font-heading font-bold text-xs tracking-[0.2em] text-brand-orange uppercase">
                Portfolio Showcase
              </span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1a1a1a] tracking-tight">
              {siteData.projects.title}
            </h2>
            <p className="mt-3 text-[#555555] text-base max-w-xl">
              {siteData.projects.description}
            </p>
          </div>

          <button
            onClick={() => onNavigate('projects')}
            className="self-start md:self-auto bg-[#1a1a1a] hover:bg-brand-orange text-white font-heading font-bold text-xs tracking-wider uppercase px-7 py-3.5 transition-colors duration-200 flex items-center gap-2"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 border-b border-gray-100 pb-4">
          {siteData.projects.categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-heading text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-all ${
                activeCategory === cat
                  ? 'bg-brand-orange text-white shadow-sm'
                  : 'bg-gray-100 text-[#555555] hover:bg-gray-200 hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 6 Projects Grid - Astra Template Authentic Signature Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.number}
              onClick={() => onSelectProject(project)}
              className="group relative cursor-pointer overflow-hidden min-h-[380px] sm:min-h-[420px] flex flex-col justify-end p-8 text-center bg-[#0f172a] transition-all duration-500 shadow-md hover:shadow-2xl"
            >
              {/* Native Image Tag for Accessibility and Fast Rendering */}
              <img 
                src={project.image} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-75 group-hover:opacity-65"
              />

              {/* Tint overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 group-hover:from-black/95 transition-colors duration-300" />

              {/* Giant Watermark Number (Astra Template Signature: 9em semi-transparent number) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-10">
                <span className="font-heading font-extrabold text-[8rem] sm:text-[9.5rem] text-white/20 group-hover:text-white/35 transition-all duration-300 leading-none">
                  {project.number}
                </span>
              </div>

              {/* Content overlay */}
              <div className="relative z-20 flex flex-col items-center">
                <span className="text-[11px] font-heading font-bold uppercase tracking-[0.25em] text-brand-orange mb-2 drop-shadow-sm">
                  {project.category}
                </span>
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight drop-shadow-md group-hover:text-brand-orange transition-colors duration-300">
                  {project.title}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-gray-300 mt-2 font-medium">
                  <Building className="w-3.5 h-3.5 text-brand-orange" />
                  <span>{project.location}</span>
                </div>

                {/* View Details Pill on Hover */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span className="inline-flex items-center gap-1.5 bg-brand-orange text-white text-xs font-heading font-bold uppercase tracking-wider px-4 py-2">
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Project</span>
                  </span>
                </div>
              </div>

              {/* Bottom Orange Border */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
