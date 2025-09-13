'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting further readings related to a specific economic topic.
 *
 * - suggestFurtherReadings - A function that takes an economic topic as input and returns a list of suggested readings.
 * - SuggestFurtherReadingsInput - The input type for the suggestFurtherReadings function.
 * - SuggestFurtherReadingsOutput - The return type for the suggestFurtherReadings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFurtherReadingsInputSchema = z.object({
  topic: z.string().describe('The economic topic to suggest readings for.'),
});
export type SuggestFurtherReadingsInput = z.infer<typeof SuggestFurtherReadingsInputSchema>;

const SuggestFurtherReadingsOutputSchema = z.object({
  readings: z
    .array(z.string())
    .describe('A list of suggested readings related to the economic topic.'),
});
export type SuggestFurtherReadingsOutput = z.infer<typeof SuggestFurtherReadingsOutputSchema>;

export async function suggestFurtherReadings(
  input: SuggestFurtherReadingsInput
): Promise<SuggestFurtherReadingsOutput> {
  return suggestFurtherReadingsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFurtherReadingsPrompt',
  input: {schema: SuggestFurtherReadingsInputSchema},
  output: {schema: SuggestFurtherReadingsOutputSchema},
  config: {
    safetySettings: [
        {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_ONLY_HIGH',
        },
        {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_ONLY_HIGH',
        },
        {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_ONLY_HIGH',
        },
        {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_ONLY_HIGH',
        },
    ],
  },
  prompt: `You are an AI tutor specializing in economics. A student is studying {{topic}} and has asked you for suggestions for further readings.

  Suggest at least 3 relevant readings, including books, academic papers, and case studies. Provide the title, author (if applicable), and a brief explanation of why it is relevant to the topic. Format as a list.
  `,
});

const suggestFurtherReadingsFlow = ai.defineFlow(
  {
    name: 'suggestFurtherReadingsFlow',
    inputSchema: SuggestFurtherReadingsInputSchema,
    outputSchema: SuggestFurtherReadingsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
