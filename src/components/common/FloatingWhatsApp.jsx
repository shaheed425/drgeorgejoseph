import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { X, ExternalLink } from 'lucide-react';
import api from '../../api/client';

const DEFAULT_LINKEDIN_URL =
  'https://www.linkedin.com/in/george-joseph-396334264?utm_source=share_via&utm_content=profile&utm_medium=member_ios';
const GOOGLE_PROFILE_URL = 'https://share.google/PyoVfJysoAoo8XDQl';

export const FloatingWhatsApp = ({
  number = '+919778771606',
  prefill = 'Hello, I would like to enquire about a consultation with Dr. George Joseph at STRIDE.',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const { data: settings } = useQuery({
    queryKey: ['publicSettings'],
    queryFn: async () => {
      const res = await api.get('/public/settings');
      return res.data.settings || {};
    },
    staleTime: 5 * 60 * 1000,
  });

  const { data: profile } = useQuery({
    queryKey: ['publicProfile'],
    queryFn: async () => {
      const res = await api.get('/public/profile');
      return res.data.profile || {};
    },
    staleTime: 5 * 60 * 1000,
  });

  const activeNumber = settings?.whatsappNumber || number;
  const activePrefill = settings?.whatsappPrefillMessage || prefill;
  const linkedinUrl = profile?.socialLinks?.linkedin || DEFAULT_LINKEDIN_URL;

  // Format clean number for wa.me link
  const cleanNumber = activeNumber.replace(/[^0-9]/g, '');
  const encodedMessage = encodeURIComponent(activePrefill);
  const waUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-6 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-50 flex flex-col items-end select-none">
      {/* Popover Bubble */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-32px)] max-w-xs sm:w-80 bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-4 transition-all duration-200 animate-in fade-in slide-in-from-bottom-2 origin-bottom-right">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-heading font-semibold text-xs text-brand-navy">
                STRIDE Orthopaedic Desk
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100"
              aria-label="Close WhatsApp chat prompt"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Have a question regarding consultation timings, procedures, or second opinions? Message Dr. George Joseph’s clinical desk directly on WhatsApp.
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white py-2.5 px-4 rounded-xl text-xs font-semibold shadow-md transition-colors"
          >
            <span>Start WhatsApp Chat</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Floating Google Profile Button (above LinkedIn) */}
      <div className="relative group mb-3">
        <div className="hidden md:block absolute right-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap bg-slate-900 text-white text-xs font-semibold py-1.5 px-3 rounded-lg shadow-xl">
          Google Profile &amp; Reviews
          <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 border-solid border-l-slate-900 border-l-4 border-y-transparent border-y-4 border-r-0" />
        </div>

        <a
          href={GOOGLE_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 bg-white hover:bg-slate-50 border-2 border-[#4285F4] rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
          aria-label="View Dr. George Joseph Google Profile"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
        </a>
      </div>

      {/* Floating LinkedIn Button (above WhatsApp) */}
      <div className="relative group mb-3">
        <div className="hidden md:block absolute right-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap bg-slate-900 text-white text-xs font-semibold py-1.5 px-3 rounded-lg shadow-xl">
          Connect on LinkedIn
          <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 border-solid border-l-slate-900 border-l-4 border-y-transparent border-y-4 border-r-0" />
        </div>

        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 bg-white hover:bg-sky-50 text-[#0A66C2] border-2 border-[#0A66C2] rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
          aria-label="Visit Dr. George Joseph on LinkedIn"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 fill-[#0A66C2]"
            aria-hidden="true"
          >
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
          </svg>
        </a>
      </div>

      {/* Floating Trigger Button */}
      <div className="relative group">
        {/* Desktop Tooltip */}
        <div className="hidden md:block absolute right-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap bg-slate-900 text-white text-xs font-semibold py-1.5 px-3 rounded-lg shadow-xl">
          Chat on WhatsApp
          <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 border-solid border-l-slate-900 border-l-4 border-y-transparent border-y-4 border-r-0" />
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center justify-center w-14 h-14 bg-white hover:bg-emerald-50 text-[#15803D] border-2 border-[#15803D] rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
          aria-label="Open WhatsApp chat"
        >
          {/* Authentic WhatsApp SVG */}
          <svg
            viewBox="0 0 24 24"
            className="w-7 h-7 fill-[#15803D]"
            aria-hidden="true"
          >
            <path d="M12.031 2C6.505 2 2.016 6.489 2.016 12.015c0 1.968.567 3.818 1.574 5.39L2 22l4.757-1.537c1.517.892 3.284 1.385 5.274 1.385 5.526 0 10.015-4.49 10.015-10.016S17.557 2 12.031 2zm0 18.25c-1.745 0-3.37-.5-4.75-1.39l-.34-.22-2.82.91.93-2.75-.24-.37c-.98-1.5-1.52-3.26-1.52-5.11 0-4.55 3.7-8.25 8.25-8.25s8.25 3.7 8.25 8.25c0 4.56-3.71 8.26-8.25 8.26zm4.52-6.17c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.57.13-.17.25-.66.81-.81.98-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.26-1.49-1.4-1.74-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43h-.48c-.17 0-.44.06-.67.32-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.3z" />
          </svg>

          {/* Pulse ping */}
          <span className="absolute top-0 right-0 -mt-0.5 -mr-0.5 flex h-3.5 w-3.5 pointer-events-none">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-white" />
          </span>
        </button>
      </div>
    </div>
  );
};

export default FloatingWhatsApp;
