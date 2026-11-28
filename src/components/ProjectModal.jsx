import React from 'react';
import { X, Building, MapPin, Calendar, CheckSquare, ArrowRight } from 'lucide-react';

export const ProjectModal = ({ project, onClose, onOpenQuote }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative border-t-4 border-brand-orange animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-black/60 hover:bg-brand-orange text-white p-2 z-10 transition-colors"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Project Image Banner */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-brand-orange text-white font-heading font-black text-xl px-4 py-1">
            {project.number}
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-2 text-xs font-semibold text-brand-orange uppercase tracking-wider">
            <span>{project.category}</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-gray-500">
              <MapPin className="w-3.5 h-3.5 text-brand-orange" />
              {project.location}
            </span>
          </div>

          <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#1a1a1a] mb-4">
            {project.title}
          </h2>

          <p className="text-[#555555] text-base leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Project Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-gray-50 border border-gray-100 mb-6 text-sm">
            <div>
              <div className="text-xs text-gray-500 uppercase font-heading font-bold">Execution Period</div>
              <div className="font-semibold text-black mt-0.5">18 Months (On Schedule)</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase font-heading font-bold">Safety Record</div>
              <div className="font-semibold text-black mt-0.5">Zero Lost Time Incidents</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase font-heading font-bold">Certification</div>
              <div className="font-semibold text-black mt-0.5">LEED Gold Certified</div>
            </div>
          </div>

          <div className="space-y-2 mb-8">
            <h4 className="font-heading font-bold text-sm text-[#1a1a1a] uppercase tracking-wider">
              Key Engineering Deliverables:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-brand-orange shrink-0" />
                <span>Reinforced seismic concrete substructure</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-brand-orange shrink-0" />
                <span>Thermal insulated curtain wall glazing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-brand-orange shrink-0" />
                <span>Integrated smart HVAC & building automation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-brand-orange shrink-0" />
                <span>Rainwater harvesting & rooftop solar array</span>
              </div>
            </div>
          </div>

          {/* Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100">
            <button
              onClick={() => {
                onClose();
                onOpenQuote();
              }}
              className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-hover text-white font-heading font-bold text-xs uppercase tracking-wider px-6 py-3.5 transition-colors flex items-center justify-center gap-2"
            >
              <span>Inquire About Similar Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="text-xs font-heading font-bold text-gray-500 hover:text-black uppercase tracking-wider"
            >
              Back to Gallery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
