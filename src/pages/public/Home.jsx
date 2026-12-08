import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import SEO from '../../components/common/SEO';
import Hero from '../../components/home/Hero';
import TrustHighlights from '../../components/home/TrustHighlights';
import AboutSnippet from '../../components/home/AboutSnippet';
import ServicesGrid from '../../components/home/ServicesGrid';
import TestimonialsSection from '../../components/home/TestimonialsSection';
import ConsultationForm from '../../components/home/ConsultationForm';

export const Home = () => {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['homeBundle'],
    queryFn: async () => {
      const res = await api.get('/public/home');
      return res.data;
    },
  });

  const home = data?.home || {};
  const profile = data?.profile || {};
  const services = data?.services || [];
  const testimonials = data?.testimonials || [];

  return (
    <div className="min-h-screen">
      <SEO
        title="STRIDE — Dr. George Joseph | Consultant Orthopaedic Surgeon"
        description="Dr. George Joseph (MBBS, MS Ortho, ISAKOS Fellow, FIFA Dip) — Consultant Orthopaedic Surgeon & Specialist in Sports Injuries, Joint Replacement at Father Muller Medical College, Mangalore & Concetta Hospital, Kinnigoli."
      />

      {/* Hero Section (Preserved) */}
      <Hero />

      {/* Trust Highlights */}
      {home.sectionsVisibility?.highlights !== false && (
        <TrustHighlights highlights={home.highlights} />
      )}

      {/* Services Section */}
      {home.sectionsVisibility?.services !== false && (
        <ServicesGrid services={services} isLoading={isLoading} isError={isError} onRetry={refetch} />
      )}

      {/* About Section */}
      {home.sectionsVisibility?.about !== false && (
        <AboutSnippet profile={profile} />
      )}

      {/* Testimonials */}
      {home.sectionsVisibility?.testimonials !== false && (
        <TestimonialsSection testimonials={testimonials} isLoading={isLoading} />
      )}

      {/* Consultation Booking */}
      <section id="consultation" className="py-12 sm:py-16 bg-brand-soft scroll-mt-20 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationForm />
        </div>
      </section>
    </div>
  );
};

export default Home;

