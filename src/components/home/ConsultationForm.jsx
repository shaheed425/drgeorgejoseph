import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Calendar, Clock, MapPin, Send, CheckCircle2, AlertCircle, Phone, User, Mail } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import { getClinicLocations } from '../../config/locations';

const enquirySchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  phone: z.string().min(10, 'Please enter a valid phone number (minimum 10 digits)'),
  email: z.string().email('Please enter a valid email address').optional().or(z.literal('')),
  preferredLocation: z.string().min(2, 'Please select a consultation location'),
  preferredDate: z.string().min(1, 'Please select your preferred date'),
  preferredTime: z.string().min(1, 'Please select your preferred time slot'),
  message: z.string().optional(),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: 'You must acknowledge the privacy consent to request a consultation',
  }),
});

export const ConsultationForm = ({ isModal = false, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);
  const [searchParams] = useSearchParams();
  const { success, error } = useToast();

  const { data: settings } = useQuery({
    queryKey: ['publicSettings'],
    queryFn: async () => {
      const res = await api.get('/public/settings');
      return res.data.settings || {};
    },
    staleTime: 5 * 60 * 1000,
  });

  const clinicLocations = getClinicLocations(settings);
  const locationParam = searchParams.get('location');
  const matchedLocation = clinicLocations.find((loc) => loc.id === locationParam);
  const defaultLocationName = matchedLocation ? matchedLocation.name : clinicLocations[0].name;

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      preferredLocation: defaultLocationName,
      preferredDate: '',
      preferredTime: 'Morning (09:00 AM - 01:00 PM)',
      message: '',
      privacyConsent: false,
    },
  });

  useEffect(() => {
    if (matchedLocation) {
      setValue('preferredLocation', matchedLocation.name);
    }
  }, [matchedLocation, setValue]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const res = await api.post('/public/enquiries', data);
      if (res.data.success) {
        success('Consultation request submitted! Our clinical coordinator will contact you.');
        setSubmittedEnquiry({
          name: data.fullName,
          phone: data.phone,
          date: data.preferredDate,
          time: data.preferredTime,
          location: data.preferredLocation,
          id: res.data.enquiryId,
        });
        reset();
      }
    } catch (err) {
      error(err.response?.data?.message || 'Failed to submit enquiry. Please call the clinic directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id={isModal ? 'modal-consultation-form' : 'consultation'}
      className={isModal ? '' : 'scroll-mt-24'}
    >
      <div
        className={`bg-white rounded-3xl ${
          isModal
            ? 'p-5 sm:p-8'
            : 'p-5 sm:p-10 shadow-premium border border-slate-200/90'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 pb-6 border-b border-slate-100">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-xs font-bold uppercase tracking-wider mb-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>Consultation Request Portal</span>
            </div>
            <h3
              id="consultation-modal-title"
              className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight"
            >
              Schedule an Orthopaedic Evaluation
            </h3>
            <p className="text-xs sm:text-sm text-brand-muted mt-2 leading-relaxed">
              Consult with <strong>Dr. George Joseph</strong> (Consultant Orthopaedic Surgeon & Specialist in Sports Injuries, Joint Replacement). Please fill in your contact and timing preferences. Our clinic desk will review the slot and call you to confirm.
            </p>
          </div>

          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-brand-soft border border-slate-200/80 shrink-0">
            <img
              src="/doctor-portrait.webp"
              alt="Dr. George Joseph"
              loading="lazy"
              decoding="async"
              className="w-14 h-14 rounded-xl object-cover object-top shadow-sm ring-1 ring-slate-200"
            />
            <div className="text-xs">
              <span className="font-bold text-brand-navy block">Dr. George Joseph</span>
              <span className="text-[11px] text-brand-teal font-semibold block">MS Ortho • ISAKOS Fellow</span>
              <span className="text-[10px] text-slate-500">KMC Reg: 118857</span>
            </div>
          </div>
        </div>

        {submittedEnquiry ? (
          <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-heading font-bold text-emerald-900 mb-2">
              Enquiry Received Successfully
            </h4>
            <p className="text-sm text-emerald-800 max-w-md mx-auto leading-relaxed mb-6">
              Thank you, <strong>{submittedEnquiry.name}</strong>. Your consultation request for{' '}
              <strong>{submittedEnquiry.date} ({submittedEnquiry.time})</strong> at{' '}
              <strong>{submittedEnquiry.location}</strong> has been logged under Reference ID: <code className="bg-emerald-200/60 px-2 py-0.5 rounded text-xs">{submittedEnquiry.id}</code>.
            </p>
            <div className="inline-block p-4 rounded-xl bg-white border border-emerald-200 text-xs text-slate-600 text-left max-w-md mx-auto mb-6">
              <span className="font-semibold text-brand-navy block mb-1">What happens next:</span>
              Our OPD nursing coordinator will call or WhatsApp you at <strong>{submittedEnquiry.phone}</strong> to confirm your exact reporting time and documents to carry (previous MRI/X-ray films).
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {isModal && onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-brand-navy hover:bg-brand-navy-dark text-white text-xs font-semibold shadow-card transition-all cursor-pointer"
                >
                  Close Window
                </button>
              )}
              <button
                type="button"
                onClick={() => setSubmittedEnquiry(null)}
                className="text-xs font-bold text-brand-navy underline hover:text-brand-teal cursor-pointer"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
                  Patient Full Name *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    {...register('fullName')}
                    placeholder="e.g. Ramesh Nair"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-teal/20 transition-all ${
                      errors.fullName ? 'border-red-400 bg-red-50/20' : 'border-slate-200 bg-brand-soft/50'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.fullName.message}</span>
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
                  Mobile Phone Number *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    {...register('phone')}
                    placeholder="+91 98470 00000"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-teal/20 transition-all ${
                      errors.phone ? 'border-red-400 bg-red-50/20' : 'border-slate-200 bg-brand-soft/50'
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.phone.message}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Email (Optional) */}
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
                  Email Address <span className="text-slate-400 lowercase font-normal">(optional)</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    {...register('email')}
                    placeholder="patient@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-teal/20 transition-all"
                  />
                </div>
              </div>

              {/* Preferred Location */}
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
                  Consultation Location *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <select
                    {...register('preferredLocation')}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-teal/20 transition-all appearance-none"
                  >
                    {clinicLocations.map((loc) => (
                      <option key={loc.id} value={loc.name}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Preferred Date */}
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
                  Preferred Date *
                </label>
                <div className="relative">
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    {...register('preferredDate')}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-teal/20 transition-all ${
                      errors.preferredDate ? 'border-red-400 bg-red-50/20' : 'border-slate-200 bg-brand-soft/50'
                    }`}
                  />
                </div>
                {errors.preferredDate && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.preferredDate.message}</span>
                  </p>
                )}
              </div>

              {/* Preferred Time */}
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
                  Preferred Time Slot *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <select
                    {...register('preferredTime')}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-teal/20 transition-all appearance-none"
                  >
                    <option value="Morning (09:00 AM - 01:00 PM)">
                      Morning OPD (09:00 AM – 01:00 PM)
                    </option>
                    <option value="Afternoon (01:30 PM - 04:00 PM)">
                      Afternoon OPD (01:30 PM – 04:00 PM)
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* Short Message / Notes */}
            <div>
              <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
                Brief Symptom Note or Clinical Concern <span className="text-slate-400 lowercase font-normal">(optional)</span>
              </label>
              <textarea
                rows={3}
                {...register('message')}
                placeholder="e.g. Knee pain after football, need evaluation for ACL tear or second opinion."
                className="w-full p-4 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-teal/20 transition-all"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Please do not submit detailed medical histories or confidential documents here. Carry imaging on consultation day.
              </p>
            </div>

            {/* Privacy & Medical Consent */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('privacyConsent')}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-teal focus:ring-brand-teal"
                />
                <span className="text-xs text-slate-600 leading-relaxed">
                  I understand this is a consultation scheduling request, not an emergency service or immediate doctor-patient contract. I agree to receive a confirmation phone call or WhatsApp message regarding this request. *
                </span>
              </label>
              {errors.privacyConsent && (
                <p className="text-xs text-red-500 mt-2 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.privacyConsent.message}</span>
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white py-4 rounded-xl font-heading font-semibold shadow-card hover:shadow-premium transition-all disabled:opacity-70 text-base"
            >
              {isSubmitting ? (
                <span>Submitting Request...</span>
              ) : (
                <>
                  <Send className="w-4 h-4 text-brand-teal" />
                  <span>Submit Consultation Request</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ConsultationForm;

