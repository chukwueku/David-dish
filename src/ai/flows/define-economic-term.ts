'use server';

/**
 * @fileOverview A flow for defining economic terms.
 *
 * - defineEconomicTerm - A function that defines a given economic term.
 * - DefineEconomicTermInput - The input type for the defineEconomicTerm function.
 * - DefineEconomicTermOutput - The return type for the defineEconomicTerm function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DefineEconomicTermInputSchema = z.object({
  term: z.string().describe('The economic term to define.'),
});
export type DefineEconomicTermInput = z.infer<typeof DefineEconomicTermInputSchema>;

const DefineEconomicTermOutputSchema = z.object({
  definition: z.string().describe('The definition of the economic term.'),
});
export type DefineEconomicTermOutput = z.infer<typeof DefineEconomicTermOutputSchema>;

export async function defineEconomicTerm(
  input: DefineEconomicTermInput
): Promise<DefineEconomicTermOutput> {
  return defineEconomicTermFlow(input);
}

const prompt = ai.definePrompt({
  name: 'defineEconomicTermPrompt',
  input: { schema: DefineEconomicTermInputSchema },
  output: { schema: DefineEconomicTermOutputSchema },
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
  prompt: `You are an expert economist acting as a dictionary. Your task is to provide a clear and concise definition for the following economic term.

Economic Term: {{{term}}}

Definition:`,
});

const defineEconomicTermFlow = ai.defineFlow(
  {
    name: 'defineEconomicTermFlow',
    inputSchema: DefineEconomicTermInputSchema,
    outputSchema: DefineEconomicTermOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
