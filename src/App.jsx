import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ErrorBoundary from './components/common/ErrorBoundary';

// Public Layout & Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';
import ScrollToTop from './components/common/ScrollToTop';

// Auto-reload once if a lazy chunk hash is stale after a new build/deploy
const lazyWithRetry = (importer) =>
  lazy(() =>
    importer().catch((err) => {
      const key = 'stride_chunk_retry';
      const hasRetried = sessionStorage.getItem(key);
      if (!hasRetried) {
        sessionStorage.setItem(key, '1');
        window.location.reload();
        return new Promise(() => { });
      }
      sessionStorage.removeItem(key);
      throw err;
    })
  );

// Public Pages (Home eager for instant FCP; secondary routes code-split)
import Home from './pages/public/Home';
const About = lazyWithRetry(() => import('./pages/public/About'));
const Services = lazyWithRetry(() => import('./pages/public/Services'));
const ServiceDetail = lazyWithRetry(() => import('./pages/public/ServiceDetail'));
const ConditionDetail = lazyWithRetry(() => import('./pages/public/ConditionDetail'));
const Research = lazyWithRetry(() => import('./pages/public/Research'));
const Blog = lazyWithRetry(() => import('./pages/public/Blog'));
const BlogDetail = lazyWithRetry(() => import('./pages/public/BlogDetail'));
const Gallery = lazyWithRetry(() => import('./pages/public/Gallery'));
const Contact = lazyWithRetry(() => import('./pages/public/Contact'));
const NotFound = lazyWithRetry(() => import('./pages/public/NotFound'));

// Admin CMS Pages (Code-split for maximum public site speed & zero lag)
const AdminLogin = lazyWithRetry(() => import('./pages/admin/AdminLogin'));
const AdminLayout = lazyWithRetry(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazyWithRetry(() => import('./pages/admin/AdminDashboard'));
const ProfileCMS = lazyWithRetry(() => import('./pages/admin/ProfileCMS'));
const ServicesCMS = lazyWithRetry(() => import('./pages/admin/ServicesCMS'));
const ConditionGuidesCMS = lazyWithRetry(() => import('./pages/admin/ConditionGuidesCMS'));
const TopNavCMS = lazyWithRetry(() => import('./pages/admin/TopNavCMS'));
const BlogCMS = lazyWithRetry(() => import('./pages/admin/BlogCMS'));
const TestimonialsCMS = lazyWithRetry(() => import('./pages/admin/TestimonialsCMS'));
const GalleryCMS = lazyWithRetry(() => import('./pages/admin/GalleryCMS'));
const ResearchCMS = lazyWithRetry(() => import('./pages/admin/ResearchCMS'));
const EnquiryCRM = lazyWithRetry(() => import('./pages/admin/EnquiryCRM'));
const SettingsCMS = lazyWithRetry(() => import('./pages/admin/SettingsCMS'));

// Minimal Suspense Loader (for dark Admin Login screen)
const AdminLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
    <div className="w-8 h-8 border-4 border-brand-teal border-t-transparent rounded-full animate-spin" />
  </div>
);

// Light Content Loader for Admin Console routes (matches AdminLayout bg-slate-50)
const AdminContentLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-brand-teal border-t-transparent rounded-full animate-spin" />
  </div>
);

// Light Full-Screen Loader for Admin Layout shell
const AdminShellLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="w-8 h-8 border-4 border-brand-teal border-t-transparent rounded-full animate-spin" />
  </div>
);

// Minimal Public Route Loader
const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-white">
    <div className="w-8 h-8 border-4 border-brand-teal border-t-transparent rounded-full animate-spin" />
  </div>
);

// Public Root Layout with Navbar, Footer & Floating WhatsApp
const PublicLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

// Protected Admin Route
const ProtectedAdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-4 border-brand-teal border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/dr-portal/login" replace />;
  }

  return children;
};

export const App = () => {
  return (
    <ErrorBoundary>
      <ScrollToTop />
      <Routes>
        {/* Public Pages */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/conditions/:slug" element={<ConditionDetail />} />
          <Route path="/experience" element={<Navigate to="/about" replace />} />
          <Route path="/research" element={<Research />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin Authentication */}
        <Route
          path="/dr-portal/login"
          element={
            <Suspense fallback={<AdminLoader />}>
              <AdminLogin />
            </Suspense>
          }
        />

        {/* Protected Admin Console */}
        <Route
          path="/dr-portal"
          element={
            <ProtectedAdminRoute>
              <Suspense fallback={<AdminShellLoader />}>
                <AdminLayout />
              </Suspense>
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<Navigate to="/dr-portal/dashboard" replace />} />
          <Route
            path="dashboard"
            element={
              <Suspense fallback={<AdminContentLoader />}>
                <AdminDashboard />
              </Suspense>
            }
          />
          <Route
            path="enquiries"
            element={
              <Suspense fallback={<AdminContentLoader />}>
                <EnquiryCRM />
              </Suspense>
            }
          />
          <Route
            path="profile"
            element={
              <Suspense fallback={<AdminContentLoader />}>
                <ProfileCMS />
              </Suspense>
            }
          />
          <Route
            path="services"
            element={
              <Suspense fallback={<AdminContentLoader />}>
                <ServicesCMS />
              </Suspense>
            }
          />
          <Route
            path="condition-guides"
            element={
              <Suspense fallback={<AdminContentLoader />}>
                <ConditionGuidesCMS />
              </Suspense>
            }
          />
          <Route
            path="top-nav"
            element={
              <Suspense fallback={<AdminContentLoader />}>
                <TopNavCMS />
              </Suspense>
            }
          />
          <Route
            path="blogs"
            element={
              <Suspense fallback={<AdminContentLoader />}>
                <BlogCMS />
              </Suspense>
            }
          />
          <Route
            path="testimonials"
            element={
              <Suspense fallback={<AdminContentLoader />}>
                <TestimonialsCMS />
              </Suspense>
            }
          />
          <Route
            path="gallery"
            element={
              <Suspense fallback={<AdminContentLoader />}>
                <GalleryCMS />
              </Suspense>
            }
          />
          <Route
            path="research"
            element={
              <Suspense fallback={<AdminContentLoader />}>
                <ResearchCMS />
              </Suspense>
            }
          />
          <Route
            path="settings"
            element={
              <Suspense fallback={<AdminContentLoader />}>
                <SettingsCMS />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
};

export default App;

