'use client';

import { useState } from 'react';
import NavBar from '@/components/NavBar';
import Hero from '@/components/Hero';
import ServicesGrid from '@/components/ServicesGrid';
import HowItWorks from '@/components/HowItWorks';
import ServiceArea from '@/components/ServiceArea';
import SocialProof from '@/components/SocialProof';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import FloatingCallButton from '@/components/FloatingCallButton';
import QuoteForm from '@/components/QuoteForm';

// JSON-LD structured data for local business (moved outside component to avoid hydration issues)
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Campus Muscle",
  "description": "Student Owned & Operated junk removal and moving help serving Columbus + suburbs. Affordable, dependable, ready when you are.",
  "telephone": "+1-330-432-4056",
  "areaServed": {
    "@type": "City",
    "name": "Columbus",
    "addressRegion": "OH",
    "addressCountry": "US"
  },
  "serviceType": [
    "Junk Removal",
    "Space Cleanouts",
    "Moving Help",
    "Full-Service Moves",
    "Load & Unload Labor",
    "Single-Item Pickup"
  ],
  "knowsAbout": [
    "junk removal",
    "moving help"
  ],
  "priceRange": "$",
  "openingHours": [
    "Mo-Sa 08:00-20:00",
    "Su 10:00-18:00"
  ]
};

export default function Home() {
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false);

  const openQuoteForm = () => setIsQuoteFormOpen(true);
  const closeQuoteForm = () => setIsQuoteFormOpen(false);

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      {/* Page Content */}
      <div className="min-h-screen">
        <NavBar />
        
        <main>
          <Hero onGetQuote={openQuoteForm} />
          <ServicesGrid />
          <HowItWorks />
          <ServiceArea />
          <SocialProof />
          <CTASection onGetQuote={openQuoteForm} />
        </main>
        
        <Footer />
        
        {/* Mobile Floating Call Button */}
        <FloatingCallButton />
        
        {/* Quote Form Modal */}
        <QuoteForm 
          isOpen={isQuoteFormOpen} 
          onClose={closeQuoteForm}
        />
      </div>
    </>
  );
}
