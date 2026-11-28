import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';
import { QuoteModal } from './components/QuoteModal';
import { ProjectModal } from './components/ProjectModal';

export function App() {
  const getPageFromHash = () => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (['home', 'about', 'services', 'projects', 'contact'].includes(hash)) {
      return hash;
    }
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page) => {
    window.location.hash = page;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Global Header */}
      <Header 
        currentPage={currentPage}
        setCurrentPage={handleNavigate}
        onOpenQuote={() => setIsQuoteOpen(true)}
      />

      {/* Main Content Router */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomePage 
            onOpenQuote={() => setIsQuoteOpen(true)}
            onNavigate={handleNavigate}
            onSelectProject={(project) => setSelectedProject(project)}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage 
            onOpenQuote={() => setIsQuoteOpen(true)}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage 
            onOpenQuote={() => setIsQuoteOpen(true)}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'projects' && (
          <ProjectsPage 
            onSelectProject={(project) => setSelectedProject(project)}
            onOpenQuote={() => setIsQuoteOpen(true)}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage 
            onOpenQuote={() => setIsQuoteOpen(true)}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Interactive Modals */}
      <QuoteModal 
        isOpen={isQuoteOpen} 
        onClose={() => setIsQuoteOpen(false)} 
      />

      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)}
        onOpenQuote={() => setIsQuoteOpen(true)}
      />
    </div>
  );
}

export default App;
