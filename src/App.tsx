import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Heart, MapPin, Phone, Clock, Home as HomeIcon, User, Briefcase, FileText, Mail, ArrowUpRight, Shield } from 'lucide-react';
import { RouterProvider, useRouter, Link, Route } from './components/Router';
import PillNav from './components/PillNav';

// Importing page components
import { Home } from './pages/Home';
import { Biography } from './pages/Biography';
import { Services } from './pages/Services';
import { Petition } from './pages/Petition';
import { Contact } from './pages/Contact';
import { Admin } from './pages/Admin';

const MainLayout: React.FC = () => {
  const { currentPath } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const isAdminRoute = currentPath === '/admin' || currentPath === '/Admin' || currentPath === '/Admine';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pillNavItems = [
    { label: 'Home', href: '/' as const },
    { label: 'Biography', href: '/biography' as const },
    { label: 'Services', href: '/services' as const },
    { label: 'Petition', href: '/petition' as const },
    { label: 'Contact Us', href: '/contact' as const, isCta: true },
  ];

  const footerLinks = [
    { name: 'Home', path: '/' as const, icon: <HomeIcon className="w-3.5 h-3.5 text-tvk-yellow shrink-0" /> },
    { name: 'Biography', path: '/biography' as const, icon: <User className="w-3.5 h-3.5 text-tvk-yellow shrink-0" /> },
    { name: 'Services', path: '/services' as const, icon: <Briefcase className="w-3.5 h-3.5 text-tvk-yellow shrink-0" /> },
    { name: 'Petition', path: '/petition' as const, icon: <FileText className="w-3.5 h-3.5 text-tvk-yellow shrink-0" /> },
    { name: 'Contact', path: '/contact' as const, icon: <Mail className="w-3.5 h-3.5 text-tvk-yellow shrink-0" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between">

      {/* ── Header ── */}
      {!isAdminRoute && (
        <header
          className={`fixed w-full z-50 transition-all duration-500 ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-md shadow-lg py-2 border-b border-tvk-red/10'
              : 'bg-white/80 backdrop-blur-sm py-2'
          }`}
        >
          <div className="container mx-auto px-4 md:px-6 flex items-center justify-between gap-4">

            {/* Left: TVK logo */}
            <Link to="/" className="flex items-center shrink-0 group">
              <img
                src="/TVKWEB/tvk-logo.png"
                alt="TVK - தமிழக வெற்றிக் கழகம்"
                className="h-14 md:h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </Link>

            {/* Centre: PillNav */}
            <div className="flex flex-1 justify-center items-center">
              <PillNav
                items={pillNavItems}
                activeHref={currentPath}
                baseColor="#910905"
                pillColor="#7f1a15"
                hoveredPillTextColor="#fff"
                pillTextColor="#fff"
                initialLoadAnimation={false}
              />
            </div>

            {/* Right: Leaders banner image */}
            <div className="hidden md:flex shrink-0 items-center">
              <img
                src="/TVKWEB/leaders.png"
                alt="TVK Leaders"
                className="h-20 md:h-24 w-auto object-contain"
              />
            </div>

          </div>
        </header>
      )}

      {/* ── Page Content ── */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <Route path="/" element={<Home />} />
            <Route path="/biography" element={<Biography />} />
            <Route path="/services" element={<Services />} />
            <Route path="/petition" element={<Petition />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/Admin" element={<Admin />} />
            <Route path="/Admine" element={<Admin />} />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ── Scroll to Top ── */}
      {!isAdminRoute && (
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
      )}

      {!isAdminRoute && (
        <footer className="container mx-auto px-4 md:px-6 mb-8 mt-16">
          <div className="bg-tvk-dark text-white border border-white/10 rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden group">
            {/* Background decorative glows */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-tvk-red/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-tvk-yellow/5 rounded-full blur-[80px] pointer-events-none" />

            {/* Interactive Hover Glow (TVK Red to Yellow) */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-tvk-red/50 to-tvk-yellow/50 rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-tvk-red/50 to-tvk-yellow/50 rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/10 pb-10 relative z-10">

              {/* Brand */}
              <div className="space-y-4">
                <div className="inline-flex items-center bg-white px-4 py-2.5 rounded-2xl shadow-sm">
                  <img
                    src="/TVKWEB/tvk-logo.png"
                    alt="TVK"
                    className="h-12 w-auto object-contain"
                  />
                </div>
                <p className="text-xs text-white/60 leading-relaxed max-w-sm">
                  Service with Commitment. Leadership with Responsibility. Politics with Purpose.
                  Building a progressive, sustainable Tamil Nadu.
                </p>
              </div>

              {/* Links */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm tracking-wider uppercase text-tvk-yellow mb-2">Useful Links</h4>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  {footerLinks.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="text-white/70 hover:text-tvk-yellow hover:underline transition-colors py-1 flex items-center gap-2"
                    >
                      {item.icon}
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm tracking-wider uppercase text-tvk-yellow mb-2">Political Helpline</h4>
                <div className="text-xs space-y-2.5">
                  <p className="flex gap-2 items-start text-white/70 leading-relaxed">
                    <MapPin className="w-4 h-4 text-tvk-red mt-0.5 shrink-0" />
                    Sathiya Moorthy Nagar, Vyasarpadi, Chennai
                  </p>
                  <div className="space-y-1">
                    <a href="tel:+918939631563" className="flex gap-2 items-center text-white/70 hover:text-tvk-yellow transition-colors">
                      <Phone className="w-4 h-4 text-tvk-red shrink-0" />
                      +91 89396 31563
                    </a>
                    <a href="tel:+9186810576282" className="flex gap-2 items-center text-white/70 hover:text-tvk-yellow transition-colors pl-6">
                      +91 86810 576282
                    </a>
                  </div>
                  <p className="flex gap-2 items-center text-white/70">
                    <Clock className="w-4 h-4 text-tvk-red shrink-0" />
                    Mo-Sa 09:00-18:00
                  </p>
                </div>
              </div>

            </div>

            {/* Legal */}
            <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-8 text-xs text-white/40 font-semibold relative z-10 border-t border-white/5 mt-8">
              <div className="flex flex-col items-center md:items-start gap-2 max-w-xl text-center md:text-left">
                <p>© {new Date().getFullYear()} S.M.P Suresh TVK. All Rights Reserved.</p>
                <p className="text-[10px] leading-snug text-white/25">
                  Disclaimer: This is a local development-indexed welfare records and digital operations platform. All interactions remain strictly protected.
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-white/20 font-mono">v1.2.0</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <p className="flex items-center gap-1 select-none text-white/40 font-semibold">
                  In service of Vyasarpadi, Chennai
                  <Heart className="w-3.5 h-3.5 text-tvk-red fill-current" />
                </p>
                
                {/* Crafted by Unai Tech card */}
                <a
                  href="https://unaitech.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group/unai flex items-center justify-between gap-6 bg-[#111111]/90 hover:bg-[#161616] border border-white/10 hover:border-tvk-yellow/30 rounded-2xl px-5 py-3 transition-all duration-300 text-left select-none shrink-0"
                >
                  {/* Glow container */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-tvk-red/30 to-tvk-yellow/30 rounded-2xl blur opacity-0 group-hover/unai:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col">
                    <span className="text-[9px] font-black tracking-widest text-tvk-yellow uppercase font-mono leading-none mb-1">
                      CRAFTED BY
                    </span>
                    <span className="text-xs font-bold text-white tracking-wide leading-none">
                      UNAI TECH
                    </span>
                  </div>
                  <div className="relative z-10 flex items-center justify-center w-5.5 h-5.5 rounded-full bg-tvk-red text-white group-hover/unai:scale-110 transition-transform duration-300">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </footer>
      )}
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
