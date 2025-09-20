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
    .describe('The text-based diagram of the REST API structure.'),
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
  prompt: `You are an expert at analyzing backend code and creating text-based diagrams of REST APIs.
Analyze the provided code and generate a diagram that shows the API structure.

The diagram should look like this example:

Client
   |
   v
/api/users  -------------------------------
   |   GET    -> Get all users -> JSON list
   |   GET ID -> Get user by ID -> JSON user
   |   POST   -> Create new user -> JSON new user
   |   PUT    -> Update user -> JSON updated user
   |   DELETE -> Remove user -> Success message

Language: {{{language}}}
Code:
'''{{{code}}}'''

Generate the diagram based on the routes defined in the code. Only return the diagram.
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
