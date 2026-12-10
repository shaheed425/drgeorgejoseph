import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import { optimizeImageForUpload } from '../../utils/imageOptimizer';
import {
  Activity,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  X,
  HelpCircle,
  Save,
  Eye,
  EyeOff,
  Upload,
  Image as ImageIcon,
  Loader2,
  Cloud,
} from 'lucide-react';

export const ServicesCMS = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'Arthroscopy',
    shortDescription: '',
    overview: '',
    conditionsTreated: [],
    conditionsWriteUp: '',
    treatmentApproaches: [],
    patientGuide: '',
    faqs: [],
    icon: 'Activity',
    imageUrl: '',
    order: 0,
    isActive: true,
  });

  const normalizeCondition = (item) => {
    if (typeof item === 'string') {
      return { name: item, description: '', imageUrl: '' };
    }
    if (item && typeof item === 'object') {
      return {
        name: item.name || item.title || '',
        description: item.description || item.writeUp || '',
        imageUrl: item.imageUrl || item.image || '',
      };
    }
    return { name: '', description: '', imageUrl: '' };
  };

  const [newConditionName, setNewConditionName] = useState('');
  const [newConditionDesc, setNewConditionDesc] = useState('');
  const [newConditionImage, setNewConditionImage] = useState('');
  const [uploadingConditionKey, setUploadingConditionKey] = useState(null);
  const [newApproach, setNewApproach] = useState('');
  const [faqQ, setFaqQ] = useState('');
  const [faqA, setFaqA] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['adminServices'],
    queryFn: async () => {
      const res = await api.get('/admin/services');
      return res.data.services;
    },
  });

  const services = data || [];

  const createMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await api.post('/admin/services', payload);
      return res.data;
    },
    onSuccess: () => {
      success('Service created successfully.');
      queryClient.invalidateQueries({ queryKey: ['adminServices'] });
      queryClient.invalidateQueries({ queryKey: ['publicServices'] });
      queryClient.invalidateQueries({ queryKey: ['serviceDetail'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
      resetForm();
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to create service.'),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, payload }) => {
      const res = await api.put(`/admin/services/${id}`, payload);
      return res.data;
    },
    onSuccess: () => {
      success('Service updated successfully.');
      queryClient.invalidateQueries({ queryKey: ['adminServices'] });
      queryClient.invalidateQueries({ queryKey: ['publicServices'] });
      queryClient.invalidateQueries({ queryKey: ['serviceDetail'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
      resetForm();
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to update service.'),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(`/admin/services/${id}`);
      return res.data;
    },
    onSuccess: () => {
      success('Service removed.');
      queryClient.invalidateQueries({ queryKey: ['adminServices'] });
      queryClient.invalidateQueries({ queryKey: ['publicServices'] });
      queryClient.invalidateQueries({ queryKey: ['serviceDetail'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to delete service.'),
  });

  const resetForm = () => {
    setIsEditing(false);
    setSelectedService(null);
    setUploading(false);
    setNewConditionName('');
    setNewConditionDesc('');
    setNewConditionImage('');
    setUploadingConditionKey(null);
    setFormData({
      title: '',
      category: 'Arthroscopy',
      shortDescription: '',
      overview: '',
      conditionsTreated: [],
      conditionsWriteUp: '',
      treatmentApproaches: [],
      patientGuide: '',
      faqs: [],
      icon: 'Activity',
      imageUrl: '',
      order: 0,
      isActive: true,
    });
  };

  const handleEdit = (service) => {
    setSelectedService(service);
    setIsEditing(true);
    setFormData({
      title: service.title || '',
      category: service.category || 'Arthroscopy',
      shortDescription: service.shortDescription || '',
      overview: service.overview || '',
      conditionsTreated: (service.conditionsTreated || []).map(normalizeCondition).filter((c) => c.name),
      conditionsWriteUp: service.conditionsWriteUp || '',
      treatmentApproaches: service.treatmentApproaches || [],
      patientGuide: service.patientGuide || '',
      faqs: service.faqs || [],
      icon: service.icon || 'Activity',
      imageUrl: service.imageUrl || '',
      order: service.order || 0,
      isActive: service.isActive !== undefined ? service.isActive : true,
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      error('Please select an image file (JPEG, PNG, WEBP).');
      return;
    }

    const previousUrl = formData.imageUrl;
    const localPreview = URL.createObjectURL(file);
    setFormData((prev) => ({ ...prev, imageUrl: localPreview }));
    setUploading(true);

    try {
      // Client-side WebP optimization & resize before Cloudinary upload
      const optimizedFile = await optimizeImageForUpload(file, 1600, 0.85);
      const uploadData = new FormData();
      uploadData.append('file', optimizedFile);
      uploadData.append('folder', 'stride/services');

      const res = await api.post('/admin/uploads', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const uploadedUrl = res.data?.url || res.data?.data?.url;
      if (uploadedUrl) {
        setFormData((prev) => ({ ...prev, imageUrl: uploadedUrl }));
        success('Service image optimized and uploaded to Cloudinary.');
      } else {
        throw new Error('Missing uploaded image URL');
      }
    } catch (err) {
      setFormData((prev) => ({ ...prev, imageUrl: previousUrl }));
      error(err.response?.data?.message || 'Failed to upload service image.');
    } finally {
      URL.revokeObjectURL(localPreview);
      setUploading(false);
    }
  };

  const handleConditionImageUpload = async (e, target) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      error('Please select an image file (JPEG, PNG, WEBP).');
      return;
    }

    setUploadingConditionKey(target);
    try {
      const optimizedFile = await optimizeImageForUpload(file, 1200, 0.85);
      const uploadData = new FormData();
      uploadData.append('file', optimizedFile);
      uploadData.append('folder', 'stride/services/conditions');

      const res = await api.post('/admin/uploads', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const uploadedUrl = res.data?.url || res.data?.data?.url;
      if (!uploadedUrl) {
        throw new Error('Missing uploaded image URL');
      }

      if (target === 'new') {
        setNewConditionImage(uploadedUrl);
      } else {
        setFormData((prev) => ({
          ...prev,
          conditionsTreated: prev.conditionsTreated.map((item, idx) =>
            idx === target ? { ...normalizeCondition(item), imageUrl: uploadedUrl } : item
          ),
        }));
      }
      success('Condition image uploaded.');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to upload condition image.');
    } finally {
      setUploadingConditionKey(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (uploading || uploadingConditionKey !== null) {
      error('Please wait for the image upload to finish.');
      return;
    }
    if (!formData.title || !formData.shortDescription || !formData.overview) {
      error('Title, short description, and overview are required.');
      return;
    }

    if (isEditing && selectedService) {
      updateMutation.mutate({ id: selectedService._id, payload: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const addFaq = () => {
    if (faqQ.trim() && faqA.trim()) {
      setFormData((prev) => ({
        ...prev,
        faqs: [...prev.faqs, { question: faqQ.trim(), answer: faqA.trim() }],
      }));
      setFaqQ('');
      setFaqA('');
    }
  };

  const removeFaq = (idx) => {
    setFormData((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== idx),
    }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
            Module 3: Services Management
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Create, update, order, and manage procedure guides, conditions, and FAQs.
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-subtle transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Service</span>
          </button>
        )}
      </div>

      {isEditing ? (
        /* Edit / Create Form */
        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-premium space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-heading font-bold text-brand-navy">
              {selectedService ? `Edit Service: ${selectedService.title}` : 'Create New Clinical Service'}
            </h2>
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-slate-500 hover:text-brand-navy flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              <span>Cancel</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Service Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Knee Arthroscopy"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Category
              </label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="e.g. Arthroscopy"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Short Description (Card Summary) *
            </label>
            <input
              type="text"
              value={formData.shortDescription}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
              placeholder="e.g. Minimally invasive keyhole procedures for ligament reconstruction and meniscus preservation."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Clinical Overview & Indications *
            </label>
            <textarea
              rows={4}
              value={formData.overview}
              onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
              className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
            />
          </div>

          {/* Service Card Image Upload (Auto-Optimized WebP -> Cloudinary) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-brand-soft border border-slate-200/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy">
                  Service Card Image (Auto-Optimized &amp; Cloudinary Hosted)
                </label>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Automatically resized and converted to crisp WebP before uploading to Cloudinary.
                </p>
              </div>
              {formData.imageUrl && (
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, imageUrl: '' }))}
                  className="text-xs font-semibold text-red-500 hover:text-red-700 flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove Image</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-4">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-200/70 border border-slate-200 flex items-center justify-center">
                  {formData.imageUrl || selectedService?.slug ? (
                    <img
                      src={formData.imageUrl || `/services/${selectedService.slug}.webp`}
                      alt={formData.title || 'Service preview'}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-slate-400 text-xs">
                      <ImageIcon className="w-6 h-6" />
                      <span>No image selected</span>
                    </div>
                  )}
                  {uploading && (
                    <div className="absolute inset-0 bg-brand-navy-dark/70 backdrop-blur-xs flex flex-col items-center justify-center text-white text-xs font-semibold gap-1.5">
                      <Loader2 className="w-5 h-5 animate-spin text-brand-teal-bright" />
                      <span>Optimizing &amp; Uploading...</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="sm:col-span-8 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white text-xs font-semibold cursor-pointer shadow-subtle transition-colors">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload & Optimize Image'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>

                  {formData.imageUrl?.includes('cloudinary.com') && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                      <Cloud className="w-3.5 h-3.5" />
                      <span>Cloudinary Connected</span>
                    </span>
                  )}
                </div>

                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="Or paste image URL (https://res.cloudinary.com/...)"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                />
              </div>
            </div>
          </div>

          {/* Conditions Treated (with optional section write-up & per-condition write-ups) */}
          <div className="pt-2 space-y-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy">
                Conditions Treated &amp; Write-up
              </label>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Write an overall summary for Conditions Treated and/or add individual conditions with optional short write-ups.
              </p>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Conditions Treated Write-up (Optional)
              </label>
              <textarea
                rows={4}
                value={formData.conditionsWriteUp}
                onChange={(e) => setFormData({ ...formData, conditionsWriteUp: e.target.value })}
                placeholder="Write a patient-friendly write-up explaining the conditions treated in this specialty..."
                className="w-full p-3 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
            </div>

            {formData.conditionsTreated.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                {formData.conditionsTreated.map((cond, i) => {
                  const normalized = normalizeCondition(cond);
                  return (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={normalized.name}
                          onChange={(e) => {
                            const updated = formData.conditionsTreated.map((item, idx) =>
                              idx === i
                                ? { ...normalizeCondition(item), name: e.target.value }
                                : item
                            );
                            setFormData({ ...formData, conditionsTreated: updated });
                          }}
                          placeholder="Condition name"
                          className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              conditionsTreated: formData.conditionsTreated.filter((_, idx) => idx !== i),
                            })
                          }
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors shrink-0"
                          title="Remove condition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={normalized.description}
                        onChange={(e) => {
                          const updated = formData.conditionsTreated.map((item, idx) =>
                            idx === i
                              ? { ...normalizeCondition(item), description: e.target.value }
                              : item
                          );
                          setFormData({ ...formData, conditionsTreated: updated });
                        }}
                        placeholder="Short write-up for this condition (optional)..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                      />
                      <div className="flex items-center gap-2 pt-0.5">
                        {normalized.imageUrl && (
                          <div className="relative w-11 h-11 rounded-lg overflow-hidden border border-slate-200 bg-white shrink-0">
                            <img
                              src={normalized.imageUrl}
                              alt={normalized.name || 'Condition'}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = formData.conditionsTreated.map((item, idx) =>
                                  idx === i ? { ...normalizeCondition(item), imageUrl: '' } : item
                                );
                                setFormData({ ...formData, conditionsTreated: updated });
                              }}
                              className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-slate-900/75 text-white flex items-center justify-center hover:bg-red-600"
                              title="Remove condition image"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        )}
                        <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-brand-teal/50 text-[11px] font-semibold text-brand-navy cursor-pointer transition-colors shrink-0">
                          {uploadingConditionKey === i ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-teal" />
                          ) : (
                            <Upload className="w-3.5 h-3.5 text-brand-teal" />
                          )}
                          <span>{normalized.imageUrl ? 'Change' : 'Image'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleConditionImageUpload(e, i)}
                            className="hidden"
                            disabled={uploadingConditionKey !== null}
                          />
                        </label>
                        <input
                          type="text"
                          value={normalized.imageUrl}
                          onChange={(e) => {
                            const updated = formData.conditionsTreated.map((item, idx) =>
                              idx === i ? { ...normalizeCondition(item), imageUrl: e.target.value } : item
                            );
                            setFormData({ ...formData, conditionsTreated: updated });
                          }}
                          placeholder="Or paste image URL (optional)..."
                          className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px] text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="p-4 rounded-xl bg-brand-soft border border-slate-200/80 space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newConditionName}
                  onChange={(e) => setNewConditionName(e.target.value)}
                  placeholder="Condition name (e.g. ACL tear)"
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newConditionName.trim()) {
                      setFormData({
                        ...formData,
                        conditionsTreated: [
                          ...formData.conditionsTreated,
                          {
                            name: newConditionName.trim(),
                            description: newConditionDesc.trim(),
                            imageUrl: newConditionImage.trim(),
                          },
                        ],
                      });
                      setNewConditionName('');
                      setNewConditionDesc('');
                      setNewConditionImage('');
                    }
                  }}
                  className="px-4 py-2 rounded-lg bg-brand-navy hover:bg-brand-navy-dark text-white text-xs font-bold transition-colors shrink-0"
                >
                  + Add Condition
                </button>
              </div>
              <textarea
                rows={2}
                value={newConditionDesc}
                onChange={(e) => setNewConditionDesc(e.target.value)}
                placeholder="Optional short write-up describing this condition and care..."
                className="w-full p-3 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
              <div className="flex flex-wrap items-center gap-2">
                {newConditionImage && (
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-slate-200 bg-white shrink-0">
                    <img
                      src={newConditionImage}
                      alt="New condition preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setNewConditionImage('')}
                      className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-slate-900/75 text-white flex items-center justify-center hover:bg-red-600"
                      title="Remove image"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </div>
                )}
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 hover:border-brand-teal/50 text-xs font-semibold text-brand-navy cursor-pointer transition-colors shrink-0">
                  {uploadingConditionKey === 'new' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-teal" />
                  ) : (
                    <ImageIcon className="w-3.5 h-3.5 text-brand-teal" />
                  )}
                  <span>{newConditionImage ? 'Change Condition Image' : 'Upload Condition Image (Optional)'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleConditionImageUpload(e, 'new')}
                    className="hidden"
                    disabled={uploadingConditionKey !== null}
                  />
                </label>
                <input
                  type="text"
                  value={newConditionImage}
                  onChange={(e) => setNewConditionImage(e.target.value)}
                  placeholder="Or paste image URL (optional)..."
                  className="flex-1 min-w-[180px] px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                />
              </div>
            </div>
          </div>

          {/* Treatment Approaches */}
          <div className="pt-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Treatment Approaches (List)
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newApproach}
                  onChange={(e) => setNewApproach(e.target.value)}
                  placeholder="e.g. Anatomic Single-Bundle Reconstruction"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newApproach.trim()) {
                      setFormData({
                        ...formData,
                        treatmentApproaches: [...formData.treatmentApproaches, newApproach.trim()],
                      });
                      setNewApproach('');
                    }
                  }}
                  className="px-3 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold"
                >
                  Add
                </button>
              </div>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {formData.treatmentApproaches.map((a, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 text-xs">
                    <span>{a}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          treatmentApproaches: formData.treatmentApproaches.filter((_, idx) => idx !== i),
                        })
                      }
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FAQs Manager */}
          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-3">
              Procedure Frequently Asked Questions
            </h4>
            <div className="space-y-3 mb-4">
              {formData.faqs.map((faq, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3 text-xs">
                  <div>
                    <span className="font-bold text-brand-navy block mb-0.5">Q: {faq.question}</span>
                    <span className="text-slate-600 leading-relaxed block">A: {faq.answer}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFaq(i)}
                    className="text-red-500 hover:text-red-700 p-1 shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-brand-soft border border-slate-200/80 space-y-2">
              <input
                type="text"
                value={faqQ}
                onChange={(e) => setFaqQ(e.target.value)}
                placeholder="Question (e.g. When can I return to sports?)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
              />
              <textarea
                rows={2}
                value={faqA}
                onChange={(e) => setFaqA(e.target.value)}
                placeholder="Medically reviewed clinical answer..."
                className="w-full p-3 rounded-lg border border-slate-200 text-xs bg-white"
              />
              <button
                type="button"
                onClick={addFaq}
                className="px-4 py-2 rounded-lg bg-brand-teal text-white text-xs font-bold hover:bg-brand-teal-dark"
              >
                + Add FAQ
              </button>
            </div>
          </div>

          {/* Controls: Active toggle & order */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="h-4 w-4 rounded text-brand-teal focus:ring-brand-teal"
              />
              <span className="text-xs font-bold text-brand-navy">Service is Publicly Active</span>
            </label>

            <button
              type="submit"
              disabled={uploading || createMutation.isPending || updateMutation.isPending}
              className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark disabled:opacity-60 text-white px-6 py-3 rounded-xl text-xs font-semibold shadow-card"
            >
              <Save className="w-4 h-4 text-brand-teal" />
              <span>{isEditing && selectedService ? 'Update Service' : 'Save New Service'}</span>
            </button>
          </div>
        </form>
      ) : (
        /* Services Table */
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-subtle overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-brand-soft border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-4 px-6">Service</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Conditions</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {services.map((service) => {
                  const thumbSrc = service.imageUrl || `/services/${service.slug}.webp`;
                  return (
                  <tr key={service._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3.5">
                        <div className="w-16 h-11 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                          <img
                            src={thumbSrc}
                            alt={service.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = '/services/other-orthopaedic-services.webp';
                            }}
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="font-bold text-brand-navy block truncate">
                            {service.title}
                          </span>
                          <span className="block text-[11px] font-normal text-slate-400">
                            /services/{service.slug}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-brand-teal font-semibold">
                      {service.category}
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      {service.conditionsTreated?.length || 0} conditions listed
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          service.isActive
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {service.isActive ? 'Active' : 'Draft / Inactive'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(service)}
                          className="p-2 rounded-lg text-brand-navy hover:bg-slate-100 transition-colors"
                          title="Edit Service"
                        >
                          <Edit className="w-4 h-4 text-brand-blue" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete service "${service.title}"?`)) {
                              deleteMutation.mutate(service._id);
                            }
                          }}
                          className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                          title="Delete Service"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesCMS;

