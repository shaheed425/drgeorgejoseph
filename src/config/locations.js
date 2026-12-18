export const DEFAULT_CONTACT_PHONE = '+91 97787 71606';

export const CLINIC_LOCATIONS = [
  {
    id: 'father-muller',
    name: 'Father Muller Medical College, Mangalore',
    shortName: 'Father Muller, Mangalore',
    address: 'Father Muller Medical College Hospital, Kankanady, Mangaluru, Karnataka 575002',
    timings: 'Monday – Saturday: 09:00 AM – 04:00 PM (OPD Consultation)',
    contactPhone: DEFAULT_CONTACT_PHONE,
    mapUrl: 'https://maps.app.goo.gl/8MfH8VMUzmCRJ88F6?g_st=iw',
    embedUrl:
      'https://maps.google.com/maps?q=Father%20Muller%20Medical%20College%20Hospital%2C%20Mangalore&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 'concetta-kinnigoli',
    name: 'Concetta Hospital, Kinnigoli',
    shortName: 'Concetta Hospital, Kinnigoli',
    address: 'Concetta Hospital, Kinnigoli, Dakshina Kannada, Karnataka 574150',
    timings: 'Monday – Saturday: 09:00 AM – 04:00 PM (OPD Consultation)',
    contactPhone: DEFAULT_CONTACT_PHONE,
    mapUrl:
      'https://maps.google.com/maps/place//data=!4m2!3m1!1s0x3ba350a13025ca43:0x5e943877c6373126?entry=s&sa=X&ved=2ahUKEwjKlozIl7mYAxUP2TgGHd-TGfkQ4kB6BAgdEAA&hl=en',
    embedUrl:
      'https://maps.google.com/maps?q=Concetta%20Hospital%20Kinnigoli&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
];

const toSlugId = (text, idx) =>
  String(text || `location-${idx + 1}`)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `location-${idx + 1}`;

export const getClinicLocations = (settings) => {
  const raw = settings?.clinicLocations;
  if (!Array.isArray(raw) || raw.length === 0) {
    return CLINIC_LOCATIONS;
  }
  const normalized = raw
    .filter((loc) => loc && (loc.name || loc.address))
    .map((loc, idx) => {
      const name = String(loc.name || `Consultation Center ${idx + 1}`).trim();
      const address = String(loc.address || name).trim();
      const query = encodeURIComponent(address || name);
      return {
        id: String(loc.id || toSlugId(name, idx)),
        name,
        shortName: String(loc.shortName || name).trim(),
        address,
        timings: String(loc.timings || settings?.clinicHours || '').trim(),
        contactPhone: String(loc.contactPhone || settings?.contactPhone || DEFAULT_CONTACT_PHONE).trim(),
        mapUrl: String(loc.mapUrl || `https://maps.google.com/?q=${query}`).trim(),
        embedUrl: String(
          loc.embedUrl || `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`
        ).trim(),
      };
    });

  return normalized.length > 0 ? normalized : CLINIC_LOCATIONS;
};
