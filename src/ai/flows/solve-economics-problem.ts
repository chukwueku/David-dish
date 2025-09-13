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
  explanation: z
    .string()
    .describe(
      'A step-by-step textual explanation of the solution. This should only contain text, not the mathematical formulas themselves.'
    ),
  solutionImage: z
    .string()
    .describe(
      "An image of the mathematical formulas and calculations for the solution, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SolveEconomicsProblemOutput = z.infer<typeof SolveEconomicsProblemOutputSchema>;

export async function solveEconomicsProblem(input: SolveEconomicsProblemInput): Promise<SolveEconomicsProblemOutput> {
  return solveEconomicsProblemFlow(input);
}

const latexPrompt = ai.definePrompt({
  name: 'solveEconomicsProblemLatexPrompt',
  input: {schema: z.object({problem: z.string()})},
  output: {
    schema: z.object({
      explanation: z.string(),
      formulas: z.string().describe('The mathematical formulas in LaTeX format.'),
    }),
  },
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
  prompt: `You are an expert economics tutor. Your goal is to help students by providing a clear, step-by-step solution.

  Solve the following economics problem. Separate the textual explanation from the mathematical formulas.

  **IMPORTANT RULES:**
  1.  Provide a textual explanation of the steps.
  2.  Provide all mathematical calculations and formulas exclusively in LaTeX format. Do not include them in the explanation.
  3.  Use standard mathematical symbols in the LaTeX part. For example, use '×' for multiplication and use fractions for division. DO NOT use '*' or '/'.

  Here is an example:

  Problem: "Given Qd = 100 - 2P and Qs = 20 + 3P, find equilibrium."
  Explanation Output:
  "Step 1: Set the demand and supply equations equal to each other.
  Step 2: Solve for the price (P).
  Step 3: Substitute the value of P back into either the demand or supply equation to find the equilibrium quantity (Q)."
  Formulas Output:
  "\\documentclass{article}
  \\usepackage{amsmath}
  \\begin{document}
  \\begin{align*}
  & \\text{Step 1: Set Qd = Qs} \\\\
  & 100 - 2P = 20 + 3P \\\\
  & \\text{Step 2: Solve for P} \\\\
  & 100 - 20 = 3P + 2P \\\\
  & 80 = 5P \\\\
  & P = \\frac{80}{5} = 16 \\\\
  & \\text{Step 3: Solve for Q} \\\\
  & Q = 100 - 2(16) \\\\
  & Q = 100 - 32 = 68
  \\end{align*}
  \\end{document}"

  Problem: {{{problem}}}`,
});

const solveEconomicsProblemFlow = ai.defineFlow(
  {
    name: 'solveEconomicsProblemFlow',
    inputSchema: SolveEconomicsProblemInputSchema,
    outputSchema: SolveEconomicsProblemOutputSchema,
  },
  async (input) => {
    // 1. Generate the explanation and LaTeX formulas from the problem
    const latexResponse = await latexPrompt(input);
    if (!latexResponse.output) {
      throw new Error('Failed to generate LaTeX solution from the problem.');
    }
    const { explanation, formulas } = latexResponse.output;

    // 2. Generate an image from the LaTeX formulas
    const imageResponse = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {
          text: `Render the following LaTeX code into a clean, high-resolution image with a transparent background. The text should be white. Ensure all mathematical symbols and fractions are rendered correctly.
        
        LaTeX code:
        ${formulas}`,
        },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    const solutionImage = imageResponse.media.url;
    if (!solutionImage) {
      throw new Error('Failed to generate solution image.');
    }

    // 3. Return the explanation and the image data URI
    return {
      explanation,
      solutionImage,
    };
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
