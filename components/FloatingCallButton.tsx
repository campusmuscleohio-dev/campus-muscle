'use client';

import { cn } from '@/lib/utils';
import { Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { theme } from '@/lib/theme';

interface FloatingCallButtonProps {
  className?: string;
}

export default function FloatingCallButton({ className }: FloatingCallButtonProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 300px
      const scrollY = window.scrollY;
      setIsVisible(scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={cn("md:hidden", className)}>
      <a
        href="tel:+13304324056"
        className={cn(
          "fixed bottom-6 right-6 z-50 flex items-center justify-center gap-2 px-4 py-3 text-[#FFF6EE] rounded-full shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:ring-offset-2",
          theme.effects.button.primary,
          theme.effects.shadow.glow,
          isVisible 
            ? "translate-y-0 opacity-100 pointer-events-auto" 
            : "translate-y-4 opacity-0 pointer-events-none"
        )}
        aria-label="Call Campus Muscle at 330-432-4056"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
        <span className="font-semibold text-sm">Call Now</span>
      </a>
    </div>
  );
}