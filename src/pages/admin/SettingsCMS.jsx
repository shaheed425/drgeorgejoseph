import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { Settings, Save, Globe, Phone, MapPin, ShieldAlert, KeyRound, Eye, EyeOff } from 'lucide-react';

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
              Clinic Consultation Hours
            </label>
            <input
              type="text"
              value={formData.clinicHours}
              onChange={(e) => setFormData({ ...formData, clinicHours: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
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

