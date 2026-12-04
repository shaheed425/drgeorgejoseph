import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import ConsultationForm from '../../components/home/ConsultationForm';
import LocationMap from '../../components/home/LocationMap';
import { Phone, ShieldCheck, AlertCircle } from 'lucide-react';

export const Contact = () => {
  const { data: settingsData } = useQuery({
    queryKey: ['publicSettings'],
    queryFn: async () => {
      const res = await api.get('/public/settings');
      return res.data.settings;
    },
  });

  const settings = settingsData || {};

  return (
    <div className="pt-24 pb-20 bg-white">
      <SEO
        title="Consultation & Clinic Location | Dr. George Joseph"
        description="Schedule an orthopaedic consultation with Dr. George Joseph at MOSC Medical College Hospital, Kolenchery, Kochi. Timings, WhatsApp, and Google Maps."
      />

      {/* Header Banner */}
      <section className="bg-brand-soft py-10 sm:py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-xs font-bold uppercase tracking-wider mb-3">
              <Phone className="w-3.5 h-3.5" />
              <span>Contact & Appointments</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-brand-navy tracking-tight">
              Consultation & Appointments
            </h1>
            <p className="text-sm sm:text-lg text-brand-muted mt-2 sm:mt-3 leading-relaxed">
              Connect with our clinical coordination desk for OPD appointment scheduling, surgery consultations, and second opinions on arthroscopy or joint preservation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Consultation Form Section */}
      <section className="py-10 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationForm />
        </div>
      </section>

      {/* Location, Google Map & Timings */}
      <LocationMap settings={settings} />

      {/* Emergency & Privacy Notice */}
      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 leading-relaxed">
                <strong className="block text-brand-navy font-bold mb-1">Emergency Trauma Notice</strong>
                In situations involving acute open fractures, severe vascular compromise, or acute polytrauma accidents, please proceed immediately to the 24/7 Emergency Medicine & Trauma Department at MOSC Medical College Hospital.
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 leading-relaxed">
                <strong className="block text-brand-navy font-bold mb-1">Confidential Medical Coordination</strong>
                All contact numbers and clinical notes provided through this portal are treated under strict healthcare confidentiality and used solely by our department staff to facilitate your consultation visit.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

