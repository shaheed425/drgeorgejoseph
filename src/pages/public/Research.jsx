import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import { Award, BookOpen, ExternalLink, Trophy, FileText } from 'lucide-react';
import { CardGridSkeleton, SectionEmptyOrError } from '../../components/common/SectionState';

export const Research = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['publicPublications', selectedCategory],
    queryFn: async () => {
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      const res = await api.get('/public/publications', { params });
      return res.data;
    },
  });

  const publications = data?.publications || [];
  const achievements = data?.achievements || [];

  const categories = ['All', 'Published Paper', 'Conference Presentation', 'Video Presentation'];

  return (
    <div className="pt-20 bg-white">
      <SEO
        title="Research, Publications & Awards | Dr. George Joseph"
        description="Explore Dr. George Joseph's orthopaedic research on ACL reconstruction, meniscus repair, and SESKON 2026 gold medal technique."
      />

      {/* Header Banner */}
      <section className="bg-brand-soft py-12 sm:py-14 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange-light text-brand-orange text-xs font-bold uppercase tracking-wider mb-3 border border-brand-orange/20">
              <Award className="w-3.5 h-3.5" />
              <span>Academic Portfolio</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-brand-navy tracking-tight">
              Research & Academic Honors
            </h1>
            <p className="text-sm sm:text-base text-brand-muted mt-3 leading-relaxed">
              Advancing surgical technique, arthroscopic outcomes, and joint preservation through clinical studies and national surgical presentations.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1: Distinct Dark Navy Trophy & Awards Showcase */}
      {(isLoading || achievements.length > 0) && (
        <section className="py-14 sm:py-16 bg-gradient-to-br from-brand-navy-dark via-brand-navy to-brand-navy-dark text-white relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300 mb-2">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Honours & Distinctions</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white tracking-tight">
                  Verified Honors & Surgical Technique Awards
                </h2>
              </div>
              {!isLoading && (
                <span className="text-xs font-semibold text-teal-200/80">
                  {achievements.length} National & State Recognitions
                </span>
              )}
            </div>

            {isLoading ? (
              <CardGridSkeleton count={3} colsClass="grid-cols-1 md:grid-cols-3" heightClass="h-[220px]" dark />
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {achievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="group p-6 sm:p-7 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-amber-400/40 hover:bg-white/[0.09] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300 flex items-center justify-center">
                        <Award className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-amber-200 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20">
                        {ach.year}
                      </span>
                    </div>
                    <h3 className="text-lg font-heading font-bold text-white leading-snug mb-1.5">
                      {ach.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#2DD4BF] mb-3">
                      {ach.organizationOrConference}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-3 border-t border-white/10">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
            )}
          </div>
        </section>
      )}

      {/* SECTION 2: Clean Light Academic Papers & Presentations */}
      <section className="py-14 sm:py-16 bg-brand-soft/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Aligned Section Header & Filter */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 mb-8 border-b border-slate-200/80">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Peer-Reviewed & Podium Works</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
                Scientific Papers & Presentations
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted mt-1">
                Showing {publications.length} clinical studies, presentations, and surgical video papers
              </p>
            </div>

            {/* Clean Segmented Filter Pills */}
            <div className="w-full lg:w-auto overflow-x-auto scrollbar-none">
              <div className="inline-flex items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200/90 shadow-subtle text-xs min-w-max">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-lg font-semibold text-xs whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? 'bg-brand-navy text-white shadow-sm'
                        : 'text-slate-600 hover:text-brand-navy hover:bg-brand-soft'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Aligned 2-Column Academic Cards */}
          {isLoading ? (
            <CardGridSkeleton count={4} colsClass="grid-cols-1 lg:grid-cols-2" heightClass="h-[220px]" />
          ) : isError || publications.length === 0 ? (
            <SectionEmptyOrError
              isError={isError}
              onRetry={refetch}
              emptyTitle="No publications found"
              emptyMessage="No papers or presentations found in this category."
              icon={FileText}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {publications.map((pub, idx) => (
                <div
                  key={pub._id || idx}
                  className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-subtle hover:shadow-card hover:border-brand-teal/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Top Metadata Row */}
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                        <span className="px-2.5 py-1 rounded-lg bg-brand-teal-light text-brand-teal-dark text-[11px] font-bold">
                          {pub.category || 'Paper'}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-brand-soft text-brand-navy text-[11px] font-bold border border-slate-200/70">
                          {pub.year}
                        </span>
                        {pub.status === 'under_review' && (
                          <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200/80">
                            Under Review
                          </span>
                        )}
                      </div>

                      {pub.doi ? (
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-blue hover:text-brand-teal shrink-0"
                        >
                          <span>DOI</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : pub.externalLink ? (
                        <a
                          href={pub.externalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-blue hover:text-brand-teal shrink-0"
                        >
                          <span>View</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : null}
                    </div>

                    {/* Title & Authors */}
                    <h3 className="text-base sm:text-lg font-heading font-bold text-brand-navy leading-snug mb-2">
                      {pub.title}
                    </h3>
                    <p className="text-xs font-semibold text-brand-teal mb-1">
                      {pub.journalOrConference}
                    </p>
                    {pub.authors && (
                      <p className="text-xs text-brand-muted mb-3">
                        {pub.authors}
                      </p>
                    )}
                  </div>

                  {pub.abstract && (
                    <p className="text-xs text-slate-600 leading-relaxed bg-brand-soft/70 p-3.5 rounded-xl border border-slate-100 mt-3 line-clamp-3">
                      {pub.abstract}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Research;

