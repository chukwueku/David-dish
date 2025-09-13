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
import * as wav from 'wav';

const ExplainEconomicConceptInputSchema = z.object({
  concept: z.string().describe('The economic concept to explain.'),
});
export type ExplainEconomicConceptInput = z.infer<typeof ExplainEconomicConceptInputSchema>;

const ExplainEconomicConceptOutputSchema = z.object({
  explanation: z.string().describe('The simplified explanation of the economic concept.'),
  audioExplanation: z.string().optional().describe('Audio explanation of the concept in WAV format as a data URI.'),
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

    // Generate audio explanation
    try {
      const audioResponse = await ai.generate({
        model: 'googleai/gemini-2.5-flash-preview-tts',
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Algenib' },
            },
          },
        },
        prompt: output?.explanation ?? 'Explanation generation failed.'
      });

      if (audioResponse.media) {
        const audioBuffer = Buffer.from(
          audioResponse.media.url.substring(audioResponse.media.url.indexOf(',') + 1),
          'base64'
        );
        const wavDataUri = 'data:audio/wav;base64,' + (await toWav(audioBuffer));
        return { ...output!, audioExplanation: wavDataUri };
      } else {
        console.warn('No audio media returned from TTS.');
      }
    } catch (error) {
      console.error('Error generating audio explanation:', error);
    }

    return output!;
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
