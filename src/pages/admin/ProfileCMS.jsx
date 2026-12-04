import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import { optimizeImageForUpload } from '../../utils/imageOptimizer';
import { User, Save, Upload, ShieldCheck, Plus, Trash2 } from 'lucide-react';
import TimelineCMS from './TimelineCMS';

export const ProfileCMS = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();
  const [activeTab, setActiveTab] = useState('profile');

  const { data, isLoading } = useQuery({
    queryKey: ['adminProfile'],
    queryFn: async () => {
      const res = await api.get('/admin/profile');
      return res.data.profile;
    },
  });

  const [formData, setFormData] = useState({
    name: '',
    title: '',
    registrationNumber: '',
    currentRole: '',
    shortBio: '',
    fullBio: '',
    philosophy: '',
    email: '',
    phone: '',
    consultationLocation: '',
    photoUrl: '',
    cvUrl: '',
    qualifications: [],
    socialLinks: { linkedin: '', researchGate: '', scholar: '', twitter: '' },
  });

  const [newQualification, setNewQualification] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  useEffect(() => {
    if (data) {
      setFormData({
        name: data.name || '',
        title: data.title || '',
        registrationNumber: data.registrationNumber || '',
        currentRole: data.currentRole || '',
        shortBio: data.shortBio || '',
        fullBio: data.fullBio || '',
        philosophy: data.philosophy || '',
        email: data.email || '',
        phone: data.phone || '',
        consultationLocation: data.consultationLocation || '',
        photoUrl: data.photoUrl || '',
        cvUrl: data.cvUrl || '',
        qualifications: data.qualifications || [],
        socialLinks: data.socialLinks || { linkedin: '', researchGate: '', scholar: '', twitter: '' },
      });
    }
  }, [data]);

  const updateMutation = useMutation({
    mutationFn: async (updated) => {
      const res = await api.patch('/admin/profile', updated);
      return res.data;
    },
    onSuccess: () => {
      success('Doctor profile updated successfully.');
      queryClient.invalidateQueries({ queryKey: ['adminProfile'] });
      queryClient.invalidateQueries({ queryKey: ['publicProfile'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
    },
    onError: (err) => {
      error(err.response?.data?.message || 'Failed to update profile.');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMutation.mutate(formData);
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1. Instant zero-lag local preview
    const localPreview = URL.createObjectURL(file);
    setFormData((prev) => ({ ...prev, photoUrl: localPreview }));
    setUploadingPhoto(true);

    try {
      // 2. High-speed client-side optimization (< 30ms)
      const optimizedFile = await optimizeImageForUpload(file);

      const uploadFormData = new FormData();
      uploadFormData.append('file', optimizedFile);
      uploadFormData.append('folder', 'stride/doctor');

      const res = await api.post('/admin/uploads', uploadFormData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (res.data?.success && res.data?.url) {
        setFormData((prev) => ({ ...prev, photoUrl: res.data.url }));
        success('Doctor photograph uploaded.');
      }
    } catch (err) {
      error(err.response?.data?.message || 'Photo upload failed.');
    } finally {
      setUploadingPhoto(false);
      if (e.target) e.target.value = '';
    }
  };

  const addQualification = () => {
    if (newQualification.trim()) {
      setFormData((prev) => ({
        ...prev,
        qualifications: [...prev.qualifications, newQualification.trim()],
      }));
      setNewQualification('');
    }
  };

  const removeQualification = (index) => {
    setFormData((prev) => ({
      ...prev,
      qualifications: prev.qualifications.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
            Doctor Profile & Timeline
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Manage Dr. George Joseph’s biography, qualifications, hospital appointments, and education.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-200/80 p-1.5 rounded-2xl w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'profile'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'text-slate-600 hover:text-brand-navy'
            }`}
          >
            Profile Details
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('timeline')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'timeline'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'text-slate-600 hover:text-brand-navy'
            }`}
          >
            Experience & Education
          </button>
        </div>
      </div>

      {activeTab === 'timeline' ? (
        <TimelineCMS embedded />
      ) : (
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Identification */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-subtle space-y-6">
          <h2 className="text-base font-heading font-bold text-brand-navy border-b border-slate-100 pb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-brand-teal" />
            <span>Doctor Identity & Credentials</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Full Professional Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm focus:ring-2 focus:ring-brand-teal/20 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Specialty Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm focus:ring-2 focus:ring-brand-teal/20 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Medical Registration Number
              </label>
              <input
                type="text"
                value={formData.registrationNumber}
                onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm focus:ring-2 focus:ring-brand-teal/20 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Current Role & Institution
              </label>
              <input
                type="text"
                value={formData.currentRole}
                onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm focus:ring-2 focus:ring-brand-teal/20 focus:outline-none"
              />
            </div>
          </div>

          {/* Photo Upload & Preview */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-2xl bg-brand-soft border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
              {formData.photoUrl && formData.photoUrl !== '/placeholder-doctor.jpg' ? (
                <img src={formData.photoUrl} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <User className="w-10 h-10 text-slate-400" />
              )}
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">
                Doctor Portrait Photograph
              </label>
              <p className="text-xs text-slate-500 mb-3">
                Upload official medical portrait (JPEG, PNG, WEBP max 10MB).
              </p>
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-soft hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-brand-navy cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5 text-brand-teal" />
                <span>{uploadingPhoto ? 'Uploading...' : 'Choose File to Upload'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  disabled={uploadingPhoto}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Qualifications Management */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-subtle space-y-4">
          <h2 className="text-base font-heading font-bold text-brand-navy border-b border-slate-100 pb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-brand-teal" />
            <span>Verified Qualifications & Fellowships</span>
          </h2>

          <div className="space-y-2">
            {formData.qualifications.map((q, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-brand-soft border border-slate-200 text-xs sm:text-sm">
                <span className="font-medium text-brand-text">{q}</span>
                <button
                  type="button"
                  onClick={() => removeQualification(idx)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <input
              type="text"
              value={newQualification}
              onChange={(e) => setNewQualification(e.target.value)}
              placeholder="e.g. Fellowship in Arthroscopy and Sports Surgery (ISAKOS)"
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-brand-soft/50 text-xs sm:text-sm focus:ring-2 focus:ring-brand-teal/20 focus:outline-none"
            />
            <button
              type="button"
              onClick={addQualification}
              className="px-4 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-semibold hover:bg-brand-navy-dark flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 text-brand-teal" />
              <span>Add</span>
            </button>
          </div>
        </div>

        {/* Biographies & Philosophy */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-subtle space-y-5">
          <h2 className="text-base font-heading font-bold text-brand-navy border-b border-slate-100 pb-3">
            Biography & Treatment Philosophy
          </h2>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Short Biography (Hero & Highlights Summary)
            </label>
            <textarea
              rows={2}
              value={formData.shortBio}
              onChange={(e) => setFormData({ ...formData, shortBio: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm focus:ring-2 focus:ring-brand-teal/20 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Full Biography (About Page)
            </label>
            <textarea
              rows={4}
              value={formData.fullBio}
              onChange={(e) => setFormData({ ...formData, fullBio: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm focus:ring-2 focus:ring-brand-teal/20 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Clinical Philosophy Quote
            </label>
            <textarea
              rows={2}
              value={formData.philosophy}
              onChange={(e) => setFormData({ ...formData, philosophy: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 bg-brand-soft/50 text-sm focus:ring-2 focus:ring-brand-teal/20 focus:outline-none"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-6 py-3.5 rounded-xl font-heading font-semibold shadow-card transition-all disabled:opacity-60 text-sm"
          >
            <Save className="w-4 h-4" />
            <span>{updateMutation.isPending ? 'Saving Profile...' : 'Save Profile Changes'}</span>
          </button>
        </div>
      </form>
      )}
    </div>
  );
};

export default ProfileCMS;

