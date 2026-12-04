import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import {
  MessageSquare,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Save,
  X,
  Star,
  ShieldCheck,
} from 'lucide-react';

export const TestimonialsCMS = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const [formData, setFormData] = useState({
    patientName: '',
    procedureOrCondition: '',
    testimonialText: '',
    rating: 5,
    date: '2026',
    consentGiven: true,
    isApproved: false,
    isFeatured: true,
  });

  const { data, isLoading } = useQuery({
    queryKey: ['adminTestimonials'],
    queryFn: async () => {
      const res = await api.get('/admin/testimonials');
      return res.data.testimonials;
    },
  });

  const testimonials = data || [];

  const createMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await api.post('/admin/testimonials', payload);
      return res.data;
    },
    onSuccess: () => {
      success('Testimonial created.');
      queryClient.invalidateQueries({ queryKey: ['adminTestimonials'] });
      queryClient.invalidateQueries({ queryKey: ['publicTestimonials'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
      resetForm();
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to create testimonial.'),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, payload }) => {
      const res = await api.put(`/admin/testimonials/${id}`, payload);
      return res.data;
    },
    onSuccess: () => {
      success('Testimonial updated.');
      queryClient.invalidateQueries({ queryKey: ['adminTestimonials'] });
      queryClient.invalidateQueries({ queryKey: ['publicTestimonials'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
      resetForm();
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to update testimonial.'),
  });

  const approvalMutation = useMutation({
    mutationFn: async (id) => {
      const res = await api.patch(`/admin/testimonials/${id}/approval`);
      return res.data;
    },
    onSuccess: (data) => {
      success(data.message || 'Approval status toggled.');
      queryClient.invalidateQueries({ queryKey: ['adminTestimonials'] });
      queryClient.invalidateQueries({ queryKey: ['publicTestimonials'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to update approval.'),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(`/admin/testimonials/${id}`);
      return res.data;
    },
    onSuccess: () => {
      success('Testimonial removed.');
      queryClient.invalidateQueries({ queryKey: ['adminTestimonials'] });
      queryClient.invalidateQueries({ queryKey: ['publicTestimonials'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
    },
    onError: (err) => error(err.response?.data?.message || 'Failed to delete testimonial.'),
  });

  const resetForm = () => {
    setIsEditing(false);
    setSelectedTestimonial(null);
    setFormData({
      patientName: '',
      procedureOrCondition: '',
      testimonialText: '',
      rating: 5,
      date: '2026',
      consentGiven: true,
      isApproved: false,
      isFeatured: true,
    });
  };

  const handleEdit = (t) => {
    setSelectedTestimonial(t);
    setIsEditing(true);
    setFormData({
      patientName: t.patientName || '',
      procedureOrCondition: t.procedureOrCondition || '',
      testimonialText: t.testimonialText || '',
      rating: t.rating || 5,
      date: t.date || '2026',
      consentGiven: t.consentGiven !== undefined ? t.consentGiven : true,
      isApproved: t.isApproved !== undefined ? t.isApproved : false,
      isFeatured: t.isFeatured !== undefined ? t.isFeatured : true,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.patientName || !formData.procedureOrCondition || !formData.testimonialText) {
      error('Patient name, procedure, and feedback text are required.');
      return;
    }
    if (!formData.consentGiven) {
      error('Cannot record patient feedback without documented consent.');
      return;
    }

    if (isEditing && selectedTestimonial) {
      updateMutation.mutate({ id: selectedTestimonial._id, payload: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
            Module 5: Patient Testimonials CMS
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Review, approve, and manage genuine patient feedback with verified clinical consent.
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-subtle transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Consented Feedback</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-premium space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-heading font-bold text-brand-navy">
              {selectedTestimonial ? 'Edit Patient Feedback' : 'Record Consented Patient Testimonial'}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Patient Display Label / Identifier *
              </label>
              <input
                type="text"
                value={formData.patientName}
                onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                placeholder="e.g. R. Menon (Badminton Athlete) or Anonymous Patient"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Procedure / Clinical Condition *
              </label>
              <input
                type="text"
                value={formData.procedureOrCondition}
                onChange={(e) => setFormData({ ...formData, procedureOrCondition: e.target.value })}
                placeholder="e.g. ACL Reconstruction & Meniscus Repair"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
              Testimonial Reflection *
            </label>
            <textarea
              rows={3}
              value={formData.testimonialText}
              onChange={(e) => setFormData({ ...formData, testimonialText: e.target.value })}
              placeholder="Verbatim patient recovery reflections..."
              className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Rating (1 to 5)
              </label>
              <select
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value={5}>5 Stars (Exceptional Care)</option>
                <option value={4}>4 Stars (Very Good)</option>
                <option value={3}>3 Stars (Satisfactory)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Procedure Date / Period
              </label>
              <input
                type="text"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                placeholder="e.g. January 2026"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>

          {/* Consent Checkbox */}
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.consentGiven}
                onChange={(e) => setFormData({ ...formData, consentGiven: e.target.checked })}
                className="mt-1 h-4 w-4 rounded text-brand-teal focus:ring-brand-teal"
              />
              <span className="text-xs text-amber-950 font-medium leading-relaxed">
                I verify that explicit consent was obtained from this patient for publication on this portfolio without disclosing sensitive personal identifiers. *
              </span>
            </label>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isApproved}
                onChange={(e) => setFormData({ ...formData, isApproved: e.target.checked })}
                className="h-4 w-4 rounded text-brand-teal focus:ring-brand-teal"
              />
              <span className="text-xs font-bold text-brand-navy">Approved for Public Display</span>
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white px-6 py-3 rounded-xl text-xs font-semibold shadow-card"
            >
              <Save className="w-4 h-4 text-brand-teal" />
              <span>{isEditing && selectedTestimonial ? 'Update Testimonial' : 'Save Testimonial'}</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-subtle overflow-hidden">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-brand-soft border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                <th className="py-4 px-6">Patient Identifier</th>
                <th className="py-4 px-6">Procedure / Condition</th>
                <th className="py-4 px-6">Rating</th>
                <th className="py-4 px-6">Consent</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {testimonials.map((t) => (
                <tr key={t._id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 font-bold text-brand-navy">
                    {t.patientName}
                    <span className="block text-[11px] font-normal text-slate-400 mt-0.5 line-clamp-1">
                      "{t.testimonialText}"
                    </span>
                  </td>
                  <td className="py-4 px-6 text-brand-teal font-medium">
                    {t.procedureOrCondition}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1 text-brand-orange">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="text-xs font-bold">{t.rating}/5</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Verified</span>
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <button
                      onClick={() => approvalMutation.mutate(t._id)}
                      className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                        t.isApproved
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                          : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                      }`}
                      title="Click to toggle public approval"
                    >
                      {t.isApproved ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Approved</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3 h-3" />
                          <span>Pending Approval</span>
                        </>
                      )}
                    </button>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(t)}
                        className="p-2 rounded-lg text-brand-navy hover:bg-slate-100 transition-colors"
                      >
                        <Edit className="w-4 h-4 text-brand-blue" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Delete this testimonial record?')) {
                            deleteMutation.mutate(t._id);
                          }
                        }}
                        className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TestimonialsCMS;

