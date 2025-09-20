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
      'An image of the 3D visualization of the code structure, as a data URI.'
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
    const [suggestions, image] = await Promise.all([
      prompt(input),
      ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: `Generate a photorealistic 3D visualization of the following code's architecture. The visualization should be abstract and conceptual, representing components, relationships, and data flow in a visually appealing way.

Code:
\`\`\`${input.language}
${input.code}
\`\`\`

Focus on creating a beautiful and artistic representation, not a literal diagram. Use geometric shapes, light, and color to convey the structure.`,
      }),
    ]);
    return {
      visualization: image.media.url,
      ...suggestions.output!,
    };
  }
);
