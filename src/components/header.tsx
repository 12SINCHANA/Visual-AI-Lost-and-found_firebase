import { SearchCode } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="py-4 px-4 md:px-8 border-b">
      <div className="container mx-auto">
        <Link href="/" className="flex items-center gap-2 w-fit">
          <SearchCode className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-bold text-foreground font-headline">
            FindEm
          </h1>
        </Link>
      </div>
    </header>
  );
}
