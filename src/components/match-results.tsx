"use client";

import type { MatchUploadedImageOutput } from "@/ai/flows/match-uploaded-image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import { Smile, Frown } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface MatchResultsProps {
  matches: MatchUploadedImageOutput['matches'] | null;
  isLoading: boolean;
}

function getImageUrl(match: MatchUploadedImageOutput['matches'][0]) {
    const category = match.category?.toLowerCase() || 'other';
    const placeholder = PlaceHolderImages.find(p => p.id.toLowerCase() === category);
    if (placeholder) {
      return placeholder.imageUrl;
    }
    // Fallback to picsum photo if no category match
    return `https://picsum.photos/seed/${match.itemId}/600/400`;
}

function getImageHint(match: MatchUploadedImageOutput['matches'][0]) {
    const category = match.category?.toLowerCase() || 'other';
    const placeholder = PlaceHolderImages.find(p => p.id.toLowerCase() === category);
    if (placeholder) {
      return placeholder.imageHint;
    }
    return 'item';
}


function MatchCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-4 w-full" />
      </CardHeader>
      <CardContent>
        <Skeleton className="w-full aspect-video rounded-md" />
      </CardContent>
      <CardFooter className="flex-col items-start gap-2">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-4 w-full" />
      </CardFooter>
    </Card>
  );
}

function InitialState() {
  return (
    <div className="text-center py-16 px-6 rounded-lg border-2 border-dashed">
      <Smile className="mx-auto h-12 w-12 text-muted-foreground" />
      <h3 className="mt-4 text-lg font-medium text-foreground">Results will appear here</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Fill out the form above to start searching for your lost item.
      </p>
    </div>
  );
}

function NoMatchesFound() {
  return (
    <div className="text-center py-16 px-6 rounded-lg border-2 border-dashed">
      <Frown className="mx-auto h-12 w-12 text-muted-foreground" />
      <h3 className="mt-4 text-lg font-medium text-foreground">No Matches Found</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        We couldn't find any items matching your description. You can try another image or location.
      </p>
    </div>
  );
}

export function MatchResults({ matches, isLoading }: MatchResultsProps) {
  if (isLoading) {
    return (
      <div>
        <h2 className="text-3xl font-bold font-headline mb-6 text-foreground">Searching for matches...</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <MatchCardSkeleton />
          <MatchCardSkeleton />
          <MatchCardSkeleton />
        </div>
      </div>
    );
  }

  if (matches === null) {
    return <InitialState />;
  }
  
  if (matches.length === 0) {
    return <NoMatchesFound />;
  }

  return (
    <div>
      <h2 className="text-3xl font-bold font-headline mb-6 text-foreground">Top 3 Matches</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {matches.map((match) => (
          <Card key={match.itemId} className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
            <CardHeader>
              <CardTitle>Potential Match</CardTitle>
              <CardDescription className="line-clamp-2">{match.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="aspect-video relative rounded-lg overflow-hidden">
                <Image
                  src={getImageUrl(match)}
                  alt={match.description}
                  fill
                  style={{objectFit: 'cover'}}
                  data-ai-hint={getImageHint(match)}
                  className="transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2">
              <span className="text-sm font-medium text-foreground">
                Confidence: {Math.round(match.confidence * 100)}%
              </span>
              <Progress value={match.confidence * 100} className="w-full h-2" />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
