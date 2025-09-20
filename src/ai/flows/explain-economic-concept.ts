'use server';

/**
 * @fileOverview A flow for explaining economic concepts in simpler terms.
 *
 * - explainEconomicConcept - A function that explains a given economic concept.
 * - ExplainEconomicConceptInput - The input type for the explainEconomicConcept function.
 * - ExplainEconomicConceptOutput - The return type for the explainEconomicConcept function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainEconomicConceptInputSchema = z.object({
  concept: z.string().describe('The economic concept to explain.'),
});
export type ExplainEconomicConceptInput = z.infer<typeof ExplainEconomicConceptInputSchema>;

const ExplainEconomicConceptOutputSchema = z.object({
  explanation: z.string().describe('The simplified explanation of the economic concept.'),
});
export type ExplainEconomicConceptOutput = z.infer<typeof ExplainEconomicConceptOutputSchema>;

export async function explainEconomicConcept(
  input: ExplainEconomicConceptInput
): Promise<ExplainEconomicConceptOutput> {
  return explainEconomicConceptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainEconomicConceptPrompt',
  input: {schema: ExplainEconomicConceptInputSchema},
  output: {schema: ExplainEconomicConceptOutputSchema},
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
  prompt: `You are an AI tutor specializing in economics. Your task is to explain the economic concept provided by the student in simple and easy-to-understand terms.

Economic Concept: {{{concept}}}

Explanation:`,
});

const explainEconomicConceptFlow = ai.defineFlow(
  {
    name: 'explainEconomicConceptFlow',
    inputSchema: ExplainEconomicConceptInputSchema,
    outputSchema: ExplainEconomicConceptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
