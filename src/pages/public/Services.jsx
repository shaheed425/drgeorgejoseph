import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import { CardGridSkeleton, SectionEmptyOrError } from '../../components/common/SectionState';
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
  ArrowUpRight,
  Filter,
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

export const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['publicServices'],
    queryFn: async () => {
      const res = await api.get('/public/services');
      return res.data.services;
    },
  });

  const services = data || [];
  const categories = ['All', ...new Set(services.map((s) => s.category).filter(Boolean))];

  const filteredServices =
    selectedCategory === 'All'
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="pt-24 pb-20 bg-white">
      <SEO
        title="Areas of Expertise | STRIDE — Dr. George Joseph"
        description="Explore Dr. George Joseph's specialised orthopaedic services: knee & shoulder arthroscopy, trauma fixation, joint preservation, and orthobiologics."
      />

      {/* Header Banner */}
      <section className="bg-brand-soft py-10 sm:py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-xs font-bold uppercase tracking-wider mb-3">
              <span>Surgical & Clinical Specialisation</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-brand-navy tracking-tight">
              Areas of Orthopaedic Expertise
            </h1>
            <p className="text-sm sm:text-lg text-brand-muted mt-2 sm:mt-3 leading-relaxed">
              Minimally invasive keyhole arthroscopy, complex fracture reconstruction, biological joint therapies, and modern joint replacements tailored to restore active mobility.
            </p>
          </div>

          {/* Category Filter Pills (Single Swipeable Row on Mobile / Clean Wrap on Desktop) */}
          <div className="mt-6 pt-5 border-t border-slate-200/60">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5 sm:hidden">
              <Filter className="w-3 h-3" />
              <span>Filter by Specialty</span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap [&::-webkit-scrollbar]:hidden">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 mr-1 shrink-0">
                <Filter className="w-3.5 h-3.5" />
                <span>Filter:</span>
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

      {/* Grid of Services */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <CardGridSkeleton count={8} heightClass="h-[255px]" />
          ) : isError || filteredServices.length === 0 ? (
            <SectionEmptyOrError
              isError={isError}
              onRetry={refetch}
              emptyTitle="No services found"
              emptyMessage="No orthopaedic specialties matched this filter."
            />
          ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((service) => {
              const Icon = iconMap[service.icon] || Activity;
              const bgImage = getServiceCoverImage(service);

              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group flex flex-col justify-between p-6 rounded-2xl bg-brand-navy-dark border border-slate-200/20 hover:border-brand-teal/60 shadow-card hover:shadow-premium transition-all duration-300 relative overflow-hidden min-h-[255px] cursor-pointer"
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

                  {/* Clinical Navy-Teal Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/95 via-brand-navy/65 to-brand-navy/20 group-hover:from-brand-navy-dark/95 group-hover:via-brand-navy/55 group-hover:to-brand-teal-dark/15 transition-colors duration-300 pointer-events-none" />

                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#2DD4BF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-20" />

                  <div className="relative z-10 flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-[#2DD4BF] group-hover:bg-brand-teal group-hover:text-white group-hover:border-brand-teal flex items-center justify-center shadow-subtle transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 text-white/80 group-hover:bg-[#2DD4BF] group-hover:text-brand-navy-dark group-hover:border-[#2DD4BF] flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>

                  <div className="relative z-10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2DD4BF] mb-1 block">
                      {service.category || 'Specialty'}
                    </span>
                    <h3 className="text-base sm:text-lg font-heading font-bold text-white tracking-tight mb-2">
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
    </div>
  );
};

export default Services;

