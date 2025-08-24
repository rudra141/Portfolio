'use server';

/**
 * @fileOverview Converts text to speech.
 *
 * - voiceNarration - A function that handles the text-to-speech conversion.
 * - VoiceNarrationInput - The input type for the voiceNarration function.
 * - VoiceNarrationOutput - The return type for the voiceNarration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const VoiceNarrationInputSchema = z.string().describe('The text to convert to speech.');
export type VoiceNarrationInput = z.infer<typeof VoiceNarrationInputSchema>;

const VoiceNarrationOutputSchema = z.object({
  media: z.string().describe('The audio data as a data URI.'),
});
export type VoiceNarrationOutput = z.infer<typeof VoiceNarrationOutputSchema>;

export async function voiceNarration(input: VoiceNarrationInput): Promise<VoiceNarrationOutput> {
  return voiceNarrationFlow(input);
}

const voiceNarrationFlow = ai.defineFlow(
  {
    name: 'voiceNarrationFlow',
    inputSchema: VoiceNarrationInputSchema,
    outputSchema: VoiceNarrationOutputSchema,
  },
  async (query) => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: query,
    });
    if (!media) {
      throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    return {
      media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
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
