import React, { useState } from 'react';
import { X, CheckCircle, Send, PhoneCall } from 'lucide-react';
import { siteData } from '../data/siteData';

export const QuoteModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Architecture',
    budget: '$50,000 - $150,000',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // reset after feedback
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl relative border-t-4 border-brand-orange animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black p-2 z-10 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="font-heading font-black text-2xl text-[#1a1a1a]">
                Quote Request Received!
              </h3>
              <p className="text-gray-600 text-sm max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-black">{formData.name}</strong>. Our senior estimation engineer will review your project parameters and contact you within 24 business hours.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => { setSubmitted(false); onClose(); }}
                  className="bg-brand-orange text-white font-heading font-bold text-xs uppercase tracking-wider px-6 py-3"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 mb-1">
                  <span className="w-6 h-[2px] bg-brand-orange"></span>
                  <span className="font-heading font-bold text-xs tracking-widest text-brand-orange uppercase">
                    Immediate Estimate
                  </span>
                </div>
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#1a1a1a]">
                  Request a Free Project Quote
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm mt-1">
                  Provide your project dimensions or requirements for an accurate proposal.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#1a1a1a] mb-1.5">
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g. Vikram Chavan"
                      className="w-full border border-gray-300 px-3.5 py-2.5 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#1a1a1a] mb-1.5">
                      Phone Number *
                    </label>
                    <input 
                      type="tel" 
                      required 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+91 98765 43210"
                      className="w-full border border-gray-300 px-3.5 py-2.5 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#1a1a1a] mb-1.5">
                    Email Address *
                  </label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="vikram@example.com"
                    className="w-full border border-gray-300 px-3.5 py-2.5 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#1a1a1a] mb-1.5">
                      Service Type
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-white"
                    >
                      <option value="Architecture">Architecture Design</option>
                      <option value="Landscape Design">Landscape Design</option>
                      <option value="Exterior Design">Exterior Cladding / Facade</option>
                      <option value="Site Planning">Site Planning & Zoning</option>
                      <option value="Furniture Design">Furniture & Millwork</option>
                      <option value="Interior Design">Interior Turnkey Design</option>
                      <option value="General Contracting">Commercial Contracting</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#1a1a1a] mb-1.5">
                      Target Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({...formData, budget: e.target.value})}
                      className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-white"
                    >
                      <option value="Under $50,000">Under $50,000 (₹25L - ₹40L)</option>
                      <option value="$50,000 - $150,000">$50,000 - $150,000 (₹40L - ₹1.2Cr)</option>
                      <option value="$150,000 - $500,000">$150,000 - $500,000 (₹1.2Cr - ₹4Cr)</option>
                      <option value="$500,000+">$500,000+ (Mega Infrastructure)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#1a1a1a] mb-1.5">
                    Project Details / Scope
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Briefly describe your land plot size, planned floors, location, and key deadlines..."
                    className="w-full border border-gray-300 p-3 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none"
                  ></textarea>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-hover text-white font-heading font-bold text-xs tracking-wider uppercase px-8 py-3.5 transition-colors shadow-md flex items-center justify-center gap-2"
                  >
                    <span>Submit Quote Request</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>

                  <div className="text-xs text-gray-400 flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-brand-orange" />
                    <span>Direct line: {siteData.phoneDisplay}</span>
                  </div>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
