import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, Calendar, CheckCircle2, ArrowRight, Stethoscope } from 'lucide-react';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import { buildConditionNavAndMap } from '../../data/conditionsGuide';

export const ConditionDetail = () => {
  const { slug } = useParams();

  const { data: settings } = useQuery({
    queryKey: ['publicSettings'],
    queryFn: async () => {
      const res = await api.get('/public/settings');
      return res.data.settings || {};
    },
    staleTime: 5 * 60 * 1000,
  });

  const { detailMap } = buildConditionNavAndMap(settings?.conditionGuides);
  const condition = detailMap[slug];

  if (!condition) {
    return (
      <div className="pt-36 pb-24 max-w-xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-heading font-bold text-brand-navy mb-2">
          Condition Guide Not Found
        </h2>
        <p className="text-sm text-brand-muted mb-6">
          The requested orthopaedic condition guide is currently unavailable.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 bg-brand-navy text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Explore All Specialties</span>
        </Link>
      </div>
    );
  }

  const relatedConditions = Object.values(detailMap)
    .filter((item) => item.category === condition.category && item.slug !== condition.slug)
    .slice(0, 4);

  return (
    <div className="pt-28 lg:pt-36 pb-16 bg-white">
      <SEO
        title={`${condition.title} | Dr. George Joseph Orthopaedics`}
        description={condition.subtitle}
      />

      {/* Clean Header Strip */}
      <section className="bg-brand-soft py-8 sm:py-10 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-brand-muted mb-3">
            <Link to="/" className="hover:text-brand-teal transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-brand-teal-dark">{condition.category}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-brand-navy tracking-tight">
            {condition.title}
          </h1>
          <p className="text-sm sm:text-base text-brand-muted mt-2 max-w-3xl leading-relaxed">
            {condition.subtitle}
          </p>
        </div>
      </section>

      {/* 2-Column Clinical Content + X-Ray / Visual Comparison */}
      <section className="py-10 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Main Left Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Side-by-Side Clinical / X-Ray Comparison */}
            {condition.images?.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {condition.images.map((img, idx) => (
                  <figure
                    key={idx}
                    className="rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-950 shadow-subtle"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-black flex items-center justify-center">
                      <img
                        src={img.src}
                        alt={img.caption}
                        className="w-full h-full object-cover object-center"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/services/other-orthopaedic-services.webp';
                        }}
                      />
                    </div>
                    <figcaption className="px-4 py-3 bg-white border-t border-slate-100 text-xs sm:text-sm font-semibold text-brand-navy text-center">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            {/* Structured Clinical Write-Up Sections */}
            <div className="space-y-6">
              {condition.sections.map((section, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-2xl bg-brand-soft/60 border border-slate-200/80"
                >
                  <h2 className="text-base sm:text-lg font-heading font-bold text-brand-navy mb-2.5">
                    {section.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-brand-text leading-relaxed">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Key Treatment Highlights */}
            {condition.highlights?.length > 0 && (
              <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-subtle">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-teal-dark mb-4">
                  <Stethoscope className="w-4 h-4 text-brand-teal" />
                  <span>Clinical Focus</span>
                </div>
                <ul className="space-y-3">
                  {condition.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-text">
                      <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {condition.serviceSlug && (
                  <Link
                    to={`/services/${condition.serviceSlug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal-dark hover:text-brand-navy transition-colors"
                  >
                    <span>View Full Specialty Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            )}

            {/* Appointment CTA Card */}
            <div className="p-6 rounded-2xl bg-brand-navy-dark text-white shadow-card">
              <h3 className="text-lg font-heading font-bold mb-2">
                Consult Dr. George Joseph
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                Bring your X-rays or MRI scans for an accurate clinical evaluation and personalised treatment plan.
              </p>
              <Link
                to="/contact#consultation"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Book an Appointment</span>
              </Link>
            </div>

            {/* Related Conditions */}
            {relatedConditions.length > 0 && (
              <div className="p-6 rounded-2xl bg-brand-soft border border-slate-200/80">
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-3.5">
                  More in {condition.category}
                </h3>
                <div className="space-y-2">
                  {relatedConditions.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={`/conditions/${rel.slug}`}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/80 hover:border-brand-teal/50 text-xs font-semibold text-brand-navy hover:text-brand-teal-dark transition-colors"
                    >
                      <span>{rel.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
};

export default ConditionDetail;
