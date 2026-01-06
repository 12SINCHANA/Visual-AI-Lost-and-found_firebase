import { SearchCode } from 'lucide-react';

export function Header() {
  return (
    <header className="py-4 px-4 md:px-8 border-b">
      <div className="container mx-auto">
        <div className="flex items-center gap-2">
          <SearchCode className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-bold text-foreground font-headline">
            FindSpot
          </h1>
        </div>
      </div>
    </header>
  );
}
