import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, ShieldCheck, Award } from 'lucide-react';

export const Hero = () => {
  const handleScrollToConsultation = (e) => {
    const target = document.getElementById('consultation');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative w-full min-h-[100dvh] flex items-center overflow-hidden bg-[#001e24] select-none pt-24 pb-8 sm:pt-28 sm:pb-12 lg:pt-24 lg:pb-14 isolate">
      {/* 1. Clean High-Resolution Consultation Room Background */}
      <div className="absolute inset-0 w-full h-full -z-20 overflow-hidden pointer-events-none">
        <picture className="w-full h-full block">
          <source type="image/webp" media="(min-width: 1920px)" srcSet="/hero-clinic-4k.webp" />
          <source type="image/webp" media="(min-width: 1024px)" srcSet="/hero-clinic-2k.webp" />
          <source type="image/webp" srcSet="/hero-clinic-fhd.webp" />
          <source media="(min-width: 1024px)" srcSet="/hero-clinic-highres-2k.webp" />
          <img
            src="/hero-clinic-highres.webp"
            alt="Dr. George Joseph Orthopaedic Consultation Suite"
            className="w-full h-full object-cover object-[72%_center] lg:object-center"
            style={{ filter: 'none', transform: 'none' }}
            loading="eager"
            fetchpriority="high"
          />
        </picture>
      </div>

      {/* 2. Seamless Top Navbar Transition */}
      <div className="absolute top-0 inset-x-0 h-24 lg:h-28 bg-gradient-to-b from-[#001e24] via-[#001e24]/85 to-transparent pointer-events-none -z-10" />

      {/* 3. Controlled Dark Teal Medical Overlay (Consistent across viewports) */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(0, 30, 36, 0.96) 0%, rgba(0, 32, 38, 0.88) 45%, rgba(0, 34, 42, 0.65) 75%, rgba(0, 30, 36, 0.85) 100%)',
        }}
      />
      <div
        className="absolute inset-0 -z-10 pointer-events-none hidden md:block lg:hidden"
        style={{
          background:
            'linear-gradient(90deg, rgba(0, 26, 32, 0.95) 0%, rgba(0, 30, 36, 0.86) 55%, rgba(0, 34, 42, 0.75) 100%)',
        }}
      />
      <div
        className="absolute inset-0 -z-10 pointer-events-none block md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(0, 24, 30, 0.94) 0%, rgba(0, 30, 36, 0.88) 45%, rgba(0, 24, 30, 0.96) 100%)',
        }}
      />

      {/* 4. Main Hero Container (Aligned with Navbar: max-w-7xl mx-auto px-5 sm:px-6 lg:px-8) */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-8">
        
        {/* ========================================================
            MOBILE HERO SECTION (< 1024px, optimized for smartphones)
            Premium, minimal, visually balanced, uncluttered storytelling
           ======================================================== */}
        <div className="block lg:hidden w-full max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center text-center space-y-5"
          >
            {/* 1. Clean Mobile Headline & Crisp Description */}
            <div className="space-y-2">
              <h1 className="text-[clamp(1.9rem,7.8vw,2.45rem)] font-heading font-extrabold text-white tracking-tight leading-[1.12] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                <span className="block">Guided Care.</span>
                <span className="text-[#2dd4bf] block mt-0.5">For Every Step Forward.</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-xs mx-auto drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">
                Expert knee, shoulder & sports injury care.
              </p>
            </div>

            {/* 2. Doctor Portrait Showcase (Main Attraction, Increased size, minimal frame) */}
            <div className="relative w-full max-w-[310px] sm:max-w-[340px] pt-1 flex flex-col items-center">
              {/* Subtle, minimal decorative teal frame */}
              <div
                className="absolute left-1/2 w-[84%] max-w-[270px] top-7 bottom-6 border border-[#2dd4bf]/50 shadow-[0_0_18px_rgba(45,212,191,0.15)] pointer-events-none -z-10"
                style={{
                  borderRadius: '70px 45px 70px 25px',
                  transform: 'translateX(-50%) skewX(-6deg) rotate(-2deg)',
                  background:
                    'linear-gradient(135deg, rgba(45, 212, 191, 0.10) 0%, rgba(15, 118, 110, 0.20) 50%, rgba(0, 30, 36, 0.50) 100%)',
                }}
              />

              {/* Doctor Portrait Image (Natural proportions, transparent) */}
              <div className="relative z-10 w-full aspect-[1024/940] overflow-hidden flex items-end justify-center mx-auto">
                <picture className="w-full h-full block">
                  <source type="image/webp" srcSet="/doctor-george-whitecoat-scrub.webp" />
                  <img
                    src="/doctor-george-whitecoat-scrub.webp"
                    alt="Dr. George Joseph — Orthopaedic & Sports Surgery Specialist"
                    className="w-full h-full object-contain object-bottom select-none drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
                    loading="eager"
                    fetchpriority="high"
                    style={{ filter: 'none' }}
                  />
                </picture>
              </div>

              {/* 3. Simplified Doctor Information Card (Only Name + Designation) */}
              <div className="w-full max-w-[290px] sm:max-w-[310px] -mt-5 relative z-20">
                <div className="rounded-[20px] px-4 py-3 bg-[#001e24]/95 backdrop-blur-md border border-[#2dd4bf]/40 shadow-[0_4px_20px_rgba(0,0,0,0.6)] text-center">
                  <h3 className="text-base sm:text-lg font-heading font-extrabold text-white leading-tight">
                    Dr. George Joseph
                  </h3>
                  <p className="text-xs text-teal-300 font-medium mt-0.5">
                    Orthopaedic & Sports Surgery Specialist
                  </p>
                </div>
              </div>

              {/* 4. Compact Credential Badges (Below Info Card, wrapping on small screens) */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-3 w-full">
                <div className="h-7 inline-flex items-center gap-1.5 px-3 rounded-full bg-[#001e24]/90 border border-teal-400/40 text-teal-300 text-[11px] font-semibold shadow-sm backdrop-blur-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span>KMC Reg. No. 118857</span>
                </div>
                <div className="h-7 inline-flex items-center gap-1.5 px-3 rounded-full bg-[#f59e0b] text-[#001e24] text-[11px] font-extrabold shadow-sm">
                  <Award className="w-3.5 h-3.5 text-[#001e24] shrink-0" />
                  <span>Gold Medalist</span>
                </div>
              </div>
            </div>

            {/* 5. One Prominent Full-Width "Book Consultation" Button */}
            <div className="w-full max-w-[310px] sm:max-w-[340px] pt-1 pb-1">
              <a
                href="#consultation"
                onClick={handleScrollToConsultation}
                className="w-full inline-flex items-center justify-center gap-2.5 h-12 rounded-xl bg-white hover:bg-slate-100 text-[#0c2830] font-bold text-sm shadow-xl active:scale-[0.98] transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#0c2830] shrink-0" />
                <span>Book Consultation</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* ========================================================
            DESKTOP HERO SECTION (>= 1024px)
            Completely preserved, balanced 2-column layout
           ======================================================== */}
        <div className="hidden lg:grid grid-cols-12 gap-8 lg:gap-6 xl:gap-8 items-center">
          
          {/* ========================================================
              LEFT COLUMN: 55% Width on Desktop (lg:col-span-7)
              Elevated 20-30px upward (lg:-translate-y-6) for balanced vertical alignment
             ======================================================== */}
          <div className="lg:col-span-7 w-full lg:-translate-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-4 sm:space-y-5"
            >
              {/* Eyebrow with horizontal teal accent line */}
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#2dd4bf] uppercase">
                  KNEE & SHOULDER ARTHROSCOPY
                </span>
                <span className="w-10 sm:w-14 h-[2px] bg-[#2dd4bf] rounded-full shrink-0" />
              </div>

              {/* Main Headline (2 lines with fluid clamp typography) */}
              <div className="space-y-1">
                <h1 className="text-[clamp(2rem,3.8vw,3.25rem)] font-heading font-extrabold text-white tracking-tight leading-[1.12] sm:leading-[1.08] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                  <span className="block">Guided Care.</span>
                  <span className="text-[#2dd4bf] block mt-1 sm:mt-1.5">
                    <span className="inline-block sm:whitespace-nowrap">For Every Step Forward.</span>
                    {/* Teal Curved Smile Accent Arc positioned underneath */}
                    <svg
                      className="w-full max-w-[160px] xs:max-w-[190px] sm:max-w-[230px] h-2.5 sm:h-3 text-[#2dd4bf] block mt-1"
                      viewBox="0 0 200 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 10C50 2 150 2 198 10"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h1>
              </div>

              {/* Subtitle / Description Text */}
              <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-lg drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                Advanced knee & shoulder arthroscopy, joint preservation, and sports injury care.
              </p>

              {/* Desktop Action Buttons */}
              <div className="flex flex-row items-center gap-3 sm:gap-4 pt-1">
                <a
                  href="#consultation"
                  onClick={handleScrollToConsultation}
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-xl bg-white hover:bg-slate-100 text-[#0c2830] font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-200 active:scale-[0.98] cursor-pointer shrink-0"
                >
                  <Calendar className="w-4 h-4 text-[#0c2830] shrink-0" />
                  <span>Request Consultation</span>
                </a>

                <a
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/20 hover:border-white/40 font-semibold text-sm backdrop-blur-sm transition-all duration-200 active:scale-[0.98] shrink-0"
                >
                  <span>Explore Expertise</span>
                  <ArrowRight className="w-4 h-4 text-white shrink-0" />
                </a>
              </div>

              {/* 3 Bottom Feature Badges (Knee, Shoulder, Sports Surgery) */}
              <div className="pt-4 sm:pt-5 border-t border-white/10 w-full max-w-sm sm:max-w-md mx-0">
                <div className="grid grid-cols-3 divide-x divide-white/15 text-center">
                  {/* 1. Knee Care */}
                  <a
                    href="/services/knee-arthroscopy"
                    className="flex flex-col items-center gap-1.5 sm:gap-2 group px-1 sm:px-2 text-center transition-transform hover:-translate-y-0.5"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/[0.07] border border-white/15 flex items-center justify-center text-teal-400 group-hover:bg-teal-400/20 group-hover:border-teal-400/40 transition-all shadow-sm shrink-0">
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 stroke-current fill-none stroke-[1.75]"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          d="M9 3v4c0 2-2 3-2 5a3 3 0 0 0 5 2h0a3 3 0 0 0 5-2c0-2-2-3-2-5V3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M8 21v-3c0-1.5 1-2.5 4-2.5s4 1 4 2.5v3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <line x1="7" y1="16" x2="17" y2="16" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] sm:text-xs font-bold text-slate-200 group-hover:text-teal-300 transition-colors whitespace-nowrap">
                        Knee Care
                      </span>
                      <span className="text-[9px] text-teal-300/80 font-medium hidden sm:block">
                        Arthroscopy
                      </span>
                    </div>
                  </a>

                  {/* 2. Shoulder Care */}
                  <a
                    href="/services/shoulder-arthroscopy"
                    className="flex flex-col items-center gap-1.5 sm:gap-2 group px-1 sm:px-2 text-center transition-transform hover:-translate-y-0.5"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/[0.07] border border-white/15 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400/20 group-hover:border-cyan-400/40 transition-all shadow-sm shrink-0">
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 stroke-current fill-none stroke-[1.75]"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M19 4L15 8" strokeLinecap="round" />
                        <circle cx="17" cy="6" r="3" />
                        <path d="M13 10L6 17" strokeLinecap="round" />
                        <path d="M4 19l2 2" strokeLinecap="round" />
                        <circle cx="5" cy="20" r="1.5" fill="currentColor" />
                        <path d="M14 6l4 4" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] sm:text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors whitespace-nowrap">
                        Shoulder Care
                      </span>
                      <span className="text-[9px] text-cyan-300/80 font-medium hidden sm:block">
                        Arthroscopy
                      </span>
                    </div>
                  </a>

                  {/* 3. Sports Surgery */}
                  <a
                    href="/services"
                    className="flex flex-col items-center gap-1.5 sm:gap-2 group px-1 sm:px-2 text-center transition-transform hover:-translate-y-0.5"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/[0.07] border border-white/15 flex items-center justify-center text-teal-400 group-hover:bg-teal-400/20 group-hover:border-teal-400/40 transition-all shadow-sm shrink-0">
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 fill-current"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7" />
                      </svg>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] sm:text-xs font-bold text-slate-200 group-hover:text-teal-300 transition-colors whitespace-nowrap">
                        Sports Surgery
                      </span>
                      <span className="text-[9px] text-slate-400 hidden sm:block">
                        Preservation
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ========================================================
              RIGHT COLUMN: 45% Width on Desktop (lg:col-span-5)
              All elements strictly centered along the same vertical axis
             ======================================================== */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center w-full relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              className="relative w-full flex flex-col items-center"
            >
              {/* 1. Credential Badges: Centered along vertical axis */}
              <div className="flex items-center justify-center gap-3 w-full mb-5 z-20">
                {/* KMC Registration Badge */}
                <div className="h-8 inline-flex items-center gap-1.5 px-3.5 rounded-full bg-[#001e24]/90 border border-teal-400/40 text-teal-300 text-xs font-semibold shadow-md backdrop-blur-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span>KMC Registration No. 118857</span>
                </div>
                {/* Gold Medalist Badge */}
                <div className="h-8 inline-flex items-center gap-1.5 px-3.5 rounded-full bg-[#f59e0b] text-[#001e24] text-xs font-extrabold shadow-md">
                  <Award className="w-3.5 h-3.5 text-[#001e24] shrink-0" />
                  <span>Gold Medalist</span>
                </div>
              </div>

              {/* 2. Doctor Portrait Area with Premium Asymmetric Rounded Frame */}
              <div className="relative w-full flex items-end justify-center">
                {/* Asymmetric Rounded Frame: border-radius: 100px 65px 100px 35px, transform: skewX(-8deg) rotate(-3deg) */}
                <div
                  className="absolute left-1/2 w-[82%] max-w-[360px] xl:max-w-[375px] top-11 bottom-5 border-[1.5px] border-[#2dd4bf]/60 shadow-[0_0_24px_rgba(45,212,191,0.2)] pointer-events-none -z-10"
                  style={{
                    borderRadius: '100px 65px 100px 35px',
                    transform: 'translateX(-50%) skewX(-8deg) rotate(-3deg)',
                    background:
                      'linear-gradient(135deg, rgba(45, 212, 191, 0.12) 0%, rgba(15, 118, 110, 0.22) 50%, rgba(0, 30, 36, 0.55) 100%)',
                  }}
                />

                {/* High-Resolution Transparent Doctor Portrait */}
                <div className="relative z-10 w-full max-w-[390px] xl:max-w-[420px] aspect-[1024/940] overflow-hidden flex items-end justify-center mx-auto">
                  <picture className="w-full h-full block">
                    <source type="image/webp" srcSet="/doctor-george-whitecoat-scrub.webp" />
                    <img
                      src="/doctor-george-whitecoat-scrub.png"
                      alt="Dr. George Joseph — Lead Knee & Shoulder Specialist"
                      className="w-full h-full object-contain object-bottom select-none drop-shadow-[0_15px_30px_rgba(0,0,0,0.55)]"
                      loading="eager"
                      fetchpriority="high"
                      style={{ filter: 'none' }}
                    />
                  </picture>
                </div>
              </div>

              {/* 3. Doctor Information Card (Desktop with full details) */}
              <div className="w-full -mt-6 relative z-20 flex justify-center">
                <div className="w-full max-w-[430px] xl:max-w-[460px] rounded-[24px] p-4 sm:p-5 bg-[#001e24]/95 backdrop-blur-md border border-[#2dd4bf]/40 shadow-[0_8px_32px_rgba(0,0,0,0.65)] text-white hover:border-[#2dd4bf]/60 transition-all duration-300">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] xl:text-[11px] uppercase font-bold tracking-wider text-teal-400 block truncate">
                        LEAD KNEE & SHOULDER SPECIALIST
                      </span>
                      <h3 className="text-xl xl:text-2xl font-heading font-extrabold text-white leading-tight truncate mt-0.5">
                        Dr. George Joseph
                      </h3>
                      <p className="text-xs text-slate-300 font-medium mt-1 line-clamp-1">
                        Assistant Professor, Orthopaedics & Sports Surgery
                      </p>
                    </div>

                    {/* Consultation Direct Action Button */}
                    <a
                      href="#consultation"
                      onClick={handleScrollToConsultation}
                      className="shrink-0 w-11 h-11 rounded-xl bg-teal-400 hover:bg-teal-300 text-[#001e24] flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 cursor-pointer self-center"
                      title="Schedule Consultation"
                      aria-label="Schedule Consultation"
                    >
                      <Calendar className="w-5 h-5" />
                    </a>
                  </div>

                  {/* Clean Subspecialty Row */}
                  <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center gap-2 sm:gap-2.5 text-xs text-slate-300">
                    <span className="font-semibold text-teal-200 truncate">ISAKOS Fellow • Sports Surgery</span>
                    <span className="text-white/20 select-none">•</span>
                    <span className="text-slate-300 font-medium truncate">MOSC Medical College</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
