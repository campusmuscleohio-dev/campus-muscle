'use client';

import { cn } from '@/lib/utils';
import { Trash2, Home, Truck, PackageOpen, Users, ArrowRight } from 'lucide-react';
import { theme } from '@/lib/theme';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className={cn("bg-[#FFFBF4] p-4 md:p-5 rounded-lg border border-[#F2E4DE] hover:shadow-lg transition-all duration-300 group", theme.effects.shadow.soft)}>
      <div className="flex items-center gap-2 mb-3">
        <div className="p-2 bg-[#CCA09C]/20 rounded-lg group-hover:bg-[#CCA09C]/30 transition-colors">
          {icon}
        </div>
        <h3 className="text-sm md:text-base font-semibold text-[#000E0D]">{title}</h3>
      </div>
      <p className="text-sm text-[#9F4C49]">{description}</p>
    </div>
  );
}

interface ServicesGridProps {
  className?: string;
}

export default function ServicesGrid({ className }: ServicesGridProps) {
  const junkRemovalServices = [
    {
      icon: <Trash2 className="w-4 h-4 text-[#D91D18] group-hover:text-[#9C1B17] transition-colors" aria-hidden="true" />,
      title: "Full-service junk removal",
      description: "We handle everything from appliances to furniture, electronics to general clutter. No job too big or small."
    },
    {
      icon: <Home className="w-4 h-4 text-[#D91D18] group-hover:text-[#9C1B17] transition-colors" aria-hidden="true" />,
      title: "Space cleanouts",
      description: "Garage, basement, apartment, and dorm cleanouts. We'll leave your space clean and ready to use."
    },
    {
      icon: <PackageOpen className="w-4 h-4 text-[#D91D18] group-hover:text-[#9C1B17] transition-colors" aria-hidden="true" />,
      title: "Curbside / single-item pickups",
      description: "Need just one item removed? We'll pick up that old couch, appliance, or furniture piece quickly."
    }
  ];

  const movingServices = [
    {
      icon: <Truck className="w-4 h-4 text-[#D91D18] group-hover:text-[#9C1B17] transition-colors" aria-hidden="true" />,
      title: "Apartment / house moves",
      description: "Full-service moving help for your apartment or house move. We handle the heavy lifting."
    },
    {
      icon: <Users className="w-4 h-4 text-[#D91D18] group-hover:text-[#9C1B17] transition-colors" aria-hidden="true" />,
      title: "Load & unload labor",
      description: "Already have a truck? We'll provide the muscle to load and unload your belongings safely."
    },
    {
      icon: <ArrowRight className="w-4 h-4 text-[#D91D18] group-hover:text-[#9C1B17] transition-colors" aria-hidden="true" />,
      title: "Furniture moving and small moves",
      description: "Moving just a few pieces or need help rearranging? Our team handles furniture and small moves."
    }
  ];

  return (
    <section className={cn(theme.spacing.section, "bg-[#FFF6EE]", className)}>
      <div className={theme.spacing.container}>
        <div className="text-center mb-10 md:mb-12">
          <h2 className={cn("text-3xl md:text-4xl font-bold mb-3", theme.gradients.text.heading)}>
            Our Services
          </h2>
          <p className="text-base md:text-lg text-[#9F4C49] max-w-3xl mx-auto">
            Comprehensive junk removal and moving help services. We&apos;re your one-stop solution for getting things done right.
          </p>
        </div>

        {/* Junk Removal Services */}
        <div className="mb-10 md:mb-12">
          <h3 className="text-lg md:text-xl font-bold text-[#000E0D] mb-6 text-center">
            Junk Removal
          </h3>
          <div className="grid md:grid-cols-3 gap-4 md:gap-5">
            {junkRemovalServices.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>

        {/* Moving Help Services */}
        <div>
          <h3 className="text-lg md:text-xl font-bold text-[#000E0D] mb-6 text-center">
            Moving Help
          </h3>
          <div className="grid md:grid-cols-3 gap-4 md:gap-5">
            {movingServices.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}