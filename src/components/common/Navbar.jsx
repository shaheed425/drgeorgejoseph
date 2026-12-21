import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Menu,
  X,
  Calendar,
  Search,
  Phone,
  MapPin,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
import api from '../../api/client';
import StrideLogo from './StrideLogo';
import SearchModal from './SearchModal';
import { getClinicLocations, DEFAULT_CONTACT_PHONE } from '../../config/locations';
import { buildConditionNavAndMap, getConditionTargetUrl } from '../../data/conditionsGuide';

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
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isApptMenuOpen, setIsApptMenuOpen] = useState(false);
  const [openCategoryId, setOpenCategoryId] = useState(null);
  const [openMobileCategoryId, setOpenMobileCategoryId] = useState(null);
  const apptMenuRef = useRef(null);
  const subNavRef = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const { data: settings } = useQuery({
    queryKey: ['publicSettings'],
    queryFn: async () => {
      const res = await api.get('/public/settings');
      return res.data.settings || {};
    },
    staleTime: 5 * 60 * 1000,
  });

  const phone = settings?.contactPhone || DEFAULT_CONTACT_PHONE;
  const telHref = `tel:${phone.replace(/\s+/g, '')}`;
  const clinicLocations = getClinicLocations(settings);
  const { categories: conditionNavCategories } = buildConditionNavAndMap(
    settings?.conditionGuides,
    settings?.topNavMenus
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileOpen(false);
    setIsSearchOpen(false);
    setIsApptMenuOpen(false);
    setOpenCategoryId(null);
    setOpenMobileCategoryId(null);
  }, [location.pathname, location.search]);

  // Close dropdowns when clicking outside or pressing Escape
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (apptMenuRef.current && !apptMenuRef.current.contains(e.target)) {
        setIsApptMenuOpen(false);
      }
      if (subNavRef.current && !subNavRef.current.contains(e.target)) {
        setOpenCategoryId(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setIsApptMenuOpen(false);
        setOpenCategoryId(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // Ctrl+K / Cmd+K shortcut to open/close global search
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsMobileOpen(false);
        setIsApptMenuOpen(false);
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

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
          <div className="flex items-center justify-between gap-2">
            {/* Logo */}
            <div className="shrink-0">
              <StrideLogo light={true} />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-2.5 xl:px-3 py-1.5 rounded-xl text-xs transition-all duration-200 whitespace-nowrap ${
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

            {/* Desktop Top-Right: Search + Contact Phone + Appointments Dropdown */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsApptMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-100 hover:text-white transition-all duration-200 cursor-pointer shrink-0"
                aria-label="Search website"
                title="Search website (Ctrl+K)"
              >
                <Search className="w-4 h-4" />
              </button>

              <a
                href={telHref}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/15 border border-white/15 text-slate-100 hover:text-brand-teal-bright text-xs font-semibold whitespace-nowrap transition-colors"
                title={`Call ${phone}`}
              >
                <Phone className="w-3.5 h-3.5 text-brand-teal-bright shrink-0" />
                <span>{phone}</span>
              </a>

              <div className="relative" ref={apptMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsApptMenuOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 bg-brand-teal hover:bg-brand-teal-dark text-white px-3.5 xl:px-4 py-2 rounded-xl text-xs font-semibold shadow-sm transition-all duration-200 whitespace-nowrap cursor-pointer"
                  aria-expanded={isApptMenuOpen}
                  aria-haspopup="true"
                >
                  <Calendar className="w-3.5 h-3.5 text-white shrink-0" />
                  <span>Appointments</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isApptMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isApptMenuOpen && (
                  <div className="absolute right-0 mt-2.5 w-80 rounded-2xl bg-[#07232c] border border-white/15 shadow-2xl p-3 text-white z-50">
                    <div className="px-2 py-1.5 border-b border-white/10 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal-bright block">
                        Select Consultation Location
                      </span>
                      <span className="text-[11px] text-slate-300">
                        Book an OPD slot or open hospital directions
                      </span>
                    </div>

                    <div className="space-y-2">
                      {clinicLocations.map((loc) => (
                        <div
                          key={loc.id}
                          className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 transition-colors"
                        >
                          <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-brand-teal-bright shrink-0 mt-0.5" />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-white leading-snug">
                                {loc.name}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <Link
                                  to={`/contact?location=${loc.id}#consultation`}
                                  onClick={() => setIsApptMenuOpen(false)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-teal hover:bg-brand-teal-dark text-white text-[11px] font-semibold transition-colors"
                                >
                                  <Calendar className="w-3 h-3" />
                                  <span>Book Slot</span>
                                </Link>
                                <a
                                  href={loc.mapUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 hover:text-white text-[11px] font-medium transition-colors"
                                >
                                  <span>Google Map</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between px-1">
                      <a
                        href={telHref}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand-teal-bright hover:underline"
                      >
                        <Phone className="w-3 h-3" />
                        <span>{phone}</span>
                      </a>
                      <Link
                        to="/contact#consultation"
                        onClick={() => setIsApptMenuOpen(false)}
                        className="text-[11px] font-semibold text-slate-300 hover:text-white transition-colors"
                      >
                        All Details →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Action + Menu Buttons */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-xl text-white hover:bg-white/10 transition-colors focus:outline-none"
                aria-label="Search website"
              >
                <Search className="w-5 h-5" />
              </button>
              <a
                href={telHref}
                className="p-2 rounded-xl text-brand-teal-bright hover:bg-white/10 transition-colors"
                aria-label={`Call ${phone}`}
              >
                <Phone className="w-5 h-5" />
              </a>
              <Link
                to="/contact#consultation"
                className="bg-[#00838f] text-white p-2 rounded-xl text-xs font-medium flex items-center justify-center shadow-sm"
                aria-label="Appointments"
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

        {/* Secondary Clinical Conditions Navigation Bar (Desktop) */}
        <div
          ref={subNavRef}
          className={`hidden lg:block border-t transition-colors duration-300 ${
            isTransparent
              ? 'bg-[#033142]/80 backdrop-blur-md border-white/10 mt-3'
              : 'bg-[#033142] border-white/10 mt-2.5'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-1 xl:gap-3 h-10">
              {conditionNavCategories.map((cat) => {
                const isOpen = openCategoryId === cat.id;

                if (cat.to) {
                  const isExt = cat.to.startsWith('http');
                  return isExt ? (
                    <a
                      key={cat.id}
                      href={cat.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpenCategoryId(null)}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-100 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                    >
                      {cat.label}
                    </a>
                  ) : (
                    <Link
                      key={cat.id}
                      to={cat.to}
                      onClick={() => setOpenCategoryId(null)}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-100 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                    >
                      {cat.label}
                    </Link>
                  );
                }

                return (
                  <div
                    key={cat.id}
                    className="relative"
                    onMouseEnter={() => setOpenCategoryId(cat.id)}
                    onMouseLeave={() => setOpenCategoryId(null)}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenCategoryId(isOpen ? null : cat.id)}
                      aria-expanded={isOpen}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isOpen
                          ? 'bg-brand-teal text-white'
                          : 'text-slate-100 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="absolute left-0 top-full pt-1.5 z-50">
                        <div
                          className={`rounded-2xl bg-[#07232c] border border-white/15 shadow-2xl p-4 text-white ${
                            cat.groups.length > 1 ? 'w-[520px] grid grid-cols-2 gap-4' : 'w-64'
                          }`}
                        >
                          {cat.groups.map((group) => (
                            <div key={group.title} className="space-y-1.5">
                              <span className="block px-2 text-[10px] font-bold uppercase tracking-wider text-brand-teal-bright">
                                {group.title}
                              </span>
                              <div className="space-y-0.5">
                                {group.items.map((item) => {
                                  const targetUrl = getConditionTargetUrl(item);
                                  const isExt = targetUrl.startsWith('http');
                                  return isExt ? (
                                    <a
                                      key={item.slug || item.to || item.label}
                                      href={targetUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={() => setOpenCategoryId(null)}
                                      className="block px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
                                    >
                                      {item.label}
                                    </a>
                                  ) : (
                                    <Link
                                      key={item.slug || item.to || item.label}
                                      to={targetUrl}
                                      onClick={() => setOpenCategoryId(null)}
                                      className="block px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
                                    >
                                      {item.label}
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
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

              {/* Mobile Condition Categories Accordion */}
              <div className="pt-4 mt-4 border-t border-white/10 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal-bright block px-2 pb-1">
                  Conditions &amp; Guides
                </span>
                {conditionNavCategories.filter((c) => c.groups).map((cat) => {
                  const isExpanded = openMobileCategoryId === cat.id;
                  return (
                    <div key={cat.id} className="rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenMobileCategoryId(isExpanded ? null : cat.id)}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-white"
                      >
                        <span>{cat.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-brand-teal-bright transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isExpanded && (
                        <div className="px-3 pb-3 space-y-2.5 border-t border-white/10 pt-2">
                          {cat.groups.map((group) => (
                            <div key={group.title} className="space-y-1">
                              <span className="block px-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                {group.title}
                              </span>
                              {group.items.map((item) => (
                                <Link
                                  key={item.slug || item.to}
                                  to={getConditionTargetUrl(item)}
                                  onClick={() => setIsMobileOpen(false)}
                                  className="block px-2 py-1.5 rounded-lg text-xs text-slate-200 hover:text-white hover:bg-white/10"
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10 space-y-3">
              <a
                href={telHref}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-brand-teal-bright text-xs font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{phone}</span>
              </a>

              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block px-1">
                  Appointments & Locations
                </span>
                {clinicLocations.map((loc) => (
                  <div
                    key={loc.id}
                    className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 space-y-2"
                  >
                    <p className="text-xs font-semibold text-white leading-snug">{loc.name}</p>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/contact?location=${loc.id}#consultation`}
                        onClick={() => setIsMobileOpen(false)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#00838f] hover:bg-[#00707a] text-white py-2 rounded-lg text-[11px] font-semibold transition-colors"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book Slot</span>
                      </Link>
                      <a
                        href={loc.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-white/10 text-slate-200 text-[11px] font-medium"
                      >
                        <span>Map</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Site Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Navbar;
