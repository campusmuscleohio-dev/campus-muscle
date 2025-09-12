import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import FloatingCallButton from '@/components/FloatingCallButton';
import QuotePageHero from '@/components/QuotePageHero';
import QuoteFormSection from '@/components/QuoteFormSection';

export default function QuotePage() {
  return (
    <div className="min-h-screen">
      <NavBar />
      
      <main>
        <QuotePageHero />
        <QuoteFormSection />
      </main>
      
      <Footer />
      
      {/* Mobile Floating Call Button */}
      <FloatingCallButton />
    </div>
  );
}