import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import ConsultationForm from '../../components/home/ConsultationForm';
import { getServiceCoverImage } from '../../constants/serviceImages';
import {
  Activity,
  Zap,
  ShieldCheck,
  Bone,
  Layers,
  Crosshair,
  HeartPulse,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  ChevronLeft,
  Calendar,
} from 'lucide-react';

const iconMap = {
  Activity,
  Zap,
  ShieldCheck,
  Bone,
  Layers,
  Crosshair,
  HeartPulse,
  Sparkles,
};

export const ServiceDetail = () => {
  const { slug } = useParams();
  const [openFaq, setOpenFaq] = useState(null);
  const [openCondition, setOpenCondition] = useState(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ['serviceDetail', slug],
    queryFn: async () => {
      const res = await api.get(`/public/services/${slug}`);
      return res.data;
    },
  });

  const service = data?.service;
  const relatedServices = data?.relatedServices || [];

  if (isLoading) {
    return (
      <div className="pt-32 pb-24 text-center">
        <div className="w-12 h-12 border-4 border-brand-teal border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm font-semibold text-brand-muted">Loading clinical service guide...</p>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="pt-32 pb-24 max-w-xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-heading font-bold text-brand-navy mb-2">Service Not Found</h2>
        <p className="text-sm text-brand-muted mb-6">
          The requested orthopaedic procedure or specialty page is currently unavailable or inactive.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 bg-brand-navy text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to All Specialties</span>
        </Link>
      </div>
    );
  }

  const Icon = iconMap[service.icon] || Activity;

  const normalizedConditions = (service.conditionsTreated || [])
    .map((item) => {
      if (typeof item === 'string') {
        return { name: item, description: '', images: [] };
      }
      if (item && typeof item === 'object') {
        const rawImages = [
          ...(Array.isArray(item.images) ? item.images : []),
          item.imageUrl || item.image || '',
        ]
          .map((u) => String(u || '').trim())
          .filter(Boolean);
        return {
          name: item.name || item.title || '',
          description: item.description || item.writeUp || '',
          images: [...new Set(rawImages)],
        };
      }
      return { name: '', description: '', images: [] };
    })
    .filter((c) => c.name);

  const hasConditionDetails = normalizedConditions.some(
    (c) => Boolean(c.description || c.images.length > 0)
  );

  return (
    <div className="pt-24 pb-16 bg-white">
      <SEO
        title={`${service.title} | Dr. George Joseph Orthopaedics`}
        description={service.shortDescription}
      />

      {/* Clean Compact Header */}
      <section className="bg-brand-soft py-10 sm:py-12 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal hover:text-brand-navy mb-4 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>All Orthopaedic Specialties</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-[11px] font-bold uppercase tracking-wider mb-2.5">
                <Icon className="w-3.5 h-3.5" />
                <span>{service.category || 'Specialty'}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-brand-navy tracking-tight">
                {service.title}
              </h1>
              <p className="text-sm sm:text-base text-brand-muted mt-2 leading-relaxed max-w-2xl">
                {service.shortDescription}
              </p>
            </div>

            <Link
              to="/contact#consultation"
              className="inline-flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-5 py-3 rounded-xl text-xs font-bold shadow-subtle transition-all shrink-0 w-full sm:w-auto"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Consultation</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Focused Single-Column Content */}
      <section className="py-10 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Service Banner Visual */}
          <div className="rounded-3xl overflow-hidden border border-slate-200/80 shadow-card bg-slate-100 aspect-[21/9]">
            <img
              src={getServiceCoverImage(service)}
              alt={service.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/services/other-orthopaedic-services.webp';
              }}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Overview */}
          <div>
            <h2 className="text-xl font-heading font-bold text-brand-navy mb-3">
              Overview
            </h2>
            <p className="text-sm sm:text-base text-brand-text leading-relaxed">
              {service.overview}
            </p>
          </div>

          {/* Conditions Treated */}
          {(service.conditionsWriteUp || normalizedConditions.length > 0) && (
            <div className="p-6 sm:p-7 rounded-3xl bg-brand-soft border border-slate-200/80">
              <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-brand-navy mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                <span>Conditions Treated</span>
              </h3>

              {service.conditionsWriteUp && (
                <p
                  className={`text-sm sm:text-base text-brand-text leading-relaxed whitespace-pre-line ${normalizedConditions.length > 0 ? 'mb-5' : ''
                    }`}
                >
                  {service.conditionsWriteUp}
                </p>
              )}

              {normalizedConditions.length > 0 && (
                hasConditionDetails ? (
                  <div className="space-y-3">
                    {normalizedConditions.map((condition, idx) => {
                      const isExpanded = openCondition === idx;
                      const hasExtra = Boolean(condition.description || condition.images.length > 0);
                      return (
                        <div
                          key={idx}
                          className={`rounded-2xl bg-white border transition-colors shadow-subtle ${
                            isExpanded ? 'border-brand-teal/50' : 'border-slate-200/80 hover:border-brand-teal/40'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => hasExtra && setOpenCondition(isExpanded ? null : idx)}
                            className={`w-full text-left p-4 sm:px-5 sm:py-4 flex items-start justify-between gap-3 ${
                              hasExtra ? 'cursor-pointer' : 'cursor-default'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-brand-teal shrink-0" />
                                <h4 className="text-sm sm:text-base font-heading font-bold text-brand-navy leading-snug">
                                  {condition.name}
                                </h4>
                                {condition.images.length > 0 && (
                                  <span className="px-2 py-0.5 rounded-full bg-brand-teal-light text-brand-teal-dark text-[10px] font-bold">
                                    {condition.images.length}{' '}
                                    {condition.images.length === 1 ? 'image' : 'images'}
                                  </span>
                                )}
                              </div>
                              {!isExpanded && condition.description && (
                                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed mt-1.5 pl-4 line-clamp-2">
                                  {condition.description}
                                </p>
                              )}
                            </div>

                            {hasExtra && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-soft text-brand-teal-dark text-[11px] font-bold shrink-0 mt-0.5">
                                <span>{isExpanded ? 'Hide' : 'Read Details'}</span>
                                <ChevronDown
                                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                />
                              </span>
                            )}
                          </button>

                          {isExpanded && hasExtra && (
                            <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
                              {condition.images.length > 0 && (
                                <div
                                  className={`grid gap-3 ${
                                    condition.images.length > 1
                                      ? 'grid-cols-1 sm:grid-cols-2'
                                      : 'grid-cols-1 max-w-md'
                                  }`}
                                >
                                  {condition.images.map((imgSrc, imgIdx) => (
                                    <div
                                      key={imgIdx}
                                      className="rounded-xl overflow-hidden bg-slate-100 border border-slate-200/70 aspect-[16/10]"
                                    >
                                      <img
                                        src={imgSrc}
                                        alt={`${condition.name} ${imgIdx + 1}`}
                                        loading="lazy"
                                        className="w-full h-full object-cover object-center"
                                      />
                                    </div>
                                  ))}
                                </div>
                              )}
                              {condition.description && (
                                <p className="text-xs sm:text-sm text-brand-text leading-relaxed whitespace-pre-line pl-3 border-l-2 border-brand-teal/40">
                                  {condition.description}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {normalizedConditions.map((condition, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-text">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-2 shrink-0" />
                        <span>{condition.name}</span>
                      </li>
                    ))}
                  </ul>
                )
              )}
            </div>
          )}

          {/* Compact FAQs */}
          {service.faqs?.length > 0 && (
            <div>
              <h3 className="text-lg font-heading font-bold text-brand-navy mb-4 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-brand-teal" />
                <span>Common Questions</span>
              </h3>
              <div className="space-y-2.5">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 overflow-hidden bg-white"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-brand-navy hover:bg-slate-50 transition-colors"
                      >
                        <span className="text-xs sm:text-sm">{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-brand-teal' : ''
                            }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-xs sm:text-sm text-brand-muted leading-relaxed border-t border-slate-100 pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Compact Bottom Consultation CTA */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-brand-navy to-brand-navy-dark text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-heading font-bold text-white">
                Need a consultation for {service.title}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Schedule an OPD visit with Dr. George Joseph at Father Muller Medical College, Mangalore or Concetta Hospital, Kinnigoli.
              </p>
            </div>
            <Link
              to="/contact#consultation"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white text-xs font-bold shrink-0 transition-colors"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;

