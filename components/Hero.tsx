'use client';

import { cn } from '@/lib/utils';
import { Phone, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { theme } from '@/lib/theme';

interface HeroProps {
  className?: string;
  onGetQuote?: () => void;
}

export default function Hero({ className, onGetQuote }: HeroProps) {
  return (
    <section className={cn(theme.spacing.section, "md:py-32 bg-gradient-to-br from-background-50 via-background-100 to-background-200", className)}>
      <div className={theme.spacing.container}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-text-900 leading-tight">
                Junk Removal & Moving Help
              </h1>
              <p className="text-xl text-text-600 leading-relaxed">
                Student Owned & Operated • Affordable, dependable, ready when you are.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:+13304324056"
                className={cn("inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg text-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2", theme.effects.button.primary, theme.effects.shadow.glow)}
                aria-label="Call Campus Muscle at 330-432-4056"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                Call or Text 330-432-4056
              </a>
              
              <Button
                variant="outline"
                size="lg"
                onClick={onGetQuote}
                className={cn("inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold border-2 border-red-600 hover:border-red-700", theme.effects.button.secondary)}
              >
                <FileText className="w-5 h-5" aria-hidden="true" />
                Get a Free Quote
              </Button>
            </div>

            {/* Service Area */}
            <p className="text-lg text-text-600">
              <span className="font-semibold">Service Area:</span> Columbus + Suburbs
            </p>
          </div>

          {/* QR Code Placeholder / Visual */}
          <div className="flex justify-center md:justify-end">
            <div className="w-80 h-80 bg-background-200 rounded-lg flex items-center justify-center border border-background-300 shadow-lg">
              {/* QR Code placeholder - Colorist will replace with actual QR */}
              <div className="text-center text-text-500">
                <div className="w-32 h-32 bg-background-300 rounded-lg mx-auto mb-4 border-2 border-dashed border-red-300"></div>
                <p className="text-sm font-medium">QR Code Placeholder</p>
                <p className="text-xs">Scan for instant contact</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}