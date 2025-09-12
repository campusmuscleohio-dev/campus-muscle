// Types for the Campus Muscle application

export interface QuoteFormData {
  fullName: string;
  phoneNumber: string;
  email: string;
  service: string;
  jobDescription: string;
  itemLocation: string;
  timeline: string;
  preferredTime: string;
  contactMethod: string;
  jobAddress: string;
  photos: File[];
  hearAboutUs: string;
}

export interface QuoteSubmission extends QuoteFormData {
  id?: string;
  submittedAt?: Date;
  status?: 'pending' | 'contacted' | 'quoted' | 'completed';
}