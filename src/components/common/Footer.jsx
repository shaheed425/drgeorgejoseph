import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import api from '../../api/client';
import StrideLogo from './StrideLogo';
import { getClinicLocations, DEFAULT_CONTACT_PHONE } from '../../config/locations';

const navLinks = [
  { name: 'About Doctor', path: '/about' },
  { name: 'Expertise', path: '/services' },
  { name: 'Research & Awards', path: '/research' },
  { name: 'Health Blog', path: '/blog' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact & Appointments', path: '/contact' },
];

export const Footer = () => {
  const { data: settings } = useQuery({
    queryKey: ['publicSettings'],
    queryFn: async () => {
      const res = await api.get('/public/settings');
      return res.data.settings || {};
    },
    staleTime: 5 * 60 * 1000,
  });

  const tagline = settings?.tagline || 'Guided care for every step forward.';
  const hours = settings?.clinicHours || 'Mon – Sat: 09:00 AM – 04:00 PM';
  const phone = settings?.contactPhone || DEFAULT_CONTACT_PHONE;
  const email = settings?.contactEmail || 'drgeorgeorthodoc@gmail.com';
  const clinicLocations = getClinicLocations(settings);
  const defaultDescription =
    'Specialised orthopaedic trauma, arthroscopy, and sports surgery focused on joint preservation, biomechanical restoration, and patient-centered functional recovery.';
  const rawFooterText = settings?.footerText?.trim() || '';
  const footerText =
    rawFooterText && !rawFooterText.startsWith('©') ? rawFooterText : defaultDescription;

  const rawDisclaimer = settings?.medicalDisclaimer?.trim() || '';
  const cleanDisclaimer = rawDisclaimer.replace(/^Medical Disclaimer:\s*/i, '');
  const disclaimer =
    cleanDisclaimer ||
    'Clinical information on this website is for educational awareness only and does not replace an in-person medical consultation.';

  return (
    <footer className="relative bg-brand-navy-dark text-slate-300 overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 pb-8">
          {/* LEFT: Brand Identity */}
          <div className="md:col-span-6 lg:col-span-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <StrideLogo light size="default" />
              <p className="text-xs sm:text-sm font-medium text-[#2DD4BF] tracking-wide">
                {tagline}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed max-w-md">
                {footerText}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 text-[11px] text-[#2DD4BF] bg-brand-navy/60 px-3 py-1.5 rounded-lg border border-[#2DD4BF]/20 w-fit">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                <span className="font-semibold tracking-wider uppercase">
                  KMC Registration No. 118857
                </span>
              </div>

              <a
                href="https://share.google/PyoVfJysoAoo8XDQl"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-lg border border-white/15 transition-colors w-fit"
              >
                <span>Google Profile</span>
                <ExternalLink className="w-3 h-3 text-[#2DD4BF]" />
              </a>
            </div>
          </div>

          {/* CENTER: Navigation Links */}
          <div className="md:col-span-6 lg:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]" />
              <span>Explore</span>
            </h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-1.5 text-xs sm:text-sm">
              {navLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="group inline-flex items-center gap-2 text-slate-300 hover:text-[#2DD4BF] transition-colors py-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#2DD4BF] transition-colors shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform truncate">
                      {item.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: Consultation Information Panel */}
          <div className="md:col-span-12 lg:col-span-4">
            <div className="relative rounded-2xl bg-brand-navy/50 border border-[#2DD4BF]/20 p-5 shadow-lg backdrop-blur-sm">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2DD4BF] mb-3 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                <span>Consultation Desk</span>
              </h4>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-[#2DD4BF] shrink-0 mt-0.5">
                    <MapPin className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">
                      Consultation Locations
                    </span>
                    <ul className="space-y-1 mt-0.5">
                      {clinicLocations.map((loc) => (
                        <li key={loc.id}>
                          <a
                            href={loc.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-200 hover:text-[#2DD4BF] leading-snug transition-colors block"
                          >
                            {loc.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-[#2DD4BF] shrink-0 mt-0.5">
                    <Clock className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">
                      Outpatient Hours
                    </span>
                    <p className="text-slate-200">{hours}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-2.5 border-t border-white/10">
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2.5 text-slate-200 hover:text-[#2DD4BF] font-semibold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                    <span>{phone}</span>
                  </a>
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-2.5 text-slate-200 hover:text-[#2DD4BF] transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                    <span>{email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MEDICAL DISCLAIMER */}
        <div className="py-3 border-t border-white/10 text-[10.5px] sm:text-[11px] text-slate-400/90 leading-relaxed">
          <p>
            <strong className="text-slate-300 font-semibold">Medical Notice:</strong> {disclaimer}
          </p>
        </div>

        {/* BOTTOM FOOTER BAR */}
        <div className="py-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 pb-20 sm:pb-5">
          <div className="text-slate-400 text-center sm:text-left text-[11px]">
            © {new Date().getFullYear()} STRIDE — Dr. George Joseph. All rights reserved.
          </div>

          <div className="flex items-center gap-4 pr-0 lg:pr-14 text-[11px]">
            <Link to="/contact" className="hover:text-[#2DD4BF] transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
