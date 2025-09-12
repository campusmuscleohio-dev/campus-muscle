'use client';

import { cn } from '@/lib/utils';
import { Phone, Mail, MapPin } from 'lucide-react';
import { theme } from '@/lib/theme';
import Image from 'next/image';

interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={cn("text-[#FFF6EE]", theme.gradients.hero, className)}>
      {/* Tagline Bar */}
      <div className="border-t border-[#9F4C49]/50 bg-gradient-to-r from-[#9C1B17] to-[#000E0D]">
        <div className={cn(theme.spacing.container, "py-4")}>
          <div className="text-center">
            <div className="text-base font-bold text-[#FFF6EE] mb-2">
              SUPPORT LOCAL STUDENTS. GET IT DONE RIGHT.
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-[#CCA09C] text-sm">
                © {currentYear} Campus Muscle. All rights reserved.
              </p>
              <div className="flex items-center gap-6 text-sm text-[#CCA09C]">
                <span>Fully Insured</span>
                <span>•</span>
                <span>Same Day Service Available</span>
                <span>•</span>
                <span>Free Quotes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
}