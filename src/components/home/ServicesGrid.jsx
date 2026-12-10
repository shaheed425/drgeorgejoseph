import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Zap,
  ShieldCheck,
  Bone,
  Layers,
  Crosshair,
  HeartPulse,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { CardGridSkeleton, SectionEmptyOrError } from '../common/SectionState';
import { getServiceCoverImage } from '../../constants/serviceImages';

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

export const ServicesGrid = ({ services = [], isLoading = false, isError = false, onRetry }) => {
  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4 sm:gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-xs font-bold uppercase tracking-wider mb-3">
              <span>Core Clinical Focus</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-brand-navy tracking-tight">
              Specialised Orthopaedic & Arthroscopic Care
            </h2>
            <p className="text-base text-brand-muted mt-3">
              Evidence-based treatments focusing on minimally invasive techniques, tissue preservation, and guided rehabilitation.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-teal hover:text-brand-navy group shrink-0"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Services Grid (Sticky Card Stack on Mobile / 4-Col Grid on Desktop) */}
        {isLoading ? (
          <CardGridSkeleton count={8} heightClass="h-[260px]" />
        ) : isError || services.length === 0 ? (
          <SectionEmptyOrError
            isError={isError}
            onRetry={onRetry}
            emptyTitle="Specialties updating shortly"
            emptyMessage="Clinical services will appear here once published."
          />
        ) : (
        <div className="flex flex-col gap-5 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 pb-4 md:pb-0">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || Activity;
            const bgImage = getServiceCoverImage(service);

            return (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                style={{
                  top: `calc(82px + ${idx * 12}px)`,
                  zIndex: 10 + idx,
                }}
                className="sticky md:relative md:!top-0 md:!z-auto group flex flex-col justify-between p-6 rounded-2xl bg-brand-navy-dark border border-white/15 hover:border-brand-teal/60 shadow-[0_-8px_24px_rgba(6,32,40,0.35)] md:shadow-card hover:shadow-premium transition-all duration-300 overflow-hidden min-h-[250px] md:min-h-[260px] cursor-pointer"
              >
                {/* Background Image + Zoom on Hover */}
                <img
                  src={bgImage}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/services/other-orthopaedic-services.webp';
                  }}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out pointer-events-none"
                />

                {/* Clinical Navy-Teal Gradient Overlay for Crisp Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/95 via-brand-navy/65 to-brand-navy/20 group-hover:from-brand-navy-dark/95 group-hover:via-brand-navy/55 group-hover:to-brand-teal-dark/15 transition-colors duration-300 pointer-events-none" />

                {/* Accent top line on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#2DD4BF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-20" />

                <div className="relative z-10 flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-[#2DD4BF] group-hover:bg-brand-teal group-hover:text-white group-hover:border-brand-teal flex items-center justify-center shadow-subtle transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 text-white/80 group-hover:bg-[#2DD4BF] group-hover:text-brand-navy-dark group-hover:border-[#2DD4BF] flex items-center justify-center transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#2DD4BF] mb-1">
                    {service.category || 'Specialty'}
                  </div>
                  <h3 className="text-lg font-heading font-bold text-white tracking-tight mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
        )}
      </div>
    </section>
  );
};

export default ServicesGrid;

