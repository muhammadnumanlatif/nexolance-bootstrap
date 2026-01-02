import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

// Layout & Global Components
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import PulseTicker from './components/common/PulseTicker';
import FloatingActionHub from './components/layout/FloatingActionHub';
import HolographicLoader from './components/common/HolographicLoader';
import KnowledgeWidget from './components/common/KnowledgeWidget';
import SyncTerminal from './components/common/SyncTerminal';
import Breadcrumb from './components/common/Breadcrumb';
import ScrollProgressBar from './components/common/ScrollProgressBar';
import ExitIntentPopup from './components/common/ExitIntentPopup';
import ScrollToTop from './components/common/ScrollToTop';
import ErrorBoundary from './components/common/ErrorBoundary';

// Pages
const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const ServicePage = React.lazy(() => import('./pages/ServicePage'));
const RefundPolicy = React.lazy(() => import('./pages/policies/RefundPolicy'));
const ServicePolicy = React.lazy(() => import('./pages/policies/ServicePolicy'));
const SiteDirectory = React.lazy(() => import('./pages/SiteDirectory'));
const CityServiceTemplate = React.lazy(() => import('./pages/CityServiceTemplate'));
const LeadGenMatrix = React.lazy(() => import('./pages/LeadGenMatrix'));
const QuotePage = React.lazy(() => import('./pages/QuotePage'));
const NotFound = React.lazy(() => import('./pages/NotFound'));
const BlogIndex = React.lazy(() => import('./pages/BlogIndex'));
const BlogPost = React.lazy(() => import('./pages/BlogPost'));
const Glossary = React.lazy(() => import('./pages/Glossary'));
const IndustryPage = React.lazy(() => import('./pages/IndustryPage'));
const HyperLocalPage = React.lazy(() => import('./pages/HyperLocalPage'));
const GrowthSimulator = React.lazy(() => import('./pages/GrowthSimulator'));
const ReviewHub = React.lazy(() => import('./pages/ReviewHub'));
const TheVault = React.lazy(() => import('./pages/TheVault'));

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <div className="min-h-screen relative flex flex-col bg-kansas-night">
          {/* Accessibility: Skip to Main Content */}
          <a href="#main-content" className="skip-to-main">
            Skip to main content
          </a>

          <ScrollProgressBar />
          <HolographicLoader />
          <Header />

          <main id="main-content" className="flex-1 pt-24">
            <Breadcrumb />
            <React.Suspense fallback={<div className="min-h-screen bg-kansas-night" />}>
              <Routes>
                {/* Core Pages */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services/:service" element={<ServicePage />} />
                <Route path="/policies/refund" element={<RefundPolicy />} />
                <Route path="/policies/service" element={<ServicePolicy />} />
                <Route path="/kansas/directory" element={<SiteDirectory />} />
                <Route path="/initialize-project" element={<LeadGenMatrix />} />
                <Route path="/quote" element={<QuotePage />} />
                <Route path="/blog" element={<BlogIndex />} />
                <Route path="/blog/:id" element={<BlogPost />} />
                <Route path="/glossary" element={<Glossary />} />
                <Route path="/industries/:industry" element={<IndustryPage />} />
                <Route path="/kansas/:city/near/:landmark" element={<HyperLocalPage />} />
                <Route path="/growth-simulator" element={<GrowthSimulator />} />
                <Route path="/review" element={<ReviewHub />} />
                <Route path="/vault" element={<TheVault />} />

                {/* Geo-Core Routes (Depth 2, 3, 4 handled by same template) */}
                <Route path="/kansas/:city" element={<CityServiceTemplate />} />
                <Route path="/kansas/:city/:service" element={<CityServiceTemplate />} />
                <Route path="/kansas/:city/local-seo/:industry" element={<CityServiceTemplate />} />

                {/* 404 Catch-All Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </React.Suspense>
          </main>

          <Footer />
          <PulseTicker />
          <KnowledgeWidget />
          <SyncTerminal />
          <ExitIntentPopup />
          <ScrollToTop />
          <FloatingActionHub />
        </div>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
