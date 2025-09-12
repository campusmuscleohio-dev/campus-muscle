'use server';

import { sendQuoteNotification } from '@/resend/send_quote';
import { QuoteFormData } from '@/types';

export async function submitQuote(formData: FormData) {
  try {
    // Extract form data
    const quoteData: QuoteFormData = {
      fullName: formData.get('fullName') as string,
      phoneNumber: formData.get('phoneNumber') as string,
      email: formData.get('email') as string || '',
      service: formData.get('service') as string,
      jobDescription: formData.get('jobDescription') as string,
      itemLocation: formData.get('itemLocation') as string,
      timeline: formData.get('timeline') as string || '',
      preferredTime: formData.get('preferredTime') as string || '',
      contactMethod: formData.get('contactMethod') as string,
      jobAddress: formData.get('jobAddress') as string,
      photos: [], // Will be handled separately due to File object complexity
      hearAboutUs: formData.get('hearAboutUs') as string || ''
    };

    // Handle photo files
    const photoFiles = formData.getAll('photos') as File[];
    quoteData.photos = photoFiles.filter(file => file.size > 0);

    // Validate required fields
    const requiredFields = [
      'fullName', 
      'phoneNumber', 
      'service', 
      'jobDescription', 
      'itemLocation', 
      'timeline', 
      'contactMethod', 
      'jobAddress'
    ];

    for (const field of requiredFields) {
      if (!quoteData[field as keyof QuoteFormData]) {
        return {
          success: false,
          error: `${field} is required`
        };
      }
    }

    // Send the quote notification email
    await sendQuoteNotification(quoteData);

    return {
      success: true,
      message: 'Quote request submitted successfully! We\'ll get back to you within 24 hours.'
    };

  } catch (error) {
    console.error('Error submitting quote:', error);
    
    // Extract more specific error message
    let errorMessage = 'Failed to submit quote request. Please try again or call us directly.';
    
    if (error instanceof Error) {
      if (error.message.includes('RESEND_API_KEY')) {
        errorMessage = 'Email service configuration error. Please contact support.';
      } else if (error.message.includes('Email sending failed')) {
        errorMessage = 'Failed to send quote notification. Please try again or call us directly.';
      } else {
        errorMessage = `Submission error: ${error.message}`;
      }
    }
    
    return {
      success: false,
      error: errorMessage
    };
  }
}