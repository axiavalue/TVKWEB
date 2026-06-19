import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Heart, MapPin, Phone, Clock } from 'lucide-react';
import { RouterProvider, useRouter, Link, Route } from './components/Router';
import PillNav from './components/PillNav';

// Importing page components
import { Home } from './pages/Home';
import { Biography } from './pages/Biography';
import { Services } from './pages/Services';
import { Petition } from './pages/Petition';
import { Contact } from './pages/Contact';

const MainLayout: React.FC = () => {
  const { currentPath } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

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
    { name: 'Home', path: '/' as const },
    { name: 'Biography', path: '/biography' as const },
    { name: 'Services', path: '/services' as const },
    { name: 'Petition', path: '/petition' as const },
    { name: 'Contact', path: '/contact' as const },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between">

      {/* ── Header ── */}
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
              className="h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {/* Centre: PillNav */}
          <div className="flex flex-1 justify-center items-center">
            <PillNav
              items={pillNavItems}
              activeHref={currentPath}
              baseColor="#1a0a0a"
              pillColor="#910905"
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
              className="h-20 w-auto object-contain"
            />
          </div>

        </div>
      </header>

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
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ── Scroll to Top ── */}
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

      {/* ── Footer ── */}
      <footer className="bg-tvk-dark text-white border-t border-white/5 py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/5 pb-10">

            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center">
                <img
                  src="/TVKWEB/tvk-logo.png"
                  alt="TVK"
                  className="h-12 w-auto object-contain brightness-0 invert"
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
              <div className="grid grid-cols-2 gap-2 text-xs">
                {footerLinks.map((item) => (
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

            {/* Contact */}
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

          {/* Legal */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40 text-center font-semibold">
            <p>© {new Date().getFullYear()} S.M.P Suresh TVK. All Rights Reserved.</p>
            <p className="flex items-center gap-1 select-none">
              In service of Velachery, Chennai
              <Heart className="w-3.5 h-3.5 text-tvk-red fill-current" />
            </p>
            <p className="text-[10px] leading-snug max-w-xs text-white/25">
              Disclaimer: This is a local development-indexed welfare records and digital operations platform. All interactions remain strictly protected.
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
