import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  Stethoscope,
  FileText,
  BookOpen,
  Award,
  Image as ImageIcon,
  Compass,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import api from '../../api/client';

const QUICK_SUGGESTIONS = [
  'Knee Arthroscopy',
  'ACL',
  'Shoulder',
  'Rotator Cuff',
  'PRP',
  'Sports Injury',
];

const SITE_PAGES = [
  {
    title: 'Home',
    subtitle: 'Overview, trust highlights & consultation form',
    path: '/',
    keywords: 'home stride dr george joseph guided care consultation',
  },
  {
    title: 'About Dr. George Joseph',
    subtitle: 'Qualifications, fellowships, experience & clinical philosophy',
    path: '/about',
    keywords: 'about doctor bio qualifications isakos fifa experience education',
  },
  {
    title: 'Expertise & Treatments',
    subtitle: 'All 8 orthopaedic & sports surgery specialities',
    path: '/services',
    keywords: 'services expertise treatments knee shoulder trauma joint replacement prp',
  },
  {
    title: 'Research & Awards',
    subtitle: 'Published papers, conferences & surgical gold medals',
    path: '/research',
    keywords: 'research publications papers awards gold medal seskon iascon cos',
  },
  {
    title: 'Health Blog',
    subtitle: 'Patient guides, recovery tips & orthopaedic articles',
    path: '/blog',
    keywords: 'blog articles health tips patient education recovery',
  },
  {
    title: 'Gallery',
    subtitle: 'Conferences, workshops, awards & academic highlights',
    path: '/gallery',
    keywords: 'gallery photos events workshops conferences',
  },
  {
    title: 'Contact & Book Appointment',
    subtitle: 'OPD timings, clinic address, map & consultation request',
    path: '/contact#consultation',
    keywords: 'contact appointment opd timings location map whatsapp consultation',
  },
];

const EMPTY_RESULTS = {
  services: [],
  blogs: [],
  publications: [],
  achievements: [],
  gallery: [],
};

export const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(EMPTY_RESULTS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const inputRef = useRef(null);
  const navigate = useNavigate();
  const trimmed = query.trim();

  // Focus input & lock body scroll when modal opens
  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setResults(EMPTY_RESULTS);
      setError('');
      setActiveIndex(-1);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Debounced search against /api/public/search
  useEffect(() => {
    if (!isOpen) return;

    if (trimmed.length < 2) {
      setResults(EMPTY_RESULTS);
      setIsLoading(false);
      setError('');
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      setError('');
      try {
        const { data } = await api.get('/public/search', {
          params: { q: trimmed },
          signal: controller.signal,
        });
        if (data?.success && data?.results) {
          setResults(data.results);
          setActiveIndex(-1);
        }
      } catch (err) {
        if (err.name !== 'CanceledError' && err.code !== 'ERR_CANCELED') {
          setError('Unable to fetch search results right now.');
        }
      } finally {
        setIsLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [trimmed, isOpen]);

  const matchingPages = useMemo(() => {
    if (trimmed.length < 2) return [];
    const lower = trimmed.toLowerCase();
    return SITE_PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(lower) ||
        p.subtitle.toLowerCase().includes(lower) ||
        p.keywords.toLowerCase().includes(lower)
    );
  }, [trimmed]);

  // Flatten items for keyboard navigation
  const flatItems = useMemo(() => {
    const items = [];
    results.services.forEach((s) =>
      items.push({
        key: `service-${s._id}`,
        group: 'Treatments & Services',
        title: s.title,
        subtitle: s.shortDescription,
        badge: s.category,
        path: `/services/${s.slug}`,
        icon: Stethoscope,
      })
    );
    results.blogs.forEach((b) =>
      items.push({
        key: `blog-${b._id}`,
        group: 'Health Blog',
        title: b.title,
        subtitle: b.summary,
        badge: b.readTime || b.category,
        path: `/blog/${b.slug}`,
        icon: FileText,
      })
    );
    results.publications.forEach((p) =>
      items.push({
        key: `pub-${p._id}`,
        group: 'Research & Publications',
        title: p.title,
        subtitle: p.journalOrConference,
        badge: p.year,
        path: '/research',
        icon: BookOpen,
      })
    );
    results.achievements.forEach((a) =>
      items.push({
        key: `ach-${a._id}`,
        group: 'Awards & Honors',
        title: a.title,
        subtitle: a.organizationOrConference,
        badge: a.year,
        path: '/research',
        icon: Award,
      })
    );
    results.gallery.forEach((g) =>
      items.push({
        key: `gal-${g._id}`,
        group: 'Gallery',
        title: g.title,
        subtitle: `${g.category}${g.year ? ` • ${g.year}` : ''}`,
        badge: g.category,
        path: '/gallery',
        imageUrl: g.imageUrl,
        icon: ImageIcon,
      })
    );
    matchingPages.forEach((pg) =>
      items.push({
        key: `page-${pg.path}`,
        group: 'Pages',
        title: pg.title,
        subtitle: pg.subtitle,
        badge: 'Page',
        path: pg.path,
        icon: Compass,
      })
    );
    return items;
  }, [results, matchingPages]);

  const groupedSections = useMemo(() => {
    const map = new Map();
    flatItems.forEach((item, idx) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push({ ...item, flatIndex: idx });
    });
    return Array.from(map.entries());
  }, [flatItems]);

  const handleSelect = (path) => {
    onClose();
    navigate(path);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown' && flatItems.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (e.key === 'ArrowUp' && flatItems.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? flatItems.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0 && flatItems[activeIndex]) {
      e.preventDefault();
      handleSelect(flatItems[activeIndex].path);
    }
  };

  if (!isOpen) return null;

  const hasSearched = trimmed.length >= 2;
  const noResults = hasSearched && !isLoading && !error && flatItems.length === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-3 sm:px-6"
      role="dialog"
      aria-modal="true"
      aria-label="Search website"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#021217]/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div
        className="relative z-10 w-full max-w-2xl rounded-2xl bg-[#07232c] border border-white/15 shadow-2xl overflow-hidden text-white"
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-white/10 bg-[#051b22]">
          {isLoading ? (
            <Loader2 className="w-5 h-5 text-brand-teal-bright animate-spin shrink-0" />
          ) : (
            <Search className="w-5 h-5 text-brand-teal-bright shrink-0" />
          )}

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search treatments, ACL, shoulder, blog articles, research..."
            className="w-full bg-transparent text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none"
            aria-label="Search within website"
          />

          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="hidden sm:inline-flex items-center px-2 py-1 rounded-md text-[11px] font-medium text-slate-300 bg-white/10 hover:bg-white/15 transition-colors shrink-0"
          >
            ESC
          </button>
          <button
            type="button"
            onClick={onClose}
            className="sm:hidden p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results / Suggestions Body */}
        <div className="max-h-[68vh] overflow-y-auto p-3 sm:p-4 space-y-4">
          {!hasSearched && (
            <div className="space-y-4 py-1">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1 mb-2.5">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_SUGGESTIONS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.07] hover:bg-brand-teal/30 border border-white/10 hover:border-brand-teal-bright/40 text-slate-200 hover:text-white transition-all"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1 mb-2">
                  Quick Navigation
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {SITE_PAGES.slice(1).map((page) => (
                    <button
                      key={page.path}
                      type="button"
                      onClick={() => handleSelect(page.path)}
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/5 text-left transition-colors group"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-white truncate group-hover:text-brand-teal-bright transition-colors">
                          {page.title}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {page.subtitle}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-teal-bright shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="text-center py-8 text-xs text-rose-300">
              {error}
            </div>
          )}

          {noResults && (
            <div className="text-center py-10 px-4">
              <p className="text-sm font-semibold text-white">
                No results found for &ldquo;{trimmed}&rdquo;
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Try searching for knee, shoulder, ACL, arthroscopy, PRP, or sports injury.
              </p>
            </div>
          )}

          {groupedSections.map(([groupName, items]) => (
            <div key={groupName}>
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-bright px-2 mb-1.5">
                {groupName}
              </p>
              <div className="space-y-1">
                {items.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.flatIndex === activeIndex;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onMouseEnter={() => setActiveIndex(item.flatIndex)}
                      onClick={() => handleSelect(item.path)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                        isActive
                          ? 'bg-brand-teal/25 border border-brand-teal-bright/40'
                          : 'bg-white/[0.03] hover:bg-white/[0.08] border border-transparent'
                      }`}
                    >
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-9 h-9 rounded-lg object-cover shrink-0 border border-white/10"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-lg bg-white/[0.07] border border-white/10 flex items-center justify-center text-brand-teal-bright shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm font-semibold text-white truncate">
                            {item.title}
                          </span>
                          {item.badge && (
                            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/10 text-teal-200 shrink-0">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        {item.subtitle && (
                          <p className="text-[11px] text-slate-400 truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        )}
                      </div>

                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Hints */}
        <div className="hidden sm:flex items-center justify-between px-4 py-2.5 border-t border-white/10 bg-[#051b22] text-[11px] text-slate-400">
          <span>Use ↑↓ to navigate, Enter to open</span>
          <span>Ctrl + K to toggle search</span>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;

