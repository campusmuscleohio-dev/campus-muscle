'use client';

import { cn } from '@/lib/utils';
import { Phone, FileText } from 'lucide-react';
import { theme } from '@/lib/theme';
import Image from 'next/image';
import Link from 'next/link';

interface HeroProps {
  className?: string;
}

export default function Hero({ className }: HeroProps) {
  return (
    <section className={cn(theme.spacing.section, "md:py-24 bg-gradient-to-br from-[#FFF6EE] via-[#FFFBF4] to-[#F2E4DE]", className)}>
      <div className={theme.spacing.container}>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 flex flex-col justify-center">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-[#000E0D] leading-tight">
                Junk Removal & Moving Help
              </h1>
              <p className="text-base md:text-lg text-[#9F4C49] leading-relaxed">
                Student Owned & Operated • Affordable, dependable, ready when you are.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col lg:flex-row gap-4">
              <a
                href="tel:+13304324056"
                className={cn("inline-flex items-center justify-center gap-2 h-14 lg:h-12 px-6 rounded-lg text-base font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:ring-offset-2", theme.effects.button.primary, theme.effects.shadow.glow)}
                aria-label="Call Campus Muscle at 330-432-4056"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                Call or Text 330-432-4056
              </a>

              <Link
                href="/quote"
                className={cn("inline-flex items-center justify-center gap-2 h-14 lg:h-12 px-6 text-base font-semibold border-2 border-[#9F4C49] hover:border-[#D91D18] rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:ring-offset-2", theme.effects.button.secondary)}
              >
                <FileText className="w-5 h-5" aria-hidden="true" />
                Get a Free Quote
              </Link>
            </div>

            {/* Service Area 
            <p className="text-base text-[#9F4C49]">
              <span className="font-semibold text-[#000E0D]">Service Area:</span> Columbus + Suburbs
            </p>
            */}
          </div>

          {/* Logo Visual */}
          <div className="flex justify-center items-center">
            <Image
              src="/cm_logo_trans.png"
              alt="Campus Muscle - Student Owned & Operated"
              width={320}
              height={213}
              className="w-64 md:w-80 h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}