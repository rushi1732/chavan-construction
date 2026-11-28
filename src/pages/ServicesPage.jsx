import React from 'react';
import { Compass, Trees, Building2, MapPin, Armchair, LayoutGrid, CheckCircle2, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import { Specialization } from '../components/Specialization';
import { StatsCounter } from '../components/StatsCounter';

export const ServicesPage = ({ onOpenQuote, onNavigate }) => {
  const detailedServices = [
    {
      title: "Pre-Construction & Feasibility",
      icon: Compass,
      desc: "Comprehensive site evaluation, soil testing, geotechnical reporting, budgeting, and government regulatory compliance.",
      deliverables: ["Site Survey & Topography", "Cost Estimation & BIM Modeling", "Permits & Zoning Approvals"]
    },
    {
      title: "Commercial & Corporate Builds",
      icon: Building2,
      desc: "Turnkey delivery for office towers, corporate tech parks, shopping malls, and hospitality centers with high-efficiency energy standards.",
      deliverables: ["Heavy Steel Framing", "Seismic Piling & Raft Foundations", "Energy-Efficient HVAC & Glass Facades"]
    },
    {
      title: "Residential Architecture & Estates",
      icon: LayoutGrid,
      desc: "Custom bespoke villas, luxury multi-story residential towers, and gated communities crafted with high aesthetic value.",
      deliverables: ["Custom Floor Plans", "Interior Millwork & Smart Home", "Private Landscaping & Pools"]
    },
    {
      title: "Civil Infrastructure & Roadways",
      icon: MapPin,
      desc: "Large scale civil engineering, retaining walls, industrial concrete paving, water management, and storm drains.",
      deliverables: ["Heavy Load Roadways", "Retaining & Foundation Walls", "Underground Drainage Systems"]
    },
    {
      title: "Building Renovation & Restoration",
      icon: Armchair,
      desc: "Structural retrofitting, historic facade restoration, space reconfiguration, and exterior cladding upgrades.",
      deliverables: ["Seismic Retrofitting", "Facade Modernization", "Full Interior Strip-Out & Refit"]
    },
    {
      title: "Landscape & Environmental Architecture",
      icon: Trees,
      desc: "Sustainable outdoor landscape architecture, pedestrian plazas, green rooftop gardens, and eco-friendly paving.",
      deliverables: ["Sustainable Paving", "Automated Irrigation", "Green Roof Living Gardens"]
    }
  ];

  return (
    <div>
      {/* Services Hero Banner */}
      <section className="relative py-24 sm:py-28 bg-[#111827] text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{ backgroundImage: `url(${siteData.hero.bgImage})` }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-brand-orange"></span>
            <span className="font-heading font-bold text-xs tracking-widest text-brand-orange uppercase">
              What We Do
            </span>
            <span className="w-6 h-[2px] bg-brand-orange"></span>
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            Our Services
          </h1>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto text-base">
            End-to-end engineering, architectural design, and industrial building solutions tailored to your scale.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1a1a1a]">
              Full Spectrum Construction Solutions
            </h2>
            <p className="mt-3 text-gray-600 text-sm">
              We manage every aspect of construction, guaranteeing accountability, craftsmanship, and safety at every stage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {detailedServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index} 
                  className="p-8 bg-[#fcfcfc] border border-gray-100 hover:border-orange-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-14 h-14 bg-orange-50 border border-orange-100 text-brand-orange flex items-center justify-center mb-6 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                      <Icon className="w-7 h-7" />
                    </div>

                    <h3 className="font-heading font-bold text-xl text-[#1a1a1a] mb-3 group-hover:text-brand-orange transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm text-gray-600 leading-relaxed mb-6">
                      {service.desc}
                    </p>

                    <div className="space-y-2 mb-8">
                      {service.deliverables.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={onOpenQuote}
                    className="self-start text-xs font-heading font-bold text-[#1a1a1a] group-hover:text-brand-orange uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                  >
                    <span>Request Proposal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Specialization Component */}
      <Specialization onNavigate={onNavigate} />

      {/* Best Service Banner */}
      <section className="py-16 bg-brand-orange text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-white">
              We Provide the Best Service in Industry
            </h2>
            <p className="text-orange-100 text-sm mt-1">
              Connect with our master builders to turn your architectural vision into concrete reality.
            </p>
          </div>
          <button
            onClick={onOpenQuote}
            className="bg-[#1a1a1a] hover:bg-black text-white font-heading font-bold text-xs uppercase tracking-wider px-8 py-4 transition-colors shrink-0 flex items-center gap-2"
          >
            <span>Get A Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <StatsCounter />
    </div>
  );
};
