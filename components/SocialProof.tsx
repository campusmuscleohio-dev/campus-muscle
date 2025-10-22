'use client';

import { cn } from '@/lib/utils';
import { Star, Quote } from 'lucide-react';
import { theme } from '@/lib/theme';

interface TestimonialProps {
  name: string;
  location: string;
  text: string;
  rating: number;
}

function Testimonial({ name, location, text, rating }: TestimonialProps) {
  return (
    <div className={cn("bg-[#FFFBF4] p-4 md:p-5 rounded-lg border border-[#F2E4DE] hover:shadow-lg transition-all duration-300 group", theme.effects.shadow.soft)}>
      <div className="flex items-center gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={cn(
              "w-4 h-4",
              i < rating ? "fill-yellow-400 text-yellow-400" : "text-[#CCA09C]"
            )}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="mb-4">
        <Quote className="w-4 h-4 text-[#CCA09C] mb-2 group-hover:text-[#D91D18] transition-colors" aria-hidden="true" />
        <p className="text-sm text-[#000E0D] leading-relaxed">{text}</p>
      </div>

      <div className="border-t pt-3">
        <p className="text-sm font-semibold text-[#000E0D]">{name}</p>
        <p className="text-xs text-[#9F4C49]">{location}</p>
      </div>
    </div>
  );
}

interface SocialProofProps {
  className?: string;
}

export default function SocialProof({ className }: SocialProofProps) {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      location: "Short North, Columbus",
      text: "These guys were awesome! Cleaned out my entire basement in 2 hours. They were very professional and fun to talk to.",
      rating: 5
    },
    {
      name: "Mike Johnson",
      location: "Dublin, OH",
      text: "Cool dudes. Showed up on time. Did a nice job. I would definitely recommend.",
      rating: 5
    },
    {
      name: "Jennifer Chen",
      location: "German Village",
      text: "Quick response, affordable pricing, and they worked around my schedule. Mikey and his team were able to remove everything in short order. Highly recommend!",
      rating: 5
    }
  ];

  const stats = [
    { number: "4.8★", label: "Average Rating" },
    { number: "24hr", label: "Response Time" },
    { number: "100%", label: "On Time Arrival" },
    { number: "100%", label: "Satisfaction Rate" }
  ];

  return (
    <section className={cn(theme.spacing.section, "bg-[#FFFBF4]", className)}>
      <div className={theme.spacing.container}>
        <div className="text-center mb-10 md:mb-12">
          <h2 className={cn("text-3xl md:text-4xl font-bold mb-3", theme.gradients.text.heading)}>
            What Our Customers Say
          </h2>
          <p className="text-base md:text-lg text-[#9F4C49] max-w-3xl mx-auto">
            Don&apos;t just take our word for it. See why Columbus residents trust Campus Muscle.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-10 md:mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={cn("text-2xl md:text-3xl font-bold mb-2", theme.gradients.text.primary)}>
                {stat.number}
              </div>
              <div className="text-[#9F4C49]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {testimonials.map((testimonial, index) => (
            <Testimonial
              key={index}
              name={testimonial.name}
              location={testimonial.location}
              text={testimonial.text}
              rating={testimonial.rating}
            />
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-10 md:mt-12 text-center">
          <div className={cn("inline-flex flex-col md:flex-row items-center gap-4 md:gap-6 p-4 bg-[#FFFBF4] rounded-lg border border-[#F2E4DE]", theme.effects.shadow.soft)}>
            <div className="text-center">
              <div className="text-sm md:text-base font-semibold text-[#000E0D]">Fully Insured</div>
              <div className="text-sm text-[#9F4C49]">Liability Coverage</div>
            </div>
            <div className="w-full md:w-px h-px md:h-8 bg-[#F2E4DE]"></div>
            <div className="text-center">
              <div className="text-sm md:text-base font-semibold text-[#000E0D]">Local Students</div>
              <div className="text-sm text-[#9F4C49]">OSU & Community</div>
            </div>
            <div className="w-full md:w-px h-px md:h-8 bg-[#F2E4DE]"></div>
            <div className="text-center">
              <div className="text-sm md:text-base font-semibold text-[#000E0D]">Same Day Service</div>
              <div className="text-sm text-[#9F4C49]">Often Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}