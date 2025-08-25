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
    <div className={cn("bg-white p-6 rounded-lg border border-neutral-200 hover:shadow-lg transition-all duration-300 group", theme.effects.shadow.soft)}>
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={cn(
              "w-4 h-4",
              i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            )}
            aria-hidden="true"
          />
        ))}
      </div>
      
      <div className="mb-4">
        <Quote className="w-5 h-5 text-red-400 mb-2 group-hover:text-red-500 transition-colors" aria-hidden="true" />
        <p className="text-text-700 leading-relaxed">{text}</p>
      </div>
      
      <div className="border-t pt-4">
        <p className="font-semibold text-text-900">{name}</p>
        <p className="text-sm text-text-600">{location}</p>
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
      text: "These guys were amazing! Cleaned out my entire basement in just 2 hours. Professional, friendly, and way more affordable than the big companies. Definitely calling them again!",
      rating: 5
    },
    {
      name: "Mike Johnson",
      location: "Dublin, OH",
      text: "Needed help moving a few heavy pieces of furniture. The students were hardworking and handled everything carefully. Great to support local students while getting excellent service.",
      rating: 5
    },
    {
      name: "Jennifer Chen",
      location: "German Village",
      text: "Quick response, fair pricing, and they worked around my schedule. Removed all my old furniture and appliances with a smile. Highly recommend Campus Muscle!",
      rating: 5
    }
  ];

  const stats = [
    { number: "500+", label: "Jobs Completed" },
    { number: "4.9★", label: "Average Rating" },
    { number: "24hr", label: "Response Time" },
    { number: "100%", label: "Satisfaction Rate" }
  ];

  return (
    <section className={cn(theme.spacing.section, "bg-background-100", className)}>
      <div className={theme.spacing.container}>
        <div className="text-center mb-16">
          <h2 className={cn("text-3xl md:text-4xl font-bold mb-4", theme.gradients.text.heading)}>
            What Our Customers Say
          </h2>
          <p className="text-xl text-text-600 max-w-3xl mx-auto">
            Don't just take our word for it. See why Columbus residents trust Campus Muscle.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={cn("text-3xl md:text-4xl font-bold mb-2", theme.gradients.text.primary)}>
                {stat.number}
              </div>
              <div className="text-text-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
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
        <div className="mt-16 text-center">
          <div className={cn("inline-flex items-center gap-8 p-6 bg-white rounded-lg border border-neutral-200", theme.effects.shadow.soft)}>
            <div className="text-center">
              <div className="text-lg font-semibold text-text-900">Fully Insured</div>
              <div className="text-sm text-text-600">Liability Coverage</div>
            </div>
            <div className="w-px h-8 bg-neutral-300"></div>
            <div className="text-center">
              <div className="text-lg font-semibold text-text-900">Local Students</div>
              <div className="text-sm text-text-600">OSU & Community</div>
            </div>
            <div className="w-px h-8 bg-neutral-300"></div>
            <div className="text-center">
              <div className="text-lg font-semibold text-text-900">Same Day Service</div>
              <div className="text-sm text-text-600">Often Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}