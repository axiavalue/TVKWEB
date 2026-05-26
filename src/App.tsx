import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Landmark, Phone, Mail, Award, ArrowUp, Heart, ChevronRight, MapPin, Clock } from 'lucide-react';
import { RouterProvider, useRouter, Link, Route } from './components/Router';
import { PageRoute, NavItem } from './types';

// Importing page components
import { Home } from './pages/Home';
import { Biography } from './pages/Biography';
import { Services } from './pages/Services';
import { Petition } from './pages/Petition';
import { JoinTVK } from './pages/JoinTVK';
import { Contact } from './pages/Contact';

const MainLayout: React.FC = () => {
  const { currentPath, navigate } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { name: "Home", path: "/" },
    { name: "Biography", path: "/biography" },
    { name: "Services", path: "/services" },
    { name: "Petition", path: "/petition" },
    { name: "Join TVK", path: "/join-tvk" },
    { name: "Contact", path: "/contact" }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Header element */}
      <header 
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3 border-b border-tvk-red/10' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo / Title */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-tvk-red rounded-xl flex items-center justify-center text-white shadow-md shadow-tvk-red/20 group-hover:scale-105 transition-all">
              <Landmark className="w-5 h-5 text-tvk-yellow" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-tvk-dark">Prasanna <span className="text-tvk-red">TVK</span></span>
              <p className="text-[9px] font-bold text-tvk-dark/50 tracking-widest leading-none uppercase select-none">CONSTITUENCY LEADERSHIP</p>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link text-sm uppercase tracking-wider relative font-extrabold ${
                    isActive ? 'nav-link-active text-tvk-red' : 'text-tvk-dark/70 hover:text-tvk-red'
                  }`}
                >
                  {item.name}
                  <span className={`nav-link-underline ${isActive ? 'nav-link-underline-active' : ''}`} />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:block">
            <Link 
              to="/join-tvk" 
              className="px-5 py-2.5 bg-tvk-red hover:bg-tvk-darkRed text-white text-xs uppercase tracking-wider font-extrabold rounded-xl shadow-md transition-all inline-block"
            >
              Enroll Membership
            </Link>
          </div>

          {/* Mobile menu trigger button */}
          <button 
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 text-tvk-dark hover:text-tvk-red transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[72px] bg-white z-40 lg:hidden flex flex-col border-t border-gray-100 p-6 space-y-6"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`p-4 border-b border-gray-50 text-base font-extrabold flex justify-between items-center ${
                      isActive ? 'text-tvk-red bg-tvk-red/5 rounded-2xl' : 'text-tvk-dark'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-tvk-red' : 'opacity-30'}`} />
                  </Link>
                );
              })}
            </div>

            <div className="pt-6 border-t border-gray-100">
              <Link 
                to="/join-tvk"
                className="w-full py-4 bg-tvk-red hover:bg-tvk-darkRed text-white text-center font-bold rounded-xl shadow-md block"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Enroll Membership / Join TVK
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Transition Screen Container */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <Route path="/" element={<Home />} />
            <Route path="/biography" element={<Biography />} />
            <Route path="/services" element={<Services />} />
            <Route path="/petition" element={<Petition />} />
            <Route path="/join-tvk" element={<JoinTVK />} />
            <Route path="/contact" element={<Contact />} />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Scroll to Top Action */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 p-4 bg-tvk-red hover:bg-tvk-darkRed text-white rounded-full shadow-2xl z-40 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Footer Element */}
      <footer className="bg-tvk-dark text-white border-t border-white/5 py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/5 pb-10">
            {/* Column 1 - Brand & Tagline */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-tvk-red rounded-xl flex items-center justify-center text-white">
                  <Landmark className="w-5 h-5 text-tvk-yellow" />
                </div>
                <div>
                  <span className="text-xl font-black tracking-tight text-white">Prasanna <span className="text-tvk-red">TVK</span></span>
                  <p className="text-[9px] font-bold text-white/50 tracking-widest uppercase">CONSTITUENCY LEADER</p>
                </div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed max-w-sm">
                Service with Commitment. Leadership with Responsibility. Politics with Purpose. Building a progressive, sustainable Tamil Nadu.
              </p>
            </div>

            {/* Column 2 - Links */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm tracking-wider uppercase text-tvk-yellow mb-2">Useful Links</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {navItems.map((item) => (
                  <Link 
                    key={item.path} 
                    to={item.path} 
                    className="text-white/70 hover:text-tvk-yellow hover:underline transition-colors py-1 inline-block"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 3 - Contact Desk */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm tracking-wider uppercase text-tvk-yellow mb-2">Political Helpline</h4>
              <div className="text-xs space-y-2.5">
                <p className="flex gap-2 items-start text-white/70 leading-relaxed">
                  <MapPin className="w-4 h-4 text-tvk-red mt-0.5 shrink-0" />
                  No 27, 100 Feet Rd, Velachery, Chennai
                </p>
                <a href="tel:+919884770108" className="flex gap-2 items-center text-white/70 hover:text-tvk-yellow transition-colors">
                  <Phone className="w-4 h-4 text-tvk-red shrink-0" />
                  +91 9884770108
                </a>
                <p className="flex gap-2 items-center text-white/70">
                  <Clock className="w-4 h-4 text-tvk-red shrink-0" />
                  Mo-Sa 09:00-18:00
                </p>
              </div>
            </div>
          </div>

          {/* Legals & Credits */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40 text-center font-semibold">
            <p>© {new Date().getFullYear()} S. Prasanna TVK. All Rights Reserved.</p>
            <p className="flex items-center gap-1 select-none">
              In service of Velachery, Chennai
              <Heart className="w-3.5 h-3.5 text-tvk-red fill-current" />
            </p>
            <p className="text-[10px] leading-snug max-w-xs text-white/25">
              Disclaimer: This is are local development-indexed welfare records and digital operations platforms. All interactions remain strictly protected.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <MainLayout />
    </RouterProvider>
  );
}
