'use client';

import { cn } from '@/lib/utils';
import { Phone } from 'lucide-react';
import { theme } from '@/lib/theme';

interface NavBarProps {
  className?: string;
}

export default function NavBar({ className }: NavBarProps) {
  return (
    <header className={cn("sticky top-0 z-50 w-full border-b border-[#F2E4DE] bg-[#FFFBF4]/95 backdrop-blur-sm shadow-md", className)}>
      <div className={cn(theme.spacing.container, "h-16 flex items-center justify-between")}>
        {/* Logo/Brand */}
        <div className="flex items-center">
          <h1 className={cn("text-2xl font-bold", theme.gradients.text.heading)}>
            Campus Muscle
          </h1>
          <span className="ml-2 text-sm text-[#9F4C49] hidden sm:inline">
            Student Owned & Operated
          </span>
        </div>

        {/* Phone CTA */}
        <a 
          href="tel:+13304324056"
          className={cn("inline-flex items-center gap-2 px-4 py-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:ring-offset-2", theme.effects.button.primary, theme.effects.shadow.glow)}
          aria-label="Call Campus Muscle at 330-432-4056"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span className="font-medium">330-432-4056</span>
        </a>
      </div>
    </header>
  );
}