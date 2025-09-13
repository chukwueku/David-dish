'use server';

import { defineEconomicTerm, DefineEconomicTermInput } from '@/ai/flows/define-economic-term';

export async function getDefinition(input: DefineEconomicTermInput) {
  try {
    const result = await defineEconomicTerm(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get definition.' };
  }
}
