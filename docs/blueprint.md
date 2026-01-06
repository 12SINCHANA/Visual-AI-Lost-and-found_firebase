# **App Name**: FindSpot

## Core Features:

- Image Upload: Allow users to upload an image of a lost or found item.
- Category Selection: Provide a dropdown menu for users to select a category for the item (e.g., keys, wallet, phone).
- Location Input: Provide a text field for users to enter the location where the item was lost or found.
- Image Matching with AI: Utilize AI to compare the uploaded image with existing images in the database to find potential matches. The LLM will use its reasoning ability as a tool to assess which items are related even if their image is subtly different
- Top 3 Matches Display: Display the top 3 potential matches with their confidence scores.
- Firestore Integration: Integrate with Firestore to store item data and image metadata, including storing the embeddings.

## Style Guidelines:

- Primary color: Light sky blue (#87CEEB) to convey a sense of calm and trust related to finding lost items.
- Background color: Very light blue (#F0F8FF), almost white, to provide a clean and airy backdrop that is easy on the eyes.
- Accent color: A slightly darker shade of blue, lavender blue (#B0E2FF), to draw attention to interactive elements.
- Body and headline font: 'PT Sans', sans-serif, is recommended for its modern look and readability.
- Use clear and recognizable icons for item categories.
- Prioritize a simple and intuitive layout for easy image uploading and form completion.
- Incorporate subtle animations for feedback, such as a loading animation during image matching.