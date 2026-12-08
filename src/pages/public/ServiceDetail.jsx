import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import ConsultationForm from '../../components/home/ConsultationForm';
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
  FileCheck,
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
        return { name: item, description: '' };
      }
      if (item && typeof item === 'object') {
        return {
          name: item.name || item.title || '',
          description: item.description || item.writeUp || '',
        };
      }
      return { name: '', description: '' };
    })
    .filter((c) => c.name);

  const hasConditionWriteUps = normalizedConditions.some((c) => Boolean(c.description));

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
              src={service.imageUrl || `/services/${service.slug}.webp`}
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

          {/* Conditions & Treatments */}
          {(normalizedConditions.length > 0 || service.treatmentApproaches?.length > 0) && (
            hasConditionWriteUps ? (
              <div className="space-y-6">
                {normalizedConditions.length > 0 && (
                  <div className="p-6 sm:p-7 rounded-3xl bg-brand-soft border border-slate-200/80">
                    <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-brand-navy mb-5 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                      <span>Conditions Treated</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {normalizedConditions.map((condition, idx) => (
                        <div
                          key={idx}
                          className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-subtle hover:border-brand-teal/40 transition-colors"
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-brand-teal mt-1.5 shrink-0" />
                            <h4 className="text-sm sm:text-base font-heading font-bold text-brand-navy leading-snug">
                              {condition.name}
                            </h4>
                          </div>
                          {condition.description && (
                            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed mt-2.5 pl-3 border-l-2 border-brand-teal/30 ml-1">
                              {condition.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {service.treatmentApproaches?.length > 0 && (
                  <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-subtle">
                    <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-brand-navy mb-5 flex items-center gap-2">
                      <FileCheck className="w-4 h-4 text-brand-teal" />
                      <span>Treatment Approach</span>
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {service.treatmentApproaches.map((approach, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-text">
                          <span className="w-5 h-5 rounded-md bg-brand-teal-light text-brand-teal-dark font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{approach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {normalizedConditions.length > 0 && (
                  <div className="p-6 rounded-2xl bg-brand-soft border border-slate-200/80">
                    <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-brand-navy mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                      <span>Conditions Treated</span>
                    </h3>
                    <ul className="space-y-2.5">
                      {normalizedConditions.map((condition, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-text">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-2 shrink-0" />
                          <span>{condition.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {service.treatmentApproaches?.length > 0 && (
                  <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-subtle">
                    <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-brand-navy mb-4 flex items-center gap-2">
                      <FileCheck className="w-4 h-4 text-brand-teal" />
                      <span>Treatment Approach</span>
                    </h3>
                    <ul className="space-y-2.5">
                      {service.treatmentApproaches.map((approach, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-text">
                          <span className="w-5 h-5 rounded-md bg-brand-teal-light text-brand-teal-dark font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{approach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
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
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-brand-teal' : ''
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

