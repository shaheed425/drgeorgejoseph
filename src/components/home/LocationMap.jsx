import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail, ExternalLink, Navigation } from 'lucide-react';
import { getClinicLocations, DEFAULT_CONTACT_PHONE } from '../../config/locations';

export const LocationMap = ({ settings = {} }) => {
  const locations = getClinicLocations(settings);
  const [searchParams] = useSearchParams();
  const [activeId, setActiveId] = useState(locations[0].id);

  useEffect(() => {
    const locParam = searchParams.get('location');
    if (locParam && locations.some((l) => l.id === locParam)) {
      setActiveId(locParam);
    } else if (!locations.some((l) => l.id === activeId)) {
      setActiveId(locations[0].id);
    }
  }, [searchParams, locations, activeId]);

  const activeLocation =
    locations.find((l) => l.id === activeId) || locations[0];

  const hours =
    activeLocation.timings ||
    settings.clinicHours ||
    'Monday – Saturday: 09:00 AM – 04:00 PM (OPD Consultation)';
  const phone = activeLocation.contactPhone || settings.contactPhone || DEFAULT_CONTACT_PHONE;
  const email = settings.contactEmail || 'drgeorgeorthodoc@gmail.com';
  const whatsapp = settings.whatsappNumber || '+919778771606';
  const prefill =
    settings.whatsappPrefillMessage ||
    'Hello, I would like to enquire about a consultation with Dr. George Joseph at STRIDE.';

  const cleanWaNumber = whatsapp.replace(/[^0-9]/g, '');
  const waLink = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(prefill)}`;

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Clinic Information Details */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-light text-brand-blue text-xs font-bold uppercase tracking-wider mb-3">
              <MapPin className="w-3.5 h-3.5" />
              <span>Consultation Centers</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-brand-navy tracking-tight mb-4">
              Visit Dr. George Joseph
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-6">
              Consultations and surgical care are available across {locations.length}{' '}
              {locations.length === 1 ? 'center' : 'centers'} — {locations.map((l) => l.name).join(' & ')}.
            </p>

            {/* Location Switcher Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full mb-5">
              {locations.map((loc) => {
                const isSelected = loc.id === activeLocation.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setActiveId(loc.id)}
                    className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-brand-navy text-white border-brand-navy shadow-card'
                        : 'bg-brand-soft text-brand-navy border-slate-200/80 hover:border-brand-teal'
                    }`}
                  >
                    <MapPin
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isSelected ? 'text-brand-teal-bright' : 'text-brand-teal'
                      }`}
                    />
                    <span className="text-xs font-bold leading-snug">{loc.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="w-full space-y-4 mb-8">
              {/* Selected Hospital Address */}
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-soft border border-slate-200/80">
                <MapPin className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-brand-navy">
                    {activeLocation.name}
                  </span>
                  <p className="text-sm text-brand-text font-medium mt-0.5">
                    {activeLocation.address}
                  </p>
                </div>
              </div>

              {/* Timings */}
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-soft border border-slate-200/80">
                <Clock className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-brand-navy">
                    Outpatient Department Timings
                  </span>
                  <p className="text-sm text-brand-text font-medium mt-0.5">{hours}</p>
                </div>
              </div>

              {/* Direct Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-brand-soft border border-slate-200/80 hover:border-brand-teal transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-teal shrink-0" />
                  <div className="truncate">
                    <span className="block text-[10px] uppercase font-bold text-slate-400">Call OPD</span>
                    <span className="text-xs font-bold text-brand-navy">{phone}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-brand-soft border border-slate-200/80 hover:border-brand-teal transition-colors"
                >
                  <Mail className="w-4 h-4 text-brand-teal shrink-0" />
                  <div className="truncate">
                    <span className="block text-[10px] uppercase font-bold text-slate-400">Email Desk</span>
                    <span className="text-xs font-bold text-brand-navy truncate block">{email}</span>
                  </div>
                </a>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-subtle transition-all w-full sm:w-auto"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white shrink-0" aria-hidden="true">
                  <path d="M12.031 2C6.505 2 2.016 6.489 2.016 12.015c0 1.968.567 3.818 1.574 5.39L2 22l4.757-1.537c1.517.892 3.284 1.385 5.274 1.385 5.526 0 10.015-4.49 10.015-10.016S17.557 2 12.031 2zm0 18.25c-1.745 0-3.37-.5-4.75-1.39l-.34-.22-2.82.91.93-2.75-.24-.37c-.98-1.5-1.52-3.26-1.52-5.11 0-4.55 3.7-8.25 8.25-8.25s8.25 3.7 8.25 8.25c0 4.56-3.71 8.26-8.25 8.26zm4.52-6.17c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.57.13-.17.25-.66.81-.81.98-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.26-1.49-1.4-1.74-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43h-.48c-.17 0-.44.06-.67.32-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.3z" />
                </svg>
                <span>WhatsApp Coordination</span>
              </a>

              <a
                href={activeLocation.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-brand-teal text-brand-navy px-4 py-3 rounded-xl text-sm font-semibold transition-all w-full sm:w-auto"
              >
                <Navigation className="w-4 h-4 text-brand-teal" />
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Map Frame Container */}
          <div className="lg:col-span-7">
            <div className="bg-brand-soft p-3 sm:p-4 rounded-3xl border border-slate-200/80 shadow-premium">
              <div className="w-full h-[280px] sm:h-[400px] lg:h-[480px] rounded-2xl overflow-hidden bg-slate-100 relative">
                <iframe
                  key={activeLocation.id}
                  title={`${activeLocation.name} Location Map`}
                  src={activeLocation.embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
