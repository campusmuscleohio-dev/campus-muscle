'use client';

import { cn } from '@/lib/utils';
import { Phone } from 'lucide-react';
import { theme } from '@/lib/theme';
import CampusMuscleLogo from './CampusMuscleLogo';

interface NavBarProps {
  className?: string;
}

export default function NavBar({ className }: NavBarProps) {
  return (
    <header className={cn("sticky top-0 z-50 w-full border-b border-[#F2E4DE] bg-[#FFFBF4]/95 backdrop-blur-sm shadow-md", className)}>
      <div className={cn(theme.spacing.container, "h-16 flex items-center justify-between")}>
        {/* Logo */}
        <div className="flex items-center">
          <CampusMuscleLogo size="sm" showTagline={false} />
        </div>

        {/* Phone CTA */}
        <a
          href="tel:+13304324056"
          className={cn("inline-flex items-center gap-2 h-11 md:h-9 px-4 md:px-3 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:ring-offset-2", theme.effects.button.primary, theme.effects.shadow.glow)}
          aria-label="Call Campus Muscle at 330-432-4056"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span className="font-medium text-sm md:text-xs">330-432-4056</span>
        </a>
      </div>
    </header>
  );
}