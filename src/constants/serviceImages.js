export const SERVICE_COVER_OVERRIDES = {
  'shoulder-arthroscopy': '/services-page/shoulder-arthroscopy.webp',
  'knee-arthroscopy': '/services-page/knee-arthroscopy.webp',
  'sports-injuries': '/services-page/sports-injuries.webp',
  'joint-replacement': '/services-page/joint-replacement.webp',
  'hip-and-ankle-arthroscopy': '/services-page/wrist-and-hip-arthroscopy.webp',
};

export const getServiceCoverImage = (service) =>
  SERVICE_COVER_OVERRIDES[service?.slug] || service?.imageUrl || `/services/${service?.slug}.webp`;
