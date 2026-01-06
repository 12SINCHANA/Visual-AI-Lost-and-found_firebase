'use server';

/**
 * @fileOverview A Genkit flow that generates embeddings for images and stores them in Firestore.
 *
 * - generateImageEmbedding - A function that handles the image embedding generation process.
 * - GenerateImageEmbeddingInput - The input type for the generateImageEmbedding function.
 * - GenerateImageEmbeddingOutput - The return type for the generateImageEmbedding function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImageEmbeddingInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of an item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  category: z.string().describe('The category of the item (e.g., keys, wallet, phone).'),
  location: z.string().describe('The location where the item was found or lost.'),
});
export type GenerateImageEmbeddingInput = z.infer<typeof GenerateImageEmbeddingInputSchema>;

const GenerateImageEmbeddingOutputSchema = z.object({
  embedding: z.array(z.number()).describe('The embedding vector for the image.'),
});
export type GenerateImageEmbeddingOutput = z.infer<typeof GenerateImageEmbeddingOutputSchema>;

export async function generateImageEmbedding(input: GenerateImageEmbeddingInput): Promise<GenerateImageEmbeddingOutput> {
  return generateImageEmbeddingFlow(input);
}

const generateImageEmbeddingPrompt = ai.definePrompt({
  name: 'generateImageEmbeddingPrompt',
  input: {schema: GenerateImageEmbeddingInputSchema},
  output: {schema: GenerateImageEmbeddingOutputSchema},
  prompt: `You are an AI assistant specialized in generating embeddings for images of found items.

  Generate an embedding vector for the given image, category, and location.

  Category: {{{category}}}
  Location: {{{location}}}
  Image: {{media url=photoDataUri}}

  Output the embedding vector as a JSON array of numbers.`,  
});

const generateImageEmbeddingFlow = ai.defineFlow(
  {
    name: 'generateImageEmbeddingFlow',
    inputSchema: GenerateImageEmbeddingInputSchema,
    outputSchema: GenerateImageEmbeddingOutputSchema,
  },
  async input => {
    const {output} = await generateImageEmbeddingPrompt(input);
    return output!;
  }
);
