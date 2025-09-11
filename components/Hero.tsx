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
    <section className={cn(theme.spacing.section, "md:py-32 bg-gradient-to-br from-[#FFF6EE] via-[#FFFBF4] to-[#F2E4DE]", className)}>
      <div className={theme.spacing.container}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-[#000E0D] leading-tight">
                Junk Removal & Moving Help
              </h1>
              <p className="text-xl text-[#9F4C49] leading-relaxed">
                Student Owned & Operated • Affordable, dependable, ready when you are.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:+13304324056"
                className={cn("inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg text-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:ring-offset-2", theme.effects.button.primary, theme.effects.shadow.glow)}
                aria-label="Call Campus Muscle at 330-432-4056"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                Call or Text 330-432-4056
              </a>
              
              <Button
                variant="outline"
                size="lg"
                onClick={onGetQuote}
                className={cn("inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold border-2 border-[#9F4C49] hover:border-[#D91D18]", theme.effects.button.secondary)}
              >
                <FileText className="w-5 h-5" aria-hidden="true" />
                Get a Free Quote
              </Button>
            </div>

            {/* Service Area */}
            <p className="text-lg text-[#9F4C49]">
              <span className="font-semibold text-[#000E0D]">Service Area:</span> Columbus + Suburbs
            </p>
          </div>

          {/* QR Code Placeholder / Visual */}
          <div className="flex justify-center md:justify-end">
            <div className="w-80 h-80 bg-[#FFFBF4] rounded-lg flex items-center justify-center border border-[#F2E4DE] shadow-lg">
              {/* QR Code placeholder - Colorist will replace with actual QR */}
              <div className="text-center text-[#9F4C49]">
                <div className="w-32 h-32 bg-[#F2E4DE] rounded-lg mx-auto mb-4 border-2 border-dashed border-[#CCA09C]"></div>
                <p className="text-sm font-medium text-[#000E0D]">QR Code Placeholder</p>
                <p className="text-xs">Scan for instant contact</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}