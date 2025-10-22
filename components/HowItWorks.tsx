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
      <div className={cn("inline-flex items-center justify-center w-12 h-12 md:w-10 md:h-10 text-[#FFF6EE] rounded-full text-lg font-bold mb-3", theme.effects.button.primary)}>
        {number}
      </div>

      {/* Icon */}
      <div className="flex justify-center">
        <div className="p-2 bg-[#CCA09C]/20 rounded-lg">
          {icon}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-2">
        <h3 className="text-base md:text-lg font-semibold text-[#000E0D]">{title}</h3>
        <p className="text-sm text-[#9F4C49] max-w-xs mx-auto">{description}</p>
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
      icon: <MessageSquare className="w-5 h-5 text-[#D91D18]" aria-hidden="true" />,
      title: "Request a Quote",
      description: "Call, text, or fill out our form to get a free estimate for your job."
    },
    {
      icon: <Calendar className="w-5 h-5 text-[#D91D18]" aria-hidden="true" />,
      title: "Schedule",
      description: "We'll find a time that works for you, often same-day or next-day service."
    },
    {
      icon: <Truck className="w-5 h-5 text-[#D91D18]" aria-hidden="true" />,
      title: "We Arrive & Do the Heavy Lifting",
      description: "Our student crew arrives on time, handles the heavy lifting, and gets the job done."
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-[#D91D18]" aria-hidden="true" />,
      title: "Done",
      description: "Clean space or completed move - you're free to focus on what matters most."
    }
  ];

  return (
    <section className={cn(theme.spacing.section, "bg-[#FFFBF4]", className)}>
      <div className={theme.spacing.container}>
        <div className="text-center mb-10 md:mb-12">
          <h2 className={cn("text-3xl md:text-4xl font-bold mb-3", theme.gradients.text.heading)}>
            How It Works
          </h2>
          <p className="text-base md:text-lg text-[#9F4C49] max-w-2xl mx-auto">
            Getting your junk removal or moving job completed is simple with our 4-step process.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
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

      </div>
    </section>
  );
}