'use client';

import { cn } from '@/lib/utils';
import { useState } from 'react';
import { X, Phone, Mail, User, MapPin, FileText, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { theme } from '@/lib/theme';

interface QuoteFormProps {
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  description: string;
}

export default function QuoteForm({ className, isOpen, onClose }: QuoteFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    address: '',
    service: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission (no backend yet)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Reset form and close after success
    setTimeout(() => {
      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        service: '',
        description: ''
      });
      setShowSuccess(false);
      onClose();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000E0D]/50 backdrop-blur-sm">
      <div className={cn("w-full max-w-lg bg-[#FFFBF4] rounded-lg", theme.effects.shadow.soft, className)}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className={cn("text-2xl font-bold", theme.gradients.text.heading)}>Get a Free Quote</h2>
            <p className="text-[#9F4C49] mt-1">We&apos;ll get back to you within 24 hours</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#CCA09C]/20 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#D91D18]"
            aria-label="Close quote form"
          >
            <X className="w-5 h-5 text-[#9F4C49]" aria-hidden="true" />
          </button>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="p-6 bg-green-50 border-b border-green-200">
            <div className="text-green-800 font-semibold">Quote Request Sent!</div>
            <div className="text-green-700 text-sm">We&apos;ll contact you soon with your free estimate.</div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[#000E0D] mb-2">
              <User className="w-4 h-4 inline mr-2" aria-hidden="true" />
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:border-transparent bg-[#FFF6EE]"
              placeholder="Your full name"
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-[#000E0D] mb-2">
              <Phone className="w-4 h-4 inline mr-2" aria-hidden="true" />
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:border-transparent bg-[#FFF6EE]"
              placeholder="(614) 500-3420"
            />
          </div>

          {/* Service Type */}
          <div>
            <label htmlFor="service" className="block text-sm font-medium text-[#000E0D] mb-2">
              <Briefcase className="w-4 h-4 inline mr-2" aria-hidden="true" />
              Service Needed
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:border-transparent bg-[#FFF6EE] bg-white"
            >
              <option value="">Select a service</option>
              <option value="Junk Removal">Junk Removal</option>
              <option value="Moving Help (Load/Unload)">Moving Help (Load/Unload)</option>
              <option value="Full Move">Full Move</option>
              <option value="Single-Item Pickup">Single-Item Pickup</option>
            </select>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#000E0D] mb-2">
              <Mail className="w-4 h-4 inline mr-2" aria-hidden="true" />
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:border-transparent bg-[#FFF6EE]"
              placeholder="your@email.com"
            />
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-[#000E0D] mb-2">
              <MapPin className="w-4 h-4 inline mr-2" aria-hidden="true" />
              Service Address (Optional)
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:border-transparent bg-[#FFF6EE]"
              placeholder="Columbus, OH"
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-[#000E0D] mb-2">
              <FileText className="w-4 h-4 inline mr-2" aria-hidden="true" />
              Job Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={4}
              className="w-full px-3 py-2 border border-[#F2E4DE] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:border-transparent bg-[#FFF6EE] resize-none"
              placeholder="Describe what you need help with (junk removal, moving help, etc.)"
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting || showSuccess}
              className={cn("flex-1 disabled:opacity-50 disabled:cursor-not-allowed", theme.effects.button.primary)}
            >
              {isSubmitting ? 'Sending...' : showSuccess ? 'Sent!' : 'Get Free Quote'}
            </Button>
            
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          </div>

          {/* Call Option */}
          <div className="text-center pt-4 border-t">
            <p className="text-sm text-[#9F4C49] mb-2">Prefer to talk? Call us now:</p>
            <a 
              href="tel:+16145003420"
              className={cn("font-semibold focus:outline-none focus:underline transition-colors", theme.gradients.text.primary, "hover:text-[#9C1B17]")}
            >
              614-500-3420
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}