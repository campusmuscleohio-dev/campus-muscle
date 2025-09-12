import { cn } from '@/lib/utils';
import { theme } from '@/lib/theme';

interface QuotePageHeroProps {
  className?: string;
}

export default function QuotePageHero({ className }: QuotePageHeroProps) {
  return (
    <section className={cn("py-16 md:py-20 bg-gradient-to-br from-[#FFF6EE] via-[#FFFBF4] to-[#F2E4DE]", className)}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-[#000E0D] leading-tight">
            Get Your Free Quote
          </h1>
          <p className="text-lg text-[#9F4C49] leading-relaxed">
            Fill out the form below and we'll get back to you with a personalized quote
          </p>
        </div>
      </div>
    </section>
  );
}