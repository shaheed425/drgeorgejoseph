import React, { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import ConsultationForm from '../../components/home/ConsultationForm';
import { getServiceCoverImage } from '../../constants/serviceImages';
import { buildConditionNavAndMap } from '../../data/conditionsGuide';
import {
  Activity,
  Zap,
  ShieldCheck,
  Bone,
  Layers,
  Crosshair,
  HeartPulse,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  ChevronLeft,
  Calendar,
  X,
} from 'lucide-react';

const iconMap = {
  Activity,
  Zap,
  ShieldCheck,
  Bone,
  Layers,
  Crosshair,
  HeartPulse,
  Sparkles,
};

const renderFormattedClinicalText = (rawText) => {
  if (!rawText) return null;
  const lines = String(rawText)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <div className="space-y-2.5">
      {lines.map((line, idx) => {
        // Bullet line (•, -, *)
        if (/^[•\-*]\s*/.test(line)) {
          const clean = line.replace(/^[•\-*]\s*/, '');
          const colonIdx = clean.indexOf(':');
          const hasLabel = colonIdx > 0 && colonIdx < 45;
          return (
            <div
              key={idx}
              className="flex items-start gap-2.5 pl-3 py-1.5 rounded-xl bg-white/80 border border-slate-200/70 text-xs sm:text-sm text-brand-text leading-relaxed"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-2 shrink-0" />
              <span>
                {hasLabel ? (
                  <>
                    <strong className="font-bold text-brand-navy">
                      {clean.slice(0, colonIdx + 1)}
                    </strong>
                    {clean.slice(colonIdx + 1)}
                  </>
                ) : (
                  clean
                )}
              </span>
            </div>
          );
        }

        // Question or short section heading
        const isQuestion = line.endsWith('?') && line.length < 110;
        const isShortHeading =
          line.length < 48 &&
          !line.endsWith('.') &&
          !line.endsWith(':') &&
          !/^[a-z]/.test(line);

        if (isQuestion || isShortHeading) {
          return (
            <h5
              key={idx}
              className={`text-sm sm:text-base font-heading font-bold text-brand-navy flex items-center gap-2 ${
                idx > 0 ? 'pt-3 border-t border-slate-200/70' : ''
              }`}
            >
              <span className="w-1 h-4 rounded-full bg-brand-teal shrink-0" />
              <span>{line}</span>
            </h5>
          );
        }

        // Labeled paragraph (e.g., "Injury: A fall on...", "Wear and tear: ...")
        const colonIdx = line.indexOf(':');
        const hasPrefixLabel =
          colonIdx > 0 && colonIdx < 36 && !line.slice(0, colonIdx).includes('.');

        return (
          <p key={idx} className="text-xs sm:text-sm text-brand-text leading-relaxed">
            {hasPrefixLabel ? (
              <>
                <strong className="font-semibold text-brand-navy">
                  {line.slice(0, colonIdx + 1)}
                </strong>
                {line.slice(colonIdx + 1)}
              </>
            ) : (
              line
            )}
          </p>
        );
      })}
    </div>
  );
};

const toConditionSlug = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const getYouTubeEmbedUrl = (rawUrl) => {
  if (!rawUrl) return null;
  try {
    const u = new URL(String(rawUrl).trim());
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    let videoId = '';
    if (host === 'youtu.be') {
      videoId = u.pathname.replace(/^\//, '').split('/')[0];
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (u.pathname === '/watch') {
        videoId = u.searchParams.get('v') || '';
      } else if (u.pathname.startsWith('/embed/')) {
        videoId = u.pathname.split('/embed/')[1]?.split('/')[0] || '';
      } else if (u.pathname.startsWith('/shorts/')) {
        videoId = u.pathname.split('/shorts/')[1]?.split('/')[0] || '';
      }
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  } catch {
    return null;
  }
};

export const ServiceDetail = () => {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [openFaq, setOpenFaq] = useState(null);
  const [activeCondition, setActiveCondition] = useState(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ['serviceDetail', slug],
    queryFn: async () => {
      const res = await api.get(`/public/services/${slug}`);
      return res.data;
    },
  });

  const { data: settings } = useQuery({
    queryKey: ['publicSettings'],
    queryFn: async () => {
      const res = await api.get('/public/settings');
      return res.data.settings || {};
    },
    staleTime: 5 * 60 * 1000,
  });

  const service = data?.service;
  const relatedServices = data?.relatedServices || [];
  const requestedConditionSlug = searchParams.get('condition');

  useEffect(() => {
    if (!service || !requestedConditionSlug) return;
    const targetSlug = toConditionSlug(requestedConditionSlug);
    const list = (service.conditionsTreated || [])
      .map((item) => {
        if (typeof item === 'string') {
          return { name: item, description: '', images: [], subItems: [] };
        }
        if (item && typeof item === 'object') {
          const rawImages = [
            ...(Array.isArray(item.images) ? item.images : []),
            item.imageUrl || item.image || '',
          ]
            .map((u) => String(u || '').trim())
            .filter(Boolean);
          const subItems = Array.isArray(item.subItems)
            ? item.subItems
                .filter((s) => s && typeof s === 'object')
                .map((s) => ({
                  heading: s.heading || s.question || s.title || '',
                  content: s.content || s.answer || s.body || '',
                  imageUrl: s.imageUrl || s.image || '',
                }))
                .filter((s) => s.heading || s.content || s.imageUrl)
            : [];
          return {
            name: item.name || item.title || '',
            description: item.description || item.writeUp || '',
            images: [...new Set(rawImages)],
            subItems,
          };
        }
        return null;
      })
      .filter((c) => c && c.name);

    const matched = list.find((c) => {
      const cSlug = toConditionSlug(c.name);
      return (
        cSlug === targetSlug ||
        cSlug === `${targetSlug}s` ||
        `${cSlug}s` === targetSlug ||
        cSlug.includes(targetSlug) ||
        targetSlug.includes(cSlug)
      );
    });

    if (matched && (matched.description || matched.images?.length > 0 || matched.youtubeUrls?.length > 0 || matched.subItems?.length > 0)) {
      setActiveCondition(matched);
      return;
    }

    const { detailMap } = buildConditionNavAndMap(settings?.conditionGuides);
    const fallbackGuide = detailMap[targetSlug];
    if (fallbackGuide) {
      setActiveCondition({
        name: matched?.name || fallbackGuide.title,
        description: fallbackGuide.subtitle || '',
        images: (fallbackGuide.images || []).map((im) => im.src).filter(Boolean),
        youtubeUrls: [],
        subItems: (fallbackGuide.sections || []).map((sec) => ({
          heading: sec.heading,
          content: sec.body,
          imageUrl: '',
        })),
      });
    }
  }, [service, requestedConditionSlug, settings]);

  const closeConditionModal = () => {
    setActiveCondition(null);
    if (searchParams.has('condition')) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('condition');
      setSearchParams(nextParams, { replace: true });
    }
  };

  if (isLoading) {
    return (
      <div className="pt-32 pb-24 text-center">
        <div className="w-12 h-12 border-4 border-brand-teal border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm font-semibold text-brand-muted">Loading clinical service guide...</p>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="pt-32 pb-24 max-w-xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-heading font-bold text-brand-navy mb-2">Service Not Found</h2>
        <p className="text-sm text-brand-muted mb-6">
          The requested orthopaedic procedure or specialty page is currently unavailable or inactive.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 bg-brand-navy text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to All Specialties</span>
        </Link>
      </div>
    );
  }

  const Icon = iconMap[service.icon] || Activity;

  const normalizedConditions = (service.conditionsTreated || [])
    .map((item) => {
      if (typeof item === 'string') {
        return { name: item, description: '', images: [], subItems: [] };
      }
      if (item && typeof item === 'object') {
        const rawImages = [
          ...(Array.isArray(item.images) ? item.images : []),
          item.imageUrl || item.image || '',
        ]
          .map((u) => String(u || '').trim())
          .filter(Boolean);
        const subItems = Array.isArray(item.subItems)
          ? item.subItems
              .filter((s) => s && typeof s === 'object')
              .map((s) => ({
                heading: s.heading || s.question || s.title || '',
                content: s.content || s.answer || s.body || '',
                imageUrl: s.imageUrl || s.image || '',
              }))
              .filter((s) => s.heading || s.content || s.imageUrl)
          : [];
        const rawYoutube = Array.isArray(item.youtubeUrls) ? item.youtubeUrls : [];
        const youtubeUrls = [...new Set(rawYoutube.map((u) => String(u || '').trim()).filter(Boolean))];
        return {
          name: item.name || item.title || '',
          description: item.description || item.writeUp || '',
          images: [...new Set(rawImages)],
          youtubeUrls,
          subItems,
        };
      }
      return { name: '', description: '', images: [], youtubeUrls: [], subItems: [] };
    })
    .filter((c) => c.name);

  const hasConditionDetails = normalizedConditions.some(
    (c) =>
      Boolean(
        c.description ||
          c.images?.length > 0 ||
          c.youtubeUrls?.length > 0 ||
          c.subItems?.length > 0
      )
  );

  return (
    <div className="pt-24 pb-16 bg-white">
      <SEO
        title={`${service.title} | Dr. George Joseph Orthopaedics`}
        description={service.shortDescription}
      />

      {/* Clean Compact Header */}
      <section className="bg-brand-soft py-10 sm:py-12 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal hover:text-brand-navy mb-4 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>All Orthopaedic Specialties</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark text-[11px] font-bold uppercase tracking-wider mb-2.5">
                <Icon className="w-3.5 h-3.5" />
                <span>{service.category || 'Specialty'}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-brand-navy tracking-tight">
                {service.title}
              </h1>
              <p className="text-sm sm:text-base text-brand-muted mt-2 leading-relaxed max-w-2xl">
                {service.shortDescription}
              </p>
            </div>

            <Link
              to="/contact#consultation"
              className="inline-flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white px-5 py-3 rounded-xl text-xs font-bold shadow-subtle transition-all shrink-0 w-full sm:w-auto"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Consultation</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Focused Single-Column Content */}
      <section className="py-10 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Service Banner Visual */}
          <div className="rounded-3xl overflow-hidden border border-slate-200/80 shadow-card bg-slate-100 aspect-[21/9]">
            <img
              src={getServiceCoverImage(service)}
              alt={service.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/services/other-orthopaedic-services.webp';
              }}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Overview */}
          <div>
            <h2 className="text-xl font-heading font-bold text-brand-navy mb-3">
              Overview
            </h2>
            <p className="text-sm sm:text-base text-brand-text leading-relaxed">
              {service.overview}
            </p>
          </div>

          {/* Conditions Treated */}
          {(service.conditionsWriteUp || normalizedConditions.length > 0) && (
            <div className="p-6 sm:p-7 rounded-3xl bg-brand-soft border border-slate-200/80">
              <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-brand-navy mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                <span>Conditions Treated</span>
              </h3>

              {service.conditionsWriteUp && (
                <p
                  className={`text-sm sm:text-base text-brand-text leading-relaxed whitespace-pre-line ${normalizedConditions.length > 0 ? 'mb-5' : ''
                    }`}
                >
                  {service.conditionsWriteUp}
                </p>
              )}

              {normalizedConditions.length > 0 && (
                hasConditionDetails ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {normalizedConditions.map((condition, idx) => {
                      const imgs = condition.images || [];
                      const subs = condition.subItems || [];
                      const yts = condition.youtubeUrls || [];
                      const hasExtra = Boolean(
                        condition.description ||
                          imgs.length > 0 ||
                          yts.length > 0 ||
                          subs.length > 0
                      );
                      const totalImages =
                        imgs.length + subs.filter((s) => s.imageUrl).length;
                      const totalVideos = yts.length;
                      const previewText =
                        condition.description ||
                        subs[0]?.heading ||
                        subs[0]?.content ||
                        '';

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => hasExtra && setActiveCondition(condition)}
                          className={`text-left p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-subtle transition-all flex flex-col justify-between gap-3 ${
                            hasExtra
                              ? 'hover:border-brand-teal/60 hover:shadow-card cursor-pointer group'
                              : 'cursor-default'
                          }`}
                        >
                          <div className="space-y-2 w-full">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-2.5 min-w-0">
                                <span className="w-2 h-2 rounded-full bg-brand-teal mt-1.5 shrink-0" />
                                <h4 className="text-sm sm:text-base font-heading font-bold text-brand-navy leading-snug group-hover:text-brand-teal-dark transition-colors">
                                  {condition.name}
                                </h4>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {totalImages > 0 && (
                                  <span className="px-2 py-0.5 rounded-full bg-brand-teal-light text-brand-teal-dark text-[10px] font-bold">
                                    {totalImages} {totalImages === 1 ? 'img' : 'imgs'}
                                  </span>
                                )}
                                {totalVideos > 0 && (
                                  <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-200 text-[10px] font-bold">
                                    {totalVideos} {totalVideos === 1 ? 'video' : 'videos'}
                                  </span>
                                )}
                              </div>
                            </div>

                            {previewText && (
                              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed pl-4 line-clamp-2">
                                {previewText}
                              </p>
                            )}
                          </div>

                          {hasExtra && (
                            <div className="pl-4 flex items-center justify-between pt-2 border-t border-slate-100 w-full">
                              <span className="text-[11px] font-semibold text-slate-400">
                                {subs.length > 0
                                  ? `${subs.length} detailed ${
                                      subs.length === 1 ? 'section' : 'sections'
                                    }`
                                  : 'Clinical Guide'}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-teal-dark group-hover:translate-x-0.5 transition-transform">
                                <span>View Details</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {normalizedConditions.map((condition, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-text">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-2 shrink-0" />
                        <span>{condition.name}</span>
                      </li>
                    ))}
                  </ul>
                )
              )}
            </div>
          )}

          {/* Compact FAQs */}
          {service.faqs?.length > 0 && (
            <div>
              <h3 className="text-lg font-heading font-bold text-brand-navy mb-4 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-brand-teal" />
                <span>Common Questions</span>
              </h3>
              <div className="space-y-2.5">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 overflow-hidden bg-white"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-brand-navy hover:bg-slate-50 transition-colors"
                      >
                        <span className="text-xs sm:text-sm">{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-brand-teal' : ''
                            }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-xs sm:text-sm text-brand-muted leading-relaxed border-t border-slate-100 pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Compact Bottom Consultation CTA */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-brand-navy to-brand-navy-dark text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-heading font-bold text-white">
                Need a consultation for {service.title}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Schedule an OPD visit with Dr. George Joseph at Father Muller Medical College, Mangalore or Concetta Hospital, Kinnigoli.
              </p>
            </div>
            <Link
              to="/contact#consultation"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white text-xs font-bold shrink-0 transition-colors"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Condition Full-Detail Modal */}
      {activeCondition && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeConditionModal}
        >
          <div
            className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[88vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 sm:px-8 sm:py-5 bg-brand-navy-dark text-white flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2DD4BF] block">
                  {service.title}
                </span>
                <h3 className="text-lg sm:text-xl font-heading font-extrabold truncate mt-0.5">
                  {activeCondition.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeConditionModal}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
                aria-label="Close condition details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              {/* Top-Level Condition Images */}
              {activeCondition.images?.length > 0 && (
                <div
                  className={`grid gap-4 ${
                    activeCondition.images.length > 1
                      ? 'grid-cols-1 sm:grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {activeCondition.images.map((imgSrc, imgIdx) => (
                    <div
                      key={imgIdx}
                      className="rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/90 flex items-center justify-center max-h-72"
                    >
                      <img
                        src={imgSrc}
                        alt={`${activeCondition.name} ${imgIdx + 1}`}
                        className="w-full h-full max-h-72 object-contain"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* General Condition Write-Up */}
              {activeCondition.description && (
                <div className="p-5 sm:p-6 rounded-2xl bg-brand-soft border border-slate-200/80">
                  {renderFormattedClinicalText(activeCondition.description)}
                </div>
              )}

              {/* Nested Sub-Sections (Image first, then Heading & Content) */}
              {activeCondition.subItems?.length > 0 && (
                <div className="space-y-5">
                  {activeCondition.subItems.map((sub, subIdx) => (
                    <div
                      key={subIdx}
                      className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-subtle space-y-4"
                    >
                      {sub.imageUrl && (
                        <div className="rounded-xl overflow-hidden bg-slate-50 border border-slate-200/80 flex items-center justify-center max-h-72">
                          <img
                            src={sub.imageUrl}
                            alt={sub.heading || `${activeCondition.name} detail ${subIdx + 1}`}
                            className="w-full h-full max-h-72 object-contain"
                          />
                        </div>
                      )}
                      {sub.heading && (
                        <h4 className="text-base sm:text-lg font-heading font-bold text-brand-navy flex items-center gap-2">
                          <span className="w-1.5 h-5 rounded-full bg-brand-teal shrink-0" />
                          <span>{sub.heading}</span>
                        </h4>
                      )}
                      {sub.content && renderFormattedClinicalText(sub.content)}
                    </div>
                  ))}
                </div>
              )}

              {/* Embedded YouTube Videos for this Condition */}
              {activeCondition.youtubeUrls?.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-heading font-bold uppercase tracking-wider text-brand-navy">
                    Patient Education Videos
                  </h4>
                  <div
                    className={`grid gap-4 ${
                      activeCondition.youtubeUrls.length > 1
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1'
                    }`}
                  >
                    {activeCondition.youtubeUrls.map((ytUrl, ytIdx) => {
                      const embedUrl = getYouTubeEmbedUrl(ytUrl);
                      if (!embedUrl) return null;
                      return (
                        <div
                          key={`${ytUrl}-${ytIdx}`}
                          className="rounded-2xl overflow-hidden border border-slate-200 bg-black aspect-video shadow-subtle"
                        >
                          <iframe
                            src={embedUrl}
                            title={`${activeCondition.name} Video ${ytIdx + 1}`}
                            className="w-full h-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            loading="lazy"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceDetail;

