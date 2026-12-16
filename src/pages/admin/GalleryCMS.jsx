import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import { optimizeImageForUpload } from '../../utils/imageOptimizer';
import { Image as ImageIcon, Plus, Trash2, Edit, Save, Upload, X, CheckCircle2, Eye, ExternalLink } from 'lucide-react';

export const GalleryCMS = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [previewItem, setPreviewItem] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Conferences',
    imageUrl: '',
    altText: '',
    caption: '',
    year: '2026',
    order: 0,
    isVisible: true,
  });

  const { data, isLoading } = useQuery({
    queryKey: ['adminGallery'],
    queryFn: async () => {
      const res = await api.get('/admin/gallery');
      return res.data.items;
    },
  });

  const items = data || [];

  const createMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await api.post('/admin/gallery', payload);
      return res.data;
    },
    onSuccess: () => {
      success('Gallery item added.');
      queryClient.invalidateQueries({ queryKey: ['adminGallery'] });
      queryClient.invalidateQueries({ queryKey: ['publicGallery'] });
      resetForm();
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to add gallery item.'),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, payload }) => {
      const res = await api.put(`/admin/gallery/${id}`, payload);
      return res.data;
    },
    onSuccess: () => {
      success('Gallery item updated.');
      queryClient.invalidateQueries({ queryKey: ['adminGallery'] });
      queryClient.invalidateQueries({ queryKey: ['publicGallery'] });
      resetForm();
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to update gallery item.'),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(`/admin/gallery/${id}`);
      return res.data;
    },
    onSuccess: () => {
      success('Gallery item removed.');
      queryClient.invalidateQueries({ queryKey: ['adminGallery'] });
      queryClient.invalidateQueries({ queryKey: ['publicGallery'] });
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to delete item.'),
  });

  const resetForm = () => {
    setIsEditing(false);
    setSelectedItem(null);
    setFormData({
      title: '',
      category: 'Conferences',
      imageUrl: '',
      altText: '',
      caption: '',
      year: '2026',
      order: 0,
      isVisible: true,
    });
  };

  const handleEdit = (item) => {
    setSelectedItem(item);
    setIsEditing(true);
    setFormData({
      title: item.title || '',
      category: item.category || 'Conferences',
      imageUrl: item.imageUrl || '',
      altText: item.altText || '',
      caption: item.caption || '',
      year: item.year || '2026',
      order: item.order || 0,
      isVisible: item.isVisible !== undefined ? item.isVisible : true,
    });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      error('Please select an image file (JPEG, PNG, WEBP).');
      return;
    }

    // 1. Instant optimistic preview with zero lag
    const localPreview = URL.createObjectURL(file);
    const defaultTitle = file.name.replace(/\.[^/.]+$/, '');
    setFormData((prev) => ({
      ...prev,
      imageUrl: localPreview,
      title: prev.title || defaultTitle,
      altText: prev.altText || defaultTitle,
    }));
    setUploading(true);

    try {
      // 2. High-speed client-side optimization (< 30ms)
      const optimizedFile = await optimizeImageForUpload(file);

      const uploadData = new FormData();
      uploadData.append('file', optimizedFile);
      uploadData.append('folder', 'stride/gallery');

      const res = await api.post('/admin/uploads', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const uploadedUrl = res.data?.url || res.data?.data?.url;
      if (uploadedUrl) {
        URL.revokeObjectURL(localPreview);
        setFormData((prev) => ({
          ...prev,
          imageUrl: uploadedUrl,
        }));
        success('Image uploaded successfully.');
      } else {
        error('Upload succeeded but no image URL was returned.');
      }
    } catch (err) {
      error(err.response?.data?.message || 'Upload failed. Please check file type and size.');
    } finally {
      setUploading(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      error('Title is required.');
      return;
    }

    const payload = {
      ...formData,
      altText: formData.altText.trim() || formData.title.trim(),
    };

    if (isEditing && selectedItem) {
      updateMutation.mutate({ id: selectedItem._id, payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
            Module 6: Gallery & Media Management
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Manage photographic records of conferences, surgical workshops, awards, and clinical academic events.
          </p>
        </div>
        {!isEditing && (
          <div className="flex items-center gap-2.5">
            <a
              href="/gallery"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-brand-teal text-brand-navy px-3.5 py-2.5 rounded-xl text-xs font-semibold shadow-subtle transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5 text-brand-teal" />
              <span>View Public Gallery</span>
            </a>
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-subtle transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Gallery Item</span>
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-premium space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-heading font-bold text-brand-navy">
              {selectedItem ? 'Edit Gallery Photo' : 'Upload New Gallery Media'}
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
                Item Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. SESKON 2026 Gold Medal Ceremony"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="Conferences">Conferences</option>
                <option value="Workshops">Workshops</option>
                <option value="Awards">Awards</option>
                <option value="Academic">Academic</option>
                <option value="Clinical">Clinical</option>
              </select>
            </div>
          </div>

          {/* Media Upload & URL */}
          <div className="p-4 rounded-2xl bg-brand-soft border border-slate-200/80 space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy">
              Image File or Remote Media URL (Optional)
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-xs font-bold text-brand-navy cursor-pointer hover:bg-slate-50 shrink-0">
                <Upload className="w-4 h-4 text-brand-teal" />
                <span>{uploading ? 'Uploading to Cloudinary...' : 'Upload Image File'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
              <input
                type="text"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="Or paste image URL (e.g. /gallery-event.jpg or Cloudinary URL)"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
              />
            </div>

            {/* Live Card Preview in Form (visible immediately before saving) */}
            {formData.imageUrl && (
              <div className="mt-3 max-w-xs rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                <div className="aspect-[16/10] bg-slate-900 relative overflow-hidden">
                  <img
                    src={formData.imageUrl}
                    alt={formData.altText || formData.title || 'Preview'}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-brand-teal-light border border-white/20">
                      {formData.category}
                    </span>
                    {formData.year && (
                      <span className="text-[10px] font-bold text-white bg-black/60 px-1.5 py-0.5 rounded-md backdrop-blur-md">
                        {formData.year}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, imageUrl: '' })}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 hover:bg-red-600 text-white transition-colors"
                    title="Remove photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="p-3 space-y-1">
                  {uploading ? (
                    <span className="text-[11px] font-bold text-brand-teal flex items-center gap-1.5 animate-pulse">
                      <div className="w-3 h-3 border-2 border-brand-teal border-t-transparent rounded-full animate-spin shrink-0" />
                      <span>Optimizing &amp; Syncing to Cloudinary...</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Photo Attached &amp; Ready</span>
                    </span>
                  )}
                  <p className="text-xs font-bold text-brand-navy truncate">
                    {formData.title || 'Untitled Photo'}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Descriptive Alt Text (Optional — defaults to Title)
              </label>
              <input
                type="text"
                value={formData.altText}
                onChange={(e) => setFormData({ ...formData, altText: e.target.value })}
                placeholder="e.g. Dr. George Joseph receiving award at SESKON"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Event Year
              </label>
              <input
                type="text"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                placeholder="2026"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Caption (Displayed in Lightbox)
            </label>
            <textarea
              rows={2}
              value={formData.caption}
              onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
              placeholder="e.g. Presenting the gold-medal winning surgical technique at the annual SESKON conference in Kochi."
              className="w-full p-3 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isVisible}
                onChange={(e) => setFormData({ ...formData, isVisible: e.target.checked })}
                className="h-4 w-4 rounded text-brand-teal focus:ring-brand-teal"
              />
              <span className="text-xs font-bold text-brand-navy">Visible in Public Gallery</span>
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white px-6 py-3 rounded-xl text-xs font-semibold shadow-card"
            >
              <Save className="w-4 h-4 text-brand-teal" />
              <span>{isEditing && selectedItem ? 'Update Photo' : 'Save Gallery Photo'}</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-subtle p-5 flex flex-col justify-between"
            >
              <div>
                {/* Photo Preview Thumbnail (clickable to view full size) */}
                <div
                  onClick={() => item.imageUrl && setPreviewItem(item)}
                  className={`aspect-[16/10] bg-slate-900 rounded-xl overflow-hidden relative mb-4 group border border-slate-200 shadow-sm ${
                    item.imageUrl ? 'cursor-pointer' : ''
                  }`}
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.altText || item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : null}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-brand-teal-light border border-white/20">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-bold text-white bg-black/60 px-1.5 py-0.5 rounded-md backdrop-blur-md">
                      {item.year}
                    </span>
                  </div>
                </div>

                <h4 className="text-sm font-heading font-bold text-brand-navy mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs text-brand-muted line-clamp-2">{item.caption}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-mono truncate max-w-[120px]" title={item.imageUrl}>
                  {item.imageUrl}
                </span>
                <div className="flex items-center gap-1">
                  {item.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="p-1.5 rounded-lg text-brand-teal hover:bg-brand-teal-light"
                      title="View full image"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => handleEdit(item)}
                    className="p-1.5 rounded-lg text-brand-blue hover:bg-slate-100"
                    title="Edit"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm('Delete this gallery photo?')) {
                        deleteMutation.mutate(item._id);
                      }
                    }}
                    className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full-Size Image View Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-brand-navy-dark rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors"
              aria-label="Close image preview"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[72vh]">
              <img
                src={previewItem.imageUrl}
                alt={previewItem.altText || previewItem.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10">
              <div>
                <h4 className="text-sm sm:text-base font-heading font-bold">{previewItem.title}</h4>
                {previewItem.caption && (
                  <p className="text-xs text-slate-300 mt-0.5">{previewItem.caption}</p>
                )}
              </div>
              {previewItem.category && (
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-teal/20 text-brand-teal-light border border-brand-teal/30 self-start sm:self-center shrink-0">
                  {previewItem.category} {previewItem.year ? `• ${previewItem.year}` : ''}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryCMS;

