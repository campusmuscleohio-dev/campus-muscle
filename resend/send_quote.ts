import { Resend } from 'resend';
import { QuoteFormData } from '@/types';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendQuoteNotification(quoteData: QuoteFormData) {
    try {
        // Validate environment variables
    if (!process.env.RESEND_API_KEY || !process.env.QUOTE_EMAIL) {
            throw new Error('RESEND_API_KEY environment variable is not set');
        }
        const { data, error } = await resend.emails.send({
            from: 'Campus Muscle Quote <onboarding@resend.dev>', // Replace with your verified domain
            to: [process.env.QUOTE_EMAIL], // Replace with your email address
            subject: `New Quote Request from ${quoteData.fullName}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #FFFBF4;">
          <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <h1 style="color: #D91D18; margin-bottom: 20px; text-align: center;">New Quote Request - Campus Muscle</h1>
            
            <div style="margin-bottom: 30px; padding: 20px; background-color: #FFF6EE; border-radius: 6px;">
              <h2 style="color: #000E0D; margin-bottom: 15px; font-size: 18px;">Customer Information</h2>
              <p><strong>Name:</strong> ${quoteData.fullName}</p>
              <p><strong>Phone:</strong> ${quoteData.phoneNumber}</p>
              <p><strong>Email:</strong> ${quoteData.email || 'Not provided'}</p>
              <p><strong>Preferred Contact:</strong> ${quoteData.contactMethod}</p>
            </div>

            <div style="margin-bottom: 30px; padding: 20px; background-color: #FFF6EE; border-radius: 6px;">
              <h2 style="color: #000E0D; margin-bottom: 15px; font-size: 18px;">Service Details</h2>
              <p><strong>Service Needed:</strong> ${quoteData.service}</p>
              <p><strong>Job Description:</strong></p>
              <div style="background-color: white; padding: 15px; border-radius: 4px; margin: 10px 0;">
                ${quoteData.jobDescription.replace(/\n/g, '<br>')}
              </div>
              <p><strong>Item Location:</strong> ${quoteData.itemLocation}</p>
              <p><strong>Job Address:</strong> ${quoteData.jobAddress}</p>
            </div>

            <div style="margin-bottom: 30px; padding: 20px; background-color: #FFF6EE; border-radius: 6px;">
              <h2 style="color: #000E0D; margin-bottom: 15px; font-size: 18px;">Scheduling</h2>
              <p><strong>Timeline:</strong> ${quoteData.timeline || 'Not specified'}</p>
              <p><strong>Preferred Time:</strong> ${quoteData.preferredTime || 'Not specified'}</p>
            </div>

            ${quoteData.photos && quoteData.photos.length > 0 ? `
              <div style="margin-bottom: 30px; padding: 20px; background-color: #FFF6EE; border-radius: 6px;">
                <h2 style="color: #000E0D; margin-bottom: 15px; font-size: 18px;">Photos</h2>
                <p><strong>Number of photos attached:</strong> ${quoteData.photos.length}</p>
                <p style="font-size: 14px; color: #9F4C49;">Note: Photos are included as attachments in this email.</p>
              </div>
            ` : ''}

            ${quoteData.hearAboutUs ? `
              <div style="margin-bottom: 20px; padding: 20px; background-color: #FFF6EE; border-radius: 6px;">
                <h2 style="color: #000E0D; margin-bottom: 15px; font-size: 18px;">Marketing</h2>
                <p><strong>How they heard about us:</strong> ${quoteData.hearAboutUs}</p>
              </div>
            ` : ''}

            <div style="text-align: center; padding: 20px; border-top: 2px solid #F2E4DE; margin-top: 30px;">
              <p style="color: #9F4C49; margin-bottom: 10px;">Response suggested within 24 hours</p>
              <a href="tel:${quoteData.phoneNumber}" 
                 style="display: inline-block; background-color: #D91D18; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
                Call Customer: ${quoteData.phoneNumber}
              </a>
            </div>
          </div>
        </div>
      `,
            // Include photo attachments if present
            attachments: quoteData.photos.length > 0 ? await processPhotoAttachments(quoteData.photos) : undefined
        });

        if (error) {
            console.error('Error sending quote notification:', error);
            const errorMessage = error?.message || error?.name || 'Unknown error occurred';
            throw new Error(`Failed to send quote notification: ${errorMessage}`);
        }
        return { success: true, messageId: data?.id };

    } catch (error) {
        console.error('Unexpected error sending quote notification:', error);

        // Provide more detailed error information
        if (error instanceof Error) {
            throw new Error(`Email sending failed: ${error.message}`);
        } else {
            throw new Error(`Email sending failed: ${String(error)}`);
        }
    }
}

// Helper function to process photo attachments
async function processPhotoAttachments(photos: File[]) {
    const attachments = [];

    for (let i = 0; i < photos.length; i++) {
        const file = photos[i];

        // Convert File to ArrayBuffer, then to Base64
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64Content = buffer.toString('base64');

        // Create safe filename
        const timestamp = Date.now();
        const fileExtension = file.name.split('.').pop() || 'jpg';
        const safeFileName = `photo_${i + 1}_${timestamp}.${fileExtension}`;

        attachments.push({
            content: base64Content,
            filename: safeFileName,
            type: file.type || 'image/jpeg', // Fallback to jpeg if type is unknown
        });
    }

    return attachments;
}

export default sendQuoteNotification;