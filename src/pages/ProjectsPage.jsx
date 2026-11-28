import React from 'react';
import { siteData } from '../data/siteData';
import { RecentProjects } from '../components/RecentProjects';
import { StatsCounter } from '../components/StatsCounter';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const ProjectsPage = ({ onSelectProject, onOpenQuote, onNavigate }) => {
  const caseStudies = [
    {
      title: "NY Water Park",
      category: "Recreational & Civil",
      image: "https://websitedemos.net/construction-02/wp-content/uploads/sites/35/2020/08/project-3-1.jpg",
      desc: "Massive hydraulic engineering project with wave pools, reinforced concrete filtration basins, and visitor pavilion."
    },
    {
      title: "Reinstate West Project",
      category: "Urban Regeneration",
      image: "https://websitedemos.net/construction-02/wp-content/uploads/sites/35/2020/08/project-4-1.jpg",
      desc: "Historic warehouse conversion into mixed-use creative campus with reinforced seismic bracing."
    },
    {
      title: "Sky Tail Tower",
      category: "Super-Tall High-Rise",
      image: "https://websitedemos.net/construction-02/wp-content/uploads/sites/35/2020/08/project-5-1.jpg",
      desc: "55-story luxury residential landmark featuring aerodynamic diagrid exterior and highest safety compliance."
    }
  ];

  return (
    <div>
      {/* Projects Hero Banner */}
      <section className="relative py-24 sm:py-28 bg-[#111827] text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{ backgroundImage: `url(${siteData.hero.bgImage})` }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-brand-orange"></span>
            <span className="font-heading font-bold text-xs tracking-widest text-brand-orange uppercase">
              Portfolio
            </span>
            <span className="w-6 h-[2px] bg-brand-orange"></span>
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            Our Projects
          </h1>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto text-base">
            Explore our portfolio of completed mega landmarks, commercial complexes, and architectural masterpieces.
          </p>
        </div>
      </section>

      {/* Main Filterable Projects Grid */}
      <RecentProjects onSelectProject={onSelectProject} onNavigate={onNavigate} />

      {/* Featured Case Studies Section */}
      <section className="py-20 bg-[#f4f8fd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-[2px] bg-brand-orange"></span>
              <span className="font-heading font-bold text-xs tracking-[0.2em] text-brand-orange uppercase">
                Featured Case Studies
              </span>
              <span className="w-8 h-[2px] bg-brand-orange"></span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1a1a1a]">
              Landmark Construction Feats
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, idx) => (
              <div key={idx} className="bg-white border border-gray-100 shadow-md overflow-hidden group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={study.image} 
                    alt={study.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs uppercase font-heading font-bold text-brand-orange tracking-wider">
                    {study.category}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-[#1a1a1a] mt-1 mb-3 group-hover:text-brand-orange transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {study.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Best Service Banner */}
      <section className="py-16 bg-brand-orange text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-white">
              We Provide the Best Service in Industry
            </h2>
            <p className="text-orange-100 text-sm mt-1">
              Ready to start your next construction project with trusted experts?
            </p>
          </div>
          <button
            onClick={onOpenQuote}
            className="bg-[#1a1a1a] hover:bg-black text-white font-heading font-bold text-xs uppercase tracking-wider px-8 py-4 transition-colors shrink-0 flex items-center gap-2"
          >
            <span>Schedule A Site Meeting</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <StatsCounter />
    </div>
  );
};
