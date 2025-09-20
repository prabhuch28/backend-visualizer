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
import {CODE_VISUALIZATION_IMAGES} from '@/lib/code-visualization-images';

const VisualizeCodeStructureInputSchema = z.object({
  code: z.string().describe('The backend code to visualize.'),
  language: z.string().describe('The programming language of the code.'),
});
export type VisualizeCodeStructureInput = z.infer<
  typeof VisualizeCodeStructureInputSchema
>;

const imageOptions = CODE_VISUALIZATION_IMAGES.map(image => image.id);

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
  output: {
    schema: z.object({
      imageId: z
        .enum(imageOptions as [string, ...string[]])
        .describe('The ID of the most appropriate visualization image.'),
      bugSuggestions: z
        .string()
        .describe('Suggestions for potential bugs in the code.'),
      codeSuggestions: z
        .string()
        .describe('Suggestions for improving the code.'),
    }),
  },
  prompt: `You are an expert software architect specializing in identifying potential issues in code and classifying code structure.

You will receive backend code in a specific programming language. Your tasks are to:
1. Provide suggestions for potential bugs.
2. Provide suggestions for code improvements.
3. Analyze the code's structure (e.g., simple, complex, monolithic, microservices-oriented, data-heavy, algorithmic, REST API) and select the most appropriate image ID from the available options that visually represents this structure.

Available Image IDs and their descriptions:
${CODE_VISUALIZATION_IMAGES.map(
  img => `- ${img.id}: ${img.description}`
).join('\n')}

Language: {{{language}}}
Code:
'''{{{code}}}'''`,
});

const visualizeCodeStructureFlow = ai.defineFlow(
  {
    name: 'visualizeCodeStructureFlow',
    inputSchema: VisualizeCodeStructureInputSchema,
    outputSchema: VisualizeCodeStructureOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);

    if (!output) {
      throw new Error('AI failed to provide an analysis.');
    }
    
    const selectedImage = CODE_VISUALIZATION_IMAGES.find(
      img => img.id === output.imageId
    );

    if (!selectedImage) {
      throw new Error(`AI selected an invalid imageId: ${output.imageId}`);
    }

    return {
      visualization: selectedImage.url,
      bugSuggestions: output.bugSuggestions,
      codeSuggestions: output.codeSuggestions,
    };
  }
);
