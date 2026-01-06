import { config } from 'dotenv';
config();

import '@/ai/flows/match-uploaded-image.ts';
import '@/ai/flows/generate-image-embedding.ts';