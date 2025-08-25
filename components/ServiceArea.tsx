'use client';

import { cn } from '@/lib/utils';
import { MapPin, Clock } from 'lucide-react';

interface ServiceAreaProps {
  className?: string;
}

export default function ServiceArea({ className }: ServiceAreaProps) {
  const areas = [
    'Downtown Columbus',
    'Short North',
    'German Village',
    'Clintonville',
    'Grandview Heights',
    'Upper Arlington',
    'Westerville',
    'Dublin',
    'Powell',
    'Delaware',
    'Worthington',
    'Hilliard'
  ];

  return (
    <section className={cn("py-20 bg-white", className)}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent mb-4">
            Service Areas
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Proudly serving Columbus and surrounding suburbs with reliable, student-powered service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Service Area List */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-6 h-6 text-red-600" aria-hidden="true" />
              <h3 className="text-2xl font-semibold text-gray-900">We Serve</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {areas.map((area, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-gray-700 font-medium">{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Service Info */}
          <div className="space-y-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-red-600" aria-hidden="true" />
                <h3 className="text-xl font-semibold text-gray-900">Service Hours</h3>
              </div>
              <div className="space-y-2 text-gray-600">
                <p><span className="font-medium">Monday - Saturday:</span> 8:00 AM - 8:00 PM</p>
                <p><span className="font-medium">Sunday:</span> 10:00 AM - 6:00 PM</p>
                <p className="text-sm mt-4 text-gray-500">
                  Emergency services available. Call for after-hours scheduling.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6 rounded-lg">
              <h4 className="text-lg font-semibold mb-3">Don't See Your Area?</h4>
              <p className="text-red-100 mb-4">
                We're expanding our service area regularly. Give us a call and we'll see if we can help!
              </p>
              <a 
                href="tel:+13304324056"
                className="inline-block px-4 py-2 bg-black hover:bg-red-600 text-white hover:text-white rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-600"
              >
                Call 330-432-4056
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}