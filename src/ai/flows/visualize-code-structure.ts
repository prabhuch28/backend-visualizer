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

const VisualizeCodeStructureOutputSchema = z.object({
  visualization: z
    .string()
    .describe(
      'An image of the 3D visualization of the code structure, as a data URI or URL.'
    ),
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
  prompt: `You are an expert software architect specializing in classifying code structure.

You will receive backend code in a specific programming language. Your task is to:
1. Analyze the code's structure (e.g., simple, complex, monolithic, microservices-oriented, data-heavy, algorithmic, REST API).
2. Select the most appropriate image ID from the available options that visually represents this structure.

Available Image IDs and their descriptions:
${CODE_VISUALIZATION_IMAGES.map(
  img => `- ${img.id}: ${img.description}`
).join('\n')}

Language: {{{language}}}
Code:
'''{{{code}}}'''

Return ONLY the JSON object with the "imageId" field. Do not include any other text, markdown formatting, or explanations. For example: { "imageId": "..." }`,
});

const visualizeCodeStructureFlow = ai.defineFlow(
  {
    name: 'visualizeCodeStructureFlow',
    inputSchema: VisualizeCodeStructureInputSchema,
    outputSchema: VisualizeCodeStructureOutputSchema,
  },
  async input => {
    const response = await prompt(input);
    let textOutput = response.text;
    
    // Clean up potential markdown formatting from the AI response
    const jsonMatch = textOutput.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      textOutput = jsonMatch[0];
    }
    
    let parsedOutput;
    try {
        parsedOutput = JSON.parse(textOutput);
    } catch(e) {
        throw new Error(`AI returned invalid JSON: ${textOutput}`);
    }
    
    if (!parsedOutput.imageId) {
        throw new Error('AI response is missing required fields.');
    }

    const selectedImage = CODE_VISUALIZATION_IMAGES.find(
      img => img.id === parsedOutput.imageId
    );

    if (!selectedImage) {
      throw new Error(`AI selected an invalid imageId: ${parsedOutput.imageId}`);
    }

    return {
      visualization: selectedImage.url,
    };
  }
);
