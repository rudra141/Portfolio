// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview An AI chatbot for the projects section of Rudra Ranjan's portfolio.
 *
 * - projectChatbot - A function that handles the project chatbot.
 * - ProjectChatbotInput - The input type for the projectChatbot function.
 * - ProjectChatbotOutput - The return type for the projectChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectChatbotInputSchema = z.object({
  query: z.string().describe('The query from the user about Rudra Ranjan\'s projects.'),
});
export type ProjectChatbotInput = z.infer<typeof ProjectChatbotInputSchema>;

const ProjectChatbotOutputSchema = z.object({
  response: z.string().describe('The response from the AI chatbot.'),
});
export type ProjectChatbotOutput = z.infer<typeof ProjectChatbotOutputSchema>;

export async function projectChatbot(input: ProjectChatbotInput): Promise<ProjectChatbotOutput> {
  return projectChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'projectChatbotPrompt',
  input: {schema: ProjectChatbotInputSchema},
  output: {schema: ProjectChatbotOutputSchema},
  prompt: `You are a chatbot designed to answer questions about Rudra Ranjan's projects.

  Use the following information about Rudra Ranjan's projects to answer the user's query.

  Here's information about Rudra Ranjan's projects:
  - AI & Automations: [Describe AI and automation projects here]
  - Data Analytics: [Describe data analytics projects here]
  - Web & SaaS: [Describe web and SaaS projects here]

  Query: {{{query}}}
  `,
});

const projectChatbotFlow = ai.defineFlow(
  {
    name: 'projectChatbotFlow',
    inputSchema: ProjectChatbotInputSchema,
    outputSchema: ProjectChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
