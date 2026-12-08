import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import {
  GraduationCap,
  ShieldCheck,
  Award,
  Stethoscope,
  Building2,
  FileText,
  Calendar,
  CheckCircle2,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const About = () => {
  const { data: profileData } = useQuery({
    queryKey: ['publicProfile'],
    queryFn: async () => {
      const res = await api.get('/public/profile');
      return res.data.profile;
    },
  });

  const { data: timelineData } = useQuery({
    queryKey: ['publicTimeline'],
    queryFn: async () => {
      const res = await api.get('/public/experience');
      return res.data;
    },
  });

  const profile = profileData || {};
  const experiences = timelineData?.experience || [];
  const educations = timelineData?.education || [];

  return (
    <div className="pt-24 pb-20 bg-white">
      <SEO
        title="About Dr. George Joseph | Orthopaedic & Sports Surgery Specialist"
        description="Learn about Dr. George Joseph (MBBS, MS Orthopaedics, ISAKOS Fellowship, FIFA Diploma), Consultant Orthopaedic Surgeon & Specialist in Sports Injuries, Joint Replacement."
      />

      {/* Header Banner */}
      <section className="bg-brand-soft py-10 sm:py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-xs font-bold uppercase tracking-wider mb-3">
              <span>Physician Biography</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-brand-navy tracking-tight">
              {profile.name || 'Dr. George Joseph'}
            </h1>
            <p className="text-base sm:text-lg text-brand-teal font-semibold mt-2">
              {profile.title || 'MBBS, MS Orthopaedics • Fellowship in Arthroscopy and Sports Surgery (ISAKOS) • Diploma in Football Medicine (FIFA)'}
            </p>
            <p className="text-xs sm:text-sm text-brand-muted mt-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-teal" />
              <span>{profile.registrationNumber || 'KMC Registration No. 118857'}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Main Biography & Philosophy */}
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Photo & Registration Card */}
            <div className="lg:col-span-5">
              <div className="bg-white p-3.5 rounded-3xl border border-slate-200/90 shadow-card">
                {/* Doctor Portrait Visual */}
                <div className="relative aspect-[4/4.3] rounded-2xl overflow-hidden bg-slate-100 shadow-inner mb-3.5 group">
                  <img
                    src={profile.photoUrl && profile.photoUrl !== '/doctor-portrait.webp' && profile.photoUrl !== '/doctor-portrait.jpg' ? profile.photoUrl : '/doctor-about-clinic.webp'}
                    alt="Dr. George Joseph — Orthopaedic Surgeon"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/90 via-transparent to-transparent" />
                  
                  {/* Top Licensure Badge */}
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/80 text-brand-navy text-xs font-bold shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-teal" />
                    <span>{profile.registrationNumber || 'KMC Reg. 118857'}</span>
                  </div>

                  {/* Bottom Doctor Badge */}
                  <div className="absolute bottom-3 inset-x-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300 block">
                      Consultant Orthopaedic Surgeon
                    </span>
                    <h3 className="text-xl font-heading font-extrabold text-white">
                      {profile.name || 'Dr. George Joseph'}
                    </h3>
                    <p className="text-xs text-slate-200 mt-0.5">
                      {profile.title || 'MBBS, MS Ortho • ISAKOS Fellow • FIFA Diploma'}
                    </p>
                  </div>
                </div>

                {/* Clinical Role & OPD Consultation Hours */}
                <div className="p-4 rounded-2xl bg-brand-soft border border-slate-100 space-y-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted block">
                      Clinical Designation
                    </span>
                    <h4 className="text-sm font-heading font-bold text-brand-navy mt-0.5">
                      {profile.currentRole || 'Consultant Orthopaedic Surgeon & Specialist in Sports Injuries, Joint Replacement'}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Father Muller Medical College, Mangalore & Concetta Hospital, Kinnigoli
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
                    <div>
                      <span className="block text-[10px] text-slate-400 font-semibold uppercase">OPD Timings</span>
                      <span className="font-bold text-brand-navy">Mon – Sat (09:00 AM – 04:00 PM)</span>
                    </div>
                    <Link
                      to="/contact#consultation"
                      className="px-3.5 py-2 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white text-xs font-bold transition-colors shadow-sm"
                    >
                      Book OPD
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Biography Details */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-brand-navy tracking-tight mb-4">
                  Professional Background
                </h2>
                <div className="prose-stride text-sm sm:text-base text-brand-text leading-relaxed space-y-4">
                  <p>
                    {profile.fullBio ||
                      'Dr. George Joseph is an orthopaedic surgeon and sports medicine specialist committed to evidence-guided, minimally invasive surgical techniques and comprehensive joint care. Having completed rigorous academic training and fellowship programs recognised by ISAKOS and FIFA, Dr. Joseph integrates contemporary clinical insight with patient-centred rehabilitation principles.'}
                  </p>
                  <p>
                    His clinical ethos is defined by precise anatomical restoration, preserving native joint kinematics, and designing active, structured rehabilitation regimens that empower patients and athletes to return to their highest functional goals safely.
                  </p>
                </div>
              </div>

              {/* Philosophy Quote */}
              <div className="relative p-6 sm:p-7 rounded-2xl bg-brand-soft border border-slate-200/70 shadow-subtle overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-teal" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-2">
                  Treatment Philosophy
                </span>
                <blockquote className="text-base sm:text-lg font-heading font-medium text-brand-navy leading-relaxed italic">
                  "{profile.philosophy || 'Care focused on precision diagnostics, joint preservation, and progressive recovery — guiding patients through every step from diagnosis to athletic return.'}"
                </blockquote>
              </div>

              {/* Core Clinical Competencies */}
              <div>
                <h3 className="text-xl font-heading font-bold text-brand-navy mb-4">
                  Core Clinical & Surgical Expertise
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {(profile.expertiseSummary || [
                    'Orthopaedic Trauma & Fracture Fixation (AO/MIPPO)',
                    'Knee Arthroscopy & ACL / Meniscus Reconstruction',
                    'Shoulder Arthroscopy & Rotator Cuff Repair',
                    'Hip & Ankle Arthroscopic Interventions',
                    'Primary Joint Arthroplasty (Knee & Hip)',
                    'Ultrasound-Guided Orthobiologics (PRP, Viscosupplementation)',
                  ]).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200/90 h-full">
                      <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-brand-text leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CV Download / View Section */}
              <div id="cv" className="p-6 rounded-2xl bg-gradient-to-r from-brand-navy to-brand-navy-dark text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-heading font-bold text-white">
                    Verified Academic Curriculum Vitae
                  </h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Includes documented case volume, thesis research, conference papers, and surgical technique awards.
                  </p>
                </div>
                {profile.cvUrl ? (
                  <a
                    href={profile.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white text-xs font-bold shrink-0 transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Download CV (PDF)</span>
                  </a>
                ) : (
                  <a
                    href="#experience-timeline"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white text-xs font-bold shrink-0 transition-colors"
                  >
                    <span>View Experience</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Experience & Appointments (Adaptive Single-Row Grid) */}
      {experiences.length > 0 && (
        <section id="experience-timeline" className="py-12 sm:py-16 bg-brand-soft border-t border-slate-100 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8 sm:mb-10">
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
                Clinical Experience & Appointments
              </h2>
              <p className="text-sm text-brand-muted mt-1.5">
                Hospital appointments, academic teaching roles, and fellowship training.
              </p>
            </div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                experiences.length >= 4
                  ? 'lg:grid-cols-4'
                  : experiences.length === 3
                  ? 'lg:grid-cols-3'
                  : experiences.length === 2
                  ? 'lg:grid-cols-2'
                  : 'lg:grid-cols-1'
              } gap-5`}
            >
              {experiences.map((exp, idx) => (
                <div
                  key={exp._id || idx}
                  className={`p-5 sm:p-6 rounded-2xl border shadow-subtle hover:shadow-card transition-all duration-300 flex flex-col justify-between ${
                    exp.isCurrent
                      ? 'bg-gradient-to-br from-[#E6F4F5] via-[#F2F9FA] to-white border-brand-teal/40'
                      : idx % 2 === 1
                      ? 'bg-gradient-to-br from-[#F0F6FA] to-white border-slate-200/90'
                      : 'bg-gradient-to-br from-white to-[#F5F9FA] border-slate-200/90'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-brand-teal uppercase tracking-wider">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{exp.period}</span>
                      </span>
                      {exp.isCurrent && (
                        <span className="px-2.5 py-0.5 rounded-full bg-brand-teal text-white text-[10px] font-bold uppercase tracking-wider">
                          Present
                        </span>
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-heading font-bold text-brand-navy leading-snug">
                      {exp.role}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-brand-blue mt-1">
                      {exp.institution}
                    </p>
                    {exp.description && (
                      <p className="text-xs text-brand-muted leading-relaxed mt-3">
                        {exp.description}
                      </p>
                    )}
                  </div>

                  {exp.location && (
                    <div className="pt-3 mt-4 border-t border-slate-200/70 text-[11px] font-medium text-slate-500">
                      {exp.location}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Education & Fellowships Section */}
      <section className="py-14 sm:py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
              Medical Education & Fellowships
            </h2>
            <p className="text-sm text-brand-muted mt-2">
              Rigorous medical training and specialized surgical fellowships recognized internationally.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educations.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-subtle hover:shadow-card transition-all"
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

