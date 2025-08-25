'use client';

import { cn } from '@/lib/utils';
import { Phone, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { theme } from '@/lib/theme';

interface CTASectionProps {
  className?: string;
  onGetQuote?: () => void;
}

export default function CTASection({ className, onGetQuote }: CTASectionProps) {
  return (
    <section className={cn(theme.spacing.section, "text-white", theme.gradients.hero, className)}>
      <div className={cn(theme.spacing.container, "text-center")}>
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-red-100">
              Don't let junk removal and moving tasks pile up. Get a free quote today and see why Columbus chooses Campus Muscle.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+13304324056"
              className={cn("inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-red-600 rounded-lg hover:bg-red-50 hover:text-red-700 transition-all text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-600", theme.effects.shadow.glow)}
              aria-label="Call Campus Muscle at 330-432-4056"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              Call or Text 330-432-4056
            </a>
            
            <Button
              variant="outline"
              size="lg"
              onClick={onGetQuote}
              className={cn("inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold border-2 border-white text-white hover:bg-white hover:text-red-600 transition-all focus:ring-white", theme.effects.shadow.glow)}
            >
              <FileText className="w-5 h-5" aria-hidden="true" />
              Get a Free Quote
            </Button>
          </div>

          {/* Value Props */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-red-700/50">
            <div className="text-center">
              <div className="text-lg font-semibold mb-2">Support Local Students</div>
              <p className="text-red-100 text-sm">
                Help hardworking students earn while they learn. Student-owned means affordable, dependable service.
              </p>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold mb-2">Get It Done Right</div>
              <p className="text-red-100 text-sm">
                Professional service with the energy and dedication of students. Quality work, every time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}