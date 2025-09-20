'use server';
/**
 * @fileOverview A code visualization AI agent.
 *
 * - visualizeCodeStructure - A function that handles the code visualization process.
 * - VisualizeCodeStructureInput - The input type for the visualizeCodestructure function.
 * - VisualizeCodeStructureOutput - The return type for the visualizeCodestructure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VisualizeCodeStructureInputSchema = z.object({
  code: z.string().describe('The backend code to visualize.'),
  language: z.string().describe('The programming language of the code.'),
});
export type VisualizeCodeStructureInput = z.infer<
  typeof VisualizeCodeStructureInputSchema
>;

const VisualizeCodeStructureOutputSchema = z.object({
  visualization: z
    .string()
    .describe(
      'An image of the 3D visualization of the code structure, as a data URI or URL.'
    ),
  bugSuggestions: z
    .string()
    .describe('Suggestions for potential bugs in the code.'),
  codeSuggestions: z.string().describe('Suggestions for improving the code.'),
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
  output: {schema: z.object({
    bugSuggestions: z
    .string()
    .describe('Suggestions for potential bugs in the code.'),
  codeSuggestions: z.string().describe('Suggestions for improving the code.'),
  })},
  prompt: `You are an expert software architect specializing in identifying potential issues in code.

You will receive backend code in a specific programming language and will provide:
1. Suggestions for potential bugs in the code.
2. Suggestions for improving the code.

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
    const suggestionsPromise = prompt(input);
    
    const imagePromise = ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a visually appealing, abstract 3D visualization of the following ${input.language} code's structure and flow. Use a dark theme with vibrant, glowing lines and nodes to represent the code's architecture.

Code:
${'\'\'\''}${input.code}${'\'\'\''}`,
    });

    const [suggestions, image] = await Promise.all([
      suggestionsPromise,
      imagePromise,
    ]);

    if (!image.media.url) {
      throw new Error('Image generation failed.');
    }
    
    return {
      visualization: image.media.url,
      ...suggestions.output!,
    };
  }
);
