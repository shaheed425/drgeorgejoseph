import React from 'react';
import { Helmet } from 'react-helmet-async';

export const SEO = ({
  title = 'STRIDE — Dr. George Joseph | Orthopaedics & Sports Surgery',
  description = 'Dr. George Joseph (MBBS, MS Ortho, ISAKOS Fellow, FIFA Dip) — Consultant Orthopaedic Surgeon & Specialist in Sports Injuries, Joint Replacement at Father Muller Medical College, Mangalore & Concetta Hospital, Kinnigoli.',
  canonicalUrl = '',
  ogType = 'website',
  ogImage = '/stride-logo.webp',
  schemaData = null,
}) => {
  const fullTitle = title.includes('STRIDE') ? title : `${title} | STRIDE — Dr. George Joseph`;

  // Default Physician / MedicalSpecialty JSON-LD Schema
  const defaultDoctorSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    'name': 'Dr. George Joseph',
    'description': 'Consultant Orthopaedic Surgeon and specialist in sports injuries, joint replacement, arthroscopy, and orthopaedic trauma.',
    'medicalSpecialty': ['Orthopedic', 'SportsMedicine'],
    'affiliation': [
      {
        '@type': 'Hospital',
        'name': 'Father Muller Medical College Hospital',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'Kankanady',
          'addressLocality': 'Mangaluru',
          'addressRegion': 'Karnataka',
          'postalCode': '575002',
          'addressCountry': 'IN',
        },
      },
      {
        '@type': 'Hospital',
        'name': 'Concetta Hospital',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'Kinnigoli',
          'addressRegion': 'Karnataka',
          'postalCode': '574150',
          'addressCountry': 'IN',
        },
      },
    ],
    'knowsAbout': [
      'Knee Arthroscopy',
      'ACL Reconstruction',
      'Shoulder Arthroscopy',
      'Orthopaedic Trauma',
      'Joint Preservation',
      'Platelet-Rich Plasma (PRP)',
    ],
  };

  const finalSchema = schemaData || defaultDoctorSchema;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="STRIDE — Dr. George Joseph" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(finalSchema)}
      </script>
    </Helmet>
  );
};

export default SEO;

