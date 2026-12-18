import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import { optimizeImageForUpload } from '../../utils/imageOptimizer';
import {
  FileText,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Eye,
  CheckCircle2,
  Calendar,
  Clock,
  ExternalLink,
  AlertCircle,
  RefreshCw,
  Image as ImageIcon,
  Search,
  Upload,
} from 'lucide-react';

const defaultArticleTemplate = `<h2>Clinical Overview</h2>
<p>An introduction to the orthopaedic condition, clinical presentation, and relevant biomechanical factors.</p>

<h3>Diagnostic Assessment</h3>
<ul>
  <li>Key patient symptoms and clinical presentation</li>
  <li>Physical examination tests and range of motion</li>
  <li>Recommended imaging (MRI, X-ray, Ultrasound)</li>
</ul>

<h3>Evidence-Based Treatment Pathways</h3>
<p>Structured conservative care protocols or minimally invasive arthroscopic surgical considerations.</p>

<blockquote>"Structured, patient-centred recovery protocols ensure optimal joint longevity and safe functional restoration."</blockquote>`;

export const BlogCMS = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [newExtraImageUrl, setNewExtraImageUrl] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    category: 'Sports Injury Prevention',
    summary: '',
    content: defaultArticleTemplate,
    featuredImage: '',
    images: [],
    author: 'Dr. George Joseph',
    reviewedBy: 'Dr. George Joseph, MS Orthopaedics, Fellowship in Arthroscopy',
    readTime: '4 min read',
    isPublished: true,
    seoTitle: '',
    seoDescription: '',
    tags: '',
  });

  const { data, isLoading, isError, error: queryError, refetch } = useQuery({
    queryKey: ['adminBlogs'],
    queryFn: async () => {
      const res = await api.get('/admin/blogs');
      return res.data;
    },
  });

  const blogs = data?.blogs || [];
  const categories = data?.categories || [];

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const validFiles = files.filter((f) => f.type.startsWith('image/'));
    if (validFiles.length === 0) {
      error('Please select valid image files (PNG, JPG, WEBP).');
      return;
    }

    setUploadingImage(true);
    try {
      const uploadedUrls = [];
      for (const file of validFiles) {
        const optimizedFile = await optimizeImageForUpload(file);
        const uploadData = new FormData();
        uploadData.append('file', optimizedFile);
        uploadData.append('folder', 'stride/blog');

        const res = await api.post('/admin/uploads', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        const uploadedUrl = res.data?.url || res.data?.data?.url;
        if (uploadedUrl) {
          uploadedUrls.push(uploadedUrl);
        }
      }

      if (uploadedUrls.length > 0) {
        setFormData((prev) => {
          const merged = [...new Set([...(prev.images || []), ...uploadedUrls])];
          return {
            ...prev,
            featuredImage: prev.featuredImage || merged[0] || '',
            images: merged,
          };
        });
        success(
          uploadedUrls.length > 1
            ? `${uploadedUrls.length} article images uploaded.`
            : 'Article image uploaded successfully.'
        );
      } else {
        error('Upload succeeded but no image URL was returned.');
      }
    } catch (err) {
      error(err.response?.data?.message || 'Failed to upload image.');
    } finally {
      setUploadingImage(false);
      if (e.target) e.target.value = '';
    }
  };

  const createMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await api.post('/admin/blogs', payload);
      return res.data;
    },
    onSuccess: () => {
      success('Article created successfully.');
      queryClient.invalidateQueries({ queryKey: ['adminBlogs'] });
      queryClient.invalidateQueries({ queryKey: ['publicBlogs'] });
      queryClient.invalidateQueries({ queryKey: ['blogDetail'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
      resetForm();
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to create article.'),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, payload }) => {
      const res = await api.put(`/admin/blogs/${id}`, payload);
      return res.data;
    },
    onSuccess: () => {
      success('Article updated successfully.');
      queryClient.invalidateQueries({ queryKey: ['adminBlogs'] });
      queryClient.invalidateQueries({ queryKey: ['publicBlogs'] });
      queryClient.invalidateQueries({ queryKey: ['blogDetail'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
      resetForm();
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to update article.'),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(`/admin/blogs/${id}`);
      return res.data;
    },
    onSuccess: () => {
      success('Article deleted.');
      queryClient.invalidateQueries({ queryKey: ['adminBlogs'] });
      queryClient.invalidateQueries({ queryKey: ['publicBlogs'] });
      queryClient.invalidateQueries({ queryKey: ['blogDetail'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to delete article.'),
  });

  const resetForm = () => {
    setIsEditing(false);
    setSelectedBlog(null);
    setNewExtraImageUrl('');
    setFormData({
      title: '',
      category: categories[0]?.name || 'Sports Injury Prevention',
      summary: '',
      content: defaultArticleTemplate,
      featuredImage: '',
      images: [],
      author: 'Dr. George Joseph',
      reviewedBy: 'Dr. George Joseph, MS Orthopaedics, Fellowship in Arthroscopy',
      readTime: '4 min read',
      isPublished: true,
      seoTitle: '',
      seoDescription: '',
      tags: '',
    });
  };

  const handleEdit = (blog) => {
    setSelectedBlog(blog);
    setIsEditing(true);
    setNewExtraImageUrl('');
    const existingImages = [
      ...(Array.isArray(blog.images) ? blog.images : []),
      blog.featuredImage || '',
    ].filter(Boolean);
    setFormData({
      title: blog.title || '',
      category: blog.category || 'Sports Injury Prevention',
      summary: blog.summary || '',
      content: blog.content || defaultArticleTemplate,
      featuredImage: blog.featuredImage || existingImages[0] || '',
      images: [...new Set(existingImages)],
      author: blog.author || 'Dr. George Joseph',
      reviewedBy: blog.reviewedBy || 'Dr. George Joseph, MS Orthopaedics, Fellowship in Arthroscopy',
      readTime: blog.readTime || '4 min read',
      isPublished: blog.isPublished !== undefined ? blog.isPublished : true,
      seoTitle: blog.seoTitle || '',
      seoDescription: blog.seoDescription || '',
      tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : '',
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title?.trim()) {
      error('Please enter the article title.');
      return;
    }
    if (!formData.summary?.trim()) {
      error('Please enter a summary excerpt (lead paragraph).');
      return;
    }
    if (!formData.content?.trim()) {
      error('Article content body is required.');
      return;
    }

    const mergedImages = [
      ...new Set([
        ...(formData.featuredImage ? [formData.featuredImage.trim()] : []),
        ...(Array.isArray(formData.images) ? formData.images.map((u) => u.trim()).filter(Boolean) : []),
      ]),
    ];

    const payload = {
      ...formData,
      title: formData.title.trim(),
      summary: formData.summary.trim(),
      content: formData.content.trim(),
      featuredImage: formData.featuredImage?.trim() || mergedImages[0] || '',
      images: mergedImages,
      tags: formData.tags
        ? formData.tags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
    };

    if (isEditing && selectedBlog) {
      updateMutation.mutate({ id: selectedBlog._id, payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const filteredBlogs = blogs.filter((b) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      b.title?.toLowerCase().includes(term) ||
      b.category?.toLowerCase().includes(term) ||
      b.author?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
            Health Blog & Patient Education CMS
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Publish educational orthopaedic articles, manage peer review badges, and configure SEO metadata.
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={() => {
              resetForm();
              setIsEditing(true);
            }}
            className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-subtle transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Write New Article</span>
          </button>
        )}
      </div>

      {/* Query Error State */}
      {isError && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>Failed to load articles: {queryError?.response?.data?.message || queryError?.message || 'Network error'}</span>
          </div>
          <button
            onClick={() => refetch()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-900 text-xs font-semibold transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {isEditing ? (
        /* Blog Editor Form */
        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-premium space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-heading font-bold text-brand-navy">
              {selectedBlog ? `Edit Article: ${selectedBlog.title}` : 'Draft New Health Guide'}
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
                Article Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Understanding ACL Tears: When is Surgery Necessary?"
                required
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
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              >
                {categories.length > 0 ? (
                  categories.map((c) => (
                    <option key={c._id || c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))
                ) : (
                  <>
                    <option value="Sports Injury Prevention">Sports Injury Prevention</option>
                    <option value="Knee Health">Knee Health</option>
                    <option value="Shoulder Health">Shoulder Health</option>
                    <option value="Joint Care">Joint Care</option>
                    <option value="Orthopaedic Education">Orthopaedic Education</option>
                    <option value="Rehabilitation Awareness">Rehabilitation Awareness</option>
                  </>
                )}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Summary / Excerpt (Lead Paragraph) *
            </label>
            <textarea
              rows={2}
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              placeholder="Concise 1-2 sentence medical summary..."
              required
              className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
            />
          </div>

          {/* HTML Rich Text Editor Area */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy">
                Article Content (HTML / Rich Text) *
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, content: defaultArticleTemplate }))}
                  className="text-[11px] font-semibold text-brand-teal hover:underline"
                >
                  Insert Clinical Template
                </button>
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  Supports &lt;h2&gt;, &lt;h3&gt;, &lt;p&gt;, &lt;ul&gt;, &lt;blockquote&gt;
                </span>
              </div>
            </div>
            <textarea
              rows={12}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="<h2>Overview</h2><p>Detailed article content...</p>"
              required
              className="w-full p-4 rounded-xl border border-slate-200 font-mono text-xs text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-teal/20 bg-slate-50/50"
            />
          </div>

          {/* Cover / Featured Image & Read Time */}
          <div className="p-5 rounded-2xl bg-brand-soft border border-slate-200/80 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy">
                  Article Images (Cover &amp; Multiple Gallery Photos)
                </label>
                <p className="text-[11px] text-brand-muted mt-0.5">
                  Upload one or multiple high-resolution images (JPEG, PNG, WEBP) or paste image URLs.
                </p>
              </div>

              {/* Upload Button */}
              <label className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer shadow-subtle transition-all shrink-0 ${
                uploadingImage
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  : 'bg-brand-navy hover:bg-brand-navy-dark text-white'
              }`}>
                <Upload className="w-3.5 h-3.5 text-brand-teal" />
                <span>{uploadingImage ? 'Uploading to Cloudinary...' : 'Upload Images'}</span>
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  multiple
                  className="hidden"
                  onChange={handleImageUpload}
                  disabled={uploadingImage}
                />
              </label>
            </div>

            {/* Multiple Images Preview Grid */}
            {(formData.images?.length > 0 || formData.featuredImage) && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  ...new Set([
                    ...(formData.featuredImage ? [formData.featuredImage] : []),
                    ...(formData.images || []),
                  ]),
                ].map((imgUrl, idx) => {
                  const isCover = imgUrl === formData.featuredImage || (idx === 0 && !formData.featuredImage);
                  return (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className={`relative rounded-xl overflow-hidden border bg-white p-1.5 shadow-sm ${
                        isCover ? 'border-brand-teal ring-2 ring-brand-teal/20' : 'border-slate-200'
                      }`}
                    >
                      <div className="aspect-[16/10] rounded-lg overflow-hidden bg-slate-100">
                        <img
                          src={imgUrl}
                          alt={`Article image ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-1 pt-1.5 px-0.5">
                        <button
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, featuredImage: imgUrl }))}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md transition-colors ${
                            isCover
                              ? 'bg-brand-teal text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-brand-teal-light hover:text-brand-teal-dark'
                          }`}
                        >
                          {isCover ? 'Cover' : 'Set Cover'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const remaining = (formData.images || []).filter((u) => u !== imgUrl);
                            setFormData((prev) => ({
                              ...prev,
                              images: remaining,
                              featuredImage:
                                prev.featuredImage === imgUrl ? remaining[0] || '' : prev.featuredImage,
                            }));
                          }}
                          className="p-1 rounded-md text-red-500 hover:bg-red-50"
                          title="Remove image"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Add Image by URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newExtraImageUrl}
                    onChange={(e) => setNewExtraImageUrl(e.target.value)}
                    placeholder="https://res.cloudinary.com/... or /blog-acl.webp"
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const val = newExtraImageUrl.trim();
                      if (!val) return;
                      setFormData((prev) => {
                        const merged = [...new Set([...(prev.images || []), val])];
                        return {
                          ...prev,
                          featuredImage: prev.featuredImage || merged[0] || '',
                          images: merged,
                        };
                      });
                      setNewExtraImageUrl('');
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-brand-teal hover:text-white text-xs font-bold text-brand-navy transition-colors shrink-0"
                  >
                    + Add Image
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Estimated Read Time
                </label>
                <input
                  type="text"
                  value={formData.readTime}
                  onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                  placeholder="4 min read"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                />
              </div>
            </div>
          </div>

          {/* Author & Reviewed By */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Author
              </label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Medically Reviewed By
              </label>
              <input
                type="text"
                value={formData.reviewedBy}
                onChange={(e) => setFormData({ ...formData, reviewedBy: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="ACL, Arthroscopy, Sports Medicine, Rehabilitation"
              className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs"
            />
          </div>

          {/* SEO Metadata Card */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy">
              Search Engine Optimization (SEO)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Custom SEO Meta Title
                </label>
                <input
                  type="text"
                  value={formData.seoTitle}
                  onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
                  placeholder="Defaults to article title if blank"
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Custom SEO Meta Description
                </label>
                <input
                  type="text"
                  value={formData.seoDescription}
                  onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
                  placeholder="Defaults to summary excerpt if blank"
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                />
              </div>
            </div>
          </div>

          {/* Published Toggle & Submit */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isPublished}
                onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                className="h-4 w-4 rounded text-brand-teal focus:ring-brand-teal"
              />
              <span className="text-xs font-bold text-brand-navy">Publish Immediately</span>
            </label>

            <button
              type="submit"
              disabled={createMutation.isPending || updateMutation.isPending}
              className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white px-6 py-3 rounded-xl text-xs font-semibold shadow-card transition-all disabled:opacity-60"
            >
              <Save className="w-4 h-4 text-brand-teal" />
              <span>
                {createMutation.isPending || updateMutation.isPending
                  ? 'Saving Article...'
                  : isEditing && selectedBlog
                  ? 'Save Article Changes'
                  : 'Publish Article'}
              </span>
            </button>
          </div>
        </form>
      ) : (
        /* Blog Table Card */
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-subtle overflow-hidden">
          {/* Table Header Filter Bar */}
          <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-brand-text placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
            </div>
            <div className="text-xs text-slate-500">
              Total Published / Draft Guides: <strong className="text-brand-navy">{blogs.length}</strong>
            </div>
          </div>

          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-brand-soft border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                <th className="py-4 px-4 w-20">Cover</th>
                <th className="py-4 px-6">Article Title</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Author</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    <div className="w-7 h-7 border-3 border-brand-teal border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    <span className="text-xs font-semibold">Loading articles...</span>
                  </td>
                </tr>
              ) : filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-brand-navy">No articles found</p>
                    <p className="text-xs text-slate-400 mt-1">
                      {searchTerm ? 'Try a different search term.' : 'Click "Write New Article" above to create one.'}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredBlogs.map((b) => {
                  const cover = b.featuredImage || b.coverImage;
                  return (
                    <tr key={b._id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4">
                        {cover ? (
                          <div className="relative group w-14 h-10 rounded-lg overflow-hidden border border-slate-200 shadow-sm bg-slate-100 shrink-0">
                            <img
                              src={cover}
                              alt={b.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          </div>
                        ) : (
                          <div className="w-14 h-10 rounded-lg bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-slate-400" title="No image set">
                            <ImageIcon className="w-4 h-4" />
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-6 font-bold text-brand-navy max-w-sm truncate">
                        {b.title}
                        <span className="block text-[11px] font-normal text-slate-400">
                          /blog/{b.slug}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-brand-teal font-semibold">
                        {b.category}
                      </td>
                      <td className="py-4 px-6 text-slate-600">{b.author}</td>
                      <td className="py-4 px-6">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            b.isPublished
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {b.isPublished ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/blog/${b.slug}`}
                            target="_blank"
                            className="p-2 rounded-lg text-slate-400 hover:text-brand-teal hover:bg-slate-100 transition-colors"
                            title="View Public Post"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleEdit(b)}
                            className="p-2 rounded-lg text-brand-navy hover:bg-slate-100 transition-colors"
                            title="Edit Article"
                          >
                            <Edit className="w-4 h-4 text-brand-blue" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete article "${b.title}"?`)) {
                                deleteMutation.mutate(b._id);
                              }
                            }}
                            className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                            title="Delete Article"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BlogCMS;
