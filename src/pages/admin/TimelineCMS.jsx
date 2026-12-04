import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import { Plus, Trash2, Save } from 'lucide-react';

export const TimelineCMS = ({ embedded = false }) => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  const [activeTab, setActiveTab] = useState('experience'); // 'experience' | 'education'
  const [isEditingExp, setIsEditingExp] = useState(false);
  const [isEditingEdu, setIsEditingEdu] = useState(false);

  const [expForm, setExpForm] = useState({
    role: '',
    institution: '',
    location: '',
    period: '',
    description: '',
    isCurrent: false,
  });

  const [eduForm, setEduForm] = useState({
    degree: '',
    institution: '',
    location: '',
    year: '',
    type: 'Degree',
    description: '',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['adminTimeline'],
    queryFn: async () => {
      const res = await api.get('/admin/timeline');
      return res.data;
    },
  });

  const experiences = data?.experiences || [];
  const educations = data?.educations || [];

  const createExpMutation = useMutation({
    mutationFn: async (payload) => (await api.post('/admin/experience', payload)).data,
    onSuccess: () => {
      success('Experience record added.');
      queryClient.invalidateQueries({ queryKey: ['adminTimeline'] });
      queryClient.invalidateQueries({ queryKey: ['publicTimeline'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
      setIsEditingExp(false);
    },
    onError: (err) => error(err.response?.data?.message || 'Error adding experience.'),
  });

  const deleteExpMutation = useMutation({
    mutationFn: async (id) => (await api.delete(`/admin/experience/${id}`)).data,
    onSuccess: () => {
      success('Experience record deleted.');
      queryClient.invalidateQueries({ queryKey: ['adminTimeline'] });
      queryClient.invalidateQueries({ queryKey: ['publicTimeline'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
    },
  });

  const createEduMutation = useMutation({
    mutationFn: async (payload) => (await api.post('/admin/education', payload)).data,
    onSuccess: () => {
      success('Education record added.');
      queryClient.invalidateQueries({ queryKey: ['adminTimeline'] });
      queryClient.invalidateQueries({ queryKey: ['publicTimeline'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
      setIsEditingEdu(false);
    },
    onError: (err) => error(err.response?.data?.message || 'Error adding education record.'),
  });

  const deleteEduMutation = useMutation({
    mutationFn: async (id) => (await api.delete(`/admin/education/${id}`)).data,
    onSuccess: () => {
      success('Education record deleted.');
      queryClient.invalidateQueries({ queryKey: ['adminTimeline'] });
      queryClient.invalidateQueries({ queryKey: ['publicTimeline'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
    },
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {!embedded && (
          <div>
            <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
              Experience & Education Timeline
            </h1>
            <p className="text-xs sm:text-sm text-brand-muted mt-1">
              Manage hospital appointments, assistant professorships, fellowships, and academic degrees.
            </p>
          </div>
        )}

        <div className="flex items-center gap-2 bg-slate-200/80 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab('experience')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'experience'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'text-slate-600 hover:text-brand-navy'
            }`}
          >
            Clinical Appointments ({experiences.length})
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'education'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'text-slate-600 hover:text-brand-navy'
            }`}
          >
            Degrees & Fellowships ({educations.length})
          </button>
        </div>
      </div>

      {activeTab === 'experience' ? (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-heading font-bold text-brand-navy">Hospital Appointments & Residencies</h2>
            {!isEditingExp && (
              <button
                onClick={() => setIsEditingExp(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-teal text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>Add Appointment</span>
              </button>
            )}
          </div>

          {isEditingExp && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                createExpMutation.mutate(expForm);
              }}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-premium space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Role / Designation *</label>
                  <input
                    type="text"
                    required
                    value={expForm.role}
                    onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                    placeholder="e.g. Assistant Professor"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Institution *</label>
                  <input
                    type="text"
                    required
                    value={expForm.institution}
                    onChange={(e) => setExpForm({ ...expForm, institution: e.target.value })}
                    placeholder="MOSC Medical College Hospital"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Location *</label>
                  <input
                    type="text"
                    required
                    value={expForm.location}
                    onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                    placeholder="Kochi, Kerala"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Period *</label>
                  <input
                    type="text"
                    required
                    value={expForm.period}
                    onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                    placeholder="January 2026 – Present"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Role Overview</label>
                  <textarea
                    rows={2}
                    value={expForm.description}
                    onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsEditingExp(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold"
                >
                  Save Appointment
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {experiences.map((exp) => (
              <div
                key={exp._id}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-subtle flex items-start justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-brand-teal font-semibold mb-1">
                    <span>{exp.period}</span>
                    <span>•</span>
                    <span className="text-slate-500">{exp.location}</span>
                  </div>
                  <h4 className="text-sm font-bold text-brand-navy">{exp.role}</h4>
                  <p className="text-xs font-medium text-brand-blue">{exp.institution}</p>
                  <p className="text-xs text-slate-500 mt-1">{exp.description}</p>
                </div>
                <button
                  onClick={() => {
                    if (window.confirm('Delete this appointment record?')) deleteExpMutation.mutate(exp._id);
                  }}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-heading font-bold text-brand-navy">Medical Degrees & Fellowships</h2>
            {!isEditingEdu && (
              <button
                onClick={() => setIsEditingEdu(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-blue text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>Add Degree / Fellowship</span>
              </button>
            )}
          </div>

          {isEditingEdu && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                createEduMutation.mutate(eduForm);
              }}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-premium space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Degree / Qualification *</label>
                  <input
                    type="text"
                    required
                    value={eduForm.degree}
                    onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
                    placeholder="MS Orthopaedics"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Institution *</label>
                  <input
                    type="text"
                    required
                    value={eduForm.institution}
                    onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
                    placeholder="Father Muller Medical College"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Location *</label>
                  <input
                    type="text"
                    required
                    value={eduForm.location}
                    onChange={(e) => setEduForm({ ...eduForm, location: e.target.value })}
                    placeholder="Mangalore, Karnataka"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Year *</label>
                  <input
                    type="text"
                    required
                    value={eduForm.year}
                    onChange={(e) => setEduForm({ ...eduForm, year: e.target.value })}
                    placeholder="2018–2021"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Type</label>
                  <select
                    value={eduForm.type}
                    onChange={(e) => setEduForm({ ...eduForm, type: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                  >
                    <option value="Degree">Degree</option>
                    <option value="Fellowship">Fellowship</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Certification">Certification</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsEditingEdu(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold"
                >
                  Save Education
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {educations.map((edu) => (
              <div
                key={edu._id}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-brand-teal-light text-brand-teal-dark">
                      {edu.type}
                    </span>
                    <span className="text-xs font-bold text-slate-400">{edu.year}</span>
                  </div>
                  <h4 className="text-sm font-bold text-brand-navy mb-0.5">{edu.degree}</h4>
                  <p className="text-xs font-medium text-brand-blue">{edu.institution} • {edu.location}</p>
                </div>
                <div className="pt-3 mt-3 border-t flex justify-end">
                  <button
                    onClick={() => {
                      if (window.confirm('Delete this education record?')) deleteEduMutation.mutate(edu._id);
                    }}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TimelineCMS;

