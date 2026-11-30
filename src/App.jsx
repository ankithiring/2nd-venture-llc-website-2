import React, { useState } from 'react';
import { siteData as initialSiteData } from './data/siteData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CompaniesMarquee } from './components/CompaniesMarquee';
import { AboutSection } from './components/AboutSection';
import { ServicesGrid } from './components/ServicesGrid';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [data] = useState(initialSiteData);
  const [selectedServiceForContact, setSelectedServiceForContact] = useState('');

  const handleSelectServiceForContact = (serviceTitle) => {
    setSelectedServiceForContact(serviceTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetSelectedService = () => {
    setSelectedServiceForContact('');
  };

  return (
    <div className="min-h-screen bg-base text-text-primary flex flex-col relative selection:bg-brand-red/30 selection:text-white font-body">
      {/* Dynamic Navigation */}
      <Navbar
        navigation={data.navigation}
        company={data.company}
        contact={data.contact}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero
          hero={data.hero}
          company={data.company}
        />

        {/* 2. Companies We Work With & Trusted Clients (Continuous Horizontal Marquee) */}
        <CompaniesMarquee />

        {/* 3. Core Staffing Services Grid (Immediately after Hero & Client Logos) */}
        <ServicesGrid
          services={data.services}
          onSelectServiceForContact={handleSelectServiceForContact}
        />

        {/* 4. Why Choose Us Section (Key Strengths & 6 Staffing Delivery Pillars) */}
        <WhyChooseUs
          whyChooseUs={data.whyChooseUs}
        />

        {/* 5. 4-Step Structured Staffing Workflow (How It Works Timeline) */}
        <ProcessSection
          process={data.process}
        />

        {/* 6. About Us Section (Company Mission, Specialization & Vetting Rigor) */}
        <AboutSection
          aboutUs={data.aboutUs}
        />

        {/* 7. Client Success Stories & Staffing Outcomes Carousel */}
        <TestimonialsCarousel
          testimonials={data.testimonials}
        />

        {/* 8. Interactive SwiftHire-Referenced FAQs */}
        <FaqSection
          faq={data.faq}
        />

        {/* 9. Employer-Centric Staffing Request Contact Section */}
        <ContactSection
          contact={data.contact}
          selectedService={selectedServiceForContact}
          onResetSelectedService={handleResetSelectedService}
        />
      </main>

      {/* Dynamic Footer */}
      <Footer
        company={data.company}
        navigation={data.navigation}
        services={data.services}
        contact={data.contact}
        footer={data.footer}
      />
    </div>
  );
}
