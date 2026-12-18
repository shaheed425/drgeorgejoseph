import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import {
  Calendar,
  Clock,
  User,
  ShieldCheck,
  ChevronLeft,
  ArrowRight,
  BookOpen,
  Share2,
  AlertCircle,
} from 'lucide-react';

export const BlogDetail = () => {
  const { slug } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ['blogDetail', slug],
    queryFn: async () => {
      const res = await api.get(`/public/blogs/${slug}`);
      return res.data;
    },
  });

  const blog = data?.blog;
  const relatedBlogs = data?.relatedBlogs || [];

  if (isLoading) {
    return (
      <div className="pt-32 pb-24 text-center">
        <div className="w-12 h-12 border-4 border-brand-teal border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm font-semibold text-brand-muted">Loading article...</p>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="pt-32 pb-24 max-w-xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-heading font-bold text-brand-navy mb-2">Article Not Found</h2>
        <p className="text-sm text-brand-muted mb-6">
          The requested article may have been archived or unpublished.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 bg-brand-navy text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-white">
      <SEO
        title={blog.seoTitle || `${blog.title} | Dr. George Joseph`}
        description={blog.seoDescription || blog.summary}
        ogType="article"
      />

      {/* Header Breadcrumbs & Category */}
      <section className="bg-brand-soft py-8 sm:py-12 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-teal hover:text-brand-navy mb-4 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Health Insights Blog</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-semibold text-brand-teal mb-3">
            <span className="px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark uppercase tracking-wider">
              {blog.category}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              <span>{blog.readTime || '4 min read'}</span>
            </span>
          </div>

          <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-brand-navy tracking-tight leading-tight">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mt-6 pt-6 border-t border-slate-200/60 text-xs text-brand-muted">
            <div className="flex items-center gap-1.5 font-medium text-brand-navy">
              <User className="w-4 h-4 text-brand-teal" />
              <span>Author: {blog.author}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>{new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Article Cover Image */}
          {(blog.featuredImage || blog.coverImage) && (
            <div className="mb-10 rounded-3xl overflow-hidden border border-slate-200/90 shadow-premium max-h-[460px] bg-slate-900 group">
              <img
                src={blog.featuredImage || blog.coverImage}
                alt={blog.title}
                className="w-full h-full object-cover max-h-[460px] group-hover:scale-[1.02] transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.parentElement.style.display = 'none';
                }}
              />
            </div>
          )}

          {/* Medical Peer Review Banner */}
          <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 mb-10 flex items-center gap-4 text-emerald-950">
            <img
              src="/doctor-portrait.webp"
              alt="Dr. George Joseph"
              loading="lazy"
              decoding="async"
              className="w-12 h-12 rounded-full object-cover object-top ring-2 ring-emerald-400 shrink-0 shadow-sm"
            />
            <div className="text-xs leading-relaxed">
              <span className="font-bold flex items-center gap-1.5 text-emerald-900">
                <ShieldCheck className="w-4 h-4 text-emerald-600 inline" />
                <span>Medically Reviewed & Evidence Checked</span>
              </span>
              <span className="text-slate-600 block mt-0.5">
                Reviewed by <strong className="text-emerald-950">{blog.reviewedBy || 'Dr. George Joseph, MS Orthopaedics, Fellowship in Arthroscopy'}</strong>. Written in accordance with current orthopaedic clinical guidelines.
              </span>
            </div>
          </div>

          {/* Article Summary Lead */}
          <div className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed mb-8 pb-6 border-b border-slate-200">
            {blog.summary}
          </div>

          {/* Sanitized HTML Body */}
          <div
            className="prose-stride max-w-none text-brand-text"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Additional Article Images Gallery */}
          {Array.isArray(blog.images) &&
            blog.images.filter((img) => img && img !== (blog.featuredImage || blog.coverImage)).length > 0 && (
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {blog.images
                  .filter((img) => img && img !== (blog.featuredImage || blog.coverImage))
                  .map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-50 shadow-subtle aspect-[16/10]"
                    >
                      <img
                        src={imgUrl}
                        alt={`${blog.title} ${idx + 2}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
              </div>
            )}

          {/* Tags */}
          {blog.tags?.length > 0 && (
            <div className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">
                Tags:
              </span>
              {blog.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-brand-soft text-slate-600 text-xs font-medium border border-slate-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Explicit Medical Disclaimer */}
          <div className="mt-12 p-6 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-950 text-xs leading-relaxed">
            <div className="flex items-center gap-2 font-bold text-amber-900 mb-1">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span>Medical Disclaimer</span>
            </div>
            <p>
              The medical and surgical perspectives in this article are provided for public educational awareness and do not constitute personal clinical diagnosis or treatment prescription. If you are experiencing persistent joint pain, acute swelling, or functional instability, schedule an in-person clinical assessment.
            </p>
          </div>

          {/* Consultation CTA Banner */}
          <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-brand-navy to-brand-navy-dark text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-premium">
            <div>
              <h3 className="text-xl font-heading font-bold text-white">
                Have questions about this condition?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Consult Dr. George Joseph at Father Muller Medical College, Mangalore or Concetta Hospital, Kinnigoli.
              </p>
            </div>
            <Link
              to="/contact#consultation"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white text-xs sm:text-sm font-semibold shrink-0 transition-colors"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Related Articles */}
          {relatedBlogs.length > 0 && (
            <div className="mt-16 pt-10 border-t border-slate-200">
              <h4 className="text-xl font-heading font-bold text-brand-navy mb-6">
                Related Health Insights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {relatedBlogs.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/blog/${rel.slug}`}
                    className="rounded-2xl bg-brand-soft hover:bg-white border border-slate-200/80 hover:shadow-card transition-all group flex flex-col justify-between overflow-hidden"
                  >
                    {(rel.featuredImage || rel.coverImage) && (
                      <div className="h-32 w-full overflow-hidden bg-slate-900 relative">
                        <img
                          src={rel.featuredImage || rel.coverImage}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal block mb-1">
                          {rel.readTime || '4 min'}
                        </span>
                        <h5 className="text-sm font-heading font-bold text-brand-navy group-hover:text-brand-teal transition-colors leading-snug line-clamp-2">
                          {rel.title}
                        </h5>
                        <p className="text-xs text-brand-muted mt-2 line-clamp-2">
                          {rel.summary}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-teal pt-3 mt-3 border-t border-slate-100">
                        <span>Read article</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;

