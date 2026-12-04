import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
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
} from 'lucide-react';

export const ServicesCMS = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'Arthroscopy',
    shortDescription: '',
    overview: '',
    conditionsTreated: [],
    treatmentApproaches: [],
    patientGuide: '',
    faqs: [],
    icon: 'Activity',
    order: 0,
    isActive: true,
  });

  const [newCondition, setNewCondition] = useState('');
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
    setFormData({
      title: '',
      category: 'Arthroscopy',
      shortDescription: '',
      overview: '',
      conditionsTreated: [],
      treatmentApproaches: [],
      patientGuide: '',
      faqs: [],
      icon: 'Activity',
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
      conditionsTreated: service.conditionsTreated || [],
      treatmentApproaches: service.treatmentApproaches || [],
      patientGuide: service.patientGuide || '',
      faqs: service.faqs || [],
      icon: service.icon || 'Activity',
      order: service.order || 0,
      isActive: service.isActive !== undefined ? service.isActive : true,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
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

          {/* Conditions & Treatments */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                Conditions Treated (List)
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newCondition}
                  onChange={(e) => setNewCondition(e.target.value)}
                  placeholder="e.g. ACL tear"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newCondition.trim()) {
                      setFormData({
                        ...formData,
                        conditionsTreated: [...formData.conditionsTreated, newCondition.trim()],
                      });
                      setNewCondition('');
                    }
                  }}
                  className="px-3 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold"
                >
                  Add
                </button>
              </div>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {formData.conditionsTreated.map((c, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 text-xs">
                    <span>{c}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          conditionsTreated: formData.conditionsTreated.filter((_, idx) => idx !== i),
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
              className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white px-6 py-3 rounded-xl text-xs font-semibold shadow-card"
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
                  <th className="py-4 px-6">Service Title</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Conditions</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {services.map((service) => (
                  <tr key={service._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 font-bold text-brand-navy">
                      {service.title}
                      <span className="block text-[11px] font-normal text-slate-400">
                        /services/{service.slug}
                      </span>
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
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesCMS;

