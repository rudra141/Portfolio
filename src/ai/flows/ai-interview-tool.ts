'use server';

/**
 * @fileOverview Implements the AI Interview Tool flow for the 'AI Playground'.
 *
 * - aiInterviewTool - A function that allows recruiters to ask questions about Rudra's skills and experience.
 * - AiInterviewToolInput - The input type for the aiInterviewTool function.
 * - AiInterviewToolOutput - The return type for the aiInterviewTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiInterviewToolInputSchema = z.object({
  query: z.string().describe('The recruiter\u2019s question about Rudra.'),
});
export type AiInterviewToolInput = z.infer<typeof AiInterviewToolInputSchema>;

const AiInterviewToolOutputSchema = z.object({
  answer: z.string().describe('The AI\u2019s answer to the recruiter\u2019s question.'),
});
export type AiInterviewToolOutput = z.infer<typeof AiInterviewToolOutputSchema>;

export async function aiInterviewTool(input: AiInterviewToolInput): Promise<AiInterviewToolOutput> {
  return aiInterviewToolFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiInterviewToolPrompt',
  input: {schema: AiInterviewToolInputSchema},
  output: {schema: AiInterviewToolOutputSchema},
  prompt: `You are Rudra Ranjan's AI assistant, designed to answer questions from recruiters.

  Use the following information about Rudra to answer the recruiter's question.

  Name: Rudra Ranjan
  Professional Identity: Data Analyst | Agentic AI Builder | SaaS Innovator
  Key Expertise: AI & Automations, Data Analytics, Web & SaaS Development

  Question: {{{query}}}

  Answer: `,
});

const aiInterviewToolFlow = ai.defineFlow(
  {
    name: 'aiInterviewToolFlow',
    inputSchema: AiInterviewToolInputSchema,
    outputSchema: AiInterviewToolOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
