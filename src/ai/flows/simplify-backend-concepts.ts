'use server';

/**
 * @fileOverview This file defines a Genkit flow for simplifying advanced backend concepts.
 *
 * The flow takes an advanced backend concept as input and returns a simplified explanation.
 * @fileOverview Defines a Genkit flow to simplify complex backend concepts tailored to the user's understanding level.
 * - `simplifyConcept`: Simplifies a given backend concept.
 * - `SimplifyConceptInput`: Input type for the `simplifyConcept` function.
 * - `SimplifyConceptOutput`: Output type for the `simplifyConcept` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimplifyConceptInputSchema = z.object({
  concept: z.string().describe('The advanced backend concept to simplify.'),
  userLevel: z
    .string()
    .describe(
      'The user\u0027s current level of understanding (e.g., beginner, intermediate, advanced).'
    ),
});
export type SimplifyConceptInput = z.infer<typeof SimplifyConceptInputSchema>;

const SimplifyConceptOutputSchema = z.object({
  simplifiedExplanation: z
    .string()
    .describe('A simplified explanation of the backend concept.'),
});
export type SimplifyConceptOutput = z.infer<typeof SimplifyConceptOutputSchema>;

export async function simplifyConcept(
  input: SimplifyConceptInput
): Promise<SimplifyConceptOutput> {
  return simplifyConceptFlow(input);
}

const simplifyConceptPrompt = ai.definePrompt({
  name: 'simplifyConceptPrompt',
  input: {schema: SimplifyConceptInputSchema},
  output: {schema: SimplifyConceptOutputSchema},
  prompt: `You are an expert in backend development and education.
Your task is to explain advanced backend concepts in a simplified and easy-to-understand manner, tailored to the user's current level of understanding.

User Level: {{{userLevel}}}
Concept to Explain: {{{concept}}}

Simplified Explanation:`,
});

const simplifyConceptFlow = ai.defineFlow(
  {
    name: 'simplifyConceptFlow',
    inputSchema: SimplifyConceptInputSchema,
    outputSchema: SimplifyConceptOutputSchema,
  },
  async input => {
    const {output} = await simplifyConceptPrompt(input);
    return output!;
  }
);
