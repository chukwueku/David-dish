'use server';

import { solveEconomicsProblem, SolveEconomicsProblemInput } from '@/ai/flows/solve-economics-problem';

export async function getSolution(input: SolveEconomicsProblemInput) {
    try {
        const result = await solveEconomicsProblem(input);
        return { success: true, data: result };
    } catch (error)
    {
        console.error(error);
        return { success: false, error: 'Failed to solve problem.' };
    }
}
