import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import { Search, Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { CardGridSkeleton, SectionEmptyOrError } from '../../components/common/SectionState';

export const Blog = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['publicBlogs', selectedCategory, search],
    queryFn: async () => {
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (search) params.search = search;
      const res = await api.get('/public/blogs', { params });
      return res.data;
    },
  });

  const blogs = data?.blogs || [];
  const categories = data?.categories || [];

  return (
    <div className="pt-24 pb-20 bg-white">
      <SEO
        title="Health Insights & Orthopaedic Blog | Dr. George Joseph"
        description="Evidence-based articles on knee injuries, ACL tears, rotator cuff health, joint preservation, and rehabilitation."
      />

      {/* Header Banner */}
      <section className="bg-brand-soft py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-xs font-bold uppercase tracking-wider mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Health Insights & Education</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-brand-navy tracking-tight">
              Orthopaedic & Sports Medicine Insights
            </h1>
            <p className="text-base sm:text-lg text-brand-muted mt-3 leading-relaxed">
              Clinical perspectives, injury prevention strategies, and recovery guidance authored and medically reviewed by Dr. George Joseph.
            </p>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="mt-8 pt-6 border-t border-slate-200/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search Box */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm text-brand-text placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
            </div>

            {/* Categories (Single Clean Row) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 [&::-webkit-scrollbar]:hidden min-w-0">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === 'All'
                    ? 'bg-brand-navy text-white shadow-subtle'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-teal hover:text-brand-navy'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    selectedCategory === cat.name
                      ? 'bg-brand-navy text-white shadow-subtle'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-teal hover:text-brand-navy'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <CardGridSkeleton count={4} colsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" heightClass="h-[320px]" />
          ) : isError ? (
            <SectionEmptyOrError isError onRetry={refetch} />
          ) : blogs.length === 0 ? (
            <div className="text-center py-16 bg-brand-soft rounded-3xl border border-slate-200">
              <p className="text-base text-brand-muted">No medical articles found matching your query.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearch('');
                }}
                className="mt-3 text-xs font-bold text-brand-teal underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {blogs.map((blog) => (
                <article
                  key={blog.slug}
                  className="group flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 hover:border-brand-teal/40 hover:shadow-premium transition-all duration-300 overflow-hidden"
                >
                  {/* Article Banner Preview */}
                  <div className="h-40 bg-gradient-to-tr from-brand-navy to-brand-navy-dark text-white relative overflow-hidden group/img">
                    {(blog.featuredImage || blog.coverImage) ? (
                      <img
                        src={blog.featuredImage || blog.coverImage}
                        alt={blog.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : null}

                    {/* Gradient Overlay for Readable Badge & Read Time */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-brand-navy/30 to-black/30 p-5 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-xs font-semibold text-brand-teal-light">
                        <span className="px-2.5 py-0.5 rounded-md bg-black/40 backdrop-blur-md border border-white/20 text-brand-teal-light">
                          {blog.category}
                        </span>
                        <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-black/40 backdrop-blur-md border border-white/10 text-slate-200">
                          <Clock className="w-3.5 h-3.5 text-brand-teal" />
                          <span>{blog.readTime || '4 min'}</span>
                        </span>
                      </div>
                      {!(blog.featuredImage || blog.coverImage) && (
                        <div className="w-10 h-10 rounded-xl bg-brand-teal/20 text-brand-teal flex items-center justify-center">
                          <BookOpen className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Body Preview */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] text-brand-muted mb-2">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}</span>
                      </div>
                      <h3 className="text-base font-heading font-bold text-brand-navy tracking-tight leading-snug group-hover:text-brand-teal transition-colors mb-2 line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-xs text-brand-muted leading-relaxed line-clamp-3 mb-4">
                        {blog.summary}
                      </p>
                    </div>

                    <Link
                      to={`/blog/${blog.slug}`}
                      className="inline-flex items-center justify-between w-full pt-3.5 border-t border-slate-100 text-xs font-bold text-brand-navy group-hover:text-brand-teal transition-colors"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;

