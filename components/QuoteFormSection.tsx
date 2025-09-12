'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { theme } from '@/lib/theme';
import { QuoteFormData } from '@/types';

interface QuoteFormSectionProps {
  className?: string;
}

export default function QuoteFormSection({ className }: QuoteFormSectionProps) {
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: '',
    phoneNumber: '',
    email: '',
    service: '',
    jobDescription: '',
    itemLocation: '',
    timeline: '',
    preferredTime: '',
    contactMethod: '',
    jobAddress: '',
    photos: [],
    hearAboutUs: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 5) {
      alert('Please select a maximum of 5 files.');
      e.target.value = ''; // Clear the input
      return;
    }
    setFormData(prev => ({
      ...prev,
      photos: files
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
  };

  return (
    <section className={cn(theme.spacing.section, "bg-[#FFFBF4]", className)}>
      <div className={cn(theme.spacing.container, "max-w-3xl")}>
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Contact Information */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-[#000E0D] border-b border-[#F2E4DE] pb-2">
              Contact Information
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[#000E0D] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  maxLength={1000}
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#000E0D] mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  required
                  maxLength={1000}
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#000E0D] mb-2">
                E-mail (optional)
              </label>
              <input
                type="email"
                name="email"
                maxLength={1000}
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
              />
            </div>
          </div>

          {/* Service Details */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-[#000E0D] border-b border-[#F2E4DE] pb-2">
              Service Details
            </h2>
            
            <div>
              <label className="block text-sm font-medium text-[#000E0D] mb-2">
                Which service do you need? *
              </label>
              <select
                name="service"
                required
                value={formData.service}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
              >
                <option value="">Select a service</option>
                <option value="Junk Removal">Junk Removal</option>
                <option value="Moving Help">Moving Help</option>
                <option value="Furniture Pickup">Furniture Pickup</option>
                <option value="Curbside Pickup">Curbside Pickup</option>
                <option value="Heavy Lifting">Heavy Lifting</option>
                <option value="An Odd Job">An Odd Job</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#000E0D] mb-2">
                Brief Description of the Job *
              </label>
              <textarea
                name="jobDescription"
                required
                maxLength={1000}
                rows={4}
                value={formData.jobDescription}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C] resize-vertical"
                placeholder="Please describe what you need help with..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#000E0D] mb-2">
                Where are the items or work located? *
              </label>
              <select
                name="itemLocation"
                required
                value={formData.itemLocation}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
              >
                <option value="">Select location</option>
                <option value="Curbside / Driveway / Garage">Curbside / Driveway / Garage</option>
                <option value="Inside the home">Inside the home</option>
                <option value="Upstairs">Upstairs</option>
                <option value="Basement">Basement</option>
                <option value="Storage Unit">Storage Unit</option>
                <option value="Yard / Outdoors">Yard / Outdoors</option>
              </select>
            </div>
          </div>

          {/* Scheduling */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-[#000E0D] border-b border-[#F2E4DE] pb-2">
              Scheduling
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[#000E0D] mb-2">
                  How soon will you need this done? *
                </label>
                <select
                  name="timeline"
                  required
                  value={formData.timeline}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
                >
                  <option value="">Select timeline</option>
                  <option value="ASAP">ASAP</option>
                  <option value="Within 1–2 days">Within 1–2 days</option>
                  <option value="This week">This week</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[#000E0D] mb-2">
                  Preferred time of day (optional)
                </label>
                <select
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
                >
                  <option value="">Select time</option>
                  <option value="Morning (8AM–12PM)">Morning (8AM–12PM)</option>
                  <option value="Afternoon (12PM–4PM)">Afternoon (12PM–4PM)</option>
                  <option value="Evening (4PM–8PM)">Evening (4PM–8PM)</option>
                  <option value="Flexible – I can work with whatever is available">Flexible – I can work with whatever is available</option>
                </select>
              </div>
            </div>
          </div>

          {/* Contact & Location */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-[#000E0D] border-b border-[#F2E4DE] pb-2">
              Contact & Location
            </h2>
            
            <div>
              <label className="block text-sm font-medium text-[#000E0D] mb-2">
                What's the best way to contact you? *
              </label>
              <select
                name="contactMethod"
                required
                value={formData.contactMethod}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
              >
                <option value="">Select contact</option>
                <option value="Text">Text</option>
                <option value="Call">Call</option>
                <option value="E-mail">E-mail</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#000E0D] mb-2">
                Job Address *
              </label>
              <input
                type="text"
                name="jobAddress"
                required
                maxLength={1000}
                value={formData.jobAddress}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
                placeholder="Enter the full address where service is needed"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#000E0D] mb-2">
                Photos to help quote (Upload up to 5) - optional
              </label>
              <input
                type="file"
                name="photos"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C] file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#F2E4DE] file:text-[#000E0D] hover:file:bg-[#CCA09C]"
              />
              <p className="text-sm text-gray-500 mt-1">
                Photos help us provide more accurate quotes
              </p>
            </div>
          </div>

          {/* How did you hear about us */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#000E0D] mb-2">
                How did you hear about us?
              </label>
              <select
                name="hearAboutUs"
                value={formData.hearAboutUs}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
              >
                <option value="">Select an option</option>
                <option value="Saw a flyer">Saw a flyer</option>
                <option value="Social Media">Social Media</option>
                <option value="A friend told me">A friend told me</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              className={cn("w-full font-semibold py-4 px-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:ring-offset-2", theme.effects.button.primary, theme.effects.shadow.glow)}
            >
              Submit Quote Request
            </button>
            <p className="text-sm text-gray-500 text-center mt-3">
              We'll get back to you within 24 hours with your personalized quote
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}