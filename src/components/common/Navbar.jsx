import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import StrideLogo from './StrideLogo';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Expertise', path: '/services' },
  { name: 'Research', path: '/research' },
  { name: 'Blog', path: '/blog' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  const isTransparent = isHome && !isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent py-4 border-b border-white/10'
            : 'bg-brand-navy-dark/95 backdrop-blur-md border-b border-white/10 shadow-lg py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <StrideLogo light={true} />

            {/* Desktop Navigation Links matching exact mockup */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-3.5 py-1.5 rounded-xl text-xs transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-teal text-white font-semibold shadow-sm'
                        : 'text-slate-200 hover:text-white hover:bg-white/10 font-medium'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Consultation CTA matching exact mockup */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/contact#consultation"
                className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-5 py-2 rounded-xl text-xs font-semibold shadow-sm hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <Calendar className="w-3.5 h-3.5 text-white" />
                <span>Book Appointment</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                to="/contact#consultation"
                className="bg-[#00838f] text-white p-2 rounded-xl text-xs font-medium flex items-center justify-center shadow-sm"
                aria-label="Book Consultation"
              >
                <Calendar className="w-4 h-4 text-white" />
              </Link>
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="p-2 rounded-lg text-white hover:bg-white/10 transition-colors focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu / Floating Card from Right */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end items-start p-3 sm:p-4">
          <div
            className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="relative z-10 w-full max-w-xs sm:max-w-sm h-auto max-h-[calc(100vh-2rem)] bg-brand-navy-dark text-white rounded-3xl shadow-2xl p-5 sm:p-6 flex flex-col border border-white/10 animate-in slide-in-from-right duration-300 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <StrideLogo light={true} />
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-4 flex flex-col space-y-1.5">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileOpen(false)}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      `px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#00838f] text-white'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10">
              <Link
                to="/contact#consultation"
                onClick={() => setIsMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#00838f] hover:bg-[#00707a] text-white py-3 rounded-xl text-xs font-semibold shadow-md transition-all active:scale-[0.98]"
              >
                <Calendar className="w-4 h-4 text-white" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
