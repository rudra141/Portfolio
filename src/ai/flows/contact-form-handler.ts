
'use server';

/**
 * @fileOverview Handles sending an email from the portfolio contact form.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import * as nodemailer from 'nodemailer';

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
    // IMPORTANT: You must set these environment variables in a .env.local file
    // for this to work.
    const { EMAIL_SERVER_USER, EMAIL_SERVER_PASSWORD, EMAIL_SERVER_HOST, EMAIL_TO } = process.env;

    if (!EMAIL_SERVER_USER || !EMAIL_SERVER_PASSWORD || !EMAIL_SERVER_HOST || !EMAIL_TO) {
      console.error('Missing required email environment variables');
      throw new Error('Server is not configured to send emails. Please contact the administrator.');
    }

    const transporter = nodemailer.createTransport({
      host: EMAIL_SERVER_HOST,
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: EMAIL_SERVER_USER,
        pass: EMAIL_SERVER_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"${input.name}" <${EMAIL_SERVER_USER}>`, // sender address
      to: EMAIL_TO, // list of receivers
      replyTo: input.email,
      subject: `New Portfolio Contact from ${input.name}`, // Subject line
      text: input.message, // plain text body
      html: `<p>You have a new contact form submission from:</p>
             <p><b>Name:</b> ${input.name}</p>
             <p><b>Email:</b> ${input.email}</p>
             <hr />
             <p><b>Message:</b></p>
             <p>${input.message.replace(/\n/g, '<br>')}</p>`, // html body
    };

    try {
      await transporter.sendMail(mailOptions);
      return { success: true };
    } catch (error) an d {
      console.error('Failed to send email:', error);
      throw new Error('An unexpected error occurred while sending the message.');
    }
  }
);
