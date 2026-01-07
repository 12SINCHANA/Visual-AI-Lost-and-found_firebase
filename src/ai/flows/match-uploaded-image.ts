'use server';

/**
 * @fileOverview Flow to match an uploaded image with existing items in the database using AI.
 *
 * - matchUploadedImage - A function that handles the image matching process.
 * - MatchUploadedImageInput - The input type for the matchUploadedImage function.
 * - MatchUploadedImageOutput - The return type for the matchUploadedImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchUploadedImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the uploaded item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  category: z.string().describe('The category of the item (e.g., keys, wallet, phone).'),
  location: z.string().describe('The location where the item was lost or found.'),
});
export type MatchUploadedImageInput = z.infer<typeof MatchUploadedImageInputSchema>;

const MatchedItemSchema = z.object({
  itemId: z.string().describe('The ID of the matched item.'),
  confidence: z.number().describe('The confidence score of the match (0-1).'),
  description: z.string().describe('A summarized description of the item based on image and metadata.'),
  category: z.string().describe('The category of the matched item.'),
});

const MatchUploadedImageOutputSchema = z.object({
  matches: z.array(MatchedItemSchema).describe('The top 3 potential matches with their confidence scores and descriptions.'),
});
export type MatchUploadedImageOutput = z.infer<typeof MatchUploadedImageOutputSchema>;


export async function matchUploadedImage(input: MatchUploadedImageInput): Promise<MatchUploadedImageOutput> {
  return matchUploadedImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchUploadedImagePrompt',
  input: {schema: MatchUploadedImageInputSchema},
  output: {schema: MatchUploadedImageOutputSchema},
  prompt: `You are an AI assistant that matches uploaded images of lost items with existing items in a database.

You will be provided with an image of a lost item, its category, and the location where it was lost or found.

Your task is to compare the uploaded image with existing items in the database (represented by their descriptions) and find the top 3 most relevant matches.
Even if the images have slight differences, use your reasoning ability to assess which items are related.

For each match, provide the item ID, a confidence score (0-1), a summarized description of the item, and the item's category. The category should be one of the following: Keys, Wallet, Phone, Documents, Bag, Electronics, Clothing, Other.

Uploaded Image: {{media url=photoDataUri}}
Category: {{{category}}}
Location: {{{location}}}

Output the results as a JSON array of the top 3 matches, including their item IDs, confidence scores, descriptions, and categories.
`,
});

const matchUploadedImageFlow = ai.defineFlow(
  {
    name: 'matchUploadedImageFlow',
    inputSchema: MatchUploadedImageInputSchema,
    outputSchema: MatchUploadedImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
