import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import { optimizeImageForUpload } from '../../utils/imageOptimizer';
import { getDefaultConditionGuidesList } from '../../data/conditionsGuide';
import {
  Plus,
  Edit,
  Trash2,
  X,
  Save,
  Upload,
  Loader2,
  Stethoscope,
  ExternalLink,
} from 'lucide-react';

const DEFAULT_CATEGORIES = ['Sports Injuries', 'Joint Replacement', 'Other Conditions'];

const toSlug = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const emptyGuide = {
  title: '',
  slug: '',
  category: 'Sports Injuries',
  group: 'Shoulder',
  subtitle: '',
  images: [],
  sections: [{ heading: '', body: '' }],
  highlights: [],
};

export const ConditionGuidesCMS = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState(emptyGuide);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageCaption, setNewImageCaption] = useState('');
  const [newHighlight, setNewHighlight] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const { data: settings, isLoading } = useQuery({
    queryKey: ['adminSettings'],
    queryFn: async () => {
      const res = await api.get('/admin/settings');
      return res.data.settings || {};
    },
  });

  const savedGuides = settings?.conditionGuides;
  const guides =
    Array.isArray(savedGuides) && savedGuides.length > 0
      ? savedGuides
      : getDefaultConditionGuidesList();

  const saveMutation = useMutation({
    mutationFn: async (nextGuides) => {
      const res = await api.patch('/admin/settings', { conditionGuides: nextGuides });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminSettings'] });
      queryClient.invalidateQueries({ queryKey: ['publicSettings'] });
      success('Top menu condition guides updated.');
      resetForm();
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to save condition guides.'),
  });

  const resetForm = () => {
    setIsEditing(false);
    setEditingIndex(null);
    setFormData(emptyGuide);
    setNewImageUrl('');
    setNewImageCaption('');
    setNewHighlight('');
  };

  const handleEdit = (guide, idx) => {
    setEditingIndex(idx);
    setIsEditing(true);
    setFormData({
      title: guide.title || '',
      slug: guide.slug || '',
      category: guide.category || 'Sports Injuries',
      group: guide.group || 'General',
      subtitle: guide.subtitle || '',
      images: Array.isArray(guide.images) ? guide.images : [],
      sections:
        Array.isArray(guide.sections) && guide.sections.length > 0
          ? guide.sections
          : [{ heading: '', body: '' }],
      highlights: Array.isArray(guide.highlights) ? guide.highlights : [],
    });
  };

  const handleDelete = (idx) => {
    const target = guides[idx];
    if (window.confirm(`Remove "${target?.title}" from the top hover dropdown?`)) {
      const next = guides.filter((_, i) => i !== idx);
      saveMutation.mutate(next);
    }
  };

  const handleMultiImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    const validFiles = files.filter((f) => f.type.startsWith('image/'));
    if (validFiles.length === 0) {
      error('Please select valid image files (JPEG, PNG, WEBP).');
      return;
    }

    setUploadingImages(true);
    try {
      const uploaded = [];
      for (const file of validFiles) {
        const optimizedFile = await optimizeImageForUpload(file, 1400, 0.88);
        const uploadData = new FormData();
        uploadData.append('file', optimizedFile);
        uploadData.append('folder', 'stride/conditions');

        const res = await api.post('/admin/uploads', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        const url = res.data?.url || res.data?.data?.url;
        if (url) {
          uploaded.push({
            src: url,
            caption: formData.title ? `${formData.title} View` : 'Clinical Image',
          });
        }
      }
      if (uploaded.length > 0) {
        setFormData((prev) => ({ ...prev, images: [...prev.images, ...uploaded] }));
        success(
          uploaded.length > 1 ? `${uploaded.length} images uploaded.` : 'Image uploaded.'
        );
      }
    } catch (err) {
      error(err.response?.data?.message || 'Failed to upload images.');
    } finally {
      setUploadingImages(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (uploadingImages) {
      error('Please wait for image uploads to finish.');
      return;
    }
    const title = formData.title.trim();
    const slug = toSlug(formData.slug || title);
    if (!title || !slug) {
      error('Condition name is required.');
      return;
    }

    const cleanedGuide = {
      title,
      slug,
      category: formData.category.trim() || 'Other Conditions',
      group: formData.group.trim() || 'General',
      subtitle: formData.subtitle.trim(),
      images: formData.images.filter((im) => im.src?.trim()),
      sections: formData.sections
        .map((s) => ({ heading: (s.heading || '').trim(), body: (s.body || '').trim() }))
        .filter((s) => s.heading || s.body),
      highlights: formData.highlights.map((h) => h.trim()).filter(Boolean),
    };

    const next = [...guides];
    if (editingIndex !== null) {
      next[editingIndex] = cleanedGuide;
    } else {
      const duplicateIdx = next.findIndex((g) => g.slug === slug);
      if (duplicateIdx !== -1) {
        error(`A condition with slug "${slug}" already exists.`);
        return;
      }
      next.push(cleanedGuide);
    }
    saveMutation.mutate(next);
  };

  const categoryTabs = ['All', ...new Set([...DEFAULT_CATEGORIES, ...guides.map((g) => g.category).filter(Boolean)])];
  const visibleGuides = guides
    .map((g, idx) => ({ ...g, _idx: idx }))
    .filter((g) => filterCategory === 'All' || g.category === filterCategory);

  if (isEditing) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-extrabold text-brand-navy">
              {editingIndex !== null ? 'Edit Condition Guide' : 'Add New Condition Guide'}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Appears dynamically inside the top hover dropdown and opens at{' '}
              <code className="text-brand-teal-dark">/conditions/{toSlug(formData.slug || formData.title) || '...'}</code>
            </p>
          </div>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
          >
            <X className="w-4 h-4" />
            <span>Cancel</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-subtle">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Condition Name *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => {
                  const val = e.target.value;
                  setFormData((prev) => ({
                    ...prev,
                    title: val,
                    slug: editingIndex === null ? toSlug(val) : prev.slug,
                  }));
                }}
                placeholder="e.g. Shoulder Dislocation"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                URL Slug *
              </label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: toSlug(e.target.value) })}
                placeholder="shoulder-dislocation"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Top Dropdown Category *
              </label>
              <input
                list="condition-categories-list"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="Sports Injuries"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
              <datalist id="condition-categories-list">
                {DEFAULT_CATEGORIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Dropdown Sub-Group *
              </label>
              <input
                type="text"
                value={formData.group}
                onChange={(e) => setFormData({ ...formData, group: e.target.value })}
                placeholder="e.g. Shoulder, Knee, Elbow & Wrist"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Short Subtitle
            </label>
            <input
              type="text"
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
              placeholder="Brief patient-friendly summary shown under the title..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
            />
          </div>

          {/* Multiple Images with Captions */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy">
                Condition Images / X-Rays (Multiple)
              </label>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Upload one or more X-rays or clinical illustrations and set a caption for each.
              </p>
            </div>

            {formData.images.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {formData.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <img
                      src={img.src}
                      alt={img.caption || `Image ${idx + 1}`}
                      className="w-16 h-14 rounded-lg object-cover bg-slate-900 shrink-0 border border-slate-200"
                    />
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <input
                        type="text"
                        value={img.caption || ''}
                        onChange={(e) => {
                          const updated = formData.images.map((item, k) =>
                            k === idx ? { ...item, caption: e.target.value } : item
                          );
                          setFormData({ ...formData, images: updated });
                        }}
                        placeholder="Image caption (e.g. Normal Shoulder X-Ray)"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-brand-navy"
                      />
                      <span className="block text-[10px] text-slate-400 truncate">{img.src}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          images: formData.images.filter((_, k) => k !== idx),
                        })
                      }
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 shrink-0"
                      title="Remove image"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 p-3.5 rounded-xl bg-brand-soft border border-slate-200/80">
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-brand-navy hover:bg-brand-navy-dark text-white text-xs font-bold cursor-pointer transition-colors shrink-0">
                {uploadingImages ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5" />
                )}
                <span>Upload Images</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleMultiImageUpload}
                  className="hidden"
                  disabled={uploadingImages}
                />
              </label>

              <input
                type="text"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                placeholder="Or paste image URL..."
                className="flex-1 min-w-[160px] px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
              />
              <input
                type="text"
                value={newImageCaption}
                onChange={(e) => setNewImageCaption(e.target.value)}
                placeholder="Caption (optional)"
                className="w-40 px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
              />
              <button
                type="button"
                onClick={() => {
                  const src = newImageUrl.trim();
                  if (!src) return;
                  setFormData((prev) => ({
                    ...prev,
                    images: [...prev.images, { src, caption: newImageCaption.trim() || prev.title }],
                  }));
                  setNewImageUrl('');
                  setNewImageCaption('');
                }}
                className="px-3 py-2 rounded-lg bg-slate-200 hover:bg-brand-teal hover:text-white text-xs font-semibold text-brand-navy transition-colors"
              >
                + Add URL
              </button>
            </div>
          </div>

          {/* Write-up Sections */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy">
                Write-up Sections
              </label>
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    sections: [...prev.sections, { heading: '', body: '' }],
                  }))
                }
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-teal-dark hover:text-brand-navy"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Section</span>
              </button>
            </div>

            <div className="space-y-3">
              {formData.sections.map((sec, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => {
                        const updated = formData.sections.map((s, k) =>
                          k === idx ? { ...s, heading: e.target.value } : s
                        );
                        setFormData({ ...formData, sections: updated });
                      }}
                      placeholder="Section heading (e.g. What is a dislocated shoulder?)"
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-bold text-brand-navy"
                    />
                    {formData.sections.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            sections: formData.sections.filter((_, k) => k !== idx),
                          })
                        }
                        className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={3}
                    value={sec.body}
                    onChange={(e) => {
                      const updated = formData.sections.map((s, k) =>
                        k === idx ? { ...s, body: e.target.value } : s
                      );
                      setFormData({ ...formData, sections: updated });
                    }}
                    placeholder="Write detailed clinical explanation..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-700"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Clinical Highlights */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy">
              Clinical Focus Highlights
            </label>
            <div className="flex flex-wrap gap-2">
              {formData.highlights.map((h, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-xs font-semibold"
                >
                  <span>{h}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        highlights: formData.highlights.filter((_, k) => k !== idx),
                      })
                    }
                    className="hover:text-red-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newHighlight}
                onChange={(e) => setNewHighlight(e.target.value)}
                placeholder="e.g. Keyhole Bankart Repair"
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newHighlight.trim()) return;
                  setFormData((prev) => ({
                    ...prev,
                    highlights: [...prev.highlights, newHighlight.trim()],
                  }));
                  setNewHighlight('');
                }}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-brand-teal hover:text-white text-xs font-bold text-brand-navy transition-colors"
              >
                + Add
              </button>
            </div>
          </div>

          <div className="flex justify-end pt-3 border-t border-slate-100">
            <button
              type="submit"
              disabled={saveMutation.isPending || uploadingImages}
              className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-subtle transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saveMutation.isPending ? 'Saving...' : 'Save Condition Guide'}</span>
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-extrabold text-brand-navy flex items-center gap-2.5">
            <Stethoscope className="w-6 h-6 text-brand-teal" />
            <span>Top Menu Condition Guides</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage the conditions, dropdown categories, write-ups, and X-rays shown in the top hover navigation bar.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingIndex(null);
            setFormData(emptyGuide);
            setIsEditing(true);
          }}
          className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-subtle transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Condition Guide</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categoryTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilterCategory(tab)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              filterCategory === tab
                ? 'bg-brand-navy text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-teal'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-sm text-slate-500">Loading condition guides...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visibleGuides.map((guide) => (
            <div
              key={guide.slug}
              className="p-4 rounded-2xl bg-white border border-slate-200 shadow-subtle flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-teal-light text-brand-teal-dark text-[10px] font-bold uppercase tracking-wider">
                    {guide.category} • {guide.group || 'General'}
                  </span>
                  <a
                    href={`/conditions/${guide.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-brand-teal"
                    title="Preview page"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <h3 className="text-sm font-heading font-bold text-brand-navy">{guide.title}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{guide.subtitle}</p>
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                <span className="text-[11px] font-medium text-slate-400">
                  {guide.images?.length || 0} images • {guide.sections?.length || 0} sections
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleEdit(guide, guide._idx)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-teal hover:text-white text-xs font-semibold text-brand-navy transition-colors"
                  >
                    <Edit className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(guide._idx)}
                    className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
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
    </div>
  );
};

export default ConditionGuidesCMS;
