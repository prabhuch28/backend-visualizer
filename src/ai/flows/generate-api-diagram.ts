'use server';
/**
 * @fileOverview An AI flow to generate a text-based diagram for a REST API from code.
 *
 * - generateApiDiagram - A function that takes code and language, and returns a text diagram.
 * - GenerateApiDiagramInput - The input type for the generateApiDiagram function.
 * - GenerateApiDiagramOutput - The return type for the generateApiDiagram function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateApiDiagramInputSchema = z.object({
  code: z.string().describe('The backend code containing the API routes.'),
  language: z.string().describe('The programming language of the code.'),
});
export type GenerateApiDiagramInput = z.infer<
  typeof GenerateApiDiagramInputSchema
>;

const GenerateApiDiagramOutputSchema = z.object({
  diagram: z
    .string()
    .describe('The text-based diagram of the code flow.'),
});
export type GenerateApiDiagramOutput = z.infer<
  typeof GenerateApiDiagramOutputSchema
>;

export async function generateApiDiagram(
  input: GenerateApiDiagramInput
): Promise<GenerateApiDiagramOutput> {
  return generateApiDiagramFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateApiDiagramPrompt',
  input: {schema: GenerateApiDiagramInputSchema},
  output: {schema: GenerateApiDiagramOutputSchema},
  prompt: `You are an expert at analyzing backend code and creating symbolic diagrams of the code's flow.
Analyze the provided code and generate a diagram that shows the code execution flow using symbols.

Use symbols like '>>', '-->', '()', '[]', '{...}', and '////!' to represent the flow, function calls, data structures, logic blocks, and side effects.

Language: {{{language}}}
Code:
'''{{{code}}}'''

Generate a symbolic flow diagram based on the provided code.
`,
});

const generateApiDiagramFlow = ai.defineFlow(
  {
    name: 'generateApiDiagramFlow',
    inputSchema: GenerateApiDiagramInputSchema,
    outputSchema: GenerateApiDiagramOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
