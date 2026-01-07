"use client";

import { useState } from 'react';
import type { MatchUploadedImageOutput } from '@/ai/flows/match-uploaded-image';
import { FindItemForm, type FindItemFormValues } from '@/components/find-item-form';
import { MatchResults } from '@/components/match-results';
import { Header } from '@/components/header';
import { findMatchesAction } from '../actions';
import { useToast } from '@/hooks/use-toast';

export default function SearchPage() {
  const [matches, setMatches] = useState<MatchUploadedImageOutput['matches'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFindItems = async (data: FindItemFormValues) => {
    setIsLoading(true);
    setMatches(null);

    try {
      const result = await findMatchesAction(data);
      if (result.error) {
        throw new Error(result.error);
      }
      setMatches(result.matches ?? []);
    } catch (e) {
      const error = e instanceof Error ? e.message : "An unexpected error occurred.";
      console.error(error);
      toast({
        title: "Error Finding Matches",
        description: "There was a problem communicating with the AI. Please try again later.",
        variant: "destructive",
      });
      setMatches(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <section id="search" className="mb-12">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2 text-foreground">
                Lost an item? Find it with AI.
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Upload a picture of your lost item, add a few details, and our AI will search our network for potential matches.
              </p>
            </div>
            <FindItemForm onSubmit={handleFindItems} isLoading={isLoading} />
          </section>
          
          <section id="results">
            <MatchResults matches={matches} isLoading={isLoading} />
          </section>
        </div>
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} FindEm. All rights reserved.</p>
      </footer>
    </div>
  );
}
