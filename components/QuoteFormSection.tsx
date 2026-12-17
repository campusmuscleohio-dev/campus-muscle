'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { theme } from '@/lib/theme';
import { useFormStatus } from 'react-dom';

interface QuoteFormSectionProps {
  className?: string;
  onSubmit: (formData: FormData) => Promise<{ success: boolean; message?: string; error?: string }>;
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "w-full font-semibold h-14 md:h-11 px-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D91D18] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        theme.effects.button.primary,
        theme.effects.shadow.glow
      )}
    >
      {pending ? 'Submitting...' : 'Submit Quote Request'}
    </button>
  );
}

export default function QuoteFormSection({ className, onSubmit }: QuoteFormSectionProps) {
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    // Check number of files
    if (files.length > 5) {
      alert('Please select a maximum of 5 files.');
      e.target.value = ''; // Clear the input
      return;
    }

    // Check individual file size (max 3MB per file)
    const maxFileSize = 3 * 1024 * 1024; // 3MB in bytes
    const oversizedFile = files.find(file => file.size > maxFileSize);
    if (oversizedFile) {
      alert(`File "${oversizedFile.name}" is too large. Maximum file size is 3MB. Please compress your images or select smaller files.`);
      e.target.value = ''; // Clear the input
      return;
    }

    // Check total size (max 8MB total to stay under 10MB server limit)
    const totalSize = files.reduce((sum, file) => sum + file.size, 0);
    const maxTotalSize = 8 * 1024 * 1024; // 8MB in bytes
    if (totalSize > maxTotalSize) {
      const totalSizeMB = (totalSize / (1024 * 1024)).toFixed(2);
      alert(`Total file size (${totalSizeMB}MB) exceeds the 8MB limit. Please select fewer or smaller images.`);
      e.target.value = ''; // Clear the input
      return;
    }
  };

  const handleSubmit = async (formData: FormData) => {
    setMessage(null);
    
    const result = await onSubmit(formData);
    
    if (result.success) {
      setMessage({ type: 'success', text: result.message || 'Quote submitted successfully!' });
      // Reset form
      const form = document.querySelector('form') as HTMLFormElement;
      if (form) form.reset();
    } else {
      setMessage({ type: 'error', text: result.error || 'Failed to submit quote. Please try again.' });
    }
  };

  return (
    <section className={cn("quoteBody", className)}>
      <div className={cn(theme.spacing.container, "max-w-3xl")}>
        {/* Full Screen Message Overlay */}
        {message && (
          <div role="dialog" aria-modal="true" aria-label={message.type} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className={cn(
              "bg-white rounded-lg p-8 max-w-md w-full text-center shadow-2xl",
              "transform transition-all duration-300"
            )}>
              <div className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4",
                message.type === 'success' 
                  ? "bg-green-100 text-green-600" 
                  : "bg-red-100 text-red-600"
              )}>
                {message.type === 'success' ? (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
              <h3 className={cn(
                "text-lg font-semibold mb-2",
                message.type === 'success' ? "text-green-800" : "text-red-800"
              )}>
                {message.type === 'success' ? 'Quote Submitted Successfully!' : 'Submission Failed'}
              </h3>
              <p className="text-gray-600 mb-6">
                {message.text}
              </p>
              <button
                autoFocus onClick={() => setMessage(null)}
                className={cn(
                  "w-full h-12 md:h-10 px-6 rounded-lg font-semibold transition-colors",
                  message.type === 'success'
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "bg-red-600 hover:bg-red-700 text-white"
                )}
              >
                {message.type === 'success' ? 'Close' : 'Try Again'}
              </button>
            </div>
          </div>
        )}

        <form action={handleSubmit} className="space-y-8">
          
          {/* Contact Information */}
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl font-semibold text-[#000E0D] border-b border-[#F2E4DE] pb-2">
              Contact Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-[#000E0D] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName" name="fullName"
                  required
                  maxLength={1000}
                  className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
                />
              </div>

              <div>
                <label htmlFor="phoneNumber" className="block text-sm font-medium text-[#000E0D] mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phoneNumber" name="phoneNumber"
                  required
                  maxLength={1000}
                  className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#000E0D] mb-2">
                E-mail (optional)
              </label>
              <input
                type="email"
                id="email" name="email"
                maxLength={1000}
                className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
              />
            </div>
          </div>

          {/* Service Details */}
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl font-semibold text-[#000E0D] border-b border-[#F2E4DE] pb-2">
              Service Details
            </h2>

            <div>
              <label htmlFor="service" className="block text-sm font-medium text-[#000E0D] mb-2">
                Which service do you need? *
              </label>
              <select
                id="service" name="service"
                required
                className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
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
              <label htmlFor="jobDescription" className="block text-sm font-medium text-[#000E0D] mb-2">
                Brief Description of the Job *
              </label>
              <textarea
                id="jobDescription" name="jobDescription"
                required
                maxLength={1000}
                rows={4}
                className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C] resize-vertical"
                placeholder="Please describe what you need help with..."
              />
            </div>

            <div>
              <label htmlFor="itemLocation" className="block text-sm font-medium text-[#000E0D] mb-2">
                Where are the items or work located? *
              </label>
              <select
                id="itemLocation" name="itemLocation"
                required
                className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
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
            <h2 className="text-xl md:text-2xl font-semibold text-[#000E0D] border-b border-[#F2E4DE] pb-2">
              Scheduling
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="timeline" className="block text-sm font-medium text-[#000E0D] mb-2">
                  How soon will you need this done? *
                </label>
                <select
                  id="timeline" name="timeline"
                  required
                  className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
                >
                  <option value="">Select timeline</option>
                  <option value="ASAP">ASAP</option>
                  <option value="Within 1–2 days">Within 1–2 days</option>
                  <option value="This week">This week</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>

              <div>
                <label htmlFor="preferredTime" className="block text-sm font-medium text-[#000E0D] mb-2">
                  Preferred time of day (optional)
                </label>
                <select
                  id="preferredTime" name="preferredTime"
                  className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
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
            <h2 className="text-xl md:text-2xl font-semibold text-[#000E0D] border-b border-[#F2E4DE] pb-2">
              Contact & Location
            </h2>

            <div>
              <label htmlFor="contactMethod" className="block text-sm font-medium text-[#000E0D] mb-2">
                What&apos;s the best way to contact you? *
              </label>
              <select
                id="contactMethod" name="contactMethod"
                required
                className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
              >
                <option value="">Select contact</option>
                <option value="Text">Text</option>
                <option value="Call">Call</option>
                <option value="E-mail">E-mail</option>
              </select>
            </div>

            <div>
              <label htmlFor="jobAddress" className="block text-sm font-medium text-[#000E0D] mb-2">
                Job Address *
              </label>
              <input
                type="text"
                id="jobAddress" name="jobAddress"
                required
                maxLength={1000}
                className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
                placeholder="Enter the full address where service is needed"
              />
            </div>

            <div>
              <label htmlFor="photos" className="block text-sm font-medium text-[#000E0D] mb-2">
                Photos to help quote (Upload up to 5) - optional
              </label>
              <input
                type="file"
                id="photos" name="photos"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C] file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#F2E4DE] file:text-[#000E0D] hover:file:bg-[#CCA09C]"
              />
              <p className="text-sm text-gray-500 mt-1">
                Photos help us provide more accurate quotes. Max 3MB per file, 8MB total.
              </p>
            </div>
          </div>

          {/* How did you hear about us */}
          <div className="space-y-6">
            <div>
              <label htmlFor="hearAboutUs" className="block text-sm font-medium text-[#000E0D] mb-2">
                How did you hear about us?
              </label>
              <select
                id="hearAboutUs" name="hearAboutUs"
                className="w-full px-4 py-4 md:py-3 border border-[#F2E4DE] bg-[#FFFBF4] rounded-lg focus:ring-2 focus:ring-[#D91D18] focus:border-[#D91D18] outline-none transition-colors hover:border-[#CCA09C]"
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
            <SubmitButton />
            <p className="text-sm text-gray-500 text-center mt-3">
              We&apos;ll get back to you within 24 hours with your personalized quote
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}