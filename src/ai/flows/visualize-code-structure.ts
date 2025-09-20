'use server';
/**
 * @fileOverview An AI agent that explains code as a story.
 *
 * - visualizeCodeStructure - A function that takes code and returns a story-like explanation.
 * - VisualizeCodeStructureInput - The input type for the visualizeCodeStructure function.
 * - VisualizeCodeStructureOutput - The return type for the visualizeCodestructure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VisualizeCodeStructureInputSchema = z.object({
  code: z.string().describe('The backend code to explain.'),
  language: z.string().describe('The programming language of the code.'),
  storyLanguage: z.string().describe('The language for the output story.'),
});
export type VisualizeCodeStructureInput = z.infer<
  typeof VisualizeCodeStructureInputSchema
>;

const VisualizeCodeStructureOutputSchema = z.object({
  codeStory: z.string().describe('A story-like explanation of what the code does.'),
});
export type VisualizeCodeStructureOutput = z.infer<
  typeof VisualizeCodeStructureOutputSchema
>;

export async function visualizeCodeStructure(
  input: VisualizeCodeStructureInput
): Promise<VisualizeCodeStructureOutput> {
  return visualizeCodeStructureFlow(input);
}

const prompt = ai.definePrompt({
  name: 'visualizeCodeStructurePrompt',
  input: {schema: VisualizeCodeStructureInputSchema},
  output: {schema: VisualizeCodeStructureOutputSchema},
  prompt: `You are an expert storyteller who explains code to beginners.
Analyze the provided code and explain what it does in the form of a simple story, written in {{{storyLanguage}}}.
Use analogies and avoid technical jargon as much as possible.

Code Language: {{{language}}}
Code:
'''{{{code}}}'''

Generate a story about this code in {{{storyLanguage}}}.
`,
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
