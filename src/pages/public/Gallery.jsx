import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import { Image as ImageIcon, X, Award, Users, BookOpen, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { CardGridSkeleton, SectionEmptyOrError } from '../../components/common/SectionState';

export const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['publicGallery', selectedCategory],
    queryFn: async () => {
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      const res = await api.get('/public/gallery', { params });
      return res.data.items;
    },
  });

  const items = data || [];
  const categories = ['All', 'Awards', 'Conferences', 'Workshops', 'Academic', 'Clinical'];

  const currentItem = activeLightboxIndex !== null ? items[activeLightboxIndex] : null;

  const handleNext = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % items.length);
    }
  };

  const handlePrev = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + items.length) % items.length);
    }
  };

  return (
    <div className="pt-24 pb-20 bg-white">
      <SEO
        title="Gallery & Academic Events | Dr. George Joseph"
        description="Photographic documentation of surgical workshops, academic conferences, awards, and educational seminars."
      />

      {/* Header Banner */}
      <section className="bg-brand-soft py-10 sm:py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-xs font-bold uppercase tracking-wider mb-3">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Media & Event Documentation</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-brand-navy tracking-tight">
              Academic & Clinical Gallery
            </h1>
            <p className="text-sm sm:text-lg text-brand-muted mt-2 sm:mt-3 leading-relaxed">
              Photographs capturing professional conference presentations, hands-on arthroscopy cadaveric workshops, surgical awards, and departmental academic seminars.
            </p>
          </div>

          {/* Category Filter (Single Swipeable Row on Mobile / Clean Align on Desktop) */}
          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-slate-200/60">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5 sm:hidden">
              <Filter className="w-3 h-3" />
              <span>Category</span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap [&::-webkit-scrollbar]:hidden">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 mr-1 shrink-0">
                <Filter className="w-3.5 h-3.5" />
                <span>Category:</span>
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 sm:py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                    selectedCategory === cat
                      ? 'bg-brand-navy text-white shadow-subtle'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-teal hover:text-brand-navy'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <CardGridSkeleton count={4} colsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" heightClass="h-[270px]" />
          ) : isError || items.length === 0 ? (
            <SectionEmptyOrError
              isError={isError}
              onRetry={refetch}
              emptyTitle="No gallery photographs found"
              emptyMessage="No photographs found in this category."
              icon={ImageIcon}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {items.map((item, idx) => (
                <div
                  key={item._id || idx}
                  onClick={() => setActiveLightboxIndex(idx)}
                  className="group cursor-pointer rounded-2xl overflow-hidden bg-brand-soft border border-slate-200/90 shadow-subtle hover:shadow-premium hover:border-brand-teal/40 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Photo Display / Visual Banner */}
                  <div className="aspect-[16/10] bg-gradient-to-tr from-brand-navy via-brand-navy-dark to-slate-900 text-white relative overflow-hidden flex flex-col justify-between p-4">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.altText || item.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : null}

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md text-brand-teal-light border border-white/20">
                        {item.category}
                      </span>
                      <span className="text-xs font-bold text-slate-200 bg-black/40 px-2 py-0.5 rounded-md backdrop-blur-md">
                        {item.year}
                      </span>
                    </div>

                    {!item.imageUrl && (
                      <div className="w-12 h-12 rounded-2xl bg-brand-teal/20 text-brand-teal flex items-center justify-center group-hover:scale-110 transition-transform">
                        {item.category === 'Awards' ? (
                          <Award className="w-6 h-6 text-brand-orange" />
                        ) : item.category === 'Workshops' ? (
                          <Users className="w-6 h-6 text-brand-teal" />
                        ) : (
                          <BookOpen className="w-6 h-6 text-brand-blue" />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Caption & Title */}
                  <div className="p-5 bg-white flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm sm:text-base font-heading font-bold text-brand-navy leading-snug group-hover:text-brand-teal transition-colors mb-1.5 line-clamp-2">
                        {item.title}
                      </h3>
                      {item.caption && (
                        <p className="text-xs text-brand-muted leading-relaxed line-clamp-2">
                          {item.caption}
                        </p>
                      )}
                    </div>
                    <div className="pt-3.5 mt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-brand-teal">
                      <span>View Photo</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {currentItem && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in">
          <button
            onClick={() => setActiveLightboxIndex(null)}
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
            aria-label="Previous"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Center Lightbox Card */}
          <div className="max-w-3xl w-full bg-brand-navy-dark rounded-3xl overflow-hidden border border-slate-700 shadow-2xl flex flex-col">
            <div className="max-h-[65vh] min-h-[280px] bg-slate-950 flex items-center justify-center relative overflow-hidden">
              {currentItem.imageUrl ? (
                <img
                  src={currentItem.imageUrl}
                  alt={currentItem.altText || currentItem.title}
                  className="max-h-[65vh] w-auto max-w-full object-contain mx-auto"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ) : (
                <div className="flex flex-col items-center justify-center max-w-md p-8 text-center text-white">
                  <div className="w-20 h-20 rounded-3xl bg-brand-teal/20 text-brand-teal flex items-center justify-center mb-4">
                    {currentItem.category === 'Awards' ? (
                      <Award className="w-10 h-10 text-brand-orange" />
                    ) : (
                      <BookOpen className="w-10 h-10 text-brand-teal" />
                    )}
                  </div>
                  <h4 className="text-xl font-heading font-bold text-white mb-2">
                    {currentItem.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentItem.altText}
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 bg-brand-navy text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-700">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-light block">
                  {currentItem.category} • {currentItem.year}
                </span>
                <p className="text-sm text-slate-200 mt-1">{currentItem.caption}</p>
              </div>
              <span className="text-xs font-semibold text-slate-400 shrink-0">
                {activeLightboxIndex + 1} of {items.length}
              </span>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
            aria-label="Next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Gallery;

