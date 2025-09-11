'use client';

import { cn } from '@/lib/utils';
import { Phone, Mail, MapPin } from 'lucide-react';
import { theme } from '@/lib/theme';

interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={cn("text-[#FFF6EE]", theme.gradients.hero, className)}>
      {/* Main Footer Content */}
      <div className={cn(theme.spacing.container, "py-12")}>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div>
              <h3 className={cn("text-2xl font-bold mb-2", theme.gradients.text.primary)}>Campus Muscle</h3>
              <p className="text-[#CCA09C]">Student Owned & Operated</p>
            </div>
            <p className="text-[#CCA09C] max-w-sm">
              Columbus's trusted student-owned junk removal and moving help specialists. 
              Affordable, dependable, ready when you are.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact</h4>
            <div className="space-y-3">
              <a 
                href="tel:+13304324056"
                className="flex items-center gap-3 text-[#CCA09C] hover:text-[#FFF6EE] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFF6EE] focus:ring-offset-2 focus:ring-offset-[#000E0D] rounded"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>330-432-4056</span>
              </a>
              
              <div className="flex items-center gap-3 text-[#CCA09C]">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Columbus + Suburbs</span>
              </div>
              
              <div className="flex items-center gap-3 text-[#CCA09C]">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Available 8 AM - 8 PM (Mon-Sat)</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Services</h4>
            <div className="grid grid-cols-1 gap-2">
              <span className="text-[#CCA09C]">Junk Removal</span>
              <span className="text-[#CCA09C]">Space Cleanouts</span>
              <span className="text-[#CCA09C]">Moving Help</span>
              <span className="text-[#CCA09C]">Full Moves</span>
              <span className="text-[#CCA09C]">Load/Unload Labor</span>
              <span className="text-[#CCA09C]">Single-Item Pickup</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tagline Bar */}
      <div className="border-t border-[#9F4C49]/50 bg-gradient-to-r from-[#9C1B17] to-[#000E0D]">
        <div className={cn(theme.spacing.container, "py-6")}>
          <div className="text-center">
            <div className="text-lg font-bold text-[#FFF6EE] mb-2">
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