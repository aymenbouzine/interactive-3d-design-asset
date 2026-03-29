import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import LandingPage from './pages/LandingPage';
import SignupPage from './pages/SignupPage';
import CoursesPage from './pages/CoursesPage';
import AutomationPage from './pages/AutomationPage';
import TemplatesPage from './pages/TemplatesPage';
import EbooksPage from './pages/EbooksPage';
import ToolsPage from './pages/ToolsPage';
import HirePage from './pages/HirePage';
import JobsPage from './pages/JobsPage';
import Navbar from './components/Navbar';

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><LandingPage /></PageWrapper>} />
        <Route path="/signup" element={<PageWrapper><SignupPage /></PageWrapper>} />
        <Route path="/courses" element={<PageWrapper><CoursesPage /></PageWrapper>} />
        <Route path="/automation" element={<PageWrapper><AutomationPage /></PageWrapper>} />
        <Route path="/templates" element={<PageWrapper><TemplatesPage /></PageWrapper>} />
        <Route path="/ebooks" element={<PageWrapper><EbooksPage /></PageWrapper>} />
        <Route path="/tools" element={<PageWrapper><ToolsPage /></PageWrapper>} />
        <Route path="/hire" element={<PageWrapper><HirePage /></PageWrapper>} />
        <Route path="/jobs" element={<PageWrapper><JobsPage /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
