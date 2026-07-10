'use client';

import { cn } from '@/lib/utils';
import { Phone, FileText } from 'lucide-react';
import { theme } from '@/lib/theme';
import Link from 'next/link';

interface CTASectionProps {
  className?: string;
}

export default function CTASection({ className }: CTASectionProps) {
  return (
    <section className={cn(theme.spacing.section, "text-[#FFF6EE]", theme.gradients.hero, className)}>
      <div className={cn(theme.spacing.container, "text-center")}>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-base md:text-lg text-[#CCA09C]">
              Don&apos;t let junk removal and moving tasks pile up. Get a free quote today and see why Columbus chooses Campus Muscle.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col lg:flex-row gap-3 justify-center">
            <a
              href="tel:+16145003420"
              className={cn("inline-flex items-center justify-center gap-2 h-14 lg:h-12 px-6 bg-[#FFF6EE] text-[#D91D18] rounded-lg hover:bg-[#FFFBF4] hover:text-[#9C1B17] transition-all text-base font-semibold focus:outline-none focus:ring-2 focus:ring-[#FFF6EE] focus:ring-offset-2 focus:ring-offset-[#9C1B17]", theme.effects.shadow.glow)}
              aria-label="Call Campus Muscle at 614-500-3420"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              Call or Text 614-500-3420
            </a>

            <Link
              href="/quote"
              className={cn("inline-flex items-center justify-center gap-2 h-14 lg:h-12 px-6 text-base font-semibold border-2 border-[#FFF6EE] text-[#FFF6EE] hover:bg-[#FFF6EE] hover:text-[#D91D18] transition-all focus:ring-[#FFF6EE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFF6EE] focus:ring-offset-2 focus:ring-offset-[#9C1B17]", theme.effects.shadow.glow)}
            >
              <FileText className="w-5 h-5" aria-hidden="true" />
              Get a Free Quote
            </Link>
          </div>

          {/* Value Props */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 md:pt-8 border-t border-[#9F4C49]/50">
            <div className="text-center">
              <div className="text-sm md:text-base font-semibold mb-2">Support Local Students</div>
              <p className="text-[#CCA09C] text-sm">
                Help hardworking students earn while they learn. Student-owned means affordable, dependable service.
              </p>
            </div>
            <div className="text-center">
              <div className="text-sm md:text-base font-semibold mb-2">Get It Done Right</div>
              <p className="text-[#CCA09C] text-sm">
                Professional service with the energy and dedication of students. Quality work, every time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}