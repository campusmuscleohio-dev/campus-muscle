'use client';

import { cn } from '@/lib/utils';
import { MessageSquare, Calendar, Truck, CheckCircle } from 'lucide-react';
import { theme } from '@/lib/theme';

interface StepProps {
  number: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

function Step({ number, icon, title, description }: StepProps) {
  return (
    <div className="text-center space-y-4">
      {/* Step Number */}
      <div className={cn("inline-flex items-center justify-center w-12 h-12 text-[#FFF6EE] rounded-full text-xl font-bold mb-4", theme.effects.button.primary)}>
        {number}
      </div>
      
      {/* Icon */}
      <div className="flex justify-center">
        <div className="p-3 bg-[#CCA09C]/20 rounded-lg">
          {icon}
        </div>
      </div>
      
      {/* Content */}
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-[#000E0D]">{title}</h3>
        <p className="text-[#9F4C49] max-w-xs mx-auto">{description}</p>
      </div>
    </div>
  );
}

interface HowItWorksProps {
  className?: string;
}

export default function HowItWorks({ className }: HowItWorksProps) {
  const steps = [
    {
      icon: <MessageSquare className="w-6 h-6 text-[#D91D18]" aria-hidden="true" />,
      title: "Request a Quote",
      description: "Call, text, or fill out our form to get a free estimate for your job."
    },
    {
      icon: <Calendar className="w-6 h-6 text-[#D91D18]" aria-hidden="true" />,
      title: "Schedule",
      description: "We'll find a time that works for you, often same-day or next-day service."
    },
    {
      icon: <Truck className="w-6 h-6 text-[#D91D18]" aria-hidden="true" />,
      title: "We Arrive & Do the Heavy Lifting",
      description: "Our student crew arrives on time, handles the heavy lifting, and gets the job done."
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-[#D91D18]" aria-hidden="true" />,
      title: "Done",
      description: "Clean space or completed move - you're free to focus on what matters most."
    }
  ];

  return (
    <section className={cn(theme.spacing.section, "bg-[#FFFBF4]", className)}>
      <div className={theme.spacing.container}>
        <div className="text-center mb-16">
          <h2 className={cn("text-3xl md:text-4xl font-bold mb-4", theme.gradients.text.heading)}>
            How It Works
          </h2>
          <p className="text-xl text-[#9F4C49] max-w-2xl mx-auto">
            Getting your junk removal or moving job completed is simple with our 4-step process.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Step
              key={index}
              number={index + 1}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>

        {/* Connecting Lines - Hidden on mobile */}
        <div className="hidden md:block relative -mt-32 mb-16">
          <div className="absolute top-6 left-1/4 right-1/4 h-0.5 bg-[#CCA09C]"></div>
          <div className="absolute top-6 left-2/4 right-0 h-0.5 bg-[#CCA09C] w-1/4"></div>
          <div className="absolute top-6 left-3/4 h-0.5 bg-[#CCA09C] w-1/4"></div>
        </div>
      </div>
    </section>
  );
}