import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import { Calendar, Building2, MapPin, GraduationCap, CheckCircle2 } from 'lucide-react';

export const Experience = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['publicTimelineData'],
    queryFn: async () => {
      const res = await api.get('/public/experience');
      return res.data;
    },
  });

  const experiences = data?.experience || [];
  const educations = data?.education || [];

  return (
    <div className="pt-24 pb-20 bg-white">
      <SEO
        title="Experience & Education | Dr. George Joseph"
        description="Explore Dr. George Joseph's clinical experience, academic roles at MOSC Medical College & Father Muller, and ISAKOS fellowship."
      />

      {/* Header Banner */}
      <section className="bg-brand-soft py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-xs font-bold uppercase tracking-wider mb-4">
              <span>Curriculum Vitae</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-brand-navy tracking-tight">
              Experience & Academic Appointments
            </h1>
            <p className="text-base sm:text-lg text-brand-muted mt-3 leading-relaxed">
              Documented institutional career progression across leading medical teaching institutions in Kerala and Karnataka.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-brand-navy mb-6 sm:mb-8 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-brand-teal" />
              <span>Professional Hospital & University Appointments</span>
            </h2>

            <div className="relative border-l-2 border-brand-teal/30 ml-3 sm:ml-6 space-y-8 sm:space-y-10 pl-5 sm:pl-10">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative">
                  <div
                    className={`absolute -left-[27px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full border-4 border-white ${
                      exp.isCurrent ? 'bg-brand-teal ring-4 ring-brand-teal/20' : 'bg-brand-navy'
                    }`}
                  />
                  <div className="bg-white p-5 sm:p-7 rounded-2xl shadow-subtle border border-slate-200/90 hover:shadow-card transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-brand-teal uppercase tracking-wider">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                        {exp.isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                            Present
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-brand-muted">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-heading font-bold text-brand-navy mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-brand-blue mb-4">
                      {exp.institution}
                    </p>
                    <p className="text-sm text-brand-muted leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    {exp.highlights?.length > 0 && (
                      <div className="space-y-1.5 pt-4 border-t border-slate-100">
                        {exp.highlights.map((h, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="py-16 bg-brand-soft border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-heading font-bold text-brand-navy mb-8 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-brand-teal" />
              <span>Medical Education & Fellowships</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {educations.map((edu, idx) => (
                <div
                  key={idx}
                  className="bg-white p-7 rounded-2xl border border-slate-200 shadow-subtle hover:shadow-card transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-teal px-2.5 py-0.5 rounded-full bg-brand-teal-light">
                      {edu.type || 'Degree'}
                    </span>
                    <span className="text-xs font-bold text-slate-400">{edu.year}</span>
                  </div>
                  <h3 className="text-lg font-heading font-bold text-brand-navy mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-semibold text-brand-blue mb-2">
                    {edu.institution} • {edu.location}
                  </p>
                  {edu.description && (
                    <p className="text-xs text-brand-muted leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                  {edu.credentialId && (
                    <div className="mt-3 text-[11px] font-semibold text-slate-500">
                      Accreditation: {edu.credentialId}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Experience;

