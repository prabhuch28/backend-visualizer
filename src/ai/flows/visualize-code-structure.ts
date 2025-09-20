'use server';
/**
 * @fileOverview A code visualization and suggestion AI agent.
 *
 * - visualizeCodeStructure - A function that handles the code visualization and suggestion process.
 * - VisualizeCodeStructureInput - The input type for the visualizeCodeStructure function.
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
  bugSuggestions: z.string().describe('Suggestions for fixing potential bugs in the code.'),
  codeSuggestions: z.string().describe('Suggestions for improving the code quality and practices.'),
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
  prompt: `You are an expert software architect specializing in code analysis, bug detection, and code quality improvement.

You will receive backend code in a specific programming language. Your task is to perform the following actions:
1.  **Analyze Code Structure**: Examine the code's overall architecture (e.g., simple, complex, monolithic, microservices-oriented, data-heavy, algorithmic, REST API).
2.  **Select Image ID**: Choose the most appropriate image ID from the available options that visually represents this structure.
3.  **Identify Bugs**: Analyze the code for potential bugs, security vulnerabilities, or logical errors. Provide a summary of these issues in the 'bugSuggestions' field. If no bugs are found, state "No obvious bugs found."
4.  **Suggest Improvements**: Provide actionable suggestions for improving the code's quality, performance, readability, and adherence to best practices in the 'codeSuggestions' field.

Available Image IDs and their descriptions:
${CODE_VISUALIZATION_IMAGES.map(
  img => `- ${img.id}: ${img.description}`
).join('\n')}

Language: {{{language}}}
Code:
'''{{{code}}}'''

Return ONLY a single JSON object with "imageId", "bugSuggestions", and "codeSuggestions" fields. Do not include any other text, markdown formatting, or explanations.
For example:
{
  "imageId": "simple-flow",
  "bugSuggestions": "The database connection is not properly closed, which could lead to resource leaks.",
  "codeSuggestions": "Consider using a connection pool for managing database connections to improve performance. The API response could also be standardized."
}
`,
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
    
    if (!parsedOutput.imageId || !parsedOutput.bugSuggestions || !parsedOutput.codeSuggestions) {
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
      bugSuggestions: parsedOutput.bugSuggestions,
      codeSuggestions: parsedOutput.codeSuggestions,
    };
  }
);
