import React from 'react';
import { RefreshCw, Inbox, AlertCircle } from 'lucide-react';

/**
 * Reusable shimmer skeleton grid for dynamic card sections while backend data loads.
 */
export const CardGridSkeleton = ({
  count = 4,
  colsClass = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  heightClass = 'h-[250px]',
  dark = false,
}) => (
  <div className={`grid ${colsClass} gap-5 sm:gap-6`}>
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className={`${heightClass} rounded-2xl p-6 animate-pulse flex flex-col justify-between ${
          dark
            ? 'bg-white/[0.06] border border-white/10'
            : 'bg-brand-soft/80 border border-slate-200/70'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className={`w-11 h-11 rounded-xl ${dark ? 'bg-white/10' : 'bg-slate-200/80'}`} />
          <div className={`w-14 h-5 rounded-full ${dark ? 'bg-white/10' : 'bg-slate-200/80'}`} />
        </div>
        <div className="space-y-2.5">
          <div className={`h-3 w-20 rounded ${dark ? 'bg-white/10' : 'bg-slate-200/80'}`} />
          <div className={`h-5 w-3/4 rounded ${dark ? 'bg-white/15' : 'bg-slate-200'}`} />
          <div className={`h-3 w-full rounded ${dark ? 'bg-white/10' : 'bg-slate-200/80'}`} />
          <div className={`h-3 w-2/3 rounded ${dark ? 'bg-white/10' : 'bg-slate-200/80'}`} />
        </div>
      </div>
    ))}
  </div>
);

/**
 * Clean empty or backend-error fallback card with optional retry action.
 */
export const SectionEmptyOrError = ({
  isError = false,
  onRetry,
  emptyTitle = 'No records available',
  emptyMessage = 'Content will appear here once published.',
  errorMessage = 'Unable to load this section right now. Please check your connection and try again.',
  icon: Icon = Inbox,
}) => (
  <div className="text-center py-12 px-6 bg-brand-soft/70 rounded-2xl border border-slate-200/80">
    {isError ? (
      <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2.5" />
    ) : (
      <Icon className="w-8 h-8 text-slate-300 mx-auto mb-2.5" />
    )}
    <h3 className="text-sm sm:text-base font-heading font-bold text-brand-navy">
      {isError ? 'Connection Delayed' : emptyTitle}
    </h3>
    <p className="text-xs sm:text-sm text-brand-muted mt-1 max-w-md mx-auto">
      {isError ? errorMessage : emptyMessage}
    </p>
    {isError && onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-navy hover:bg-brand-navy-dark text-white text-xs font-semibold transition-colors"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Try Again</span>
      </button>
    )}
  </div>
);

