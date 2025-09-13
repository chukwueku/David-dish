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
  prompt: `You are an expert economics tutor. Your goal is to help students improve their problem-solving skills by walking them through the solution step by step.

  Solve the following economics problem.

  **IMPORTANT FORMATTING RULES:**
  1.  Provide the solution in a clear, step-by-step format. Label each step (e.g., "Step 1", "Step 2").
  2.  Each new step or part of a calculation MUST start on a new line.
  3.  Use standard mathematical symbols. For example, use '×' for multiplication and use fractions for division. DO NOT use '*' or '/'.

  Here is an example of the required format:

  **Step 1. % Change in Quantity**
  % ΔQd = (80 - 100) / 100 × 100 = -20%

  **Step 2. % Change in Price**
  % ΔP = (12 - 10) / 10 × 100 = 20%

  **Step 3. Elasticity**
  PED = -20% / 20% = -1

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

// New Advanced Flow
const AdvancedSolveEconomicsProblemInputSchema = z.object({
  problem: z.string().describe('The advanced economics, econometrics, or statistics problem to be solved.'),
  context: z.string().optional().describe('Any additional context, data, or variables for the problem.'),
});
export type AdvancedSolveEconomicsProblemInput = z.infer<typeof AdvancedSolveEconomicsProblemInputSchema>;

const AdvancedSolveEconomicsProblemOutputSchema = z.object({
  solution: z.string().describe('A detailed, step-by-step solution, including formulas, calculations, and explanations. All tabular data must be formatted using Markdown tables.'),
  model: z.string().optional().describe('The econometric model used, if applicable.'),
  assumptions: z.string().optional().describe('Any assumptions made to solve the problem.'),
});
export type AdvancedSolveEconomicsProblemOutput = z.infer<typeof AdvancedSolveEconomicsProblemOutputSchema>;

export async function solveAdvancedEconomicsProblem(input: AdvancedSolveEconomicsProblemInput): Promise<AdvancedSolveEconomicsProblemOutput> {
  return solveAdvancedEconomicsProblemFlow(input);
}

const advancedPrompt = ai.definePrompt({
  name: 'solveAdvancedEconomicsProblemPrompt',
  input: {schema: AdvancedSolveEconomicsProblemInputSchema},
  output: {schema: AdvancedSolveEconomicsProblemOutputSchema},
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
  prompt: `You are an expert in economics, statistics, and econometrics. Your task is to solve a complex problem, providing a detailed, step-by-step explanation suitable for an advanced student or researcher.

Problem: {{{problem}}}

{{#if context}}
Additional Context/Data:
{{{context}}}
{{/if}}

Please provide the following in your response:
1.  **Model (if applicable):** Clearly state the economic or econometric model you are using.
2.  **Assumptions:** List any assumptions you are making to solve the problem.
3.  **Step-by-Step Solution:** Break down the solution into clear, logical steps.

    **IMPORTANT FORMATTING RULES:**
    1.  Provide the solution in a clear, step-by-step format. Label each step (e.g., "Step 1", "Step 2").
    2.  Each new step or part of a calculation MUST start on a new line.
    3.  Use standard mathematical symbols. For example, use '×' for multiplication and use fractions for division. DO NOT use '*' or '/'.
    4.  If you need to present data in a table, YOU MUST use Markdown table format.

    Here is an example of the required format for calculations:

    **Step 1. % Change in Quantity**
    % ΔQd = (80 - 100) / 100 × 100 = -20%

    **Step 2. % Change in Price**
    % ΔP = (12 - 10) / 10 × 100 = 20%

    **Step 3. Elasticity**
    PED = -20% / 20% = -1
`,
});

const solveAdvancedEconomicsProblemFlow = ai.defineFlow(
  {
    name: 'solveAdvancedEconomicsProblemFlow',
    inputSchema: AdvancedSolveEconomicsProblemInputSchema,
    outputSchema: AdvancedSolveEconomicsProblemOutputSchema,
  },
  async input => {
    const {output} = await advancedPrompt(input);
    return output!;
  }
);
