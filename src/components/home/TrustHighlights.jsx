import React from 'react';
import { GraduationCap, Award, ShieldCheck, Activity } from 'lucide-react';

const iconMap = {
  GraduationCap,
  graduationcap: GraduationCap,
  Activity,
  activity: Activity,
  ShieldCheck,
  shieldcheck: ShieldCheck,
  Award,
  award: Award,
};

const getIconComponent = (icon) => {
  if (typeof icon === 'function') return icon;
  if (typeof icon === 'string') {
    const matched = iconMap[icon] || iconMap[icon.toLowerCase()];
    if (matched) return matched;
  }
  return Award;
};

const defaultHighlights = [
  {
    title: 'MS Orthopaedics',
    subtitle: 'Father Muller Medical College',
    badge: 'Post Graduate Specialist',
    icon: 'GraduationCap',
    image: '/highlights/ms-ortho.svg',
  },
  {
    title: 'ISAKOS Fellowship',
    subtitle: 'Arthroscopy & Sports Surgery',
    badge: 'Subspecialty Accredited',
    icon: 'Activity',
    image: '/highlights/isakos.svg',
  },
  {
    title: 'FIFA Diploma',
    subtitle: 'Football & Sports Medicine',
    badge: 'Sports Science',
    icon: 'ShieldCheck',
    image: '/highlights/fifa.svg',
  },
];

// Resolves dedicated high-resolution aspect artwork for each trust credential
const getAspectImage = (item, idx) => {
  const t = (item.title || '').toLowerCase();
  const b = (item.badge || '').toLowerCase();
  const ic = typeof item.icon === 'string' ? item.icon : '';

  if (t.includes('isakos') || t.includes('fellowship') || b.includes('subspecialty') || ic === 'Activity' || idx === 1) {
    return '/isakos-logo.webp';
  }
  if (t.includes('fifa') || t.includes('sports medicine') || b.includes('sports science') || ic === 'ShieldCheck' || idx === 2) {
    return '/fifa-logo.webp';
  }
  if (item.image) return item.image;
  if (t.includes('ms ortho') || b.includes('post graduate') || ic === 'GraduationCap' || idx === 0) {
    return '/highlights/ms-ortho.svg';
  }
  if (t.includes('gold') || t.includes('medal') || b.includes('surgical technique') || ic === 'Award' || idx === 3) {
    return '/highlights/gold-medal.svg';
  }
  return null;
};

export const TrustHighlights = ({ highlights = defaultHighlights }) => {
  const rawItems = highlights && highlights.length > 0 ? highlights : defaultHighlights;
  const displayItems = rawItems.filter((item) => {
    const t = (item.title || '').toLowerCase();
    const b = (item.badge || '').toLowerCase();
    return !t.includes('gold') && !t.includes('medal') && !b.includes('surgical technique');
  });

  if (displayItems.length === 0) return null;

  return (
    <section id="highlights" className="py-8 sm:py-10 bg-white border-y border-slate-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 3-Column Grid on Tablet/Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
          {displayItems.map((item, idx) => {
            const aspectImg = getAspectImage(item, idx);
            const IconComponent = getIconComponent(item.icon);

            return (
              <div
                key={idx}
                className="group p-3.5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-subtle hover:border-brand-teal/30 hover:shadow-card transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                  {/* Distinctive Aspect Graphic Badge Box */}
                  <div
                    className={`rounded-xl overflow-hidden flex items-center justify-center shrink-0 shadow-subtle group-hover:shadow-card transition-all duration-300 group-hover:scale-105 ${
                      aspectImg === '/isakos-logo.webp'
                        ? 'h-10 sm:h-12 px-2.5 py-1 bg-white border border-slate-200/80 w-fit'
                        : aspectImg === '/fifa-logo.webp'
                          ? 'h-10 sm:h-12 px-2.5 py-1 bg-[#08449c] border border-blue-900/20 w-fit'
                          : 'w-10 h-10 sm:w-12 sm:h-12'
                    }`}
                  >
                    {aspectImg ? (
                      <img
                        src={aspectImg}
                        alt={item.title}
                        className={`${
                          aspectImg === '/isakos-logo.webp' || aspectImg === '/fifa-logo.webp'
                            ? 'h-7 sm:h-8 w-auto'
                            : 'w-full h-full'
                        } object-contain select-none`}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="w-full h-full bg-white group-hover:bg-brand-teal-light text-brand-navy group-hover:text-brand-teal flex items-center justify-center transition-colors">
                        <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                    )}
                  </div>

                  {item.badge && (
                    <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-brand-teal-light text-brand-teal-dark border border-brand-teal/20 w-fit max-w-full truncate">
                      {item.badge}
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-heading font-bold text-brand-navy tracking-tight mb-1 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-brand-muted leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustHighlights;
