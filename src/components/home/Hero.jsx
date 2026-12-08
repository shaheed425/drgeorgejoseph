import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

const FEATURE_BADGES = [
  {
    href: '/services/shoulder-arthroscopy',
    src: '/badge-shoulder-care.webp',
    label: 'Shoulder Care',
    imgPosition: 'object-center',
    hoverBox: 'group-hover:border-cyan-400/50 group-hover:shadow-[0_0_16px_rgba(34,211,238,0.25)]',
    hoverText: 'group-hover:text-cyan-300',
  },
  {
    href: '/services/knee-arthroscopy',
    src: '/badge-knee-care.webp',
    label: 'Knee Care',
    imgPosition: 'object-center',
    hoverBox: 'group-hover:border-teal-400/50 group-hover:shadow-[0_0_16px_rgba(45,212,191,0.25)]',
    hoverText: 'group-hover:text-teal-300',
  },
  {
    href: '/services',
    src: '/badge-sports-surgeries.webp',
    label: 'Sports Injuries',
    imgPosition: 'object-top',
    hoverBox: 'group-hover:border-teal-400/50 group-hover:shadow-[0_0_16px_rgba(45,212,191,0.25)]',
    hoverText: 'group-hover:text-teal-300',
  },
];

const FeatureBadges = ({ className = '' }) => (
  <div className={className}>
    <div className="grid grid-cols-3 divide-x divide-white/15 text-center">
      {FEATURE_BADGES.map(({ href, src, label, imgPosition, hoverBox, hoverText }) => (
        <a
          key={label}
          href={href}
          className="flex flex-col items-center gap-2 group px-1 sm:px-2 text-center transition-transform hover:-translate-y-0.5"
        >
          <div
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#001e24]/90 border border-white/15 overflow-hidden ${hoverBox} transition-all shadow-md shrink-0`}
          >
            <img
              src={src}
              alt={label}
              className={`w-full h-full object-cover ${imgPosition} scale-105 group-hover:scale-110 transition-transform duration-300`}
              loading="eager"
            />
          </div>
          <span
            className={`text-[10px] sm:text-xs font-bold text-slate-200 ${hoverText} transition-colors whitespace-nowrap`}
          >
            {label}
          </span>
        </a>
      ))}
    </div>
  </div>
);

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
        <img
          src="/hero-shoulder-bg.webp"
          alt="Dr. George Joseph Orthopaedic Consultation Suite with Shoulder Anatomy & Arthroscopy"
          className="w-full h-full object-cover object-[75%_center] lg:object-center"
          style={{ filter: 'none', transform: 'none' }}
          loading="eager"
          fetchpriority="high"
        />
      </div>

      {/* 2. Seamless Top Navbar Transition */}
      <div className="absolute top-0 inset-x-0 h-24 lg:h-28 bg-gradient-to-b from-[#001e24] via-[#001e24]/85 to-transparent pointer-events-none -z-10" />

      {/* 3. Controlled Dark Teal Medical Overlay (Consistent across viewports) */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(0, 30, 36, 0.94) 0%, rgba(0, 32, 38, 0.78) 42%, rgba(0, 34, 42, 0.25) 75%, rgba(0, 30, 36, 0.42) 100%)',
        }}
      />
      <div
        className="absolute inset-0 -z-10 pointer-events-none hidden md:block lg:hidden"
        style={{
          background:
            'linear-gradient(90deg, rgba(0, 26, 32, 0.92) 0%, rgba(0, 30, 36, 0.72) 55%, rgba(0, 34, 42, 0.35) 100%)',
        }}
      />
      <div
        className="absolute inset-0 -z-10 pointer-events-none block md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(0, 24, 30, 0.86) 0%, rgba(0, 30, 36, 0.48) 48%, rgba(0, 24, 30, 0.86) 100%)',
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
                Expert shoulder, knee & sports injury care.
              </p>
            </div>

            {/* 2. Doctor Portrait Showcase (Main Attraction, Increased size, minimal frame) */}
            <div className="relative w-full max-w-[310px] sm:max-w-[340px] pt-1 flex flex-col items-center">
              {/* Subtle, minimal decorative teal frame */}
              <div
                className="absolute left-1/2 w-[84%] max-w-[270px] top-7 bottom-14 border border-[#2dd4bf]/50 shadow-[0_0_18px_rgba(45,212,191,0.15)] pointer-events-none -z-10"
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
                  <source type="image/webp" srcSet="/doctor-george-whitecoat-scrub.webp?v=2" />
                  <img
                    src="/doctor-george-whitecoat-scrub.webp?v=2"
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
                  <p className="text-xs text-teal-300 font-medium mt-0.5 leading-snug">
                    Consultant Orthopaedic Surgeon & Specialist in Sports Injuries, Joint Replacement
                  </p>
                </div>
              </div>

              {/* 4. Compact Credential Badges (Below Info Card, wrapping on small screens) */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-3 w-full">
                <div className="h-7 inline-flex items-center gap-1.5 px-3 rounded-full bg-[#001e24]/90 border border-teal-400/40 text-teal-300 text-[11px] font-semibold shadow-sm backdrop-blur-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span>KMC Reg. No. 118857</span>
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

            {/* 6. 3 Bottom Feature Badges (Responsive mobile/tablet) */}
            <FeatureBadges className="pt-4 border-t border-white/10 w-full max-w-[340px] sm:max-w-md mx-auto" />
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
                Advanced shoulder & knee arthroscopy, joint preservation, and sports injury care.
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

              {/* 3 Bottom Feature Badges (Shoulder Care, Knee Care, Sports Injuries) */}
              <FeatureBadges className="pt-4 sm:pt-5 border-t border-white/10 w-full max-w-sm sm:max-w-md mx-0" />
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
              {/* 1. Doctor Portrait Area with Premium Asymmetric Rounded Frame */}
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
                    <source type="image/webp" srcSet="/doctor-george-whitecoat-scrub.webp?v=2" />
                    <img
                      src="/doctor-george-whitecoat-scrub.webp?v=2"
                      alt="Dr. George Joseph — Orthopaedic & Sports Surgery Specialist"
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
                      <h3 className="text-xl xl:text-2xl font-heading font-extrabold text-white leading-tight truncate">
                        Dr. George Joseph
                      </h3>
                      <p className="text-xs text-slate-300 font-medium mt-1 leading-snug">
                        Consultant Orthopaedic Surgeon & Specialist in Sports Injuries, Joint Replacement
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
                  </div>
                </div>
              </div>

              {/* 3. Credential Badge: Centered below photo & info card */}
              <div className="flex items-center justify-center gap-3 w-full mt-3.5 z-20">
                <div className="h-8 inline-flex items-center gap-1.5 px-3.5 rounded-full bg-[#001e24]/90 border border-teal-400/40 text-teal-300 text-xs font-semibold shadow-md backdrop-blur-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span>KMC Registration No. 118857</span>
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
