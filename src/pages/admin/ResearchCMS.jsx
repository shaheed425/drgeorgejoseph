import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import { Award, Plus, Trash2, Save } from 'lucide-react';

export const ResearchCMS = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  const [activeTab, setActiveTab] = useState('publications'); // 'publications' | 'achievements'
  const [isEditingPub, setIsEditingPub] = useState(false);
  const [isEditingAch, setIsEditingAch] = useState(false);

  const [pubForm, setPubForm] = useState({
    title: '',
    authors: 'Dr. George Joseph et al.',
    journalOrConference: '',
    year: '2026',
    category: 'Published Paper',
    doi: '',
    externalLink: '',
    abstract: '',
    status: 'published',
  });

  const [achForm, setAchForm] = useState({
    title: '',
    organizationOrConference: '',
    year: '2026',
    awardType: 'Gold Medal',
    location: '',
    description: '',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['adminPublications'],
    queryFn: async () => {
      const res = await api.get('/admin/publications');
      return res.data;
    },
  });

  const publications = data?.publications || [];
  const achievements = data?.achievements || [];

  // Publications Mutations
  const createPubMutation = useMutation({
    mutationFn: async (payload) => (await api.post('/admin/publications', payload)).data,
    onSuccess: () => {
      success('Publication added.');
      queryClient.invalidateQueries({ queryKey: ['adminPublications'] });
      queryClient.invalidateQueries({ queryKey: ['publicPublications'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
      setIsEditingPub(false);
    },
    onError: (err) => error(err.response?.data?.message || 'Error adding publication.'),
  });

  const deletePubMutation = useMutation({
    mutationFn: async (id) => (await api.delete(`/admin/publications/${id}`)).data,
    onSuccess: () => {
      success('Publication deleted.');
      queryClient.invalidateQueries({ queryKey: ['adminPublications'] });
      queryClient.invalidateQueries({ queryKey: ['publicPublications'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
    },
  });

  // Achievements Mutations
  const createAchMutation = useMutation({
    mutationFn: async (payload) => (await api.post('/admin/achievements', payload)).data,
    onSuccess: () => {
      success('Achievement added.');
      queryClient.invalidateQueries({ queryKey: ['adminPublications'] });
      queryClient.invalidateQueries({ queryKey: ['publicPublications'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
      setIsEditingAch(false);
    },
    onError: (err) => error(err.response?.data?.message || 'Error adding achievement.'),
  });

  const deleteAchMutation = useMutation({
    mutationFn: async (id) => (await api.delete(`/admin/achievements/${id}`)).data,
    onSuccess: () => {
      success('Achievement deleted.');
      queryClient.invalidateQueries({ queryKey: ['adminPublications'] });
      queryClient.invalidateQueries({ queryKey: ['publicPublications'] });
      queryClient.invalidateQueries({ queryKey: ['homeBundle'] });
    },
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
            Module 7: Research & Academic Achievements
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Manage peer-reviewed surgical publications, conference podiums, video techniques, and awards.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-slate-200/80 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab('publications')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'publications'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'text-slate-600 hover:text-brand-navy'
            }`}
          >
            Publications ({publications.length})
          </button>
          <button
            onClick={() => setActiveTab('achievements')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'achievements'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'text-slate-600 hover:text-brand-navy'
            }`}
          >
            Honors & Awards ({achievements.length})
          </button>
        </div>
      </div>

      {activeTab === 'publications' ? (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-heading font-bold text-brand-navy">Scientific Publications</h2>
            {!isEditingPub && (
              <button
                onClick={() => setIsEditingPub(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-teal text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>Add Publication</span>
              </button>
            )}
          </div>

          {isEditingPub && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                createPubMutation.mutate(pubForm);
              }}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-premium space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={pubForm.title}
                    onChange={(e) => setPubForm({ ...pubForm, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Journal / Conference *</label>
                  <input
                    type="text"
                    required
                    value={pubForm.journalOrConference}
                    onChange={(e) => setPubForm({ ...pubForm, journalOrConference: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Year *</label>
                  <input
                    type="text"
                    required
                    value={pubForm.year}
                    onChange={(e) => setPubForm({ ...pubForm, year: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Category</label>
                  <select
                    value={pubForm.category}
                    onChange={(e) => setPubForm({ ...pubForm, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                  >
                    <option value="Published Paper">Published Paper</option>
                    <option value="Conference Presentation">Conference Presentation</option>
                    <option value="Video Presentation">Video Presentation</option>
                    <option value="Under Review">Under Review</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">DOI (optional)</label>
                  <input
                    type="text"
                    value={pubForm.doi}
                    onChange={(e) => setPubForm({ ...pubForm, doi: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsEditingPub(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold"
                >
                  Save Publication
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {publications.map((pub) => (
              <div
                key={pub._id}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-subtle flex items-start justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-brand-teal font-semibold mb-1">
                    <span className="px-2 py-0.5 rounded bg-brand-teal-light text-brand-teal-dark text-[10px]">
                      {pub.category}
                    </span>
                    <span>{pub.year}</span>
                  </div>
                  <h4 className="text-sm font-bold text-brand-navy leading-snug">{pub.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{pub.journalOrConference}</p>
                </div>
                <button
                  onClick={() => {
                    if (window.confirm('Delete this publication?')) deletePubMutation.mutate(pub._id);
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
            <h2 className="text-lg font-heading font-bold text-brand-navy">Honors, Medals & Awards</h2>
            {!isEditingAch && (
              <button
                onClick={() => setIsEditingAch(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-orange text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>Add Honor / Award</span>
              </button>
            )}
          </div>

          {isEditingAch && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                createAchMutation.mutate(achForm);
              }}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-premium space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Award Title *</label>
                  <input
                    type="text"
                    required
                    value={achForm.title}
                    onChange={(e) => setAchForm({ ...achForm, title: e.target.value })}
                    placeholder="e.g. Gold Medal — Best Surgical Technique"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Organization / Event *</label>
                  <input
                    type="text"
                    required
                    value={achForm.organizationOrConference}
                    onChange={(e) => setAchForm({ ...achForm, organizationOrConference: e.target.value })}
                    placeholder="SESKON 2026, Kochi"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Year *</label>
                  <input
                    type="text"
                    required
                    value={achForm.year}
                    onChange={(e) => setAchForm({ ...achForm, year: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={achForm.description}
                    onChange={(e) => setAchForm({ ...achForm, description: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsEditingAch(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold"
                >
                  Save Award
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.map((ach) => (
              <div
                key={ach._id}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-brand-orange-light text-brand-orange">
                      {ach.awardType || 'Award'}
                    </span>
                    <span className="text-xs font-bold text-slate-400">{ach.year}</span>
                  </div>
                  <h4 className="text-sm font-bold text-brand-navy mb-1">{ach.title}</h4>
                  <p className="text-xs font-semibold text-brand-teal">{ach.organizationOrConference}</p>
                  <p className="text-xs text-slate-500 mt-2">{ach.description}</p>
                </div>
                <div className="pt-3 mt-3 border-t flex justify-end">
                  <button
                    onClick={() => {
                      if (window.confirm('Delete this award?')) deleteAchMutation.mutate(ach._id);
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

export default ResearchCMS;

