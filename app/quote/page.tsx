import type { Metadata } from 'next';
import "@/app/marketing.css";
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import FloatingCallButton from '@/components/FloatingCallButton';
import QuotePageHero from '@/components/QuotePageHero';
import QuoteFormSection from '@/components/QuoteFormSection';
import { submitQuote } from './actions';

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description: "Request a free quote for junk removal or moving help in Columbus, OH. Fast response, transparent pricing. Student-owned, affordable, and reliable service.",
  openGraph: {
    title: "Get a Free Quote — Campus Muscle",
    description: "Request a free quote for junk removal or moving help in Columbus, OH. Fast response, transparent pricing.",
  },
  alternates: {
    canonical: "/quote",
  },
};

export default function QuotePage() {
  return (
    <div className="cm min-h-screen">
      <NavBar />
      
      <main>
        <QuotePageHero />
        <QuoteFormSection onSubmit={submitQuote} />
      </main>
      
      <Footer />
      
      {/* Mobile Floating Call Button */}
      <FloatingCallButton />
    </div>
  );
}