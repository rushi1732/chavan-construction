import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { siteData } from '../data/siteData';
import { StatsCounter } from '../components/StatsCounter';

export const ContactPage = ({ onOpenQuote }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Contact Hero Banner */}
      <section className="relative py-24 sm:py-28 bg-[#111827] text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{ backgroundImage: `url(${siteData.hero.bgImage})` }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-brand-orange"></span>
            <span className="font-heading font-bold text-xs tracking-widest text-brand-orange uppercase">
              Get In Touch
            </span>
            <span className="w-6 h-[2px] bg-brand-orange"></span>
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            Contact Us
          </h1>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto text-base">
            Have questions about architectural blueprints, site estimations, or tenders? We're here to assist.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Contact Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-orange">
                  Direct Reach
                </span>
                <h2 className="font-heading font-bold text-3xl text-[#1a1a1a] mt-1 mb-4">
                  Get in Touch
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  Visit our corporate headquarters or call our engineering team directly for site consultations.
                </p>
              </div>

              {/* Cards */}
              <div className="p-6 bg-[#f8f9fa] border-l-4 border-brand-orange flex items-start gap-4">
                <MapPin className="w-6 h-6 text-brand-orange shrink-0 mt-1" />
                <div>
                  <h4 className="font-heading font-bold text-base text-[#1a1a1a]">Office Address</h4>
                  <p className="text-sm text-gray-600 mt-1">{siteData.address}</p>
                </div>
              </div>

              <div className="p-6 bg-[#f8f9fa] border-l-4 border-brand-orange flex items-start gap-4">
                <Phone className="w-6 h-6 text-brand-orange shrink-0 mt-1" />
                <div>
                  <h4 className="font-heading font-bold text-base text-[#1a1a1a]">Phone Numbers</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Primary: <a href={`tel:${siteData.phone}`} className="font-semibold text-black hover:text-brand-orange">{siteData.phoneDisplay}</a>
                  </p>
                  <p className="text-sm text-gray-600">
                    Direct Line: <span className="font-semibold text-black">{siteData.phoneAlt}</span>
                  </p>
                </div>
              </div>

              <div className="p-6 bg-[#f8f9fa] border-l-4 border-brand-orange flex items-start gap-4">
                <Mail className="w-6 h-6 text-brand-orange shrink-0 mt-1" />
                <div>
                  <h4 className="font-heading font-bold text-base text-[#1a1a1a]">Email Address</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    <a href={`mailto:${siteData.email}`} className="font-semibold text-black hover:text-brand-orange">{siteData.email}</a>
                  </p>
                </div>
              </div>

              <div className="p-6 bg-[#f8f9fa] border-l-4 border-brand-orange flex items-start gap-4">
                <Clock className="w-6 h-6 text-brand-orange shrink-0 mt-1" />
                <div>
                  <h4 className="font-heading font-bold text-base text-[#1a1a1a]">Working Hours</h4>
                  <p className="text-sm text-gray-600 mt-1">{siteData.workingHours}</p>
                  <p className="text-xs text-gray-500">Sunday: Closed for site maintenance</p>
                </div>
              </div>
            </div>

            {/* Right: Working Interactive Form */}
            <div className="lg:col-span-7 bg-[#fcfcfc] p-8 sm:p-10 border border-gray-100 shadow-xl">
              <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#1a1a1a] mb-2">
                Send Us A Message
              </h3>
              <p className="text-sm text-gray-600 mb-8">
                Fill out the form below and our site engineering manager will respond within 24 hours.
              </p>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="font-heading font-black text-2xl text-[#1a1a1a]">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-gray-600 text-sm max-w-md mx-auto">
                    Thank you for reaching out, <strong>{formData.name}</strong>. We have received your inquiry and will contact you shortly.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({name: '', email: '', subject: '', message: ''}); }}
                    className="mt-4 bg-brand-orange text-white font-heading font-bold text-xs uppercase px-6 py-3"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#1a1a1a] mb-1.5">
                        Your Name *
                      </label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="e.g. Rahul Patil"
                        className="w-full border border-gray-300 p-3 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#1a1a1a] mb-1.5">
                        Your Email *
                      </label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="rahul@example.com"
                        className="w-full border border-gray-300 p-3 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#1a1a1a] mb-1.5">
                      Subject
                    </label>
                    <input 
                      type="text" 
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      placeholder="e.g. New Commercial High-Rise Tender"
                      className="w-full border border-gray-300 p-3 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#1a1a1a] mb-1.5">
                      Message *
                    </label>
                    <textarea 
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Write your project requirements, site dimensions, expected milestones..."
                      className="w-full border border-gray-300 p-3 text-sm focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-white"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="bg-brand-orange hover:bg-brand-orange-hover text-white font-heading font-bold text-xs uppercase tracking-wider px-8 py-4 transition-colors shadow-md flex items-center justify-center gap-2"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Google Maps / Location Embed */}
          <div className="mt-16 border border-gray-200 overflow-hidden shadow-md">
            <iframe 
              title="Chavan Construction Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121059.0471115599!2d73.79292671569768!3d18.524598599999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d08239f!2sShivajinagar%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="380" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </section>

      <StatsCounter />
    </div>
  );
};
