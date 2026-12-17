import "@/app/marketing.css";
import NavBar from '@/components/NavBar';
import Hero from '@/components/Hero';
import ServicesGrid from '@/components/ServicesGrid';
import HowItWorks from '@/components/HowItWorks';
import ServiceArea from '@/components/ServiceArea';
import SocialProof from '@/components/SocialProof';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import FloatingCallButton from '@/components/FloatingCallButton';

// JSON-LD structured data for local business (moved outside component to avoid hydration issues)
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Campus Muscle",
  "description": "Student Owned & Operated junk removal and moving help serving Columbus + suburbs. Affordable, dependable, ready when you are.",
  "telephone": "+1-614-500-3420",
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
  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      {/* Page Content */}
      <div className="cm min-h-screen">
        <NavBar />
        
        <main>
          <Hero />
          <ServicesGrid />
          <HowItWorks />
          <ServiceArea />
          <SocialProof />
          <CTASection />
        </main>
        
        <Footer />
        
        {/* Mobile Floating Call Button */}
        <FloatingCallButton />
      </div>
    </>
  );
}
