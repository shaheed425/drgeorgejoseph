import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useToast } from '../../context/ToastContext';
import {
  Inbox,
  Search,
  Filter,
  Download,
  Phone,
  MessageSquare,
  Calendar,
  Clock,
  MapPin,
  Trash2,
  Save,
  CheckCircle2,
  FileText,
  User,
  AlertCircle,
} from 'lucide-react';

export const EnquiryCRM = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [statusDraft, setStatusDraft] = useState('New');

  const { data, isLoading } = useQuery({
    queryKey: ['adminEnquiries', statusFilter, searchQuery],
    queryFn: async () => {
      const params = {};
      if (statusFilter !== 'All') params.status = statusFilter;
      if (searchQuery) params.search = searchQuery;
      const res = await api.get('/admin/enquiries', { params });
      return res.data;
    },
  });

  const enquiries = data?.enquiries || [];
  const total = data?.total || 0;
  const newCount = data?.newCount || 0;

  const updateMutation = useMutation({
    mutationFn: async ({ id, status, internalNotes }) => {
      const res = await api.patch(`/admin/enquiries/${id}`, { status, internalNotes });
      return res.data;
    },
    onSuccess: () => {
      success('Enquiry updated.');
      queryClient.invalidateQueries({ queryKey: ['adminEnquiries'] });
      queryClient.invalidateQueries({ queryKey: ['adminDashboardStats'] });
      if (selectedEnquiry) {
        setSelectedEnquiry((prev) => ({
          ...prev,
          status: statusDraft,
          internalNotes: notesDraft,
        }));
      }
    },
    onError: (err) => error(err.response?.data?.message || 'Update failed.'),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => (await api.delete(`/admin/enquiries/${id}`)).data,
    onSuccess: () => {
      success('Enquiry deleted according to data retention policy.');
      queryClient.invalidateQueries({ queryKey: ['adminEnquiries'] });
      queryClient.invalidateQueries({ queryKey: ['adminDashboardStats'] });
      setSelectedEnquiry(null);
    },
    onError: (err) => error(err.response?.data?.message || 'Delete failed.'),
  });

  const handleSelectEnquiry = (enq) => {
    setSelectedEnquiry(enq);
    setNotesDraft(enq.internalNotes || '');
    setStatusDraft(enq.status || 'New');
  };

  const handleExportCsv = async () => {
    try {
      const response = await api.get('/admin/enquiries/export-csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `stride-enquiries-${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      success('Enquiries CSV exported successfully.');
    } catch (err) {
      error('Failed to export CSV file.');
    }
  };

  const openWhatsApp = (phone, name) => {
    const cleanNumber = phone.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(`Hello ${name}, regarding your orthopaedic consultation request with Dr. George Joseph at STRIDE.`);
    window.open(`https://wa.me/${cleanNumber}?text=${msg}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header & Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
              Module 9: Consultation Enquiry CRM
            </h1>
            {newCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold border border-amber-300">
                {newCount} New
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Track patient requests, schedule appointments, record clinical notes, and coordinate follow-ups.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-brand-navy hover:bg-slate-50 text-xs font-bold shadow-subtle transition-all self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-brand-teal" />
          <span>Export Permitted CSV</span>
        </button>
      </div>

      {/* Filters and Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative max-w-sm w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone or email..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs bg-brand-soft/50 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {['All', 'New', 'Contacted', 'Scheduled', 'Completed', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                statusFilter === st
                  ? 'bg-brand-navy text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Main CRM View: Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List of Enquiries */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 shadow-subtle overflow-hidden">
          <div className="p-4 bg-brand-soft border-b border-slate-200 flex items-center justify-between text-xs text-slate-500 font-bold uppercase tracking-wider">
            <span>Patient Consultation Requests ({enquiries.length})</span>
            <span>Status</span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
            {enquiries.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-400">No consultation enquiries found.</p>
            ) : (
              enquiries.map((enq) => {
                const isSelected = selectedEnquiry?._id === enq._id;
                return (
                  <div
                    key={enq._id}
                    onClick={() => handleSelectEnquiry(enq)}
                    className={`p-4 sm:p-5 cursor-pointer transition-colors flex items-start justify-between gap-4 ${
                      isSelected ? 'bg-brand-soft/80 border-l-4 border-brand-teal' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-brand-navy">{enq.fullName}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                        <span className="font-semibold text-brand-teal">{enq.phone}</span>
                        <span>•</span>
                        <span>Pref. Date: {enq.preferredDate}</span>
                      </div>
                      {enq.message && (
                        <p className="text-xs text-slate-500 mt-1.5 line-clamp-1 italic">
                          "{enq.message}"
                        </p>
                      )}
                    </div>

                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shrink-0 ${
                        enq.status === 'New'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : enq.status === 'Scheduled'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : enq.status === 'Contacted'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : enq.status === 'Completed'
                          ? 'bg-slate-100 text-slate-700'
                          : 'bg-red-50 text-red-600'
                      }`}
                    >
                      {enq.status}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Detail Pane */}
        <div className="lg:col-span-5 sticky top-24">
          {selectedEnquiry ? (
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-premium space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Consultation Lead
                  </span>
                  <h3 className="text-lg font-heading font-bold text-brand-navy">
                    {selectedEnquiry.fullName}
                  </h3>
                </div>
                <button
                  onClick={() => {
                    if (window.confirm('Delete this patient enquiry record?')) {
                      deleteMutation.mutate(selectedEnquiry._id);
                    }
                  }}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-xl"
                  title="Delete Record"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Patient Contacts & Quick Actions */}
              <div className="space-y-2.5 text-xs text-brand-text">
                <div className="flex items-center justify-between p-3 rounded-xl bg-brand-soft border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-brand-teal" />
                    <span className="font-bold text-brand-navy">{selectedEnquiry.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={`tel:${selectedEnquiry.phone.replace(/\s+/g, '')}`}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-bold text-brand-navy hover:bg-slate-50"
                    >
                      Call
                    </a>
                    <button
                      onClick={() => openWhatsApp(selectedEnquiry.phone, selectedEnquiry.fullName)}
                      className="px-2.5 py-1 rounded-lg bg-[#25D366] text-white font-bold hover:bg-[#20ba59]"
                    >
                      WhatsApp
                    </button>
                  </div>
                </div>

                {selectedEnquiry.email && (
                  <div className="p-3 rounded-xl bg-brand-soft border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Email</span>
                    <a href={`mailto:${selectedEnquiry.email}`} className="text-brand-blue font-semibold">
                      {selectedEnquiry.email}
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 rounded-xl bg-brand-soft border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Preferred Date</span>
                    <span className="font-semibold text-brand-navy">{selectedEnquiry.preferredDate}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-brand-soft border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Time Slot</span>
                    <span className="font-semibold text-brand-navy truncate block">{selectedEnquiry.preferredTime}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-brand-soft border border-slate-100">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Hospital Location</span>
                  <span className="font-semibold text-brand-navy">{selectedEnquiry.preferredLocation}</span>
                </div>

                {selectedEnquiry.message && (
                  <div className="p-3 rounded-xl bg-brand-soft border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Patient Message</span>
                    <p className="text-xs text-slate-700 leading-relaxed italic">{selectedEnquiry.message}</p>
                  </div>
                )}
              </div>

              {/* Status & Internal Notes (Must NEVER be public) */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5">
                    Update Enquiry Status
                  </label>
                  <select
                    value={statusDraft}
                    onChange={(e) => setStatusDraft(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                  >
                    <option value="New">New (Unreviewed)</option>
                    <option value="Contacted">Contacted (Spoke to patient)</option>
                    <option value="Scheduled">Scheduled (Confirmed OPD slot)</option>
                    <option value="Completed">Completed (Consultation concluded)</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5 flex items-center justify-between">
                    <span>Clinical Internal Notes</span>
                    <span className="text-[10px] text-amber-600 font-semibold">(Confidential / Admin Only)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="e.g. Advised to bring knee MRI scans on Saturday 10:00 AM..."
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:bg-white"
                  />
                </div>

                <button
                  onClick={() =>
                    updateMutation.mutate({
                      id: selectedEnquiry._id,
                      status: statusDraft,
                      internalNotes: notesDraft,
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white py-2.5 rounded-xl text-xs font-bold shadow-sm"
                >
                  <Save className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Save Status & Internal Notes</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border border-slate-200/90 text-center text-slate-400">
              <Inbox className="w-10 h-10 mx-auto text-slate-300 mb-3" />
              <p className="text-xs">Select any consultation enquiry from the list to view full details and update status.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnquiryCRM;

