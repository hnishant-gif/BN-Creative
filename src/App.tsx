import { useCallback, useEffect, useState } from 'react';
import { Header, type PageRoute } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { QuoteModal } from './components/QuoteModal';
import { ProjectModal } from './components/ProjectModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';
import { buildFullRoutePath, getAppRelativePath } from './lib/paths';
import type { PortfolioProject } from './data/projects';

const VALID_ROUTES = new Set<PageRoute>([
  '/',
  '/about',
  '/services',
  '/portfolio',
  '/contact',
]);

function normalizeRoute(pathname: string): PageRoute {
  const cleaned = getAppRelativePath(pathname);
  return VALID_ROUTES.has(cleaned as PageRoute) ? (cleaned as PageRoute) : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((path: PageRoute) => {
    const targetPath = buildFullRoutePath(path);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openQuote = useCallback((preselectedService?: string) => {
    setQuoteService(preselectedService);
    setQuoteOpen(true);
  }, []);

  const closeQuote = useCallback(() => {
    setQuoteOpen(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenQuote={openQuote}
      />

      <main className="flex-1">
        {currentPath === '/' && (
          <HomePage
            onNavigate={navigate}
            onOpenQuote={openQuote}
            onSelectProject={setSelectedProject}
          />
        )}
        {currentPath === '/about' && (
          <AboutPage onNavigate={navigate} onOpenQuote={openQuote} />
        )}
        {currentPath === '/services' && (
          <ServicesPage onNavigate={navigate} onOpenQuote={openQuote} />
        )}
        {currentPath === '/portfolio' && (
          <PortfolioPage
            onSelectProject={setSelectedProject}
            onOpenQuote={openQuote}
          />
        )}
        {currentPath === '/contact' && (
          <ContactPage defaultService={quoteService} />
        )}
      </main>

      <Footer onNavigate={navigate} onOpenQuote={openQuote} />

      <FloatingWhatsApp />

      <QuoteModal
        open={quoteOpen}
        defaultService={quoteService}
        onClose={closeQuote}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={openQuote}
      />
    </div>
  );
}
