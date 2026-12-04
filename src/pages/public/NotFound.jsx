import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-brand-soft px-4">
      <div className="max-w-md w-full text-center bg-white p-10 rounded-3xl border border-slate-200/90 shadow-card">
        <span className="text-6xl font-extrabold font-heading text-brand-teal">404</span>
        <h1 className="text-2xl font-heading font-bold text-brand-navy mt-4 mb-2">
          Page Not Found
        </h1>
        <p className="text-sm text-brand-muted leading-relaxed mb-8">
          The orthopaedic portfolio page or clinical resource you requested does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-subtle transition-all"
        >
          <Home className="w-4 h-4 text-brand-teal" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

