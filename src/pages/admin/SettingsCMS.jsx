import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { Settings, Save, Globe, Phone, MapPin, ShieldAlert, KeyRound, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { CLINIC_LOCATIONS } from '../../config/locations';

export const SettingsCMS = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();
  const { user, checkAuth } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ['adminSettings'],
    queryFn: async () => {
      const res = await api.get('/admin/settings');
      return res.data.settings;
    },
  });

  const [formData, setFormData] = useState({
    brandName: 'STRIDE',
    tagline: 'Guided care for every step forward.',
    contactEmail: '',
    contactPhone: '',
    whatsappNumber: '',
    whatsappPrefillMessage: '',
    clinicAddress: '',
    clinicLocationMapUrl: '',
    clinicEmbedMapUrl: '',
    clinicHours: '',
    clinicLocations: CLINIC_LOCATIONS,
    footerText: '',
    seoTitle: '',
    seoDescription: '',
    medicalDisclaimer: '',
    privacyPolicy: '',
  });

  useEffect(() => {
    if (data) {
      setFormData({
        brandName: data.brandName || 'STRIDE',
        tagline: data.tagline || 'Guided care for every step forward.',
        contactEmail: data.contactEmail || '',
        contactPhone: data.contactPhone || '',
        whatsappNumber: data.whatsappNumber || '',
        whatsappPrefillMessage: data.whatsappPrefillMessage || '',
        clinicAddress: data.clinicAddress || '',
        clinicLocationMapUrl: data.clinicLocationMapUrl || '',
        clinicEmbedMapUrl: data.clinicEmbedMapUrl || '',
        clinicHours: data.clinicHours || '',
        clinicLocations:
          Array.isArray(data.clinicLocations) && data.clinicLocations.length > 0
            ? data.clinicLocations
            : CLINIC_LOCATIONS,
        footerText: data.footerText || '',
        seoTitle: data.seoTitle || '',
        seoDescription: data.seoDescription || '',
        medicalDisclaimer: data.medicalDisclaimer || '',
        privacyPolicy: data.privacyPolicy || '',
      });
    }
  }, [data]);

  const updateMutation = useMutation({
    mutationFn: async (updated) => (await api.patch('/admin/settings', updated)).data,
    onSuccess: () => {
      success('Website settings updated.');
      queryClient.invalidateQueries({ queryKey: ['adminSettings'] });
      queryClient.invalidateQueries({ queryKey: ['publicSettings'] });
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to update settings.'),
  });

  const [credForm, setCredForm] = useState({
    currentPassword: '',
    newEmail: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  useEffect(() => {
    if (user?.email) {
      setCredForm((prev) => ({ ...prev, newEmail: user.email }));
    }
  }, [user?.email]);

  const credMutation = useMutation({
    mutationFn: async (payload) => (await api.patch('/admin/auth/update-credentials', payload)).data,
    onSuccess: async () => {
      success('Admin login credentials updated.');
      setCredForm((prev) => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      }));
      await checkAuth();
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to update login credentials.'),
  });

  const handleCredSubmit = (e) => {
    e.preventDefault();
    if (!credForm.currentPassword) {
      error('Please enter your current password.');
      return;
    }
    if (credForm.newPassword && credForm.newPassword !== credForm.confirmPassword) {
      error('New password and confirmation do not match.');
      return;
    }
    credMutation.mutate({
      currentPassword: credForm.currentPassword,
      newEmail: credForm.newEmail,
      newPassword: credForm.newPassword || undefined,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMutation.mutate(formData);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
          Contact & Footer Settings
        </h1>
        <p className="text-xs sm:text-sm text-brand-muted mt-1">
          Configure branding, clinic contacts, WhatsApp integration, Google Maps embeds, and SEO defaults.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Brand & Identity */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-subtle space-y-5">
          <h2 className="text-base font-heading font-bold text-brand-navy border-b border-slate-100 pb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-brand-teal" />
            <span>Brand Identity & Tagline</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Brand Name
              </label>
              <input
                type="text"
                value={formData.brandName}
                onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Brand Tagline
              </label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Contacts & WhatsApp */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-subtle space-y-5">
          <h2 className="text-base font-heading font-bold text-brand-navy border-b border-slate-100 pb-3 flex items-center gap-2">
            <Phone className="w-4 h-4 text-brand-teal" />
            <span>Contact, Clinic & WhatsApp Configuration</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Public Phone
              </label>
              <input
                type="text"
                value={formData.contactPhone}
                onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Public Email
              </label>
              <input
                type="email"
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                WhatsApp Phone Number
              </label>
              <input
                type="text"
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                placeholder="+919778771606"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              WhatsApp Prefilled Message
            </label>
            <input
              type="text"
              value={formData.whatsappPrefillMessage}
              onChange={(e) => setFormData({ ...formData, whatsappPrefillMessage: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
        </div>

        {/* Location & Google Maps */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-subtle space-y-5">
          <h2 className="text-base font-heading font-bold text-brand-navy border-b border-slate-100 pb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-brand-teal" />
            <span>Consultation Location & Google Maps</span>
          </h2>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Clinic Address
            </label>
            <input
              type="text"
              value={formData.clinicAddress}
              onChange={(e) => setFormData({ ...formData, clinicAddress: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Google Maps External Link (Directions)
              </label>
              <input
                type="text"
                value={formData.clinicLocationMapUrl}
                onChange={(e) => setFormData({ ...formData, clinicLocationMapUrl: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Google Maps Embed Iframe URL
              </label>
              <input
                type="text"
                value={formData.clinicEmbedMapUrl}
                onChange={(e) => setFormData({ ...formData, clinicEmbedMapUrl: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Default Clinic Consultation Hours
            </label>
            <input
              type="text"
              value={formData.clinicHours}
              onChange={(e) => setFormData({ ...formData, clinicHours: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          {/* Dynamic Multiple Consultation Locations */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-heading font-bold text-brand-navy">
                  Consultation Places, Timings &amp; Contact Numbers
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Add multiple hospital/clinic locations with individual timings, phone numbers, and Google Maps links.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    clinicLocations: [
                      ...(prev.clinicLocations || []),
                      {
                        id: `loc-${Date.now()}`,
                        name: '',
                        address: '',
                        timings: prev.clinicHours || 'Monday – Saturday: 09:00 AM – 04:00 PM',
                        contactPhone: prev.contactPhone || '+91 97787 71606',
                        mapUrl: '',
                        embedUrl: '',
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white text-xs font-bold transition-colors shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Place</span>
              </button>
            </div>

            <div className="space-y-4">
              {(formData.clinicLocations || []).map((loc, idx) => (
                <div
                  key={loc.id || idx}
                  className="p-4 sm:p-5 rounded-2xl bg-brand-soft/60 border border-slate-200/90 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-dark">
                      Location #{idx + 1}
                    </span>
                    {(formData.clinicLocations || []).length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            clinicLocations: prev.clinicLocations.filter((_, i) => i !== idx),
                          }))
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-brand-navy mb-1">
                        Hospital / Clinic Name *
                      </label>
                      <input
                        type="text"
                        value={loc.name || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFormData((prev) => ({
                            ...prev,
                            clinicLocations: prev.clinicLocations.map((item, i) =>
                              i === idx ? { ...item, name: val } : item
                            ),
                          }));
                        }}
                        placeholder="e.g. Father Muller Medical College, Mangalore"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-brand-navy mb-1">
                        Contact Number
                      </label>
                      <input
                        type="text"
                        value={loc.contactPhone || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFormData((prev) => ({
                            ...prev,
                            clinicLocations: prev.clinicLocations.map((item, i) =>
                              i === idx ? { ...item, contactPhone: val } : item
                            ),
                          }));
                        }}
                        placeholder="+91 97787 71606"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-brand-navy mb-1">
                        Full Address
                      </label>
                      <input
                        type="text"
                        value={loc.address || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFormData((prev) => ({
                            ...prev,
                            clinicLocations: prev.clinicLocations.map((item, i) =>
                              i === idx ? { ...item, address: val } : item
                            ),
                          }));
                        }}
                        placeholder="Full hospital / clinic address..."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-brand-navy mb-1">
                        OPD Timings
                      </label>
                      <input
                        type="text"
                        value={loc.timings || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFormData((prev) => ({
                            ...prev,
                            clinicLocations: prev.clinicLocations.map((item, i) =>
                              i === idx ? { ...item, timings: val } : item
                            ),
                          }));
                        }}
                        placeholder="e.g. Mon, Wed, Fri: 09:00 AM – 01:00 PM"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-brand-navy mb-1">
                        Google Maps Link (Directions)
                      </label>
                      <input
                        type="text"
                        value={loc.mapUrl || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFormData((prev) => ({
                            ...prev,
                            clinicLocations: prev.clinicLocations.map((item, i) =>
                              i === idx ? { ...item, mapUrl: val } : item
                            ),
                          }));
                        }}
                        placeholder="https://maps.app.goo.gl/..."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-brand-navy mb-1">
                        Google Maps Embed URL (Optional — auto-generated if blank)
                      </label>
                      <input
                        type="text"
                        value={loc.embedUrl || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFormData((prev) => ({
                            ...prev,
                            clinicLocations: prev.clinicLocations.map((item, i) =>
                              i === idx ? { ...item, embedUrl: val } : item
                            ),
                          }));
                        }}
                        placeholder="https://maps.google.com/maps?q=...&output=embed"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legal Disclaimers & Privacy */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-subtle space-y-5">
          <h2 className="text-base font-heading font-bold text-brand-navy border-b border-slate-100 pb-3 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-brand-teal" />
            <span>Healthcare Disclaimers & Privacy Policy</span>
          </h2>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Medical Disclaimer Text
            </label>
            <textarea
              rows={3}
              value={formData.medicalDisclaimer}
              onChange={(e) => setFormData({ ...formData, medicalDisclaimer: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Privacy Policy Statement
            </label>
            <textarea
              rows={3}
              value={formData.privacyPolicy}
              onChange={(e) => setFormData({ ...formData, privacyPolicy: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 text-xs"
            />
          </div>
        </div>

        {/* Save Changes Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-6 py-3.5 rounded-xl font-heading font-semibold shadow-card transition-all disabled:opacity-60 text-sm"
          >
            <Save className="w-4 h-4" />
            <span>{updateMutation.isPending ? 'Saving Settings...' : 'Save Settings Changes'}</span>
          </button>
        </div>
      </form>

      {/* Admin Login & Security Card */}
      <form onSubmit={handleCredSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-subtle space-y-5">
        <h2 className="text-base font-heading font-bold text-brand-navy border-b border-slate-100 pb-3 flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-brand-teal" />
          <span>Admin Login & Security</span>
        </h2>
        <p className="text-xs text-brand-muted">
          Update the administrator login email or password. Current password is required for verification.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Login Email
            </label>
            <input
              type="email"
              value={credForm.newEmail}
              onChange={(e) => setCredForm({ ...credForm, newEmail: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Current Password *
            </label>
            <div className="relative">
              <input
                type={showPasswords.current ? 'text' : 'password'}
                value={credForm.currentPassword}
                onChange={(e) => setCredForm({ ...credForm, currentPassword: e.target.value })}
                placeholder="Enter current password"
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm"
                required
              />
              <button
                type="button"
                onClick={() => setShowPasswords((p) => ({ ...p, current: !p.current }))}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-brand-navy transition-colors"
                aria-label={showPasswords.current ? 'Hide current password' : 'Show current password'}
              >
                {showPasswords.current ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              New Password (Optional, min 8 chars)
            </label>
            <div className="relative">
              <input
                type={showPasswords.new ? 'text' : 'password'}
                value={credForm.newPassword}
                onChange={(e) => setCredForm({ ...credForm, newPassword: e.target.value })}
                placeholder="Leave blank to keep current"
                minLength={8}
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPasswords((p) => ({ ...p, new: !p.new }))}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-brand-navy transition-colors"
                aria-label={showPasswords.new ? 'Hide new password' : 'Show new password'}
              >
                {showPasswords.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Confirm New Password
            </label>
            <div className="relative">
              <input
                type={showPasswords.confirm ? 'text' : 'password'}
                value={credForm.confirmPassword}
                onChange={(e) => setCredForm({ ...credForm, confirmPassword: e.target.value })}
                placeholder="Re-enter new password"
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPasswords((p) => ({ ...p, confirm: !p.confirm }))}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-brand-navy transition-colors"
                aria-label={showPasswords.confirm ? 'Hide confirm password' : 'Show confirm password'}
              >
                {showPasswords.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={credMutation.isPending}
            className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white px-5 py-3 rounded-xl font-heading font-semibold shadow-subtle transition-all disabled:opacity-60 text-xs sm:text-sm"
          >
            <KeyRound className="w-4 h-4 text-[#2DD4BF]" />
            <span>{credMutation.isPending ? 'Updating...' : 'Update Login Credentials'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SettingsCMS;

