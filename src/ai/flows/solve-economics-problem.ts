'use server';

/**
 * @fileOverview An AI agent for solving economics problems.
 *
 * - solveEconomicsProblem - A function that takes an economics problem as input and returns a step-by-step solution.
 * - SolveEconomicsProblemInput - The input type for the solveEconomicsProblem function.
 * - SolveEconomicsProblemOutput - The return type for the solveEconomicsProblem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SolveEconomicsProblemInputSchema = z.object({
  problem: z.string().describe('The economics problem or equation to be solved.'),
});
export type SolveEconomicsProblemInput = z.infer<typeof SolveEconomicsProblemInputSchema>;

const SolveEconomicsProblemOutputSchema = z.object({
  solution: z.string().describe('The step-by-step solution to the economics problem.'),
});
export type SolveEconomicsProblemOutput = z.infer<typeof SolveEconomicsProblemOutputSchema>;

export async function solveEconomicsProblem(input: SolveEconomicsProblemInput): Promise<SolveEconomicsProblemOutput> {
  return solveEconomicsProblemFlow(input);
}

const prompt = ai.definePrompt({
  name: 'solveEconomicsProblemPrompt',
  input: {schema: SolveEconomicsProblemInputSchema},
  output: {schema: SolveEconomicsProblemOutputSchema},
  prompt: `You are an expert economics tutor. Your goal is to help students improve their problem-solving skills by walking them through the solution step by step.

  Solve the following economics problem, showing each step clearly:

  Problem: {{{problem}}}`,
});

const solveEconomicsProblemFlow = ai.defineFlow(
  {
    name: 'solveEconomicsProblemFlow',
    inputSchema: SolveEconomicsProblemInputSchema,
    outputSchema: SolveEconomicsProblemOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
