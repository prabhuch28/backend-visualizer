'use server';
/**
 * @fileOverview A code visualization AI agent.
 *
 * - visualizeCodeStructure - A function that handles the code visualization process.
 * - VisualizeCodeStructureInput - The input type for the visualizeCodeStructure function.
 * - VisualizeCodeStructureOutput - The return type for the visualizeCodeStructure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VisualizeCodeStructureInputSchema = z.object({
  code: z
    .string()
    .describe("The backend code to visualize."),
  language: z.string().describe('The programming language of the code.'),
});
export type VisualizeCodeStructureInput = z.infer<typeof VisualizeCodeStructureInputSchema>;

const VisualizeCodeStructureOutputSchema = z.object({
  visualization: z.string().describe('A description of how the code structure can be visualized in 3D.'),
  bugSuggestions: z.string().describe('Suggestions for potential bugs in the code.'),
  codeSuggestions: z.string().describe('Suggestions for improving the code.'),
});
export type VisualizeCodeStructureOutput = z.infer<typeof VisualizeCodeStructureOutputSchema>;

export async function visualizeCodeStructure(input: VisualizeCodeStructureInput): Promise<VisualizeCodeStructureOutput> {
  return visualizeCodeStructureFlow(input);
}

const prompt = ai.definePrompt({
  name: 'visualizeCodeStructurePrompt',
  input: {schema: VisualizeCodeStructureInputSchema},
  output: {schema: VisualizeCodeStructureOutputSchema},
  prompt: `You are an expert software architect specializing in visualizing code structure and identifying potential issues.

You will receive backend code in a specific programming language and will provide:
1.  A description of how the code structure can be visualized in 3D, focusing on key components and their relationships.
2.  Suggestions for potential bugs in the code.
3.  Suggestions for improving the code.

Language: {{{language}}}
Code: {{{code}}}`,
});

const visualizeCodeStructureFlow = ai.defineFlow(
  {
    name: 'visualizeCodeStructureFlow',
    inputSchema: VisualizeCodeStructureInputSchema,
    outputSchema: VisualizeCodeStructureOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
