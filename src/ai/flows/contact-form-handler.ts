
'use server';

/**
 * @fileOverview Handles sending contact form submissions to a Google Sheet.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { google } from 'googleapis';
import { GoogleAuth } from 'google-auth-library';

const ContactFormInputSchema = z.object({
  name: z.string().describe('The name of the person sending the message.'),
  email: z.string().email().describe('The email address of the sender.'),
  message: z.string().describe('The message content.'),
});
export type ContactFormInput = z.infer<typeof ContactFormInputSchema>;

export async function contactFormHandler(input: ContactFormInput): Promise<{ success: boolean }> {
  return contactFormHandlerFlow(input);
}

const contactFormHandlerFlow = ai.defineFlow(
  {
    name: 'contactFormHandlerFlow',
    inputSchema: ContactFormInputSchema,
    outputSchema: z.object({ success: z.boolean() }),
  },
  async (input) => {
    const { GOOGLE_SHEET_ID, GOOGLE_SERVICE_ACCOUNT_CREDENTIALS } = process.env;

    if (!GOOGLE_SHEET_ID || !GOOGLE_SERVICE_ACCOUNT_CREDENTIALS) {
      console.error('Missing required Google Sheets environment variables');
      throw new Error('Server is not configured for this action. Please contact the administrator.');
    }

    try {
      const credentials = JSON.parse(GOOGLE_SERVICE_ACCOUNT_CREDENTIALS);
      
      // Fix for private key newline characters
      const privateKey = credentials.private_key.replace(/\\n/g, '\n');

      const auth = new GoogleAuth({
        credentials: { ...credentials, private_key: privateKey },
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
      });

      const sheets = google.sheets({ version: 'v4', auth });

      const timestamp = new Date().toISOString();
      const values = [[timestamp, input.name, input.email, input.message]];
      
      const resource = {
        values,
      };

      await sheets.spreadsheets.values.append({
        spreadsheetId: GOOGLE_SHEET_ID,
        range: 'Sheet1!A1', // Assumes you want to append to Sheet1. Change if needed.
        valueInputOption: 'USER_ENTERED',
        requestBody: resource,
      });

      return { success: true };
    } catch (error) {
      console.error('Failed to write to Google Sheet:', error);
      throw new Error('An unexpected error occurred while sending the message.');
    }
  }
);
