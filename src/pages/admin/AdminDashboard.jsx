import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import api from '../../api/client';
import {
  Inbox,
  Activity,
  FileText,
  MessageSquare,
  Image as ImageIcon,
  Award,
  Settings,
  ArrowRight,
  Calendar,
  AlertCircle,
  Plus,
} from 'lucide-react';

export const AdminDashboard = () => {
  const { data } = useQuery({
    queryKey: ['adminDashboardStats'],
    queryFn: async () => {
      const res = await api.get('/admin/dashboard/stats');
      return res.data;
    },
  });

  const stats = data?.stats || {};
  const recentEnquiries = data?.recentEnquiries || [];

  const kpis = [
    {
      label: 'New Enquiries',
      value: stats.newEnquiries || 0,
      sub: `${stats.totalEnquiries || 0} total submissions`,
      icon: Inbox,
      to: '/dr-portal/enquiries',
      accent: 'bg-amber-50 text-amber-600 border-amber-100',
      valueColor: 'text-amber-600',
    },
    {
      label: 'Active Services',
      value: stats.publishedServices || 0,
      sub: 'Clinical procedures live',
      icon: Activity,
      to: '/dr-portal/services',
      accent: 'bg-teal-50 text-brand-teal border-teal-100',
      valueColor: 'text-brand-navy',
    },
    {
      label: 'Health Blogs',
      value: stats.totalBlogs || 0,
      sub: 'Published patient guides',
      icon: FileText,
      to: '/dr-portal/blogs',
      accent: 'bg-blue-50 text-brand-blue border-blue-100',
      valueColor: 'text-brand-navy',
    },
    {
      label: 'Pending Reviews',
      value: stats.pendingTestimonials || 0,
      sub: 'Awaiting consent approval',
      icon: MessageSquare,
      to: '/dr-portal/testimonials',
      accent: 'bg-orange-50 text-brand-orange border-orange-100',
      valueColor: 'text-brand-navy',
    },
  ];

  const quickActions = [
    {
      label: 'Write a New Health Blog',
      desc: 'Publish patient guides & articles',
      to: '/dr-portal/blogs',
      icon: FileText,
      iconBg: 'bg-blue-50 text-brand-blue',
    },
    {
      label: 'Manage Services & Procedures',
      desc: 'Update clinical specialties',
      to: '/dr-portal/services',
      icon: Activity,
      iconBg: 'bg-teal-50 text-brand-teal',
    },
    {
      label: 'Add Awards & Publications',
      desc: 'Trophies, medals & papers',
      to: '/dr-portal/research',
      icon: Award,
      iconBg: 'bg-amber-50 text-brand-orange',
    },
    {
      label: 'Upload Gallery Photos',
      desc: 'Conferences, workshops & events',
      to: '/dr-portal/gallery',
      icon: ImageIcon,
      iconBg: 'bg-purple-50 text-purple-600',
    },
    {
      label: 'Review Patient Testimonials',
      desc: 'Approve or add feedback',
      to: '/dr-portal/testimonials',
      icon: MessageSquare,
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Update Contact & Footer',
      desc: 'Phone, WhatsApp, map & hours',
      to: '/dr-portal/settings',
      icon: Settings,
      iconBg: 'bg-slate-100 text-slate-600',
    },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-subtle p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-teal bg-brand-teal-light px-2.5 py-1 rounded-full mb-2">
            STRIDE Practice Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-navy tracking-tight">
            Welcome back, Dr. George Joseph
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Manage your clinical services, health blog articles, awards, gallery, and consultation enquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to="/dr-portal/blogs"
            className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Blog Post</span>
          </Link>
          <Link
            to="/dr-portal/enquiries"
            className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-all"
          >
            <Inbox className="w-4 h-4 text-teal-300" />
            <span>Enquiries ({stats.newEnquiries || 0})</span>
          </Link>
        </div>
      </div>

      {/* Clean 4-Column KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link
              key={kpi.label}
              to={kpi.to}
              className="group bg-white p-5 rounded-2xl border border-slate-200/90 shadow-subtle hover:shadow-card hover:border-brand-teal/40 transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  {kpi.label}
                </span>
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${kpi.accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div>
                <span className={`text-3xl font-heading font-extrabold ${kpi.valueColor}`}>
                  {kpi.value}
                </span>
                <span className="block text-[11px] text-slate-500 mt-1 group-hover:text-brand-teal transition-colors">
                  {kpi.sub}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions & Recent Consultation Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Quick Actions */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-subtle">
          <h3 className="text-base font-heading font-bold text-brand-navy mb-1">
            Quick Actions
          </h3>
          <p className="text-xs text-brand-muted mb-5">
            Jump directly to common content updates
          </p>

          <div className="space-y-2.5">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.to}
                  to={action.to}
                  className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-brand-soft/60 hover:bg-brand-teal-light/50 border border-slate-200/70 hover:border-brand-teal/40 transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${action.iconBg}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-brand-navy group-hover:text-brand-teal-dark truncate">
                        {action.label}
                      </span>
                      <span className="block text-[11px] text-slate-500 truncate">
                        {action.desc}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-teal group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Consultation Leads */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-subtle">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-heading font-bold text-brand-navy">
                Recent Consultation Enquiries
              </h3>
              <p className="text-xs text-brand-muted">
                Latest patient consultation requests
              </p>
            </div>
            <Link
              to="/dr-portal/enquiries"
              className="text-xs font-bold text-brand-teal hover:text-brand-navy inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {recentEnquiries.length === 0 ? (
              <div className="py-12 text-center">
                <AlertCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs text-slate-400">No recent enquiries found.</p>
              </div>
            ) : (
              recentEnquiries.map((enq) => (
                <div
                  key={enq._id}
                  className="py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/70 px-2 -mx-2 rounded-xl transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-brand-navy truncate">
                        {enq.fullName}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          enq.status === 'New'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : enq.status === 'Scheduled'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                      <span>{enq.phone}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        {enq.preferredDate}
                      </span>
                    </div>
                  </div>

                  <Link
                    to="/dr-portal/enquiries"
                    className="text-xs font-semibold text-brand-blue hover:text-brand-navy shrink-0 px-3 py-1.5 rounded-lg hover:bg-brand-blue-light/60 transition-colors"
                  >
                    Open →
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

