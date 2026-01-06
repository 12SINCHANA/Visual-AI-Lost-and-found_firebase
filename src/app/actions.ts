
'use server';

import { matchUploadedImage, type MatchUploadedImageInput, type MatchUploadedImageOutput } from '@/ai/flows/match-uploaded-image';

type ActionResult = {
  matches?: MatchUploadedImageOutput['matches'];
  error?: string;
};

export async function findMatchesAction(input: MatchUploadedImageInput): Promise<ActionResult> {
  try {
    const result = await matchUploadedImage(input);
    if (!result || !result.matches) {
      return { matches: [] };
    }
    return { matches: result.matches };
  } catch (error) {
    console.error('Error in findMatchesAction:', error);
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}
