import React from 'react';
import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { ConsultationCta } from '../components/ConsultationCta';
import { Specialization } from '../components/Specialization';
import { RecentProjects } from '../components/RecentProjects';
import { Testimonials } from '../components/Testimonials';
import { ExpertTeam } from '../components/ExpertTeam';
import { StatsCounter } from '../components/StatsCounter';

export const HomePage = ({ onOpenQuote, onNavigate, onSelectProject }) => {
  return (
    <div>
      <Hero onOpenQuote={onOpenQuote} onNavigate={onNavigate} />
      <AboutSection onNavigate={onNavigate} />
      <ConsultationCta onOpenQuote={onOpenQuote} />
      <Specialization onNavigate={onNavigate} />
      <RecentProjects onSelectProject={onSelectProject} onNavigate={onNavigate} />
      <Testimonials />
      <ExpertTeam />
      <StatsCounter />
    </div>
  );
};
