'use client';

import { cn } from '@/lib/utils';
import { Instagram, Facebook } from 'lucide-react';
import { theme } from '@/lib/theme';

interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={cn("text-[#FFF6EE]", theme.gradients.hero, className)}>
      {/* Tagline Bar */}
      <div className="border-t border-[#9F4C49]/50 bg-gradient-to-r from-[#9C1B17] to-[#000E0D]">
        <div className={cn(theme.spacing.container, "py-6 md:py-4")}>
          <div className="text-center">
            <div className="flex flex-col items-center gap-4 mb-4">
              <div className="text-sm md:text-base font-bold text-[#FFF6EE]">
                SUPPORT LOCAL STUDENTS. GET IT DONE RIGHT.
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <a
                  href="https://www.instagram.com/campus.muscle/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("inline-flex items-center gap-2 h-11 md:h-9 px-4 md:px-3 rounded-lg text-[#FFF6EE] border border-[#9F4C49]/40 transition-all duration-300 hover:border-[#D91D18] hover:bg-[#9F4C49]/20", theme.effects.shadow.glow)}
                  aria-label="Follow Campus Muscle on Instagram"
                >
                  <Instagram className="w-5 h-5" />
                  <span className="font-medium text-sm">@campus.muscle</span>
                </a>
                <a
                  href="https://www.facebook.com/p/Campus-Muscle-61579305714924/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("inline-flex items-center gap-2 h-11 md:h-9 px-4 md:px-3 rounded-lg text-[#FFF6EE] border border-[#9F4C49]/40 transition-all duration-300 hover:border-[#D91D18] hover:bg-[#9F4C49]/20", theme.effects.shadow.glow)}
                  aria-label="Follow Campus Muscle on Facebook"
                >
                  <Facebook className="w-5 h-5" />
                  <span className="font-medium text-sm">Campus Muscle</span>
                </a>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-[#CCA09C] text-sm">
                © {currentYear} Campus Muscle. All rights reserved.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-6 text-sm text-[#CCA09C]">
                <span>Fully Insured</span>
                <span className="hidden sm:inline">•</span>
                <span>Same Day Service Available</span>
                <span className="hidden sm:inline">•</span>
                <span>Free Quotes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
}