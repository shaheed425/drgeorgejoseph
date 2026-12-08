import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, CheckCircle2, FileText } from 'lucide-react';

export const AboutSnippet = ({ profile = {} }) => {
  const qualifications = profile.qualifications || [
    'MBBS — Father Muller Medical College (2011–2016)',
    'MS Orthopaedics — Father Muller Medical College (2018–2021)',
    'Fellowship in Arthroscopy and Sports Surgery (ISAKOS) — MOSC Medical College (2026)',
    'Diploma in Football Medicine (FIFA) — Sports Science Accreditation',
  ];

  return (
    <section className="relative py-12 sm:py-16 bg-gradient-to-br from-[#EDF6F7] via-[#F4FAFB] to-[#E5F2F4] border-y border-teal-900/5 overflow-hidden">
      {/* Subtle decorative ambient glow */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-brand-teal/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-brand-navy/5 blur-3xl pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative group">
              {/* Outer decorative gradient glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-brand-teal/20 via-brand-blue/10 to-brand-navy/20 rounded-[2.5rem] blur-xl opacity-75 group-hover:opacity-100 transition-opacity" />

              <div className="relative bg-white p-3 rounded-3xl shadow-premium border border-slate-200/80 overflow-hidden">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                  <img
                    src={profile.photoUrl && profile.photoUrl !== '/doctor-portrait.webp' && profile.photoUrl !== '/doctor-portrait.jpg' ? profile.photoUrl : '/doctor-about-clinic.webp'}
                    alt="Dr. George Joseph — Orthopaedic & Sports Surgery Specialist"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Gradient shadow overlay at bottom of photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/90 via-brand-navy/20 to-transparent" />

                  {/* Top verified licensure badge */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/80 text-brand-navy text-xs font-bold shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-teal" />
                    <span>{profile.registrationNumber || 'KMC Reg. 118857'}</span>
                  </div>

                  {/* Bottom overlay with Doctor Name & Accolades */}
                  <div className="absolute bottom-4 inset-x-4 p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-teal-300 block">
                      Consultant Orthopaedic Surgeon
                    </span>
                    <h3 className="text-lg font-heading font-extrabold text-white leading-snug">
                      {profile.name || 'Dr. George Joseph'}
                    </h3>
                    <p className="text-xs text-slate-200 mt-0.5">
                      {profile.currentRole || 'Consultant Orthopaedic Surgeon • Sports Injuries & Joint Replacement'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Biography Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-light text-brand-blue text-xs font-bold uppercase tracking-wider mb-4">
              <span>About {profile.name || 'Dr. George Joseph'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-brand-navy tracking-tight leading-tight mb-4">
              Dedicated to Joint Preservation & Arthroscopic Precision
            </h2>

            <p className="text-base sm:text-lg font-medium text-brand-teal-dark mb-4">
              {profile.currentRole || 'Consultant Orthopaedic Surgeon & Specialist in Sports Injuries, Joint Replacement'}
            </p>

            <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-6">
              {profile.shortBio || 'Dr. George Joseph is an orthopaedic surgeon and sports medicine specialist committed to evidence-guided, minimally invasive surgical techniques and comprehensive joint care. Having completed rigorous academic training and fellowship programs recognised by ISAKOS and FIFA, Dr. Joseph integrates contemporary clinical insight with patient-centred rehabilitation principles.'}
            </p>

            {/* Qualifications List */}
            <div className="w-full mb-8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-3">
                Verified Medical Qualifications
              </h4>
              <ul className="space-y-2.5">
                {qualifications.slice(0, 4).map((q, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-text">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-subtle hover:shadow-card transition-all"
              >
                <span>Read Full Biography & CV</span>
                <ArrowRight className="w-4 h-4 text-brand-teal" />
              </Link>

              {profile.cvUrl ? (
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-brand-teal text-brand-navy px-4 py-3 rounded-xl text-sm font-semibold transition-all"
                >
                  <FileText className="w-4 h-4 text-brand-teal" />
                  <span>Download Verified CV</span>
                </a>
              ) : (
                <Link
                  to="/about#cv"
                  className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-brand-teal text-brand-navy px-4 py-3 rounded-xl text-sm font-semibold transition-all"
                >
                  <FileText className="w-4 h-4 text-brand-teal" />
                  <span>View Credentials</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSnippet;

