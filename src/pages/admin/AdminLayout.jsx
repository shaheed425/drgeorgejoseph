import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import StrideLogo from '../../components/common/StrideLogo';
import {
  LayoutDashboard,
  User,
  Activity,
  FileText,
  MessageSquare,
  Image as ImageIcon,
  Award,
  Inbox,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Stethoscope,
  ListTree,
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/dr-portal/dashboard', icon: LayoutDashboard },
  { name: 'Enquiries', path: '/dr-portal/enquiries', icon: Inbox },
  { name: 'Profile & Timeline', path: '/dr-portal/profile', icon: User },
  { name: 'Services', path: '/dr-portal/services', icon: Activity },
  { name: 'Condition Guides', path: '/dr-portal/condition-guides', icon: Stethoscope },
  { name: 'Top Menu & Nav', path: '/dr-portal/top-nav', icon: ListTree },
  { name: 'Health Blog', path: '/dr-portal/blogs', icon: FileText },
  { name: 'Awards & Research', path: '/dr-portal/research', icon: Award },
  { name: 'Gallery', path: '/dr-portal/gallery', icon: ImageIcon },
  { name: 'Testimonials', path: '/dr-portal/testimonials', icon: MessageSquare },
  { name: 'Contact & Footer', path: '/dr-portal/settings', icon: Settings },
];

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-slate-50 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-brand-navy-dark text-slate-300 border-r border-slate-800/90 shrink-0 h-full overflow-hidden">
        {/* Brand Logo Lockup */}
        <div className="px-5 py-5 border-b border-slate-800/80 shrink-0">
          <StrideLogo light link={false} />
          <span className="text-[10px] uppercase font-bold tracking-[0.18em] text-brand-teal mt-2 block">
            Doctor Admin Console
          </span>
        </div>

        {/* Scrollable Nav Items */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-brand-teal text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer Area: User Card & Logout */}
        <div className="p-3.5 border-t border-slate-800/80 shrink-0 bg-brand-navy-dark">
          <div className="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 mb-2.5">
            <span className="block text-[11px] font-bold text-white truncate">
              {user?.name || 'Administrator'}
            </span>
            <span className="block text-[10px] text-brand-teal truncate">
              {user?.email || 'admin@strideortho.com'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/10 transition-colors"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={logout}
              className="p-2 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Topbar */}
      <div className="lg:hidden bg-brand-navy-dark text-white p-4 flex items-center justify-between border-b border-slate-800 sticky top-0 z-40">
        <StrideLogo light link={false} />
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
          aria-label="Toggle admin menu"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer / Floating Card from the Right */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end items-start p-3 sm:p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="relative z-10 w-full max-w-xs sm:max-w-sm h-auto max-h-[calc(100vh-2rem)] bg-brand-navy-dark text-white rounded-3xl shadow-2xl border border-slate-700/80 p-5 flex flex-col overflow-hidden animate-in slide-in-from-right duration-300">
            {/* Header with Logo and Close */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-800 shrink-0">
              <StrideLogo light link={false} />
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Nav Items */}
            <div className="overflow-y-auto py-2.5 my-1.5 scrollbar-thin scrollbar-thumb-slate-700 space-y-1 max-h-[50vh]">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-brand-teal text-white shadow-sm'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>

            {/* User Info & Actions */}
            <div className="pt-3.5 border-t border-slate-800 shrink-0 space-y-2.5">
              <div className="px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="block text-[11px] font-bold text-white truncate">
                  {user?.name || 'Administrator'}
                </span>
                <span className="block text-[10px] text-brand-teal truncate">
                  {user?.email || 'admin@strideortho.com'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 transition-colors"
                >
                  <span>Live Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={logout}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 overflow-y-auto lg:h-full">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;

