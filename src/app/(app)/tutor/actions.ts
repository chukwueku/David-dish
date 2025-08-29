'use server';

import { explainEconomicConcept, ExplainEconomicConceptInput } from '@/ai/flows/explain-economic-concept';
import { solveEconomicsProblem, SolveEconomicsProblemInput, solveAdvancedEconomicsProblem, AdvancedSolveEconomicsProblemInput } from '@/ai/flows/solve-economics-problem';
import { suggestFurtherReadings, SuggestFurtherReadingsInput } from '@/ai/flows/suggest-further-readings';

export async function getExplanation(input: ExplainEconomicConceptInput) {
  try {
    const result = await explainEconomicConcept(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get explanation.' };
  }
}

export async function getSolution(input: SolveEconomicsProblemInput) {
    try {
        const result = await solveEconomicsProblem(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to solve problem.' };
    }
}

export async function getAdvancedSolution(input: AdvancedSolveEconomicsProblemInput) {
    try {
        const result = await solveAdvancedEconomicsProblem(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to solve problem.' };
    }
}

export async function getReadings(input: SuggestFurtherReadingsInput) {
    try {
        const result = await suggestFurtherReadings(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to get readings.' };
    }
}
